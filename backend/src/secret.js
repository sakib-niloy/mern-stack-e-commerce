require('dotenv').config();
const serverPort = process.env.SERVER_PORT;
const mongodbURL = process.env.MONGODB_ATLAS_URL || "mongodb://localhost:27017/ECommerceDB"

const defalultImagePath = process.env.DEFAULT_USER_IMAGE_PATH;

module.exports = {serverPort,mongodbURL,defalultImagePath};