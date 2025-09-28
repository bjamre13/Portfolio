import React, {useState} from 'react';
import '../styles/Contact.css';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now we just simulate success. Integrate EmailJS or backend later.
    setSent(true);
    setName(''); setEmail(''); setMessage('');
    setTimeout(()=>setSent(false), 4000);
  };

  return (
    <section className="contact container">
      <h2>Contact</h2>
      <p>Reach out via email: <a href="mailto:jamre.bhojeshwar13@gmail.com">jamre.bhojeshwar13@gmail.com</a></p>
      <form className="contact-form" onSubmit={submit}>
        <input required placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
        <input required type="email" placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea required placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} />
        <button className="btn" type="submit">Send Message</button>
      </form>
      {sent && <div className="toast">Message sent (simulation)</div>}
    </section>
  );
};

export default Contact;
