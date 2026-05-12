const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Member = require('../models/member-model');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const memberValidation = [
  body('name').trim().notEmpty().withMessage('Нэр заавал оруулна'),
  body('email').isEmail().normalizeEmail().withMessage('И-мэйл формат буруу'),
  body('phone').optional().matches(/^[\d+\-\s()]{8,15}$/).withMessage('Утасны дугаар буруу'),
];

// GET /api/members
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [members, total] = await Promise.all([
      Member.find(filter).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 }),
      Member.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: members,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/members/:id
router.get('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  handleValidation,
  async (req, res) => {
    try {
      const member = await Member.findById(req.params.id);
      if (!member) {
        return res.status(404).json({ success: false, error: 'Гишүүн олдсонгүй' });
      }
      res.json({ success: true, data: member });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// POST /api/members
router.post('/', memberValidation, handleValidation, async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json({ success: true, data: member });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, error: 'И-мэйл давхардсан байна' });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/members/:id
router.put('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  memberValidation,
  handleValidation,
  async (req, res) => {
    try {
      const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!member) {
        return res.status(404).json({ success: false, error: 'Гишүүн олдсонгүй' });
      }
      res.json({ success: true, data: member });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// DELETE /api/members/:id
router.delete('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  handleValidation,
  async (req, res) => {
    try {
      const Loan = require('../models/loan-model');
      const activeLoans = await Loan.countDocuments({ member: req.params.id, status: 'active' });
      if (activeLoans > 0) {
        return res.status(400).json({
          success: false,
          error: 'Идэвхтэй зээлтэй гишүүнийг устгаж болохгүй',
        });
      }
      const member = await Member.findByIdAndDelete(req.params.id);
      if (!member) {
        return res.status(404).json({ success: false, error: 'Гишүүн олдсонгүй' });
      }
      res.json({ success: true, data: { message: 'Гишүүн амжилттай устгагдлаа' } });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

module.exports = router;
