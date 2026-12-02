# Vitest node:process spy regression

Run with Node.js 24.18.0:

```sh
npm ci
npm test
```

Vitest 5.1.1 fails during collection with
`TypeError: Reflect.ownKeys called on non-object`. The same test passes on
Vitest 5.1.0.
