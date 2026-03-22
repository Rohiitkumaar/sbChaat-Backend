import mongoose from "mongoose";

const foodSchema = mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },

  imageUrl: {
    type: String,
  },

  price: {
    type: Number,
    required: true,
  },

  category: {
    type: String,
    enum: ["golgappe", "aalo tikki", "dahi bhalle", , "aalu chaat",],
  },

  pincode: [String],
});


export default mongoose.model("Food", foodSchema);