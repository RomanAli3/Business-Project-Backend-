import app from "./app.js";
import ConnectDB from "./DB/db.js";
ConnectDB()
app.listen(process.env.PORT ,()=>{
    console.log(`App is listening on ${process.env.PORT}`)
})