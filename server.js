const express = require("express");

const app = express();
const port = process.env.API_PORT || 5001;
const enquiries = [];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\-\s()]{7,20}$/;

app.use(express.json());

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validateEnquiry(payload) {
  const name = clean(payload.name);
  const email = clean(payload.email).toLowerCase();
  const phone = clean(payload.phone);
  const workshop = clean(payload.workshop) || "AI & Robotics Summer Workshop";
  const errors = {};

  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  if (email && !emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (!phone) errors.phone = "Phone number is required.";
  if (phone && !phonePattern.test(phone)) errors.phone = "Enter a valid phone number.";

  return {
    errors,
    enquiry: {
      id: `enq_${Date.now()}`,
      name,
      email,
      phone,
      workshop,
      receivedAt: new Date().toISOString()
    }
  };
}

app.post("/api/enquiry", (request, response) => {
  const { errors, enquiry } = validateEnquiry(request.body || {});

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      success: false,
      message: "Please complete all required fields.",
      errors
    });
  }

  enquiries.push(enquiry);

  return response.status(201).json({
    success: true,
    message: "Thanks! Your enquiry has been received. Our team will contact you soon.",
    enquiry
  });
});

app.get("/api/enquiry", (_request, response) => {
  response.json({
    success: true,
    count: enquiries.length,
    enquiries
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Express enquiry API running at http://localhost:${port}`);
  });
}

module.exports = app;
