import express from 'express';
import fs from 'fs';

const app = express();
const PORT = 3000;
const filePath = './books.txt';

// Middleware to parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

/*
=====================================================
POST /add-book
=====================================================
*/
app.post('/add-book', (req, res) => {
  const { bookname, isbn, author, year_published } = req.body;

  // Check if all fields exist and are not empty
  if (
    !bookname || bookname.trim() === '' ||
    !isbn || isbn.trim() === '' ||
    !author || author.trim() === '' ||
    !year_published || year_published.trim() === ''
  ) {
    return res.send({ success: false });
  }

  // Check if ISBN is unique
  fs.readFile(filePath, 'utf8', (err, data) => {

    if (!err && data) {
      const books = data.split('\n');

      for (let book of books) {
        const fields = book.split(',');
        if (fields[1] === isbn) {
          return res.send({ success: false });
        }
      }
    }

    const newBook = `${bookname},${isbn},${author},${year_published}\n`;

    fs.appendFile(filePath, newBook, (err) => {
      if (err) return res.send({ success: false });
      return res.send({ success: true });
    });
  });
});



//GET /find-by-isbn-author

app.get('/find-by-isbn-author', (req, res) => {
  const { isbn, author } = req.query;

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return res.send({});

    const books = data.split('\n');

    for (let book of books) {
      const [bookname, fileIsbn, fileAuthor, year_published] = book.split(',');

      if (fileIsbn === isbn && fileAuthor === author) {
        return res.send({
          bookname,
          isbn: fileIsbn,
          author: fileAuthor,
          year_published
        });
      }
    }

    return res.send({});
  });
});

/*
=====================================================
GET /find-by-author
=====================================================
*/
app.get('/find-by-author', (req, res) => {
  const { author } = req.query;

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return res.send([]);

    const books = data.split('\n');
    const results = [];

    for (let book of books) {
      const [bookname, isbn, fileAuthor, year_published] = book.split(',');

      if (fileAuthor === author) {
        results.push({
          bookname,
          isbn,
          author: fileAuthor,
          year_published
        });
      }
    }

    return res.send(results);
  });
});

app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});