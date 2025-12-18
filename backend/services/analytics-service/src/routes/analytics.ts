import { Router, Request, Response } from 'express';
import axios from 'axios';
import { AuthRequest } from '../middleware/auth';

const router = Router();
const REQUEST_SERVICE_URL = process.env.REQUEST_SERVICE_URL || 'http://localhost:3003';
const APPROVAL_SERVICE_URL = process.env.APPROVAL_SERVICE_URL || 'http://localhost:3004';

// Get dashboard statistics
router.get('/dashboard', async (req: AuthRequest, res: Response) => {
  try {
    // Get all requests
    const requestsResponse = await axios.get(`${REQUEST_SERVICE_URL}/api/requests`, {
      headers: { Authorization: req.headers.authorization }
    });
    const requests = requestsResponse.data.data.requests || [];

    // Calculate statistics
    const totalRequests = requests.length;
    const pendingRequests = requests.filter((r: any) => r.status === 'pending').length;
    const approvedRequests = requests.filter((r: any) => r.status === 'approved').length;
    const rejectedRequests = requests.filter((r: any) => r.status === 'rejected').length;
    const completedRequests = requests.filter((r: any) => r.status === 'completed').length;
    const completionRate = totalRequests > 0 
      ? ((completedRequests / totalRequests) * 100).toFixed(2)
      : 0;

    // Group by department
    const departmentStats = requests.reduce((acc: any, request: any) => {
      const dept = request.category || 'Other';
      if (!acc[dept]) {
        acc[dept] = { total: 0, pending: 0, approved: 0, rejected: 0, completed: 0 };
      }
      acc[dept].total++;
      acc[dept][request.status]++;
      return acc;
    }, {});

    const departmentStatsArray = Object.entries(departmentStats).map(([department, stats]: [string, any]) => ({
      department,
      ...stats
    }));

    // Group by request type
    const requestTypeStats = requests.reduce((acc: any, request: any) => {
      if (!acc[request.type]) {
        acc[request.type] = 0;
      }
      acc[request.type]++;
      return acc;
    }, {});

    const requestTypeStatsArray = Object.entries(requestTypeStats).map(([requestType, count]: [string, any]) => ({
      requestType,
      count
    }));

    res.json({
      success: true,
      data: {
        totalRequests,
        pendingRequests,
        approvedRequests,
        rejectedRequests,
        completedRequests,
        completionRate: parseFloat(completionRate),
        departmentStats: departmentStatsArray,
        requestTypeStats: requestTypeStatsArray
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics',
      message: error.message
    });
  }
});

// Get statistics by period
router.get('/statistics', async (req: AuthRequest, res: Response) => {
  try {
    const { period = 'week' } = req.query;
    
    const requestsResponse = await axios.get(`${REQUEST_SERVICE_URL}/api/requests`, {
      headers: { Authorization: req.headers.authorization }
    });
    const requests = requestsResponse.data.data.requests || [];

    // Filter by period
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    const filteredRequests = requests.filter((r: any) => {
      const requestDate = new Date(r.createdAt);
      return requestDate >= startDate;
    });

    res.json({
      success: true,
      data: {
        period,
        total: filteredRequests.length,
        pending: filteredRequests.filter((r: any) => r.status === 'pending').length,
        approved: filteredRequests.filter((r: any) => r.status === 'approved').length,
        rejected: filteredRequests.filter((r: any) => r.status === 'rejected').length,
        completed: filteredRequests.filter((r: any) => r.status === 'completed').length
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics',
      message: error.message
    });
  }
});

// Get reports
router.get('/reports', async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate, type, status } = req.query;

    const requestsResponse = await axios.get(`${REQUEST_SERVICE_URL}/api/requests`, {
      headers: { Authorization: req.headers.authorization }
    });
    let requests = requestsResponse.data.data.requests || [];

    // Apply filters
    if (type) {
      requests = requests.filter((r: any) => r.type === type);
    }
    if (status) {
      requests = requests.filter((r: any) => r.status === status);
    }
    if (startDate) {
      requests = requests.filter((r: any) => new Date(r.createdAt) >= new Date(startDate as string));
    }
    if (endDate) {
      requests = requests.filter((r: any) => new Date(r.createdAt) <= new Date(endDate as string));
    }

    res.json({
      success: true,
      data: {
        requests,
        total: requests.length,
        filters: { type, status, startDate, endDate }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate report',
      message: error.message
    });
  }
});

export { router as analyticsRoutes };

