const express = require('express');
const Book = require('../models/book-model');
const Member = require('../models/member-model');
const Loan = require('../models/loan-model');

const router = express.Router();

// GET /api/dashboard — Статистик
router.get('/', async (req, res) => {
  try {
    // Хоцорсон зээлийг шинэчлэх
    await Loan.updateMany(
      { status: 'active', dueDate: { $lt: new Date() } },
      { status: 'overdue' }
    );

    const [totalBooks, totalMembers, activeLoans, overdueLoans, recentLoans] = await Promise.all([
      Book.countDocuments(),
      Member.countDocuments(),
      Loan.countDocuments({ status: 'active' }),
      Loan.countDocuments({ status: 'overdue' }),
      Loan.find({ status: { $in: ['active', 'overdue'] } })
        .populate('book', 'title')
        .populate('member', 'name')
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.json({
      success: true,
      data: {
        totalBooks,
        totalMembers,
        activeLoans,
        overdueLoans,
        recentLoans,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
