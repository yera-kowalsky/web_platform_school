import { Router, Request, Response } from 'express';
import { ApprovalRoute } from '../models/ApprovalRoute';
import { randomUUID } from 'crypto';

const router = Router();

// Get all approval routes
router.get('/', async (req: Request, res: Response) => {
  try {
    const routes = await ApprovalRoute.find().sort({ requestTypeName: 1 });
    res.json({
      success: true,
      data: routes
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch approval routes',
      message: error.message
    });
  }
});

// Get approval route by request type ID
router.get('/:requestTypeId', async (req: Request, res: Response) => {
  try {
    const route = await ApprovalRoute.findOne({ requestTypeId: req.params.requestTypeId });
    if (!route) {
      return res.status(404).json({
        success: false,
        error: 'Approval route not found'
      });
    }

    res.json({
      success: true,
      data: route
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch approval route',
      message: error.message
    });
  }
});

// Create approval route
router.post('/', async (req: Request, res: Response) => {
  try {
    const { requestTypeId, requestTypeName, steps } = req.body;

    // Add IDs to steps if not present
    const stepsWithIds = steps.map((step: any, index: number) => ({
      ...step,
      id: step.id || randomUUID(),
      order: step.order || index + 1
    }));

    const route = new ApprovalRoute({
      requestTypeId,
      requestTypeName,
      steps: stepsWithIds
    });

    await route.save();

    res.status(201).json({
      success: true,
      data: route,
      message: 'Approval route created successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to create approval route',
      message: error.message
    });
  }
});

// Update approval route
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { steps } = req.body;

    const stepsWithIds = steps.map((step: any, index: number) => ({
      ...step,
      id: step.id || randomUUID(),
      order: step.order || index + 1
    }));

    const route = await ApprovalRoute.findByIdAndUpdate(
      req.params.id,
      { steps: stepsWithIds },
      { new: true, runValidators: true }
    );

    if (!route) {
      return res.status(404).json({
        success: false,
        error: 'Approval route not found'
      });
    }

    res.json({
      success: true,
      data: route,
      message: 'Approval route updated successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to update approval route',
      message: error.message
    });
  }
});

// Delete approval route
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const route = await ApprovalRoute.findByIdAndDelete(req.params.id);
    if (!route) {
      return res.status(404).json({
        success: false,
        error: 'Approval route not found'
      });
    }

    res.json({
      success: true,
      message: 'Approval route deleted successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete approval route',
      message: error.message
    });
  }
});

export { router as routeRoutes };

