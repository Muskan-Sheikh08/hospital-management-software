import mongoose from 'mongoose';

let connectDb = (DATABASE) =>{
return    mongoose
.connect(DATABASE)
.then(()=>{
    console.log("server connected to database successfully")
})
.catch((error)=>{
    console.log(error)
})
}

export default connectDb;