# Lab 6 — Answers

## Question 1
`bcrypt` embeds the randomly generated salt (and cost factor) directly inside the resulting hash string (`a`), so `bcrypt.compare` extracts that salt from `a` to hash the candidate password and compare them.

## Question 2
Without `await`, `bcrypt.compare(...)` returns a `Promise` object instead of a boolean (`true`/`false`). In JavaScript, any `Promise` object is truthy, so `!valid` evaluates to `false` and logs the user in even with a wrong password.

## Question 3
Returning the exact same `401` message for an unknown email and a wrong password prevents account enumeration (an attacker cannot tell whether a given email address exists in the system).

## Question 4
`Set-Cookie` includes attributes such as `Path`, `Expires`/`Max-Age`, `HttpOnly`, and `SameSite=Lax`.
- `HttpOnly` blocks client-side JavaScript (`document.cookie`) from reading the cookie, mitigating token theft via XSS.
- `SameSite=Lax` prevents the browser from sending the cookie automatically on cross-site subrequests/POSTs, mitigating CSRF attacks.

## Question 5
Saving `server.js` triggers `--watch`, restarting the Node process and wiping the in-memory session store, so `/api/auth/me` returns `401` even with a valid cookie in the jar. In production, store sessions in a persistent store (such as Redis or a database) rather than default in-memory storage.

## Question 6
`ownerId` comes from `req.user.id` (the authenticated session user on the server), never from `req.body`. The line `ownerId: req.user.id` overwrites/ignores any `ownerId` sent in `fake-event.json`, defeating the spoof.

## Question 7
`requireAuth` must come before `requireRole("admin")`. `requireRole` reads `req.user.role`, which is populated by `requireAuth`; swapping them leaves `req.user` undefined and crashes or fails improperly before authentication runs.

## Question 8
`requireRole` only checks whether the user has a static role (`admin`), whereas deleting an event also allows a regular `student` if they own that specific event (`event.ownerId === req.user.id`). Ownership depends on the resource instance, not just the role.

## Question 9
CORS specifications forbid combining `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true` because a wildcard origin would allow any website to make credentialed cross-origin requests on behalf of an authenticated user.

## Question 10
Because the browser talks only to `http://localhost:5173` and Vite proxies `/api` to `http://localhost:3000`, all requests from the browser are same-origin (`localhost:5173`), where `fetch` includes cookies automatically without cross-origin CORS headers.

## Question 11
Both return `403`. Hiding UI elements in React only changes what is rendered in the DOM; a user can still send requests from DevTools/Console or `curl`. Real security requires enforcement on the server (`requireAuth`, ownership check, and `requireRole`).