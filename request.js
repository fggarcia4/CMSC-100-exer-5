import needle from 'needle';

const baseURL = 'http://localhost:3000';

// Add Harry Potter and the Philosopher’s Stone
needle.post(
  `${baseURL}/add-book`,
  {
    bookname: "Harry Potter and the Philosopher’s Stone",
    isbn: "978-0-7475-3269-9",
    author: "J.K Rowling",
    year_published: "1997"
  },
  (err, res) => {
    console.log("POST /add-book:");
    console.log(res.body);
  }
);

// Add Harry Potter and the Chamber of Secrets
needle.post(
  `${baseURL}/add-book`,
  {
    bookname: "Harry Potter and the Chamber of Secrets",
    isbn: "0-7475-3849-2",
    author: "J.K Rowling",
    year_published: "1998"
  },
  (err, res) => {
    console.log("POST /add-book:");
    console.log(res.body);
  }
);

// Add The Little Prince
needle.post(
  `${baseURL}/add-book`,
  {
    bookname: "The Little Prince",
    isbn: "978-0156012195",
    author: "Antoine Saint-Exupery",
    year_published: "1943"
  },
  (err, res) => {
    console.log("POST /add-book:");
    console.log(res.body);
  }
);