import {
  bootHostWebView,
  createRenderHostEventBus,
  createWebViewRenderEntry,
  createWebViewRenderTree,
  type GlassRenderEntryOptions,
} from '@tiny-devkit/host-kit/webview'
import type { PageBehaviorConfig } from '@tiny-devkit/manifest'
import { installOffscreenCanvasResponder } from './canvas-bridge'
import { BROWSER_RUNTIME_NAMES } from './naming'
import { listenForRenderHostEvents } from './render-host-events'
import { listenForRuntimePort } from './runtime-port'

export type RenderEntryOptions = GlassRenderEntryOptions & {
  /** Page-shell gesture config supplied by the host (WebView or iframe query). */
  pageBehavior?: Partial<PageBehaviorConfig>
  /**
   * Extra setup to run after the built-in styles are installed and before the
   * thread announces readiness (fonts or host-owned DOM setup).
   */
  prepare?: () => void
}

export {
  createWebViewRenderEntry as createGlassRenderEntry,
  createWebViewRenderTree as createGlassRenderTree,
}

/** Cleanup for the window listeners installed by the previous boot. */
let disposeWebViewSession: (() => void) | undefined
let disposeRenderHostEvents: (() => void) | undefined
let disposeBindPageListener: (() => void) | undefined

/**
 * Boot the render thread of a Web host over the browser MessageChannel
 * transport, delegating standard WebView composition to `@tiny-devkit/host-kit`.
 */
export function bootRenderEntry(options: RenderEntryOptions = {}): void {
  installOffscreenCanvasResponder()
  const hostEvents = createRenderHostEventBus()
  disposeRenderHostEvents?.()
  disposeRenderHostEvents = listenForRenderHostEvents(hostEvents.emit)
  const entry = createWebViewRenderEntry({
    ...options,
    hostEvents: hostEvents.source,
  })
  entry.prepare()
  options.prepare?.()
  const search = typeof location === 'undefined' ? undefined : new URLSearchParams(location.search)
  const pageBehavior: Partial<PageBehaviorConfig> = {
    enablePullDownRefresh: options.pageBehavior?.enablePullDownRefresh
      ?? search?.get('enablePullDownRefresh') === '1',
    onReachBottomDistance: options.pageBehavior?.onReachBottomDistance
      ?? Number(search?.get('onReachBottomDistance') ?? 50),
  }
  disposeBindPageListener?.()
  if (typeof window !== 'undefined') {
    const onBindPage = (event: MessageEvent): void => {
      if (window.parent !== window && event.source !== window.parent) return
      const data = event.data as {
        type?: string
        pageBehavior?: Partial<PageBehaviorConfig>
      } | undefined
      if (data?.type !== BROWSER_RUNTIME_NAMES.bindPage) return
      if (data.pageBehavior) {
        if (typeof data.pageBehavior.enablePullDownRefresh === 'boolean') {
          pageBehavior.enablePullDownRefresh = data.pageBehavior.enablePullDownRefresh
        }
        if (typeof data.pageBehavior.onReachBottomDistance === 'number') {
          pageBehavior.onReachBottomDistance = data.pageBehavior.onReachBottomDistance
        }
      }
    }
    window.addEventListener('message', onBindPage)
    disposeBindPageListener = () => window.removeEventListener('message', onBindPage)
  }
  listenForRuntimePort('render', (transport) => {
    // A host may hand this document a second port when it re-boots the thread.
    // Drop the previous listeners first, otherwise every scroll or pull-down
    // gesture would be reported once per boot.
    disposeWebViewSession?.()
    const session = bootHostWebView({
      transport,
      renderer: entry.createRenderer(),
      ...(entry.pageId ? { pageId: entry.pageId } : {}),
      pageBehavior: () => pageBehavior,
    })
    disposeWebViewSession = session.dispose
  })
}
