import { Router, Request, Response } from 'express';
import { RequestType } from '../models/RequestType';

const router = Router();

// Get all request types
router.get('/', async (req: Request, res: Response) => {
  try {
    const requestTypes = await RequestType.find({ enabled: true }).sort({ name: 1 });
    res.json({
      success: true,
      data: requestTypes
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch request types',
      message: error.message
    });
  }
});

// Get request type by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const requestType = await RequestType.findById(req.params.id);
    if (!requestType) {
      return res.status(404).json({
        success: false,
        error: 'Request type not found'
      });
    }

    res.json({
      success: true,
      data: requestType
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch request type',
      message: error.message
    });
  }
});

// Create request type (admin only)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, nameRu, nameKz, description, category, icon, requiresApproval, approvalRouteId } = req.body;

    const requestType = new RequestType({
      name,
      nameRu,
      nameKz,
      description,
      category,
      icon,
      requiresApproval,
      approvalRouteId
    });

    await requestType.save();

    res.status(201).json({
      success: true,
      data: requestType,
      message: 'Request type created successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to create request type',
      message: error.message
    });
  }
});

// Update request type (admin only)
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const requestType = await RequestType.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!requestType) {
      return res.status(404).json({
        success: false,
        error: 'Request type not found'
      });
    }

    res.json({
      success: true,
      data: requestType,
      message: 'Request type updated successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to update request type',
      message: error.message
    });
  }
});

// Delete request type (admin only)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const requestType = await RequestType.findByIdAndDelete(req.params.id);
    if (!requestType) {
      return res.status(404).json({
        success: false,
        error: 'Request type not found'
      });
    }

    res.json({
      success: true,
      message: 'Request type deleted successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete request type',
      message: error.message
    });
  }
});

export { router as requestTypeRoutes };

