import { Router, Request, Response } from 'express';
import { Request as RequestModel } from '../models/Request';
import { AuthRequest } from '../middleware/auth';

const router = Router();

// Get all requests
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { status, type, page = 1, limit = 50 } = req.query;

    const query: any = {};
    
    // Filter by user if not admin
    if (req.user?.role !== 'CEO' && req.user?.role !== 'IT') {
      query.createdBy = userId;
    }

    if (status) {
      query.status = status;
    }

    if (type) {
      query.type = type;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [requests, total] = await Promise.all([
      RequestModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      RequestModel.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: {
        requests,
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch requests',
      message: error.message
    });
  }
});

// Get request by ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const request = await RequestModel.findById(req.params.id);
    if (!request) {
      return res.status(404).json({
        success: false,
        error: 'Request not found'
      });
    }

    // Check permissions
    if (req.user?.role !== 'CEO' && req.user?.role !== 'IT' && request.createdBy !== req.user?.userId) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'You do not have permission to view this request'
      });
    }

    res.json({
      success: true,
      data: request
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch request',
      message: error.message
    });
  }
});

// Create request
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const { type, typeId, details, priority, category, attachments } = req.body;

    const request = new RequestModel({
      type,
      typeId,
      date: new Date().toISOString().split('T')[0],
      details,
      priority,
      category,
      attachments,
      createdBy: userId,
      status: 'pending'
    });

    await request.save();

    // TODO: Publish event to message queue for approval workflow

    res.status(201).json({
      success: true,
      data: request,
      message: 'Request created successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to create request',
      message: error.message
    });
  }
});

// Update request
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const request = await RequestModel.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        error: 'Request not found'
      });
    }

    // Check permissions
    if (request.createdBy !== userId && req.user?.role !== 'CEO' && req.user?.role !== 'IT') {
      return res.status(403).json({
        success: false,
        error: 'Forbidden'
      });
    }

    const { details, priority } = req.body;
    if (details) request.details = { ...request.details, ...details };
    if (priority) request.priority = priority;

    await request.save();

    res.json({
      success: true,
      data: request,
      message: 'Request updated successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to update request',
      message: error.message
    });
  }
});

// Delete request
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const request = await RequestModel.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        error: 'Request not found'
      });
    }

    // Check permissions
    if (request.createdBy !== userId && req.user?.role !== 'CEO' && req.user?.role !== 'IT') {
      return res.status(403).json({
        success: false,
        error: 'Forbidden'
      });
    }

    await RequestModel.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Request deleted successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete request',
      message: error.message
    });
  }
});

export { router as requestRoutes };

