export function handleGlobalThisPolyfill () {
  if (typeof globalThis === 'undefined') {
    // 为小程序环境添加globalThis支持
    ;(global as any).globalThis = global
  }
}