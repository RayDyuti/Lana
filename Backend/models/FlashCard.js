const flashcardSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    word: { type: String, required: true },
    translation: { type: String, default: null },
    exampleSentence: { type: String, default: null },
    imageReference: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
    lastReviewed: { type: Date, default: null },
    proficiencyLevel: { type: String, default: null },
  });
  
module.exports = mongoose.model("Flashcard", flashcardSchema);
  