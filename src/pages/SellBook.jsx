import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { booksApi } from '../api/bookissApi';
import { useAuth } from '../context/AuthContext';

export default function SellBook() {
  const { isCompany } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '', author: '', category: '', description: '',
    price: '', stock: 1, bookCondition: 'NEW',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let imageUrl = '';
      if (file) {
        const uploadRes = await booksApi.uploadImage(file);
        imageUrl = uploadRes.data.imageUrl;
      }

      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        imageUrl,
      };

      if (isCompany) {
        await booksApi.companyAdd(payload);
      } else {
        delete payload.bookCondition;
        await booksApi.clientSell(payload);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not publish listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ padding: '40px 24px', maxWidth: '640px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>
        {isCompany ? 'Add Bookstore Inventory' : 'Sell a Second-Hand Book'}
      </h1>
      {error && <div className="error-box">{error}</div>}
      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div><label className="label">Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div><label className="label">Author</label><input className="input" required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></div>
        <div><label className="label">Category</label><input className="input" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
        <div><label className="label">Description</label><textarea className="textarea" rows={3} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="grid-2" style={{ gap: '12px' }}>
          <div><label className="label">Price (₹)</label><input className="input" type="number" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
          <div><label className="label">Stock</label><input className="input" type="number" min="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
        </div>
        {isCompany && (
          <div>
            <label className="label">Condition</label>
            <select className="select" value={form.bookCondition} onChange={(e) => setForm({ ...form, bookCondition: e.target.value })}>
              <option value="NEW">New</option>
              <option value="SECOND_HAND">Second-Hand</option>
            </select>
          </div>
        )}
        <div><label className="label">Cover Image</label><input className="input" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} /></div>
        <button type="submit" className="btn" disabled={loading} style={{ width: 'fit-content' }}>
          {loading ? 'Publishing...' : 'Publish Listing'}
        </button>
      </form>
    </main>
  );
}