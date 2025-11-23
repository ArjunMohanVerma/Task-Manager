import mongoose from 'mongoose';

const DB = async ()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
} catch(error){
    console.log(error);
}
};
export default DB;