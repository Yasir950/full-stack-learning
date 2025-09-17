const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const http = require("http"); // ✅ missing
const { Server } = require("socket.io");

const userRouter = require("./routes/userRoutes");
const loginRouter = require("./routes/authRoutes");
const roleRouter = require("./routes/roleRoutes");
const vehicleRouter = require("./routes/vehicleRoutes");
const invoiceRouter = require("./routes/invoiceRoute");
dotenv.config();
const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URI;

const app = express();
app.use(cors({origin: ["http://localhost:3000", "https://your-frontend.vercel.app"], // allowed frontends
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true}));
app.use(bodyParser.json());

// ✅ create http server from express
const server = http.createServer(app);

// ✅ socket.io with correct CORS
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // frontend URL
    methods: ["GET", "POST"],
  },
});

// ✅ MongoDB connect
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log(`MongoDB connection successfully established`);

    // ✅ server.listen instead of app.listen
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
  });

// ✅ socket.io logic
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("sendMessage", (message) => {
    console.log("Message received:", message);
    io.emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ✅ serve static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ routes
app.use("/api", userRouter);
app.use("/api/auth", roleRouter);
app.use("/", loginRouter);
app.use("/api/auth", vehicleRouter);
app.use("/api/auth", invoiceRouter);
