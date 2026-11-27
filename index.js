import "dotenv/config";
import express from "express";
import cors from "cors";

// Importar las rutas
import productsRoutes from "./src/routes/products.router.js";
import authRoutes from "./src/routes/auth.router.js";

// Crear una aplicación de Express
const app = express();

// Configurar middlewares
app.use(cors()); // Permite solicitudes desde otros orígenes (frontend)
app.use(express.json()); // Permite interpretar datos en formato JSON en el body

// Ruta de prueba
app.get("/prueba", (req, res) => {
  res.json("La ruta de prueba funciona correctamente");
});

// Registrar rutas principales
app.use("/api/products", productsRoutes);
app.use("/api/auth", authRoutes);

// Middleware para rutas no encontradas (404)
// Debe ir siempre después de todas las rutas definidas
app.use((req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada",
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
