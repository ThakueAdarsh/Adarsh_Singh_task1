const Course = require('../models/Course');
const connectDB = require('../config/db');

const data = [
  { title: 'Web Development Bootcamp', description: 'Full stack with MERN', duration: '8 weeks', price: 499 },
  { title: 'Data Structures', description: 'DSA course', duration: '6 weeks', price: 299 },
  { title: 'Python for Beginners', description: 'Intro to Python', duration: '4 weeks', price: 199 }
];

const seed = async () => {
  try {
    await connectDB('mongodb://127.0.0.1:27017/task1db');
    await Course.deleteMany({});
    await Course.insertMany(data);
    console.log('Seeded courses');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
seed();