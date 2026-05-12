const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const Book = require('../models/book-model');

const router = express.Router();

// Validation middleware
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const bookValidation = [
  body('title').trim().notEmpty().withMessage('Номын нэр заавал оруулна'),
  body('author').trim().notEmpty().withMessage('Зохиогчийн нэр заавал оруулна'),
  body('totalCopies').optional().isInt({ min: 1 }).withMessage('Ширхэг 1-ээс их байна'),
  body('publishedYear').optional().isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage('Хэвлэгдсэн он буруу'),
];

// GET /api/books — Бүх ном (хайлт дэмжинэ)
router.get('/', async (req, res) => {
  try {
    const { search, genre, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }
    if (genre) {
      filter.genre = genre;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [books, total] = await Promise.all([
      Book.find(filter).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 }),
      Book.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: books,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/books/:id — Нэг ном
router.get('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  handleValidation,
  async (req, res) => {
    try {
      const book = await Book.findById(req.params.id);
      if (!book) {
        return res.status(404).json({ success: false, error: 'Ном олдсонгүй' });
      }
      res.json({ success: true, data: book });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// POST /api/books — Ном нэмэх
router.post('/', bookValidation, handleValidation, async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, error: 'ISBN давхардсан байна' });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/books/:id — Ном засах
router.put('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  bookValidation,
  handleValidation,
  async (req, res) => {
    try {
      const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!book) {
        return res.status(404).json({ success: false, error: 'Ном олдсонгүй' });
      }
      res.json({ success: true, data: book });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// DELETE /api/books/:id — Ном устгах
router.delete('/:id',
  param('id').isMongoId().withMessage('ID формат буруу'),
  handleValidation,
  async (req, res) => {
    try {
      const book = await Book.findById(req.params.id);
      if (!book) {
        return res.status(404).json({ success: false, error: 'Ном олдсонгүй' });
      }
      if (book.availableCopies < book.totalCopies) {
        return res.status(400).json({
          success: false,
          error: 'Зээлгэлсэн ном байгаа тул устгаж болохгүй',
        });
      }
      await book.deleteOne();
      res.json({ success: true, data: { message: 'Ном амжилттай устгагдлаа' } });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

module.exports = router;
