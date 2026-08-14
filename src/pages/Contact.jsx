import React from 'react'

export default function Contact() {
  return (
    <section className="page contact">
      <div className="container">
        <h2>Contact Us</h2>
        <p>Have a question or want to visit? Get in touch with the school office.</p>

        <address>
          <strong>Adeyinka Comprehensive College</strong>
          <br />
          Adeyinka street, Omifon
          <br />
          Ore, Ondo State
          <br />
          Phone: +234 800 000 0000
          <br />
          Email: info@adeyinka.edu
        </address>

        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent (demo)') }}>
          <label>
            Your name
            <input name="name" required />
          </label>
          <label>
            Your email
            <input name="email" type="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}
