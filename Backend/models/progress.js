const progressSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    flashcardId: { type: mongoose.Schema.Types.ObjectId, ref: "Flashcard", required: true },
    reviewCount: { type: Number, default: 0 },
    lastReviewed: { type: Date, default: null },
    successRate: { type: Number, default: 0 },
  });
  
  module.exports = mongoose.model("Progress", progressSchema);
  