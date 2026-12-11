
import React, { useState } from "react";
import { Calculator, Truck, MapPin, Calendar, Clock } from "lucide-react";

function ValueEstimator() {
  const [material, setMaterial] = useState("Newspaper");
  const [weight, setWeight] = useState("");
  const [method, setMethod] = useState("pickup");
  const [address, setAddress] = useState("");
  const [center, setCenter] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const rates = {
    Newspaper: 12,
    Cardboard: 8,
    Plastic: 10,
    Iron: 28,
    Aluminium: 100,
    Copper: 450,
    Glass: 3,
  };

  const centers = [
    { name: "Green Earth Recycling Center", location: "Whitefield, Bengaluru" },
    { name: "Eco Waste Collection Center", location: "Electronic City, Bengaluru" },
    { name: "City Scrap Recycling Center", location: "Jayanagar, Bengaluru" },
    { name: "Clean Planet Recycling", location: "Indiranagar, Bengaluru" },
    { name: "Green Future Waste Center", location: "Koramangala, Bengaluru" },
    { name: "Eco Friendly Recycling Hub", location: "Marathahalli, Bengaluru" },
    { name: "Bengaluru Scrap Recovery Center", location: "Rajajinagar, Bengaluru" },
    { name: "Green City E-Waste Center", location: "HSR Layout, Bengaluru" },
    { name: "Nature Care Recycling Point", location: "Malleshwaram, Bengaluru" },
    { name: "Smart Waste Management Center", location: "BTM Layout, Bengaluru" },
  ];

  const numericWeight = Number(weight);
  const total =
    numericWeight > 0 && Number.isFinite(numericWeight)
      ? numericWeight * rates[material]
      : 0;

  const today = new Date().toLocaleDateString("en-CA");

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!numericWeight || numericWeight <= 0) {
      setError("Please enter a valid waste weight.");
      return;
    }

    if (!date || !time) {
      setError("Please select a date and time.");
      return;
    }

    if (method === "pickup" && !address.trim()) {
      setError("Please enter your pickup address.");
      return;
    }

    if (method === "dropoff" && !center) {
      setError("Please select a recycling center.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before scheduling a booking.");
      return;
    }

    const selectedCenter = centers.find(
      (item) => item.name === center
    );

    const bookingData = {
      material,
      weight: numericWeight,
      rate: rates[material],
      estimatedValue: total,
      method,
      address: method === "pickup" ? address.trim() : "",
      centerName: method === "dropoff" ? selectedCenter.name : "",
      centerLocation: method === "dropoff" ? selectedCenter.location : "",
      date,
      time,
    };

    setLoading(true);

    try {
      const response = await fetch(
        "https://kabbad-backend.onrender.com/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(bookingData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setMessage("Your waste booking was successfully scheduled!");
      setWeight("");
      setAddress("");
      setCenter("");
      setDate("");
      setTime("");
    } catch (err) {
      setError(err.message || "Unable to schedule booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Scrap Value Estimator</h1>
        <p>Estimate the value of your waste and schedule a collection.</p>
      </div>

      <div style={cardStyle}>
        <Calculator size={35} color="#16834a" />

        <h2>Calculate Scrap Value</h2>

        <label>Select Material</label>
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          style={inputStyle}
        >
          {Object.keys(rates).map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <label>Enter Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          step="0.1"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight in kg"
          style={inputStyle}
          required
        />

        <div style={valueStyle}>
          <p>Estimated Rate: ₹{rates[material]} / kg</p>
          <h2>Estimated Value: ₹{total.toFixed(2)}</h2>
          <p>Weight: {numericWeight > 0 ? numericWeight : 0} kg</p>
        </div>

        <p style={{ color: "#777", fontSize: "13px", marginTop: "15px" }}>
          This is an approximate calculation using sample rates.
          Actual prices may vary by location and material quality.
        </p>
      </div>

      <div style={{ ...cardStyle, marginTop: "25px" }}>
        <h2>Schedule Waste Submission</h2>
        <p>Choose how you want to hand over your recyclable waste.</p>

        <form onSubmit={handleBooking}>
          <div style={optionGrid}>
            <button
              type="button"
              onClick={() => setMethod("pickup")}
              style={optionStyle(method === "pickup")}
            >
              <Truck size={25} />
              <strong>Schedule Pickup</strong>
              <span>Collector comes to your address</span>
            </button>

            <button
              type="button"
              onClick={() => setMethod("dropoff")}
              style={optionStyle(method === "dropoff")}
            >
              <MapPin size={25} />
              <strong>Drop at Center</strong>
              <span>You take the waste to a center</span>
            </button>
          </div>

          {method === "pickup" ? (
            <>
              <h3>Pickup Details</h3>

              <label>Pickup Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete pickup address"
                required
                style={{ ...inputStyle, minHeight: "90px" }}
              />
            </>
          ) : (
            <>
              <h3>Choose Recycling Center</h3>

              <label>Select Center</label>
              <select
                value={center}
                onChange={(e) => setCenter(e.target.value)}
                style={inputStyle}
                required
              >
                <option value="">Choose a recycling center</option>
                {centers.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} - {item.location}
                  </option>
                ))}
              </select>
            </>
          )}

          <h3>Choose Date and Time</h3>

          <label>
            <Calendar size={16} /> Booking Date
          </label>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={inputStyle}
          />

          <label>
            <Clock size={16} /> Preferred Time
          </label>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select a time</option>
            <option value="09:00">9:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
            <option value="17:00">5:00 PM</option>
          </select>

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          {message && (
            <p style={{ color: "green" }}>{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={submitStyle}
          >
            {loading ? "Scheduling..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}

const cardStyle = {
  maxWidth: "650px",
  background: "#fff",
  color: "#000000",
  padding: "28px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  marginTop: "25px",
};
const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "8px 0 20px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const valueStyle = {
  background: "#e8f5e9",
  color: "#000000",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px",
};
const optionGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
  gap: "12px",
  margin: "20px 0",
};

const optionStyle = (active) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "9px",
  padding: "18px 12px",
  border: active ? "2px solid #16834a" : "1px solid #ddd",
  borderRadius: "10px",
  background: active ? "#e8f5e9" : "#fff",
  color: "#000000",
  cursor: "pointer",
});

const submitStyle = {
  width: "100%",
  padding: "14px",
  background: "#16834a",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default ValueEstimator;
