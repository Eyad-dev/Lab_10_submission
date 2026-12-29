const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();
const Courses = require('../model/CourseSchema');

router.get('/', async (req, res) => {
  try {
    const courses = await Courses.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newCourse = await Courses.create(req.body);
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { Title: id };
    const result = await Courses.updateOne(filter, { $set: req.body });
    res.json({ message: 'Course updated successfully', result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { Title: id };
    const result = await Courses.deleteOne(filter);
    res.json({ message: 'Course deleted successfully', result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
