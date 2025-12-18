import mongoose, { Schema, Document } from 'mongoose';
import { RequestStatus, RequestPriority } from '../../../packages/shared-types/src';

export interface IRequest extends Document {
  type: string;
  typeId: string;
  date: string;
  status: RequestStatus;
  priority?: RequestPriority;
  category?: string;
  details: Record<string, any>;
  createdBy: string;
  approver?: string;
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const RequestSchema = new Schema<IRequest>({
  type: {
    type: String,
    required: true
  },
  typeId: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent']
  },
  category: {
    type: String
  },
  details: {
    type: Schema.Types.Mixed,
    required: true
  },
  createdBy: {
    type: String,
    required: true
  },
  approver: {
    type: String
  },
  attachments: [{
    type: String
  }]
}, {
  timestamps: true
});

RequestSchema.index({ createdBy: 1, status: 1 });
RequestSchema.index({ type: 1, status: 1 });
RequestSchema.index({ createdAt: -1 });

export const Request = mongoose.model<IRequest>('Request', RequestSchema);

