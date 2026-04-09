const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  employmentType: {
    type: String,
    required: true,
  },
  companyName: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  locationType: {
    type: String,
    required: true,
  },
  isCurrentRole: {
    type: Boolean,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  achievement: {
    type: String,
    required: true,
  },
});

// const Experience = mongoose.model('Experience', experienceSchema);

module.exports = experienceSchema;