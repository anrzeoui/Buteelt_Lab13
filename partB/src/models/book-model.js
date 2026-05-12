const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Номын нэр заавал оруулна'],
      trim: true,
      maxlength: [200, 'Номын нэр 200 тэмдэгтээс хэтрэхгүй'],
    },
    author: {
      type: String,
      required: [true, 'Зохиогчийн нэр заавал оруулна'],
      trim: true,
      maxlength: [100, 'Зохиогчийн нэр 100 тэмдэгтээс хэтрэхгүй'],
    },
    isbn: {
      type: String,
      trim: true,
      unique: true,
      sparse: true, // null утгыг зөвшөөрнө
      match: [/^[\d-]{10,17}$/, 'ISBN формат буруу'],
    },
    genre: {
      type: String,
      trim: true,
      default: 'Ангилаагүй',
    },
    publishedYear: {
      type: Number,
      min: [1000, 'Хэвлэгдсэн он буруу'],
      max: [new Date().getFullYear(), 'Ирээдүйн он оруулж болохгүй'],
    },
    totalCopies: {
      type: Number,
      required: [true, 'Нийт ширхэг заавал оруулна'],
      min: [1, 'Дор хаяж 1 ширхэг байна'],
      default: 1,
    },
    availableCopies: {
      type: Number,
      min: [0, 'Боломжит ширхэг 0-ээс бага байж болохгүй'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// availableCopies-г автоматаар totalCopies-тэй тэгшитгэх
bookSchema.pre('save', function (next) {
  if (this.isNew && this.availableCopies === undefined) {
    this.availableCopies = this.totalCopies;
  }
  next();
});

// Хайлтын index
bookSchema.index({ title: 'text', author: 'text' });
bookSchema.index({ genre: 1 });

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
