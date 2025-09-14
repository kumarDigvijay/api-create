const express = require('express')
const app = express()
const studentRoutes = require('./routes/student.route')
const connectDB = require('./config/database')

connectDB()
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.use('/api/students', studentRoutes)

const PORT =process.env.PORT
app.listen(PORT, () => {
    console.log(`server is on ${PORT}`);

})