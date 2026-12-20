import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { inquiriesApi } from '../api/bookissApi';
import { useAuth } from '../context/AuthContext';

export default function BookDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isClient } = useAuth();
  const book = state?.book;

  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');

  if (!book) {
    return (
      <main className="container" style={{ padding: '40px 24px' }}>
        <p className="muted">Book details not available in navigation state.</p>
        <button className="btn-outline" style={{ marginTop: '16px' }} onClick={() => navigate('/')}>Back to Browse</button>
      </main>
    );
  }

  const sendInquiry = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    try {
      await inquiriesApi.send(id, message);
      setStatusMsg('Buy inquiry sent. The seller will review it without seeing your phone number.');
      setMessage('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send inquiry.');
    }
  };

  return (
    <main className="container" style={{ padding: '40px 24px', maxWidth: '880px' }}>
      <button onClick={() => navigate(-1)} className="btn-outline" style={{ marginBottom: '24px' }}>← Back</button>

      <div className="card grid-2">
        {book.imageUrl && (
          <img src={book.imageUrl} alt={book.title} style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', border: '1px solid var(--border)' }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <span className="badge badge-accent" style={{ width: 'fit-content' }}>
            {book.bookCondition === 'NEW' ? 'New Inventory' : 'Second-Hand'}
          </span>
          <h1 style={{ fontSize: '2rem' }}>{book.title}</h1>
          <p className="muted">by {book.author}</p>
          <p style={{ fontSize: '1.5rem', fontWeight: 500 }}>₹{book.price}</p>
          <p>{book.description}</p>
          <p className="muted" style={{ fontSize: '0.9rem' }}>
            Category: {book.category} · Stock: {book.stock} · {book.city} ({book.zip})
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '8px 0' }} />

          {book.sellerPhone ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p className="muted" style={{ fontSize: '0.85rem' }}>Verified Local Bookstore</p>
              <div className="row">
                <a href={`tel:${book.sellerPhone}`} className="btn">Call Store</a>
                <a href={`https://wa.me/${book.sellerPhone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="btn-outline">WhatsApp</a>
              </div>
            </div>
          ) : (
            <div>
              <p className="muted" style={{ fontSize: '0.85rem', marginBottom: '10px' }}>
                Privacy-First Listing: Contact details stay hidden until the seller accepts your request.
              </p>
              {isAuthenticated && isClient ? (
                <form onSubmit={sendInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <textarea
                    className="textarea"
                    rows={3}
                    maxLength={500}
                    required
                    placeholder="Write a message to the seller..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  {error && <div className="error-box">{error}</div>}
                  {statusMsg && <p style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{statusMsg}</p>}
                  <button type="submit" className="btn" style={{ width: 'fit-content' }}>Send Buy Request</button>
                </form>
              ) : (
                <p className="muted">Sign in with a Reader (Client) account to send a buy request.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}