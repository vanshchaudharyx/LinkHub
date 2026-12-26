const mongoose = require('mongoose');

const SAFE_URL_REGEX = /^https?:\/\/.+/i;

const linkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Link owner is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Link title is required'],
      trim: true,
      minlength: [1, 'Link title is required'],
      maxlength: [80, 'Link title cannot exceed 80 characters'],
    },
    url: {
      type: String,
      required: [true, 'Link URL is required'],
      trim: true,
      match: [SAFE_URL_REGEX, 'URL must start with http:// or https://'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [140, 'Description cannot exceed 140 characters'],
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
      min: [0, 'Order must be a non-negative number'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

linkSchema.index({ user: 1, order: 1, createdAt: 1 });

const Link = mongoose.model('Link', linkSchema);

module.exports = Link;
