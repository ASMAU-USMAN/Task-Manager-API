require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 3000,
    APP_NAME: process.env.APP_NAME || 'Task Manager API'
};