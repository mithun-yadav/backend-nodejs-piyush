const db = require("./db");
const {userTable} = "./drizzle/schema.js";

async function getAllUsers(){
    const users = await db.select().from(userTable);
    console.log(users);
    return users;
}

async function createUser({id, name, email}){
    await db.insert(userTable).values({
        id,
        name,
        email
    })
}

// getAllUsers();
createUser({id:1,name:"Mithun", email: "mithun@gmail.com"});
createUser({id:1,name:"Krishna", email: "krishna@gmail.com"});