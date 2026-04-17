const mongoose = require("mongoose");

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("La variable de entorno MONGODB_URI es obligatoria.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB conectado correctamente.");
}

module.exports = { connectDatabase };
