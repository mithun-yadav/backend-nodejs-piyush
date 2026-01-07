const {defineConfig} = require("drizzle-kit");

const config = defineConfig({
    dialect: "postgresql",
    out: "./drizzle", // Where is the migrated schema and all of that
    schema: "./drizzle/schema.js",
    dbCredentials: {
        url: "postgres://postgres:admin@localhost:5432/mydb"
    }
})

module.exports = config