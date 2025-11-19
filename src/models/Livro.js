import mongoose from "mongoose";
import autopopulate from "mongoose-autopopulate";

const livroSchema = new mongoose.Schema({
  id: { type: String },
  titulo: {
    type: String,
    required: [true, "O título do livro é obrigatório"],
  },
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "autores",
    required: [true, "O autor(a) é obrigatório"],
    autopopulate: { select: "nome" },
  },
  editora: {
    type: String,
    required: [true, "a editora é obrigatória"],
    // enum: {
    //   values: ["Casa do código", "Alura"],
    //   message: "A editora fornecida {VALUE} não é um valor permitido",        Para deixar so os dois como editora , mas não vou colcar pq quero adiconar varias diferentes
    // },
  },
  numeroPaginas: {
    type: Number,
    validate: {
      validator: (valor) => {
        return valor >= 10 && valor <= 5000;
      },
      message:
        "O Número de páginas deve estar entre 10 e 5000. Valor fornecido: {VALUE}",
    },
  },
});

livroSchema.plugin(autopopulate);
const livros = mongoose.model("livros", livroSchema);

export default livros;
