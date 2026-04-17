const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const express = require("express");
const cors = require("cors");

const { connectDatabase } = require("./config/database");
const Workout = require("./models/Workout");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "API de Entrenamiento Elite activa."
  });
});

app.post("/workouts", async (req, res) => {
  try {
    const { id, type, value, unit, durationMinutes, date, timestamp } = req.body;

    if (!id || !type || value === undefined || value === null) {
      return res.status(400).json({
        error: "Los campos id, type y value son obligatorios."
      });
    }

    const payload = {
      id,
      type,
      value,
      unit: unit || "km",
      durationMinutes: durationMinutes ?? 0,
      date: date || "",
      timestamp: timestamp ?? Date.now()
    };

    const workout = await Workout.findOneAndUpdate(
      { id },
      payload,
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).json(workout);
  } catch (error) {
    console.error("Error al guardar el entrenamiento:", error);
    return res.status(500).json({
      error: "No fue posible guardar el entrenamiento."
    });
  }
});

app.get("/workouts", async (_req, res) => {
  try {
    const workouts = await Workout.find().sort({ timestamp: -1 });
    return res.status(200).json(workouts);
  } catch (error) {
    console.error("Error al obtener los entrenamientos:", error);
    return res.status(500).json({
      error: "No fue posible obtener los entrenamientos."
    });
  }
});

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () => {
      console.log(`Servidor escuchando en el puerto ${port}.`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  }
}

startServer();
