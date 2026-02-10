require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const port = process.env.PORT || 5000;

const authRoutes = require("./routes/auth");
const calcRoutes = require("./routes/calculators");

const app = express();


const allowedOrigins = [
  "http://localhost:5173",
  "https://frontend-red-kappa-41.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS blocked"));
      }
    },
  })
);

app.options("*", cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongoose connected"))
  .catch((err) => console.error(err));

app.use("/api/auth", authRoutes);
app.use("/api/calculators", calcRoutes);

app.get("/", (_, res) => {
  res.send("ValueLens API running");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
