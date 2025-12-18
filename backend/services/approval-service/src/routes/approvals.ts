import { Router, Request, Response } from 'express';
import { ApprovalHistory } from '../models/ApprovalHistory';
import { ApprovalRoute } from '../models/ApprovalRoute';
import { AuthRequest } from '../middleware/auth';
import axios from 'axios';
import { randomUUID } from 'crypto';

const router = Router();
const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005';
const REQUEST_SERVICE_URL = process.env.REQUEST_SERVICE_URL || 'http://localhost:3003';

// Approve request
router.post('/:requestId/approve', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { requestId } = req.params;
    const { comment, attachments } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    // Get request details
    const requestResponse = await axios.get(`${REQUEST_SERVICE_URL}/api/requests/${requestId}`, {
      headers: { Authorization: req.headers.authorization }
    });
    const request = requestResponse.data.data;

    // Get approval route
    const route = await ApprovalRoute.findOne({ requestTypeId: request.typeId });
    if (!route) {
      return res.status(404).json({
        success: false,
        error: 'Approval route not found'
      });
    }

    // Get or create approval history
    let history = await ApprovalHistory.findOne({ requestId });
    if (!history) {
      history = new ApprovalHistory({
        requestId,
        steps: []
      });
    }

    // Add approval step
    const approvalStep = {
      id: randomUUID(),
      timestamp: new Date().toISOString(),
      action: 'approved' as const,
      performedBy: req.user?.email || '',
      performedById: userId,
      position: req.user?.role || '',
      comment,
      attachments
    };

    history.steps.push(approvalStep);

    // Check if there's a next approver
    const currentStepIndex = route.steps.findIndex(step => step.position === req.user?.role);
    const nextStep = route.steps[currentStepIndex + 1];

    let newStatus = 'pending';
    if (!nextStep) {
      newStatus = 'completed';
    } else {
      // Add received step for next approver
      history.steps.push({
        id: randomUUID(),
        timestamp: new Date().toISOString(),
        action: 'received' as const,
        performedBy: nextStep.position,
        position: nextStep.position
      });
    }

    await history.save();

    // Update request status
    await axios.put(`${REQUEST_SERVICE_URL}/api/requests/${requestId}`, {
      status: newStatus,
      approver: nextStep?.position
    }, {
      headers: { Authorization: req.headers.authorization }
    });

    // Create notification
    await axios.post(`${NOTIFICATION_SERVICE_URL}/api/notifications`, {
      userId: request.createdBy,
      type: newStatus === 'completed' ? 'approved' : 'pending',
      title: `Заявка "${request.type}" ${newStatus === 'completed' ? 'одобрена' : 'передана далее'}`,
      description: newStatus === 'completed' 
        ? `${req.user?.role} одобрил вашу заявку`
        : `Заявка передана: ${nextStep?.position}`,
      requestId
    });

    res.json({
      success: true,
      data: history,
      message: 'Request approved successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to approve request',
      message: error.message
    });
  }
});

// Reject request
router.post('/:requestId/reject', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { requestId } = req.params;
    const { comment } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const requestResponse = await axios.get(`${REQUEST_SERVICE_URL}/api/requests/${requestId}`, {
      headers: { Authorization: req.headers.authorization }
    });
    const request = requestResponse.data.data;

    let history = await ApprovalHistory.findOne({ requestId });
    if (!history) {
      history = new ApprovalHistory({
        requestId,
        steps: []
      });
    }

    history.steps.push({
      id: randomUUID(),
      timestamp: new Date().toISOString(),
      action: 'rejected' as const,
      performedBy: req.user?.email || '',
      performedById: userId,
      position: req.user?.role || '',
      comment
    });

    await history.save();

    await axios.put(`${REQUEST_SERVICE_URL}/api/requests/${requestId}`, {
      status: 'rejected'
    }, {
      headers: { Authorization: req.headers.authorization }
    });

    await axios.post(`${NOTIFICATION_SERVICE_URL}/api/notifications`, {
      userId: request.createdBy,
      type: 'rejected',
      title: `Заявка "${request.type}" отклонена`,
      description: `${req.user?.role} отклонил вашу заявку`,
      requestId
    });

    res.json({
      success: true,
      data: history,
      message: 'Request rejected'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to reject request',
      message: error.message
    });
  }
});

// Get approval history
router.get('/:requestId/history', async (req: AuthRequest, res: Response) => {
  try {
    const { requestId } = req.params;
    const history = await ApprovalHistory.findOne({ requestId });

    if (!history) {
      return res.status(404).json({
        success: false,
        error: 'Approval history not found'
      });
    }

    res.json({
      success: true,
      data: history
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch approval history',
      message: error.message
    });
  }
});

export { router as approvalRoutes };

