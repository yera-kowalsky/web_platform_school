import mongoose, { Schema, Document } from 'mongoose';

export interface IApprovalRoute extends Document {
  requestTypeId: string;
  requestTypeName: string;
  steps: ApprovalRouteStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApprovalRouteStep {
  id: string;
  position: string;
  order: number;
  required: boolean;
  actions?: string[];
}

const ApprovalRouteStepSchema = new Schema({
  id: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  order: {
    type: Number,
    required: true
  },
  required: {
    type: Boolean,
    default: true
  },
  actions: [{
    type: String
  }]
}, { _id: false });

const ApprovalRouteSchema = new Schema<IApprovalRoute>({
  requestTypeId: {
    type: String,
    required: true,
    unique: true
  },
  requestTypeName: {
    type: String,
    required: true
  },
  steps: [ApprovalRouteStepSchema]
}, {
  timestamps: true
});

ApprovalRouteSchema.index({ requestTypeId: 1 });

export const ApprovalRoute = mongoose.model<IApprovalRoute>('ApprovalRoute', ApprovalRouteSchema);

