const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    Title: { type: String, required: true, trim: true },
    Description: { type: String, default: '' },
    Instructor_name: { type: String, default: '' },
    Price: { type: Number, default: 0 },
    Category: { type: String, default: '' },
    enrolled_students_number: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Courses', CourseSchema);
