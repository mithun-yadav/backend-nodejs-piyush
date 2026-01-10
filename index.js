const db = require("./db");
// require("dotenv/config");
const { userTable } = require("./drizzle/schema");

async function getAllUsers() {
  const users = await db.select().from(userTable);
  console.log(users);
  return users;
}

async function createUser({ id, name, email }) {
  await db.insert(userTable).values({
    id,
    name,
    email,
  });
  console.log(`User ${name} created successfully.`);
}

getAllUsers();
// createUser({ id: 7, name: "Urmila", email: "abc@gmail.com" });
// createUser({ id: 8, name: "Lilabati", email: "def@gmail.com" });

// createUser({ name: "Mithun", email: "mithun@gmail.com" });
// createUser({ name: "Krishna", email: "krishna@gmail.com" });
