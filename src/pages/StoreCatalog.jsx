// src/pages/StoreCatalog.jsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { booksApi, companyApi } from '../api/bookissApi';

export default function StoreCatalog() {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    companyApi.getById(id).then((res) => setStore(res.data));
    booksApi.getByCompany(id).then((res) => setBooks(res.data || []));
  }, [id]);

  return (
    <main className="container" style={{ padding: '40px 24px' }}>
      {store && (
        <div className="card" style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '2rem' }}>{store.brandName}</h1>
          <p className="muted">{store.address}, {store.city} ({store.zip}) · {store.phone}</p>
        </div>
      )}
      <div className="grid-3">
        {books.map((book) => (
          <div key={book.id} className="card">
            <h3 style={{ fontSize: '1.25rem' }}>{book.title}</h3>
            <p className="muted">{book.author}</p>
            <div className="row" style={{ justifyContent: 'space-between', marginTop: '12px' }}>
              <strong>₹{book.price}</strong>
              <Link to={`/books/${book.id}`} state={{ book }} className="btn-outline">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}