require('dotenv').config({ path: '../.env' });

const app = require("./app");
const connectDB = require('./config/db');

const port = process.env.SERVER_PORT;

app.listen(port, async() => {
  console.log(`Server is running at http://localhost:${port}`);
  await connectDB();
});
