import { useState } from 'react';
import { Chars } from './Reveal';
import { profile } from '../data/site';

const Contact = () => {
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const name = values['cf-name'].trim();
    const type = values['cf-type'];

    const formData = new FormData();
    formData.append('access_key', '67452f4f-65d7-403b-88b3-d89a18666be3');
    formData.append('name', name);
    formData.append('email', values['cf-email'].trim());
    formData.append('subject', `New Inquiry: ${type} from ${name}`);
    formData.append('message', `Project Type: ${type}\n\nMessage:\n${values['cf-message'].trim()}`);

    setStatus({ state: 'sending', text: 'Sending your message…' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatus({ state: 'sent', text: 'Your message was sent. I’ll reply by email.' });
    } catch (error) {
      console.error('Submission failed:', error);
      setStatus({ state: 'error', text: `Your message wasn’t sent. Try again, or email me at ${profile.email}.` });
    }
  };

  return (
    <div className="contact">
      <div>
        <h2><Chars text="Let’s work together" /></h2>
        <p className="e" style={{ '--i': 9 }}>
          I’m open to software engineering roles, full-stack projects, integrations and AI training.
          Email or call me, or send a message here.
        </p>
        <dl className="contact-list e" style={{ '--i': 11, '--x': '-120px', '--y': '0px' }}>
          <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
          <div><dt>Phone</dt><dd><a href={profile.phoneHref}>{profile.phone}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">mijash-sunar</a></dd></div>
          <div><dt>GitHub</dt><dd><a href={profile.github} target="_blank" rel="noopener noreferrer">mijashsunar10</a></dd></div>
          <div><dt>Location</dt><dd>Pokhara, Nepal</dd></div>
        </dl>
      </div>
      <form className="contact-form panel e" style={{ '--i': 4, '--x': '50vw', '--y': '0px', '--ry': '-100deg', '--z': '-400px' }} onSubmit={handleSubmit}>
        <label>Name<input type="text" name="cf-name" autoComplete="name" required /></label>
        <label>Email<input type="email" name="cf-email" autoComplete="email" required /></label>
        <label>
          What is it about?
          <select name="cf-type" defaultValue="" required>
            <option value="" disabled>Choose one</option>
            <option>Software engineering role</option>
            <option>Full-stack web development</option>
            <option>Fintech or payment integration</option>
            <option>AI training or mentoring</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Message<textarea name="cf-message" rows="5" required /></label>
        <button className="btn btn-primary" type="submit" disabled={status.state === 'sending'}>Send message</button>
        <p className={`form-status ${status.state}`} role="status">{status.text}</p>
      </form>
    </div>
  );
};

export default Contact;
