import "./App.css";
import BookingForm from "./BookingForm";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🍋 Little Lemon Restaurant</h1>
        <p>Reserve your table easily with our booking form</p>
      </header>
      <main>
        <BookingForm />
      </main>
      <footer className="footer">
        <p>© 2025 Little Lemon. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
