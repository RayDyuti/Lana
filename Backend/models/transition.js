const translationSchema = new mongoose.Schema({
    sourceWord: { type: String, required: true },
    translatedWord: { type: String, required: true },
    sourceLanguage: { type: String, required: true },
    targetLanguage: { type: String, required: true },
    translationTimestamp: { type: Date, default: Date.now },
  });
  
  module.exports = mongoose.model("Translation", translationSchema);
  