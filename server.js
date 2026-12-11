require('dotenv').config();
const express = require('express');
const cors = require('cors');
const openDatabase = require('./config/database');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'WorkBoard Task API is running' });
});

app.use('/api/tasks', require('./routes/taskRoutes'));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

app.use(require('./middleware/errors'));

const PORT = process.env.PORT || 5000;

openDatabase()
  .then(() => app.listen(PORT, () => console.log(`Server ready at http://localhost:${PORT}`)))
  .catch(error => {
    console.error('Unable to start API:', error.message);
    process.exit(1);
  });
