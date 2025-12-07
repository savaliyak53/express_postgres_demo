import { faker } from "@faker-js/faker";
import { connectDatabase } from "../models/index.js";
import { User, Post, Comment } from "../models/index.js";

const seedDatabase = async () => {
  try {
    console.log("🔄 Connecting to database...");
    await connectDatabase();

    console.log("🗑️  Clearing existing data...");
    await Comment.destroy({ where: {} });
    await Post.destroy({ where: {} });
    await User.destroy({ where: {} });

    console.log("👥 Creating users...");
    const users = [];
    for (let i = 0; i < 1000; i++) {
      const user = await User.create({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        age: faker.number.int({ min: 18, max: 80 }),
      });
      users.push(user);
    }
    console.log(`✅ Created ${users.length} users`);

    console.log("📝 Creating posts...");
    const posts = [];
    for (let i = 0; i < 2000; i++) {
      const randomUser = faker.helpers.arrayElement(users);
      const post = await Post.create({
        title: faker.lorem.sentence(),
        content: faker.lorem.paragraphs(3),
        userId: randomUser.id,
      });
      posts.push(post);
    }
    console.log(`✅ Created ${posts.length} posts`);

    console.log("💬 Creating comments...");
    const comments = [];
    for (let i = 0; i < 3000; i++) {
      const randomPost = faker.helpers.arrayElement(posts);
      const randomUser = faker.helpers.arrayElement(users);
      const comment = await Comment.create({
        content: faker.lorem.paragraph(),
        postId: randomPost.id,
        userId: randomUser.id,
      });
      comments.push(comment);
    }
    console.log(`✅ Created ${comments.length} comments`);

    console.log("\n🎉 Database seeding completed successfully!");
    console.log(`📊 Summary:`);
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Posts: ${posts.length}`);
    console.log(`   - Comments: ${comments.length}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

export default seedDatabase;
