// Run this file in mongosh. It uses hotelDB and the rooms collection.

use hotelDB

// Initial setup (run once; clear old records first if rerunning the whole file)
db.rooms.deleteMany({})
db.rooms.insertMany([
  { id: 1, name: "Cozy Standard", type: "Standard", view: "City View", pricePerNight: 2500, roomsLeft: 6 },
  { id: 2, name: "Royal Deluxe", type: "Deluxe", view: "Sea View", pricePerNight: 4500, roomsLeft: 0 },
  { id: 3, name: "Garden Standard", type: "Standard", view: "Garden View", pricePerNight: 2800, roomsLeft: 4 },
  { id: 4, name: "Ocean Deluxe", type: "Deluxe", view: "Sea View", pricePerNight: 5200, roomsLeft: 2 },
  { id: 5, name: "Presidential Suite", type: "Suite", view: "City View", pricePerNight: 9000, roomsLeft: 1 },
  { id: 6, name: "Family Suite", type: "Suite", view: "Garden View", pricePerNight: 7500, roomsLeft: 0 }
])

// Q5. Insert a Standard room and display all Standard rooms
db.rooms.insertOne({
  id: 7, name: "Budget Single", type: "Standard",
  view: "City View", pricePerNight: 1800, roomsLeft: 10
})
db.rooms.find({ type: "Standard" })

// Q6. Display names and prices from 2500 to 5000 (inclusive)
db.rooms.find(
  { pricePerNight: { $gte: 2500, $lte: 5000 } },
  { _id: 0, name: 1, pricePerNight: 1 }
)

// Q7. Available Deluxe and Suite rooms, highest price first
db.rooms.find({
  type: { $in: ["Deluxe", "Suite"] },
  roomsLeft: { $gt: 0 }
}).sort({ pricePerNight: -1 })

// Q8. Increase every Suite price by 500
db.rooms.updateMany(
  { type: "Suite" },
  { $inc: { pricePerNight: 500 } }
)

// Add amenity to room 3 without duplicates
db.rooms.updateOne(
  { id: 3 },
  { $addToSet: { amenities: "free-breakfast" } }
)

// Q9. One bulkWrite call; operations execute in listed order
db.rooms.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8, name: "Mountain View Deluxe", type: "Deluxe",
        view: "Mountain View", pricePerNight: 6000, roomsLeft: 3
      }
    }
  },
  {
    updateOne: {
      filter: { id: 1 },
      update: { $inc: { roomsLeft: -1 } }
    }
  },
  {
    updateOne: {
      filter: { id: 40 },
      update: { $set: { id: 40, pricePerNight: 3200 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { roomsLeft: 0 }
    }
  }
])

// Display final collection
db.rooms.find()
