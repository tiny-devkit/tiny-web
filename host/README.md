# @tiny-devkit/host-web

Browser platform host adapter for Tiny. It provides the browser-specific
platform glue (`WasmBrowserHost`, iframes, `MessageChannel`, `OffscreenCanvas`,
and browser API handlers) on top of the shared host composition layer
[`@tiny-devkit/host-kit`](https://github.com/tiny-devkit/tiny-host) (ADR-0038).

## Responsibilities

- Browser iframe and `MessageChannel` transport (`runtime-port`, `message-port-transport`)
- Thin browser service/render thread entries (`service-entry`, `render-entry`) delegating standard runtime/WebView assembly to `@tiny-devkit/host-kit/service` and `@tiny-devkit/host-kit/webview`
- Rust HostCore WASM adapter (`WasmBrowserHost`) with 1-slot blank frame prewarm pool and Transferable zero-copy `TSNO` relay
- `OffscreenCanvas` handoff and legacy canvas relay (`canvas-bridge`, `canvas-relay`)
- Browser-specific platform API handler factories (`media-files`, `file-system`, `audio`, `recorder`, `network-tasks`, `socket`, `sensors`, `workers`, `scan`, `device-extras`, `storage-area`, `keyboard-events`, `host-env`)

The DOM `TreeRenderer` (`@tiny-devkit/renderer-webview`) and built-in Web
components (`@tiny-devkit/components-web`) live in `tiny-devkit/tiny` and are
composed once in `@tiny-devkit/host-kit/webview`. Native mobile hosts (`tiny-ios`,
`tiny-android`) consume `@tiny-devkit/host-native` from `tiny-devkit/tiny-host`
rather than depending on `@tiny-devkit/host-web`.

## Public entrypoints

```ts
import {
  WasmBrowserHost,
  bootServiceEntry,
  bootRenderEntry,
  createGlassRenderEntry,
  createGlassRenderTree,
} from '@tiny-devkit/host-web'
```

`bootServiceEntry` delegates to `bootHostService` (`@tiny-devkit/host-kit/service`);
`bootRenderEntry` delegates to `createWebViewRenderEntry` and `bootHostWebView`
(`@tiny-devkit/host-kit/webview`). `createGlassRenderEntry` and
`createGlassRenderTree` are re-exported from `@tiny-devkit/host-kit/webview`
with `@tiny-devkit/components-web` pre-wired.

## glass-easel

Host code imports glass-easel exclusively through `@tiny-devkit/runtime/glass-easel`,
never `glass-easel` directly. `@tiny-devkit/runtime` is the sole owner of the
`glass-easel` dependency, so this package does not declare `glass-easel` in its
own dependencies or peerDependencies.
