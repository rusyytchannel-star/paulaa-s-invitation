import { motion } from "framer-motion";
import Countdown from "./components/countdown.jsx";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Background Sparkles */}
      <div className="sparkles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="sparkle"></div>
        ))}
      </div>

      {/* Hero Section */}
      <motion.h1
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="title"
      >
        She's turning Eighteen!
      </motion.h1>

      {/* Celebrant Photo */}
      <motion.img
        src="/images/celeb.jpg"
        alt="Celebrant"
        className="hero-image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      />

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="subtitle"
      >
        Join us as we celebrate the 18th birthday of
      </motion.p>

      {/* Celebrant Name */}
      <motion.h2
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        className="name"
      >
        Paula Gea R. De Los Angeles
      </motion.h2>

      {/* Event Details */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="details"
      >
        <p>📅 March 24, 2026</p>
        <p>⏰ 4:00 PM</p>
        <p>📍 Bestland Homes, Mayao Crossing, Lucena City</p>
        <Countdown />
      </motion.div>
    </div>
  );
}

export default App;