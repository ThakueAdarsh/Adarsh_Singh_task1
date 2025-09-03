const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const coursesRoute = require('./routes/courses');
const contactsRoute = require('./routes/contacts');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = 'mongodb://127.0.0.1:27017/task1db';
connectDB(MONGO_URI);

app.use('/api/courses', coursesRoute);
app.use('/api/contacts', contactsRoute);

app.get('/', (req, res) => res.send('API running'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));