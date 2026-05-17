const objectRecognitionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    imageUrl: { type: String, required: true },
    detectedObjects: { type: String, default: null },
    flashcardGenerated: { type: Boolean, default: false },
    timestamp: { type: Date, default: Date.now },
  });
  
  module.exports = mongoose.model("ObjectRecognition", objectRecognitionSchema);
  