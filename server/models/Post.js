import mongoose from 'mongoose'

const postSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  caption: String,
  images: [String],
  hashtags: [String],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  patternLink: String,
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Post', postSchema)
