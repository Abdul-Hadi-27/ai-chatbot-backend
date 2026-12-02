const mongoose = require('mongoose')

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Database connected successfully')
    } catch (error) {
        console.error('Error connecting to the Database', error)
        process.exit(1)
    }
}

module.exports = connectDB