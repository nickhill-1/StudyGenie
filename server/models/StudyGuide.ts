import mongoose, { Schema, Document } from 'mongoose';
import { StudyGuide } from '@shared/schema';

export interface IStudyGuide extends Omit<StudyGuide, 'id'>, Document {
  _id: string;
}

const StudyGuideSchema = new Schema({
  title: { type: String, required: true },
  topic: { type: String, required: true },
  duration: { type: String, required: true },
  difficulty: { type: String, required: true },
  includeQuizzes: { type: Boolean, default: false },
  includeFlashcards: { type: Boolean, default: false },
  includeTimeline: { type: Boolean, default: false },
  includeSummary: { type: Boolean, default: false },
  content: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const StudyGuideModel = mongoose.model<IStudyGuide>('StudyGuide', StudyGuideSchema);