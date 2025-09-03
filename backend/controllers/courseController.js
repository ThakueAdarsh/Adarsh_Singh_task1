const Course = require('../models/Course');

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const { title, description, duration, price } = req.body;
    const course = await Course.create({ title, description, duration, price });
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};