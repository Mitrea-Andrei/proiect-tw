# AI Log - Etapa 11: Autentificare (JWT)

**Context:** Adăugarea sistemului de înregistrare și autentificare cu parole hash-uite (`bcrypt`), emiterea și validarea token-urilor JWT pe server și aplicarea regulii de proprietate pe fiecare interogare SQL, astfel încât fiecare utilizator să își gestioneze exclusiv propriile preparate.

**Prompturi principale și ajutor primit:**
- **Securizare parole și JWT:** Am instalat `bcryptjs` și `jsonwebtoken`, am adăugat validarea lungimii `JWT_SECRET` (minimum 32 de caractere) la pornirea `server.js` și am actualizat `database/schema.sql` cu doi utilizatori demo (`ana@restaurant.local` și `bogdan@restaurant.local`) cu parole salvate ca hash bcrypt.
- **Middleware și rute de autentificare:** Am implementat `requireAuth` în `backend/src/middleware/auth.js` și rutele `POST /auth/register`, `POST /auth/login` și `GET /auth/me` în `backend/src/routes/auth.js`, returnând mesaje uniforme la eșecul autentificării (`401`) și tratând emailurile duplicate (`409`).
- **Regula de proprietate:** Am eliminat `DEMO_USER_ID` din `backend/src/routes/preparate.js` și am filtrat toate interogările (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) exclusiv după `req.user.id` extras din token.
- **Frontend React:** Am extins `api.js` pentru salvarea și trimiterea automată a antetului `Authorization: Bearer <token>`, am creat `AuthContext.jsx` și `ProtectedRoute.jsx` și am construit paginile `LoginPage.jsx` și `RegisterPage.jsx` integrate în tema 3D *Lord Lounge*.

**Rezultat:** Rutele sunt protejate pe server, parolele sunt stocate exclusiv ca hash-uri bcrypt, iar doi utilizatori autentificați văd liste de preparate complet separate.