import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, enum: ['yarn', 'hook', 'kit', 'pattern', 'accessory'] },
  images: [String],
  stock: { type: Number, default: 0 },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  materials: [String],
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Product', productSchema)
