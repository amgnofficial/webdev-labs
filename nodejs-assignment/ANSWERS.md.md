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


git add ANSWERS.md
git commit -m "Add ANSWERS.md for Node.js and npm assignment"
git branch -M main
git remote add origin https://github.com/<TON-USER>/nodejs-assignment.git
git push -u origin main
```[cite: 6]

---

# 2. Assignment Tic-Tac-Toe (`tic-tac-toe-assignment`)

### Étape 1 — Créer le projet Vite React et installer les dépendances
```bash
cd ~/OneDrive/Desktop/DAUST
npm create vite@latest tic-tac-toe-assignment -- --template react
cd tic-tac-toe-assignment
npm install
rm -f src/App.css
rm -rf src/assets
```

### Étape 2 — Fichier `src/index.css`
```css
* {
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
  margin: 20px;
  padding: 0;
}

h1 {
  margin-top: 0;
  font-size: 22px;
}

h2 {
  margin-top: 0;
  font-size: 20px;
}

h3 {
  margin-top: 0;
  font-size: 18px;
}

h4 {
  margin-top: 0;
  font-size: 16px;
}

h5 {
  margin-top: 0;
  font-size: 14px;
}

h6 {
  margin-top: 0;
  font-size: 12px;
}

code {
  font-size: 1.2em;
}

ul {
  padding-inline-start: 20px;
}

* {
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
  margin: 20px;
  padding: 0;
}

.square {
  background: #fff;
  border: 1px solid #999;
  float: left;
  font-size: 24px;
  font-weight: bold;
  line-height: 34px;
  height: 34px;
  margin-right: -1px;
  margin-top: -1px;
  padding: 0;
  text-align: center;
  width: 34px;
}

.board-row:after {
  clear: both;
  content: '';
  display: table;
}

.status {
  margin-bottom: 10px;
}

.game {
  display: flex;
  flex-direction: row;
}

.game-info {
  margin-left: 20px;
}
```[cite: 7]

### Étape 3 — Fichier `src/App.jsx` (version complète finale avec `Square`, `Board`, `Game` et `calculateWinner`)
```jsx
import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
```[cite: 7]

### Étape 4 — Capture d'écran + `README.md` + Push GitHub
1. Lance `npm run dev`, joue une partie jusqu'à `Winner: X` (ou `O`), fais une capture d'écran (ex. `screenshot.png` à la racine de `tic-tac-toe-assignment/`) et inclus-la dans `README.md`[cite: 7] :
```markdown
# Tic-Tac-Toe Assignment

![Won game screenshot](./screenshot.png)