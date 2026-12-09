# GustoDelivery
O aplicație modernă pentru gestionarea comenzilor dintr-un restaurant online. Permite adăugarea preparatelor și urmărirea statusului de preparare.

## Data model
| Field | Type | Notes |
| --- | --- | --- |
| Nume preparat | text | required, max 100 chars |
| Finalizat | boolean | toggled from the list, default false |
| Categorie | fixed values | Fel principal, Desert, Băutură |
| Cumpărător | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Pizza Quattro Formaggi, active, Fel principal
2. Limonadă cu mentă, done, Băutură
3. Lava Cake cu înghețată, active, Desert

## AI usage
| Tool | Used for |
| --- | --- |
| Gemini | Generare mock-up static complet (HTML sematic + CSS modern cu CSS Grid/Flexbox) adaptat temei proprii (restaurant online) conform PDF. |

Details per stage: see the `ai-log/` folder.

## How to run
Open `index.html` in a browser. No build step, no server.

## Status
- [x] Stage 1: static mockup
- [ ] Stage 2: data logic in JavaScript

## Verificare Etapa 1
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/README.md?plain=1#L1-L25) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/README.md?plain=1#L17-L22) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/ai-log/etapa-01.md?plain=1#L1-L4) | read |
| S1-R4 | header, form (text + select), 3 cards | [index.html](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/index.html#L10-L60) | open the page |
| S1-R5 | finished card looks different | [style.css](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/style.css#L191-L202) | look at the card (.done) |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/style.css#L212-L216) | resize < 700px (@media) |
| S1-R7 | visible focus, readable dark theme | [style.css](https://github.com/Mitrea-Andrei/proiect-tw/blob/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034/style.css#L207-L210) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit history](https://github.com/Mitrea-Andrei/proiect-tw/commit/f06d3c6b1bf3a0eb86c0ed1dbef27125935b4034) | commit history |

## Stage 2: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/mockup/index.html | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/mockup/taskuri.js | read |
| S2-R3 | list, count, search, add, toggle, delete | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/mockup/taskuri.js | console output |
| S2-R4 | add rejects empty name and invalid tag | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/mockup/taskuri.js | last 2 console lines |
| S2-R5 | original array unchanged after add | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/mockup/taskuri.js | console line |
| S2-R6 | README Stage 2 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-02.md | read |
| S2-R7 | commit "Stage 2" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |

## Stage 3: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/package.json | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx | edit data, save |
| S3-R3 | data from README, not from the example | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx | compare with README |
| S3-R4 | stage 1 styles reused | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.css | look at the page |
| S3-R5 | node_modules ignored, build passes | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/.gitignore | npm run build |
| S3-R6 | README Stage 3 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-03.md | read |
| S3-R7 | commit "Stage 3" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |

## Stage 4: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | https://github.com/Mitrea-Andrei/proiect-tw/tree/main/frontend/src/components | open folder |
| S4-R2 | card receives data through props | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L3 | read |
| S4-R3 | map + key={id}, no console warnings | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskList.jsx#L10 | F12, Console |
| S4-R4 | message for empty list | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskList.jsx#L4 | set array to [] |
| S4-R5 | state changes the card look | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L5 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-04.md | read |
| S4-R7 | commit "Stage 4" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |

## Stage 5: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L16 | read |
| S5-R2 | toggling changes state and card look | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L19-L23, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L10 | click a checkbox |
| S5-R3 | delete removes the item | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L25-L27, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L21 | click Delete |
| S5-R4 | header counter derived, not in state | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L35 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L20-L26 | read |
| S5-R6 | light / dark toggle: state + data-theme on html | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L29-L33, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.css#L10-L24 | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commit/50e3d9d | commit history |



## Stage 6: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | data loaded from mock API (`json-server`) on mount | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/api.js, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskuriPage.jsx#L17-L31 | start API + app, refresh |
| S6-R2 | all `fetch` calls isolated in `api.js` with `VITE_API_URL` | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/api.js#L1-L13, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/.env.example | read |
| S6-R3 | loading state displayed while fetching | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskuriPage.jsx#L66-L70 | run with `--delay 4000`, refresh |
| S6-R4 | error message displayed when API is unreachable | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskuriPage.jsx#L71-L75 | stop API, refresh |
| S6-R5 | `db.json` with valid items and `npm run api` script | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/db.json, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/package.json | run `npm run api` |
| S6-R6 | README Stage 6 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-06.md | read |
| S6-R7 | commit "Stage 6" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |




## Stage 7: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskForm.jsx#L43-L65 | read |
| S7-R2 | empty title shows an error, nothing is sent | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskForm.jsx#L13-L18 | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskuriPage.jsx#L33-L36, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/api.js#L23-L28 | add, refresh |
| S7-R4 | toggle and delete survive refresh | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskuriPage.jsx#L38-L55 | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskForm.jsx#L28-L39 | `--delay 3000`; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/tw.json, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L6-L42 | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-07.md | read |
| S7-R8 | commit "Stage 7" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |



## Stage 8: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/Layout.jsx#L12-L21 | click links, watch Network |
| S8-R2 | click on an item opens its detail page | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx#L21-L27, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskDetaliuPage.jsx | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskDetaliuPage.jsx#L13-L45 | refresh `/preparate/1`, open `/preparate/999` |
| S8-R4 | unknown URL shows the app 404 page | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/App.jsx#L14, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/NotFoundPage.jsx | open `/ceva` |
| S8-R5 | each component has its .module.css; index.css only shared styles | https://github.com/Mitrea-Andrei/proiect-tw/tree/main/frontend/src/components, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/index.css | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/Layout.jsx, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/components/TaskCard.jsx, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskDetaliuPage.jsx, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/NotFoundPage.jsx | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-08.md | read |
| S8-R8 | commit "Stage 8" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |





## Stage 9: own backend

`json-server` is gone. The API is an Express server in `backend/`, with REST routes, server-side validation and CORS. Data is still kept in memory and resets on restart.

## How to run

```bash
cd backend && npm install && npm run dev   # terminal 1, port 3001
cd frontend && npm install && npm run dev  # terminal 2, port 5173

## Stage 9: own backend with Express

Custom Node.js and Express API replacing `json-server`, exposing `GET /health` and full CRUD routes for `/preparate` with server-side validation, proper HTTP status codes (`200`, `201`, `204`, `400`, `404`), and CORS configured via environment variables.

## Stage 9: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | Express server with `/health` endpoint | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/app.js | `curl http://localhost:3001/health` |
| S9-R2 | CRUD endpoints for `/preparate` (`GET`, `POST`, `PATCH`, `DELETE`) | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js | test each route |
| S9-R3 | server-side validation (`400` on invalid input, `404` on missing id) | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/validation.js | send invalid payload / unknown id |
| S9-R4 | port and CORS configured via `.env` / `.env.example` | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/.env.example | read |
| S9-R5 | frontend `api.js` connected to the Express backend | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/api.js | open app in browser |
| S9-R6 | README Stage 9 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-9.md | read |
| S9-R7 | commit for Stage 9 pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |





## Stage 10: MariaDB, full CRUD and 3D Lounge UI

MariaDB runs in Docker. Data lives in three tables (`users`, `categorii`, `preparate`), with foreign keys, parameterized queries and a `LEFT JOIN` that brings the category name with every dish. Editing is done on the detail page, and the interface features a 3D lounge theme with interactive perspective tilt cards and ambient gold lighting.

```bash
cp .env.example .env
docker compose up -d

## Stage 10: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/database/schema.sql | read |
| S10-R2 | data survives server and container restart | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/docker-compose.yml | restart, refresh |
| S10-R3 | list shows the category name via JOIN | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js#L10-L15 | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/pages/TaskDetaliuPage.jsx | try each |
| S10-R5 | no SQL built from client values | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/.gitignore, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/.env.example | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/docker-compose.yml | run both |
| S10-R8 | README Stage 10 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-10.md | read |
| S10-R9 | commit "etapa 10+stilizare site" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |




## Stage 11: authentication

Register and login with hashed passwords and JWT. Every dish belongs to a user, and the user id always comes from the token, never from the request body. Demo accounts: `ana@restaurant.local` and `bogdan@restaurant.local`, password `parola123`.

## Status

- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose


## Stage 11: checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/auth.js#L26-L52 | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/auth.js#L55-L69 | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/app.js#L18, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/middleware/auth.js | curl without header |
| S11-R4 | two users see different lists | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js#L45-L51 | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js#L30-L42 | request Ana's id with Bogdan's token |
| S11-R6 | user_id comes only from req.user.id | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/backend/src/routes/preparate.js | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/frontend/src/auth/AuthContext.jsx#L15-L24 | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | https://github.com/Mitrea-Andrei/proiect-tw/blob/main/README.md, https://github.com/Mitrea-Andrei/proiect-tw/blob/main/ai-log/etapa-11.md | read |
| S11-R9 | commit "Stage 11: authentication with JWT" pushed | https://github.com/Mitrea-Andrei/proiect-tw/commits/main | commit history |