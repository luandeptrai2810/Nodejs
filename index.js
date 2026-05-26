require("dotenv").config()
const express = require('express')
const app = express()
const port = process.env.PORT
const route = require("./Routes/client/index.route.js")
app.set("views","./views");
app.set("view engine","pug");
app.use(express.static("public"))
//Route
route(app)
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})