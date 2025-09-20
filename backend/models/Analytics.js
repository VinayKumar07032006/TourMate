import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tripsCount: { type: Number, default: 0 },
  lastDestination: { type: String },
}, { timestamps: true });

export default mongoose.model('Analytics', analyticsSchema);
