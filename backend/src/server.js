import "dotenv/config";
import app from "./app.js";
import { verificaConexiunea } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Fără secret, token-urile ar putea fi falsificate: serverul refuză să pornească
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET lipsește sau e prea scurt (minimum 32 de caractere).");
  process.exit(1);
}

try {
  await verificaConexiunea();
  console.log("Conectat la MariaDB");
  app.listen(PORT, () => {
    console.log(`API pornit pe http://localhost:${PORT}`);
  });
} catch (err) {
  console.error("Nu mă pot conecta la baza de date:", err.message);
  process.exit(1);
}