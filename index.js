const express = require("express")
const app = express()
const mongoose = require("mongoose")
const dotenv = require('dotenv')

app.use(express.json())
dotenv.config()
//import routes
const userRoute = require("./routes/user")
const authRoute = require("./routes/auth")
const productRoute = require("./routes/product")
const cartRoute = require("./routes/cart")
const orderRoute = require("./routes/order")



mongoose.connect(process.env.MONGO_URL)
.then(() => 
    console.log("DB Connection Successfull!!!"))

    .catch((err) => 
        console.log(err));

app.use("/api/auth",authRoute);
app.use("/api/users",userRoute); 
app.use("/api/products",productRoute);
app.use("/api/carts",cartRoute);
app.use("/api/orders",orderRoute);




// "/api/users": The base path prefix for this group of routes.
// userRoute: A separate file or module where all /users-related routes are defined.

app.listen(process.env.PORT || 5000, () => {
    console.log("Backend server is running")
})