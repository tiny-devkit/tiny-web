# tiny-web

Web host adapters (`@tiny-devkit/host-web`), browser embedding SDK (`@tiny-devkit/web-sdk`), and runnable web embed example (`examples/web-embed`) for the [Tiny](https://github.com/tiny-devkit/tiny) mini-program engine.

## Packages

- `hosts/web` (`@tiny-devkit/host-web`): iframes, MessageChannel, DOM canvas, DOM render tree, and WebView thread entries
- `sdks/web` (`@tiny-devkit/web-sdk`): public Web embedding facade with embedded service/render thread documents and HostCore WASM
- `examples/web-embed`: minimal consumer example mounting a compiled mini-program

## Commands

```bash
pnpm build          # build @tiny-devkit/host-web and @tiny-devkit/web-sdk
pnpm test           # run Vitest suites for host-web and web-sdk
pnpm sdk:web:check  # strict-CSP browser smoke for @tiny-devkit/web-sdk/browser + static threads
pnpm example:web    # run examples/web-embed on :5188
```
