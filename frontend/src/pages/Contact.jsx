import React, { useState } from 'react'
import { postContact } from '../api/api'
import './Contact.css'   // ✅ import CSS file

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [status, setStatus] = useState(null)

  const onChange = e => setForm({...form, [e.target.name]: e.target.value})
  const onSubmit = async (e) => {
    e.preventDefault();
    try{
      await postContact(form)
      setStatus('✅ Thanks! We\'ve received your message.')
      setForm({ name:'', email:'', message:'' })
    }catch(err){
      setStatus('❌ Submission failed')
    }
  }

  return (
    <div className="contact-container">
      {/* Left side image */}
      <div className="contact-image"></div>

      {/* Right side form */}
      <div className="contact-form">
        <h1>Contact Us</h1>
        <form onSubmit={onSubmit}>
          <input name="name" value={form.name} onChange={onChange} placeholder="Your Name" required />
          <input type="email" name="email" value={form.email} onChange={onChange} placeholder="Your Email" required />
          <textarea name="message" value={form.message} onChange={onChange} placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>
        {status && <p className="status">{status}</p>}
      </div>
    </div>
  )
}
