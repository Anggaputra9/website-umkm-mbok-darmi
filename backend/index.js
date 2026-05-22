import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: '12345',
  database: 'menu_app'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

app.get('/menu', (req, res) => {
  db.query('SELECT * FROM menu_items', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(3001, () => console.log('Server running on port 3001'));
