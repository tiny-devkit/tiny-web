# tiny-web

Web host adapters (`@tiny-devkit/host-web`), browser embedding SDK (`@tiny-devkit/web-sdk`), and runnable web embed example (`examples/web-embed`) for the [Tiny](https://github.com/tiny-devkit/tiny) mini-program engine.

> **Local development**: `@tiny-devkit/*` core packages are not published to public npm. Clone and bootstrap all sibling repositories via [`tiny-devkit/workspace`](https://github.com/tiny-devkit/workspace) (`pnpm bootstrap`) so workspace packages resolve locally.

## Packages

- `host` (`@tiny-devkit/host-web`): browser iframes, `MessageChannel`, `WasmBrowserHost`, `OffscreenCanvas`, browser platform handlers, and thread entries built on [`@tiny-devkit/host-kit`](https://github.com/tiny-devkit/tiny-host)
- `sdk` (`@tiny-devkit/web-sdk`): public Web embedding facade with embedded service/render thread documents and HostCore WASM
- `examples/web-embed`: minimal consumer example mounting a compiled mini-program

## Commands

```bash
pnpm build          # build @tiny-devkit/host-web and @tiny-devkit/web-sdk
pnpm test           # run Vitest suites for host-web and web-sdk
pnpm sdk:web:check  # strict-CSP browser smoke for @tiny-devkit/web-sdk/browser + static threads
pnpm example:web    # run examples/web-embed on :5188
```
