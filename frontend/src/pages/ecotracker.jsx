
import React, { useEffect, useState } from "react";
import {
  Leaf,
  Recycle,
  TreePine,
  Droplets,
  TrendingUp,
  Award,
  Upload,
  Calendar,
  MapPin,
  Clock,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";

const API_URL = "https://kabbad-backend.onrender.com";

async function readResponse(response) {
  const text = await response.text();

  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(
      "The server returned an invalid response. Please check that the backend is deployed correctly."
    );
  }

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

function EcoTracker() {
  const [bookings, setBookings] = useState([]);
  const [projects, setProjects] = useState([]);

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");

  const [loadingBookings, setLoadingBookings] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingBookingId, setDeletingBookingId] = useState(null);

  const [bookingError, setBookingError] = useState("");
  const [projectError, setProjectError] = useState("");
  const [projectMessage, setProjectMessage] = useState("");

  const token = localStorage.getItem("token");

  const activities = [
    {
      title: "Plastic Recycled",
      value: "12 kg",
      icon: <Recycle size={25} />,
    },
    {
      title: "Trees Equivalent Saved",
      value: "5 trees",
      icon: <TreePine size={25} />,
    },
    {
      title: "Water Saved",
      value: "50 litres",
      icon: <Droplets size={25} />,
    },
    {
      title: "Eco Points",
      value: "850",
      icon: <Award size={25} />,
    },
  ];

  useEffect(() => {
    fetchBookings();
    fetchProjects();
  }, []);

  // Fetch user bookings
  async function fetchBookings() {
    if (!token) {
      setBookingError("Please login to view your bookings.");
      setLoadingBookings(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/bookings/my-bookings`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);
      setBookings(data.bookings || []);
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setLoadingBookings(false);
    }
  }

  // Permanently delete a booking
  async function deleteBooking(bookingId) {
    if (!token) {
      setBookingError("Please login again to delete this booking.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this booking? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeletingBookingId(bookingId);
    setBookingError("");

    try {
      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);

      if (data.success) {
        setBookings((previous) =>
          previous.filter((booking) => booking._id !== bookingId)
        );
      } else {
        throw new Error(data.message || "Unable to delete booking");
      }
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setDeletingBookingId(null);
    }
  }

  // Fetch user projects
  async function fetchProjects() {
    if (!token) {
      setProjectError("Please login to view your projects.");
      setLoadingProjects(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/projects/my-projects`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);
      setProjects(data.projects || []);
    } catch (error) {
      setProjectError(error.message);
    } finally {
      setLoadingProjects(false);
    }
  }

  // Handle project photo selection
  function handlePhotoChange(event) {
    const selectedFile = event.target.files[0];

    setProjectError("");
    setProjectMessage("");

    if (!selectedFile) {
      setPhoto(null);
      setPreview("");
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setProjectError("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setProjectError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setPhoto(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  }

  // Upload upcycling project
  async function handleProjectSubmit(event) {
    event.preventDefault();

    setProjectError("");
    setProjectMessage("");

    if (!token) {
      setProjectError("Please login before uploading a project.");
      return;
    }

    if (!projectName.trim() || !description.trim() || !photo) {
      setProjectError(
        "Please enter a project name, description, and photo."
      );
      return;
    }

    const formData = new FormData();
    formData.append("projectName", projectName.trim());
    formData.append("description", description.trim());
    formData.append("photo", photo);

    setUploading(true);

    try {
      const response = await fetch(`${API_URL}/api/projects`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await readResponse(response);

      setProjects((previous) => [data.project, ...previous]);

      setProjectName("");
      setDescription("");
      setPhoto(null);
      setPreview("");

      const fileInput = document.getElementById("project-photo");
      if (fileInput) fileInput.value = "";

      setProjectMessage(
        "Your upcycling project was uploaded successfully!"
      );
    } catch (error) {
      setProjectError(error.message);
    } finally {
      setUploading(false);
    }
  }

  // Format date
  function formatDate(date) {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  const cardStyle = {
    background: "#fff",
    color: "#000000",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
  };

  const sectionStyle = {
    marginTop: "30px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxSizing: "border-box",
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>My Eco Impact 🌱</h1>
          <p>Track your contribution towards a greener planet.</p>
        </div>
      </div>

      {/* Eco Impact Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "18px",
          marginTop: "25px",
        }}
      >
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{ ...cardStyle, padding: "22px" }}
          >
            <div style={{ color: "#16834a" }}>{activity.icon}</div>
            <p>{activity.title}</p>
            <h2>{activity.value}</h2>
          </div>
        ))}
      </div>

      {/* Recycling Goal */}
      <section
        style={{
          background: "#e8f5e9",
          padding: "25px",
          borderRadius: "12px",
          marginTop: "25px",
        }}
      >
        <Leaf size={30} color="#16834a" />
        <h2>Your Recycling Goal</h2>
        <p>Monthly target: 100 kg</p>
        <h3>75 completed</h3>

        <div
          style={{
            width: "100%",
            height: "12px",
            background: "#c8e6c9",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "75%",
              height: "100%",
              background: "#16834a",
            }}
          />
        </div>

        <p>75% of your monthly goal achieved!</p>
      </section>

      {/* Recent Activities */}
      <section style={sectionStyle}>
        <h2>Recent Eco Activities</h2>

        <div style={{ ...cardStyle, marginTop: "15px" }}>
          <p>♻️ Recycled plastic waste</p>
          <p>📄 Recycled old newspapers</p>
          <p>🌱 Completed a recycling activity</p>
        </div>
      </section>

      {/* My Bookings */}
      <section style={sectionStyle}>
        <h2>My Waste Bookings ♻️</h2>
        <p>
          View your scheduled pickups and recycling center drop-offs.
        </p>

        {bookingError && (
          <p style={{ color: "#dc2626" }}>{bookingError}</p>
        )}

        {loadingBookings ? (
          <p>Loading your bookings...</p>
        ) : bookings.length === 0 ? (
          <div style={{ ...cardStyle, marginTop: "15px" }}>
            <p>You have not made any waste bookings yet.</p>
            <p>
              Visit Value Estimator to schedule a pickup or choose a
              recycling center.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
              marginTop: "15px",
            }}
          >
            {bookings.map((booking) => (
              <div key={booking._id} style={cardStyle}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <h3 style={{ margin: 0 }}>{booking.material}</h3>

                  <span
                    style={{
                      background:
                        booking.status === "Completed"
                          ? "#dcfce7"
                          : booking.status === "Cancelled"
                          ? "#fee2e2"
                          : "#fef3c7",
                      color:
                        booking.status === "Completed"
                          ? "#166534"
                          : booking.status === "Cancelled"
                          ? "#991b1b"
                          : "#92400e",
                      padding: "5px 10px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {booking.status || "Pending"}
                  </span>
                </div>

                <p>
                  <strong>Weight:</strong> {booking.weight} kg
                </p>

                <p>
                  <strong>Estimated value:</strong> ₹
                  {booking.estimatedValue}
                </p>

                <p>
                  <Calendar
                    size={16}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {formatDate(booking.date)}
                </p>

                <p>
                  <Clock
                    size={16}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {booking.time}
                </p>

                <p>
                  <strong>Method:</strong>{" "}
                  {booking.method === "pickup"
                    ? "Scheduled Pickup"
                    : "Center Drop-off"}
                </p>

                {booking.method === "pickup" ? (
                  <p>
                    <MapPin
                      size={16}
                      style={{ verticalAlign: "middle" }}
                    />{" "}
                    {booking.address}
                  </p>
                ) : (
                  <p>
                    <MapPin
                      size={16}
                      style={{ verticalAlign: "middle" }}
                    />{" "}
                    {booking.centerName}, {booking.centerLocation}
                  </p>
                )}

                {/* Permanent Delete Button */}
                <button
                  type="button"
                  onClick={() => deleteBooking(booking._id)}
                  disabled={deletingBookingId === booking._id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    width: "100%",
                    padding: "11px",
                    marginTop: "15px",
                    background: "#dc2626",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor:
                      deletingBookingId === booking._id
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      deletingBookingId === booking._id ? 0.7 : 1,
                  }}
                >
                  <Trash2 size={17} />
                  {deletingBookingId === booking._id
                    ? "Deleting..."
                    : "Delete Booking"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Upcycling Project Upload */}
      <section style={sectionStyle}>
        <h2>My Upcycling Projects 🌿</h2>
        <p>
          Made something useful or creative from waste? Share a photo
          of your creation!
        </p>

        <form
          onSubmit={handleProjectSubmit}
          style={{
            ...cardStyle,
            marginTop: "15px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <div>
            <label htmlFor="project-name">
              <strong>Project Name</strong>
            </label>

            <input
              id="project-name"
              type="text"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="Example: Plastic Bottle Flower Pot"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="project-description">
              <strong>Project Description</strong>
            </label>

            <textarea
              id="project-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Tell us how you made this item using waste materials..."
              rows="4"
              required
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div>
            <label htmlFor="project-photo">
              <strong>Upload Your Creation Photo</strong>
            </label>

            <input
              id="project-photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              required
              style={{ display: "block", marginTop: "10px" }}
            />

            <small>Choose an image file up to 5 MB.</small>
          </div>

          {preview && (
            <img
              src={preview}
              alt="Upcycling project preview"
              style={{
                width: "100%",
                maxWidth: "300px",
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          )}

          {projectError && (
            <p style={{ color: "#dc2626", margin: 0 }}>
              {projectError}
            </p>
          )}

          {projectMessage && (
            <p style={{ color: "#16834a", margin: 0 }}>
              {projectMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading}
            style={{
              background: "#16834a",
              color: "#fff",
              padding: "12px 18px",
              border: "none",
              borderRadius: "8px",
              cursor: uploading ? "not-allowed" : "pointer",
              fontWeight: "bold",
              alignSelf: "flex-start",
            }}
          >
            <Upload
              size={17}
              style={{ verticalAlign: "middle", marginRight: "7px" }}
            />
            {uploading ? "Uploading..." : "Share My Project"}
          </button>
        </form>

        <h3 style={{ marginTop: "25px" }}>My Uploaded Creations</h3>

        {loadingProjects ? (
          <p>Loading your projects...</p>
        ) : projects.length === 0 ? (
          <div style={{ ...cardStyle, marginTop: "12px" }}>
            <ImageIcon size={28} color="#16834a" />
            <p>You have not uploaded any upcycling projects yet.</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "18px",
              marginTop: "15px",
            }}
          >
            {projects.map((project) => (
              <div
                key={project._id}
                style={{ ...cardStyle, overflow: "hidden" }}
              >
                <img
                  src={`${API_URL}${project.photoUrl}`}
                  alt={project.projectName}
                  style={{
                    width: "100%",
                    height: "190px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />

                <h3>{project.projectName}</h3>
                <p>{project.description}</p>
                <small>
                  Uploaded: {formatDate(project.createdAt)}
                </small>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Keep Going */}
      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          background: "#fff",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
        }}
      >
        <TrendingUp size={25} color="#16834a" />
        <h3>Keep Going!</h3>
        <p>
          Every responsible waste disposal action helps protect our
          environment. Continue your green journey!
        </p>
      </div>
    </div>
  );
}

export default EcoTracker;
