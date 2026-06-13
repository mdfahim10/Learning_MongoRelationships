const mongoose = require("mongoose");
const { Schema } = mongoose;

// Connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
  console.log("Connection Successful");
}

main().catch((err) => console.log(err));

// ================= USER SCHEMA =================

const userSchema = new Schema({
  username: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

// ================= POST SCHEMA =================

const postSchema = new Schema({
  content: String,
  likes: Number,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const Post = mongoose.model("Post", postSchema);

// ================= DEMO FUNCTION =================

async function demo() {
  try {
    // Clear old data (optional)
    await User.deleteMany({});
    await Post.deleteMany({});

    // Create User
    let user = new User({
      username: "mdfahim",
      email: "fahim@gmail.com",
    });

    await user.save();

    console.log("\nUser Created:");
    console.log(user);

    // Create Posts
    let post1 = await Post.create({
      content: "My first Instagram post!",
      likes: 150,
      user: user._id,
    });

    let post2 = await Post.create({
      content: "Learning MongoDB Relationships",
      likes: 250,
      user: user._id,
    });

    let post3 = await Post.create({
      content: "Building MERN Projects",
      likes: 500,
      user: user._id,
    });

    console.log("\nPosts Created:");
    console.log(post1);
    console.log(post2);
    console.log(post3);

    // Fetch Posts with User Details
    const posts = await Post.find().populate("user");

    console.log("\nPosts After Populate:");
    console.log(JSON.stringify(posts, null, 2));

  } catch (err) {
    console.log(err);
  } finally {
    mongoose.connection.close();
  }
}

setTimeout(demo, 1000);