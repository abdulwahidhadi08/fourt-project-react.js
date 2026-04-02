import React, { useState } from "react";
import Books from "./Books";
const booksData = [
  { id: "1", title: "Learn To Code With JavaScript", author: "Darren Jones" },
  {
    id: "2",
    title: "JavaScript: The Definitive Guide",
    author: "David Flanagan",
  },
  { id: "3", title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

const BookAgain = () => {
  const [books, setBooks] = useState(booksData);
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    author: "",
  });
  let handlechange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  // console.log(formData);
  let handleAddBook = (e) => {
    e.preventDefault();
    if (formData.id) {
      let udpateBooks = books.map((book) => {
        return book.id === formData.id ? formData : book;
      });
      setBooks(udpateBooks);
      console.log(formData.id);
    } else {
      let lastBookId = books[books.length - 1].id ?? 0;
      setBooks((prevBooks) => [
        ...prevBooks,
        {
          ...formData,
          id: lastBookId + 1
        },
      ]);
    }
  };
  return (
    <div className="p-10">
      <h1 className="text-3xl  font-bold uppercase text-center text-blue-700 mb-3">
        books
      </h1>

      <form
        className="border shadow-2xl p-5 rounded-2xl flex flex-col gap-3 mb-10"
        action=""
        onSubmit={handleAddBook}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="">title</label>
          <input
            onChange={handlechange}
            value={formData.author}
            className="border focus:outline-none p-1.5 rounded"
            type="text"
            name="title"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="">author</label>
          <input
            className="border focus:outline-none p-1.5  rounded"
            name="author"
            type="text"
            onChange={handlechange}
            value={formData.author}
          />
        </div>
        <button className="border rounded-2xl  focus:outline-none cursor-pointer hover:bg-green-600 hover:text-white p-2 uppercase">
          add books
        </button>
      </form>
      <ul className="flex gap-3 flex-wrap justify-between">
        {books.map((book) => (
          <li
            className="border rounded-2xl shadow-2xl p-7 w-fit relative pt-8"
            key={book.id}
          >
            <span>title:</span>
            {book.title}
            <br />
            <span>author:</span>
            {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookAgain;
