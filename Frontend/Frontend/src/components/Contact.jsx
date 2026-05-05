// ==============================
// SECTION: CONTACT FORM UI
// PURPOSE: Send data to backend
// ==============================

import { useState } from 'react';

function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });

            const data = await res.json();

            if (res.ok) {
                setStatus('Message sent ✅');
                setForm({ name: '', email: '', message: '' });
            } else {
                setStatus(data.error || 'Something went wrong');
            }

        } catch (err) {
            console.error(err);
            setStatus('Server error');
        }
    };

    return (
        <div>
            <h2>Contact Me</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <textarea
                    name="message"
                    placeholder="Message"
                    value={form.message}
                    onChange={handleChange}
                />

                <button type="submit">Send</button>
            </form>

            <p>{status}</p>
        </div>
    );
}

export default Contact;