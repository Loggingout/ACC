// routes.js — public submission, admin-only list/status updates
const { Router } = require('express');
const { z } = require('zod');
const controller = require('./controller');
const validate = require('../../middleware/validate');
const { requireAuth, requireAdmin } = require('../../middleware/auth');

const requestSchema = z.object({
  businessName: z.string().min(1).max(200),
  businessEmail: z.string().email(),
  name: z.string().min(1).max(200),
  phoneNumber: z.string().min(1).max(30),
  location: z.string().min(1).max(300),
  description: z.string().min(1).max(2000),
  eventDate: z.string().date(),
  eventTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  hoursNeeded: z.number().min(2).max(168),
  packageName: z.string().max(100).optional(),
  addOns: z.array(z.object({
    name: z.string().min(1).max(200),
    price: z.string().max(20),
  })).max(20).optional(),
  totalPrice: z.number().min(0).max(100000).optional(),
});

const statusSchema = z.object({
  status: z.enum(['new', 'contacted', 'confirmed', 'declined']),
  declineReason: z.string().trim().min(1).max(1000).optional(),
}).refine((data) => data.status !== 'declined' || Boolean(data.declineReason), {
  message: 'A reason is required to decline a request',
  path: ['declineReason'],
});

const router = Router();

router.post('/', validate(requestSchema), controller.createRequest);
router.get('/', requireAuth, requireAdmin, controller.getRequests);
router.patch('/:id/status', requireAuth, requireAdmin, validate(statusSchema), controller.updateStatus);
router.delete('/:id', requireAuth, requireAdmin, controller.deleteRequest);

module.exports = router;
