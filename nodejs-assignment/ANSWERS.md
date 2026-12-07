# Assignment 2: Node.js and npm — Answers

## 1. What is Node.js?
Node.js is a runtime environment that lets you run JavaScript outside the browser. It is not a programming language or a framework, even though frameworks like Express run on top of it.

## 2. What is V8 and why does Node.js use it?
V8 is Google's open-source engine (originally made for Chrome) that compiles JavaScript into machine code so it runs fast. Node.js uses it to execute JavaScript code quickly on a server or local machine.

## 3. What does "non-blocking I/O" mean?
Non-blocking I/O means waiting for things like file reads, network calls, or database queries does not block the main thread from doing other work. With an event loop and async operations, one Node.js process can handle thousands of requests without creating a new thread for each one.

## 4. Browser vs. Node.js APIs
In the browser, you have `window` and `document` (the DOM), while in Node.js you have `process` and modules like `fs` or `path`. Browser code works with the page UI, while Node.js interacts with the system, files, and servers.

## 5. Why can Node.js developers use newer JavaScript features?
In Node.js, you control the runtime version you install and run, so you can use newer JS features right away. Front-end apps often have to support users on older browsers, so developers transpile or avoid recent features.

## 6. What does `npm install` do with `package.json`?
Running `npm install` in a folder with a `package.json` reads the dependencies listed there and installs them. The downloaded packages are stored in the `node_modules` folder.

## 7. `dependencies` vs. `devDependencies`
`dependencies` are packages the app needs to run in production, while `devDependencies` are tools only needed during development (like linters or `drizzle-kit`). You add to `dependencies` with `npm install <pkg>` (or `--save-prod`) and to `devDependencies` with `npm install -D <pkg>` (or `--save-dev`).

## 8. What is an npm script?
An npm script is a shortcut command defined inside `"scripts"` in `package.json`. For example:
`"scripts": { "dev": "node --watch src/server.js" }`
and you run it with `npm run dev`.

## 9. `^1.4.2` vs. `~1.4.2`
`^1.4.2` allows minor and patch updates within `1.x.x` (anything before `2.0.0`). `~1.4.2` is stricter and only allows patch updates (`1.4.x`, before `1.5.0`).

## 10. What is `package-lock.json`?
`package-lock.json` locks the exact versions of installed packages so everyone gets the same dependency tree. You should commit `package-lock.json` to Git, and you should not commit `node_modules/`.

## 11. CommonJS vs. ESM export and import
CommonJS:
`module.exports = { greet };` and `const { greet } = require("./greet.js");`
ESM:
`export function greet() {}` and `import { greet } from "./greet.js";`

## 12. Two ways to treat a file as an ES module in Node.js
One way is adding `"type": "module"` in `package.json`. Another way is using the `.mjs` file extension.

## 13. Two differences between CommonJS and ESM (besides syntax)
CommonJS loads modules synchronously at runtime with `require()`, while ESM uses static imports/exports and supports top-level `await`. Also, CommonJS has `__dirname` and `__filename` by default, while ESM uses `import.meta.url`.

## 14. Which to use in a new project?
I would use ESM for a new project because it is the standard JavaScript module system now and works cleanly across modern Node.js and browsers. It also plays better with modern tooling.


