import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/getapet";

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("Conectado ao MongoDB com sucesso!");
  } catch (err) {
    console.error("Erro ao conectar ao MongoDB:", err.message);
    process.exit(1);
  }
}

connectDB();

mongoose.connection.on("error", (err) => {
  console.error("Erro na conexão durante a execução:", err);
});
