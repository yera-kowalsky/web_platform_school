import mongoose, { Schema, Document } from 'mongoose';
import { ApprovalAction } from '../../../packages/shared-types/src';

export interface IApprovalHistory extends Document {
  requestId: string;
  steps: ApprovalStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApprovalStep {
  id: string;
  timestamp: string;
  action: ApprovalAction;
  performedBy?: string;
  performedById?: string;
  position?: string;
  comment?: string;
  attachments?: string[];
}

const ApprovalStepSchema = new Schema({
  id: {
    type: String,
    required: true
  },
  timestamp: {
    type: String,
    required: true
  },
  action: {
    type: String,
    enum: ['submitted', 'received', 'approved', 'rejected', 'completed', 'send_back'],
    required: true
  },
  performedBy: {
    type: String
  },
  performedById: {
    type: String
  },
  position: {
    type: String
  },
  comment: {
    type: String
  },
  attachments: [{
    type: String
  }]
}, { _id: false });

const ApprovalHistorySchema = new Schema<IApprovalHistory>({
  requestId: {
    type: String,
    required: true,
    unique: true
  },
  steps: [ApprovalStepSchema]
}, {
  timestamps: true
});

ApprovalHistorySchema.index({ requestId: 1 });

export const ApprovalHistory = mongoose.model<IApprovalHistory>('ApprovalHistory', ApprovalHistorySchema);

