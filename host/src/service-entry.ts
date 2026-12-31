import type { ApiContext, ApiHost } from '@tiny-devkit/api'
import { answerSyncFrame } from '@tiny-devkit/bridge'
import type { TransportFrame } from '@tiny-devkit/bridge'
import { bootHostService } from '@tiny-devkit/host-kit/service'
import type { ServiceThreadOptions } from '@tiny-devkit/runtime'
import { createBrowserCanvasAdapter, installBrowserCanvasCompat } from './canvas-bridge'
import { listenForRuntimePort } from './runtime-port'

export type ServiceEntryOptions = {
  manifest: ServiceThreadOptions['manifest']
  initialPath: string
  loadTemplates: ServiceThreadOptions['loadTemplates']
  loadArtifacts: NonNullable<ServiceThreadOptions['loadArtifacts']>
  loadSubPackage?: ServiceThreadOptions['loadSubPackage']
  loadStyle?: ServiceThreadOptions['loadStyle']
  resolveAssetUrl: NonNullable<ApiContext['resolveAssetUrl']>
  /** Host-owned launch options; defaults are host glue, never kernel facts. */
  launchOptions?: unknown
  /**
   * Full API table factory. Defaults to the WeChat-compatible set composed with
   * `apiExtensions`; pass this to replace it entirely.
   */
  apiHost?: (context: ApiContext) => ApiHost
  /** Host-specific APIs composed into the standard table. */
  apiExtensions?: ApiHost
  /** Host `api` handler keys that work here; `canIUse` answers per host. */
  apiCapabilities?: readonly string[]
}

/**
 * The browser host injects a synchronous API-level channel into the service
 * frame before bootstrapping it. Resolve it lazily so injection order does not
 * matter; the transport adapter turns frames into these API-level calls.
 */
type InjectedSyncHost = {
  call(domain: string, method: string, payload: Record<string, unknown>): unknown
}

function readInjectedSyncHost(): InjectedSyncHost | undefined {
  return (globalThis as unknown as Record<string, unknown>).__tinySyncHost as
    | InjectedSyncHost
    | undefined
}

const sendSync = (frame: TransportFrame): TransportFrame => {
  const host = readInjectedSyncHost()
  if (!host) throw new Error('the browser host did not install a synchronous channel')
  return answerSyncFrame(frame, (message) => {
    if (message.domain !== 'api') throw new Error(`unsupported sync domain: ${message.domain}`)
    return host.call(
      message.domain,
      message.method,
      (message.payload ?? {}) as Record<string, unknown>,
    )
  })
}

/**
 * Boot the service thread of a Web host over the browser MessageChannel
 * transport, delegating standard runtime/API composition to `@tiny-devkit/host-kit`.
 */
export function bootServiceEntry(options: ServiceEntryOptions): void {
  installBrowserCanvasCompat()
  listenForRuntimePort('service', (transport) => {
    bootHostService({
      transport,
      manifest: options.manifest,
      initialPath: options.initialPath,
      launchOptions: options.launchOptions,
      appVisible: typeof document === 'undefined'
        ? true
        : document.visibilityState !== 'hidden',
      canvas: createBrowserCanvasAdapter(),
      resolveAssetUrl: options.resolveAssetUrl,
      loadTemplates: options.loadTemplates,
      loadArtifacts: options.loadArtifacts,
      ...(options.loadSubPackage ? { loadSubPackage: options.loadSubPackage } : {}),
      ...(options.loadStyle ? { loadStyle: options.loadStyle } : {}),
      ...(options.apiHost ? { apiHost: options.apiHost } : {}),
      ...(options.apiExtensions ? { apiExtensions: options.apiExtensions } : {}),
      ...(options.apiCapabilities ? { hostCapabilities: options.apiCapabilities } : {}),
    })
  }, { sendSync })
}
