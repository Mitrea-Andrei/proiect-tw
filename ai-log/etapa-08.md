# AI Log - Etapa 8

**Context:** Împărțirea aplicației într-un Single Page Application (SPA) cu mai multe pagini folosind React Router și organizarea stilurilor pe componente cu CSS Modules.

**Prompturi principale și ajutor primit:**
- Am instalat `react-router-dom` și am înfășurat aplicația în `<BrowserRouter>` în `frontend/src/main.jsx`.
- Am creat componenta `Layout.jsx` cu antet, navigație prin `NavLink` (`end` pe ruta principală) și `<Outlet />` pentru randarea paginilor.
- Am împărțit aplicația în patru rute: `TaskuriPage` (`/`), `TaskDetaliuPage` (`/preparate/:id`, cu `useParams()` și tratarea cazului `404` pentru ID-uri inexistente), `DesprePage` (`/despre`) și `NotFoundPage` (`*`).
- Am redenumit `App.css` în `index.css` păstrând doar variabilele CSS și clasele globale, mutând stilurile specifice în fișiere `.module.css` lângă fiecare componentă și pagină.
- Am extras constantele de prioritate în `src/constants.js` și am adăugat atributele `data-testid` pentru navigație, link-ul din card, pagina de detaliu și pagina 404.

**Rezultat:** Navigarea între pagini se face instantaneu fără reîncărcarea documentului HTML, iar stilurile sunt izolate pe componente.