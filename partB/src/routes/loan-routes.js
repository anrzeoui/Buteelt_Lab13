const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Loan = require('../models/loan-model');
const Book = require('../models/book-model');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// GET /api/loans
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    // Хоцорсон зээлийн статусыг автоматаар шинэчлэх
    await Loan.updateMany(
      { status: 'active', dueDate: { $lt: new Date() } },
      { status: 'overdue' }
    );

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [loans, total] = await Promise.all([
      Loan.find(filter)
        .populate('book', 'title author')
        .populate('member', 'name email membershipId')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Loan.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: loans,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/loans — Ном зээлдүүлэх
router.post('/',
  [
    body('book').isMongoId().withMessage('Номын ID буруу'),
    body('member').isMongoId().withMessage('Гишүүний ID буруу'),
    body('dueDate').isISO8601().withMessage('Буцаах огноо буруу формат'),
  ],
  handleValidation,
  async (req, res) => {
    try {
      const { book: bookId, member: memberId, dueDate } = req.body;

      // Номын боломжит ширхэг шалгах
      const book = await Book.findById(bookId);
      if (!book) {
        return res.status(404).json({ success: false, error: 'Ном олдсонгүй' });
      }
      if (book.availableCopies <= 0) {
        return res.status(400).json({ success: false, error: 'Боломжит хувь байхгүй байна' });
      }

      // Буцаах огноо өнөөдрөөс хойно байх ёстой
      if (new Date(dueDate) <= new Date()) {
        return res.status(400).json({ success: false, error: 'Буцаах огноо өнөөдрөөс хойно байх ёстой' });
      }

      // Зээл үүсгэх + номын ширхэг хасах
      const [loan] = await Promise.all([
        Loan.create({ book: bookId, member: memberId, dueDate }),
        Book.findByIdAndUpdate(bookId, { $inc: { availableCopies: -1 } }),
      ]);

      const populatedLoan = await loan.populate([
        { path: 'book', select: 'title author' },
        { path: 'member', select: 'name email membershipId' },
      ]);

      res.status(201).json({ success: true, data: populatedLoan });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// PUT /api/loans/:id/return — Ном буцаах
router.put('/:id/return',
  param('id').isMongoId().withMessage('ID формат буруу'),
  handleValidation,
  async (req, res) => {
    try {
      const loan = await Loan.findById(req.params.id);
      if (!loan) {
        return res.status(404).json({ success: false, error: 'Зээл олдсонгүй' });
      }
      if (loan.status === 'returned') {
        return res.status(400).json({ success: false, error: 'Ном аль хэдийн буцаагдсан байна' });
      }

      // Буцаах + номын ширхэг нэмэх
      await Promise.all([
        Loan.findByIdAndUpdate(req.params.id, {
          status: 'returned',
          returnDate: new Date(),
        }),
        Book.findByIdAndUpdate(loan.book, { $inc: { availableCopies: 1 } }),
      ]);

      const updatedLoan = await Loan.findById(req.params.id)
        .populate('book', 'title author')
        .populate('member', 'name email');

      res.json({ success: true, data: updatedLoan });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

module.exports = router;
