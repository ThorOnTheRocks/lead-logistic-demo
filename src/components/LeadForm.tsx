import React, { useState } from 'react';
import '../styles/LeadForm.css';

const SuccessMessage = ({ onReset }: { onReset: () => void }) => (
  <div className="success-message">
    <div className="success-icon">✓</div>
    <h3 className="success-title">Message Sent!</h3>
    <p className="success-text">
      Thanks for reaching out. Our automation team will contact you
      shortly.
    </p>
    <button onClick={onReset} className="reset-btn">
      Send another message
    </button>
  </div>
);

const ErrorMessage = () => (
  <div className="error-message">
    Something went wrong. Please try again.
  </div>
);

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    source: 'web-landing',
  });
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          message: '',
          source: 'web-landing',
        });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="lead-form-container">
      {status === 'success' ? (
        <SuccessMessage onReset={() => setStatus('idle')} />
      ) : (
        <form onSubmit={handleSubmit} className="lead-form">
          {status === 'error' ? <ErrorMessage /> : null}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Work Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              required
              placeholder="Acme Logistics Inc."
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="source">How did you hear about us?</label>
            <select
              id="source"
              name="source"
              value={formData.source}
              onChange={handleChange}
            >
              <option value="web-landing">Web Search</option>
              <option value="linkedin">LinkedIn</option>
              <option value="referral">Referral</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your logistic challenges..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="submit-btn"
          >
            {status === 'submitting'
              ? 'Processing...'
              : 'Request Early Access'}
          </button>
        </form>
      )}
    </div>
  );
}
