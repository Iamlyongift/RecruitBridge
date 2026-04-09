
const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  school: {
    name: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: false, 
    },
  },
  degree: {
    type: String,
    required: true,
  },
  fieldOfStudy: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    required: false,
  },
  grade: {
    type: String,
    required: false,
  },
  activitiesAndSocieties: {
    type: [String],
    required: false,
  },
  description: {
    type: String,
    required: false,
  },
});

module.exports = educationSchema;
