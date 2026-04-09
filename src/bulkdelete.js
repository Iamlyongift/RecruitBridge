const mongoose = require("mongoose");
const User = require('./models/user.model');

// Replace with your actual MongoDB connection string
// const mongoURI = "your_mongodb_connection_string";

// Define your User model (if not already defined in another file)
// const User = mongoose.model("User", new mongoose.Schema({ name: String }));

async function bulkDeleteUsers() {
  try {
    // await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });

    // Delete all users except those where `name` contains "Rikruta" or "Muslim"
    const result = await User.deleteMany({
      name: { $not: { $regex: "Rikruta|Muslim", $options: "i" } }
    });

    console.log(`Deleted ${result.deletedCount} users.`);
  } catch (error) {
    console.error("Error deleting users:", error);
  } finally {
    await mongoose.disconnect();
  }
}

bulkDeleteUsers();
