import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AZ Slot Booking",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "az-booking",
  });
});

app.get("/mentors", (req, res) => {
  res.json([
    { id: 1, name: "Asha", subject: "Graphs" },
    { id: 2, name: "Imran", subject: "SQL" },
  ]);
});

export default app;