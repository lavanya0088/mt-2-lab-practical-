import express from "express";

const app = express();
const PORT = 4500;

app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Initial room records
let rooms = [
  { id: 1, name: "Cozy Standard", type: "Standard", view: "City View", pricePerNight: 2500, roomsLeft: 6 },
  { id: 2, name: "Royal Deluxe", type: "Deluxe", view: "Sea View", pricePerNight: 4500, roomsLeft: 0 },
  { id: 3, name: "Garden Standard", type: "Standard", view: "Garden View", pricePerNight: 2800, roomsLeft: 4 }
];

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Grand Hotel</h1><p>Book your comfortable stay with us.</p>");
});

app.get("/facilities", (req, res) => {
  res.status(200).send(`
    <h1>Grand Hotel Facilities</h1>
    <p>Check-in: 12:00 PM</p>
    <p>Check-out: 11:00 AM</p>
    <h2>Facilities</h2>
    <ul><li>Free Wi-Fi</li><li>Restaurant</li><li>Swimming Pool</li><li>Room Service</li></ul>
  `);
});

// Q2: JSON responses
app.get("/rooms", (req, res) => {
  res.status(200).json(rooms);
});

// Keep this route before /rooms/:id
app.get("/rooms/available", (req, res) => {
  res.status(200).json(rooms.filter(room => room.roomsLeft > 0));
});

app.get("/rooms/:id", (req, res) => {
  const room = rooms.find(room => room.id === Number(req.params.id));
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.status(200).json(room);
});

// Q3: Add a room
app.post("/rooms", (req, res) => {
  const { id, name, type, view, pricePerNight, roomsLeft } = req.body;

  if (
    id === undefined || !name || !type || !view ||
    pricePerNight === undefined || roomsLeft === undefined ||
    typeof pricePerNight !== "number" || pricePerNight <= 0
  ) {
    return res.status(400).json({ message: "Missing fields or invalid pricePerNight" });
  }

  if (rooms.some(room => room.id === Number(id))) {
    return res.status(409).json({ message: "Room ID already exists" });
  }

  const newRoom = { id: Number(id), name, type, view, pricePerNight, roomsLeft };
  rooms.push(newRoom);
  res.status(201).json({ message: "Room added successfully", room: newRoom });
});

// Update room details without changing its id
app.put("/rooms/:id", (req, res) => {
  const room = rooms.find(room => room.id === Number(req.params.id));
  if (!room) return res.status(404).json({ message: "Room not found" });

  const { id, ...updates } = req.body;
  Object.assign(room, updates);
  res.status(200).json({ message: "Room updated successfully", room });
});

// Delete a room
app.delete("/rooms/:id", (req, res) => {
  const index = rooms.findIndex(room => room.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Room not found" });

  const deletedRoom = rooms.splice(index, 1)[0];
  res.status(200).json({ message: "Room deleted successfully", room: deletedRoom });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
