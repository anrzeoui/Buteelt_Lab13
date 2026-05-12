const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Гишүүний нэр заавал оруулна'],
      trim: true,
      maxlength: [100, 'Нэр 100 тэмдэгтээс хэтрэхгүй'],
    },
    email: {
      type: String,
      required: [true, 'И-мэйл заавал оруулна'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'И-мэйл формат буруу'],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[\d+\-\s()]{8,15}$/, 'Утасны дугаар буруу'],
    },
    membershipId: {
      type: String,
      unique: true,
    },
    joinDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// membershipId автоматаар үүсгэх
memberSchema.pre('save', function (next) {
  if (!this.membershipId) {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 9000) + 1000;
    this.membershipId = `LIB-${year}-${random}`;
  }
  next();
});

// Хайлтын index
memberSchema.index({ name: 'text', email: 'text' });

const Member = mongoose.model('Member', memberSchema);

module.exports = Member;
