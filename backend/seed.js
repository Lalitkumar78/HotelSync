// Quick seed script: creates one warden, one hostel, one block, and a few rooms
// so you have data to test against immediately after setup.
// Run with: node seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Warden = require("./models/Warden");
const Hostel = require("./models/Hostel");
const Block = require("./models/Block");
const Room = require("./models/Room");

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Seeding...");

  await Promise.all([Warden.deleteMany({}), Hostel.deleteMany({}), Block.deleteMany({}), Room.deleteMany({})]);

  const passwordHash = await bcrypt.hash("Warden@123", 10);
  const warden = await Warden.create({
    fullName: "Dr. Anita Sharma",
    email: "warden@hostelsync.test",
    passwordHash,
    role: "admin",
  });

  const hostel = await Hostel.create({
    name: "Aravali Boys Hostel",
    type: "boys",
    address: "Campus Road, Block 3",
    wardenId: warden._id,
    amenities: ["wifi", "laundry", "mess"],
  });

  const block = await Block.create({
    hostelId: hostel._id,
    blockName: "A",
    totalFloors: 3,
    floors: [
      { floorNumber: 1, totalRooms: 4 },
      { floorNumber: 2, totalRooms: 4 },
      { floorNumber: 3, totalRooms: 4 },
    ],
  });

  const rooms = [];
  for (let floor = 1; floor <= 3; floor++) {
    for (let i = 1; i <= 4; i++) {
      rooms.push({
        hostelId: hostel._id,
        blockId: block._id,
        floorNumber: floor,
        roomNumber: `A-${floor}0${i}`,
        roomType: i % 2 === 0 ? "double" : "single",
        capacity: i % 2 === 0 ? 2 : 1,
        amenities: ["attached_bath", "wifi"],
        rent: i % 2 === 0 ? 18000 : 24000,
      });
    }
  }
  await Room.insertMany(rooms);

  console.log("Seed complete:");
  console.log(`  Warden login -> email: warden@hostelsync.test / password: Warden@123`);
  console.log(`  Hostel: ${hostel.name} (${rooms.length} rooms across 3 floors)`);

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
