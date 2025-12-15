const mongoose = require('mongoose')
const colors = require('colors')

const connectDb = async () => {
    try {
        // process.env.MONGO_URL ?? 
        await mongoose.connect('mongodb+srv://mayangasura121_db_user:DBuSER170@cluster0.qu0ztqz.mongodb.net/', { useNewUrlParser: true, useUnifiedTopology: true })
        console.log(`connected to database ${mongoose.connection.host}`, colors.bgCyan)
        
    } catch (error) {
        console.log(`DB error ${error}`,colors.bgRed)
    }
}

module.exports = {connectDb}