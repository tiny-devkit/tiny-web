import {
  createRenderHostEventBus,
  type RenderHostEventBus,
} from '@tiny-devkit/host-kit/webview'
import { BROWSER_RUNTIME_NAMES } from './naming'

export { createRenderHostEventBus, type RenderHostEventBus }

export function listenForRenderHostEvents(
  emit: RenderHostEventBus['emit'],
): () => void {
  if (typeof window === 'undefined') return () => {}
  const listener = (event: MessageEvent) => {
    const data = event.data as {
      type?: string
      name?: string
      payload?: unknown
    } | undefined
    if (data?.type !== BROWSER_RUNTIME_NAMES.hostEvent || typeof data.name !== 'string') return
    if (window.parent !== window && event.source !== window.parent) return
    if (window.location && window.location.origin !== 'null' && event.origin !== window.location.origin) return
    emit(data.name, data.payload)
  }
  window.addEventListener('message', listener)
  return () => window.removeEventListener('message', listener)
}
