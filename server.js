require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");
const authRoutes = require("./src/routes/auth.routes");

connectDB();
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
