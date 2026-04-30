const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let shipments = [];

// CREATE
app.post("/shipments", (req, res) => {
  const newShipment = {
    id: Date.now(),
    ...req.body,
  };
  shipments.push(newShipment);
  res.json(newShipment);
});

// READ ALL
app.get("/shipments", (req, res) => {
  res.json(shipments);
});

// READ ONE
app.get("/shipments/:id", (req, res) => {
  const shipment = shipments.find(s => s.id == req.params.id);
  res.json(shipment);
});

// UPDATE
app.put("/shipments/:id", (req, res) => {
  shipments = shipments.map(s =>
    s.id == req.params.id ? { ...s, ...req.body } : s
  );
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/shipments/:id", (req, res) => {
  shipments = shipments.filter(s => s.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
