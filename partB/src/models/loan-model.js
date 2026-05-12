const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'Ном заавал сонгоно'],
    },
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
      required: [true, 'Гишүүн заавал сонгоно'],
    },
    loanDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: [true, 'Буцаах огноо заавал оруулна'],
    },
    returnDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['active', 'returned', 'overdue'],
      default: 'active',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Хоцорсон эсэхийг автоматаар шалгах
loanSchema.pre('save', function (next) {
  if (this.status === 'active' && new Date() > this.dueDate) {
    this.status = 'overdue';
  }
  next();
});

// Буцаах огноо дуусах хугацаанаас өмнө байх ёстой
loanSchema.pre('save', function (next) {
  if (this.dueDate <= this.loanDate) {
    return next(new Error('Буцаах огноо зээлийн огноогоос хойно байх ёстой'));
  }
  next();
});

loanSchema.index({ book: 1, status: 1 });
loanSchema.index({ member: 1, status: 1 });
loanSchema.index({ dueDate: 1, status: 1 });

const Loan = mongoose.model('Loan', loanSchema);

module.exports = Loan;
