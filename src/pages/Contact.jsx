import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent]     = useState(false);
  const navigate            = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim())               e.name    = 'Name is required';
    if (!form.email.includes('@'))       e.email   = 'Enter a valid email';
    if (form.message.trim().length < 10) e.message = 'Message too short';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
    setTimeout(() => navigate('/'), 2000);
  }

  if (sent) {
    return (
      <div className="page-content sent-page">
        <div className="sent-icon">✓</div>
        <h2>Message sent!</h2>
        <p>Thanks for reaching out. Redirecting you home...</p>
      </div>
    );
  }

  return (
    <div className="page-content contact-page">
      <div className="page-header">
        <h1 className="page-title">Contact</h1>
        <p className="page-sub">Got a project idea, collaboration, or just want to say hi?</p>
      </div>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label>Name</label>
            <input
              name="name"
              className={`field-input ${errors.name ? 'error' : ''}`}
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div className="field-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              className={`field-input ${errors.email ? 'error' : ''}`}
              placeholder="you@email.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>

          <div className="field-group">
            <label>Message</label>
            <textarea
              name="message"
              className={`field-input ${errors.message ? 'error' : ''}`}
              placeholder="What's on your mind?"
              rows={5}
              value={form.message}
              onChange={handleChange}
            />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>

          <button type="submit" className="btn primary">Send message</button>
        </form>

        <div className="contact-info">
          <div className="info-item">
            <span className="info-icon">📧</span>
            <span>chadhap2004@gmail.com</span>
          </div>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span>Thapar University, Patiala</span>
          </div>
          <div className="info-item">
            <span className="info-icon">📸</span>
            <span>Instagram · 10K followers</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;