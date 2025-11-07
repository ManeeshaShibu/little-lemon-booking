import { useState } from "react";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
    specialRequest: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, date, time } = formData;
    if (!name || !date || !time) {
      alert("⚠️ Please fill in all required fields before booking!");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="confirmation-card">
        <h2>✅ Booking Confirmed!</h2>
        <p>
          Thank you, <strong>{formData.name}</strong>! <br />
          Your table for <strong>{formData.guests}</strong> guests on{" "}
          <strong>{formData.date}</strong> at <strong>{formData.time}</strong>{" "}
          is confirmed.
        </p>
        {formData.specialRequest && (
          <p>
            <em>Special request:</em> {formData.specialRequest}
          </p>
        )}
        <button onClick={() => setSubmitted(false)}>Book Another Table</button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Reserve a Table</h2>

      <label>
        Full Name <span className="required">*</span>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Date <span className="required">*</span>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Time <span className="required">*</span>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Number of Guests
        <input
          type="number"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
        />
      </label>

      <label>
        Special Request
        <textarea
          name="specialRequest"
          rows="3"
          placeholder="Add any special requests..."
          value={formData.specialRequest}
          onChange={handleChange}
        />
      </label>

      <button type="submit" className="submit-btn">
        Book Table
      </button>
    </form>
  );
}

export default BookingForm;
