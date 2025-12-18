import mongoose, { Schema, Document } from 'mongoose';

export interface IRequestType extends Document {
  name: string;
  nameRu: string;
  nameKz: string;
  description?: string;
  category: string;
  icon?: string;
  enabled: boolean;
  requiresApproval: boolean;
  approvalRouteId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RequestTypeSchema = new Schema<IRequestType>({
  name: {
    type: String,
    required: true,
    unique: true
  },
  nameRu: {
    type: String,
    required: true
  },
  nameKz: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  category: {
    type: String,
    required: true
  },
  icon: {
    type: String
  },
  enabled: {
    type: Boolean,
    default: true
  },
  requiresApproval: {
    type: Boolean,
    default: true
  },
  approvalRouteId: {
    type: String
  }
}, {
  timestamps: true
});

export const RequestType = mongoose.model<IRequestType>('RequestType', RequestTypeSchema);

