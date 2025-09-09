const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");
const app = express();app.use(cors());app.use(express.json());// Inicializar Firebase
app.use(express.json());
const serviceAccount = require("./firebase-key.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();// Rutas
app.get("/", (req, res) => {
  res.send("Servidor corriendo Firebase");});
  // Crear documento usuario
app.post("/usuario/add", async (req, res) => {
  try {
    const { nombre, email, telefono } = req.body;    
    const docRef = await db.collection("usuarios").add({ nombre, email, telefono });    
    res.json({ id: docRef.id, message: "Usuario agregado" });  
    } 
    catch (error) {
    res.status(500).json({ error: error.message });  
    }
});// Obtener datos de los documentos
app.get("/usuario/ver", async (req, res) => {
  try {
    const items = await db.collection("usuarios").get();

    const usuarios = items.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono
      };
    });

    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
const PORT = 3000;app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));