import mongoose from "mongoose"

const connect=async()=>{
    await mongoose.connect("mongodb://localhost:27017/notes_of_taranjeet");
}
export default connect;