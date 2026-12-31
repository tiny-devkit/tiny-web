/**
 * Web host entry.
 *
 * This package is the platform glue for web/WebView hosts: browser iframes and
 * message ports, the DOM render tree, canvas handoff, and the wasm HostCore
 * adapter. Host API implementations are supplied by the application, not this
 * package.
 */
export {
  WasmBrowserHost,
  type WasmHostCoreFactory,
  type WasmHostCoreLike,
  type WasmHostOptions,
  type RenderUrlContext,
} from './wasm-host'
export {
  bootServiceEntry,
  type ServiceEntryOptions,
} from './service-entry'
export {
  bootRenderEntry,
  createGlassRenderEntry,
  createGlassRenderTree,
  type RenderEntryOptions,
} from './render-entry'
export {
  bootHostWebView,
  createRenderHostEventBus,
  createWebViewRenderEntry,
  createWebViewRenderTree,
  installBuiltinStyles,
  installNavigationBarBridge,
  installPageLifecycleBridge,
  type GlassRenderEntry,
  type GlassRenderEntryOptions,
  type GlassRenderEvent,
  type GlassRenderTree,
  type GlassRenderTreeOptions,
  type HostWebViewSession,
  type HostWebViewSessionOptions,
  type RenderHostEventBus,
  type RenderHostEventSource,
  type WebViewBuiltinComponentContext,
  type WebViewBuiltinComponentProvider,
} from '@tiny-devkit/host-kit/webview'
export {
  createMediaHandlers,
  createTempFileRegistry,
  loadImageElement,
  pickFiles,
  type MediaHandlerOptions,
  type PickFilesOptions,
  type TempFile,
  type TempFileRegistry,
  type TempFileUrlFactory,
} from './media-files'
export { HOST_CORE_API_KEYS } from './api-capabilities'
export {
  createKeyboardHandlers,
  type KeyboardHandlerOptions,
} from './keyboard-events'
export { createScanHandlers, type ScanHandlerOptions } from './scan'
export {
  createPageIntrospectionHandlers,
  type FrameLike,
  type PageIntrospectionOptions,
} from './page-introspection'
export { createEnvHandlers, type EnvHandlerOptions } from './host-env'
export {
  createSocketHandlers,
  type SocketHandlerOptions,
} from './socket'
export {
  createRecorderHandlers,
  type RecorderHandlerOptions,
} from './recorder'
export {
  createAudioHandlers,
  type AudioElementLike,
  type AudioHandlerOptions,
} from './audio'
export {
  createDeviceHandlers,
  type DeviceHandlerOptions,
} from './device-extras'
export {
  createWorkerHandlers,
  WORKER_BOOTSTRAP,
  wrapWorkerSource,
  type WorkerHandlerOptions,
} from './workers'
export {
  createSensorHandlers,
  type GlobalEventEmitter,
  type SensorHandlerOptions,
} from './sensors'
export {
  createFileSystemHandlers,
  FILE_SYSTEM_USER_ROOT,
  type FileSystemHandlerOptions,
} from './file-system'
export {
  createPersistentStorage,
  type PersistentStorage,
  type StorageBackend,
} from './storage-area'
export {
  createNetworkHandlers,
  type NetworkHandlerOptions,
} from './network-tasks'
export { listenForRenderHostEvents } from './render-host-events'

