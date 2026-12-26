import mongoose from 'mongoose'

const ConnectDB =async ()=>{
    try {
        mongoose.connect(process.env.MONGODB_URI)
        .then(()=>{
            console.log("MonogoDB connected successfully")
        })
        .catch((err)=>{
            console.log("Error while connecting")
        })
    } catch (error) {
        console.log("error while connecting db")
    }
}

export default ConnectDB