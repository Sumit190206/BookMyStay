const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')    
}
main().then((res)=>{
    console.log("Database Connected");
}).catch(err=>{
    console.log(err);
})

const initDb = async()=>{
    await Listing.deleteMany({});
    initData.data  =initData.data.map((obj)=> ({...obj, owner:'6b1d3a5cb9d7e1efbd6e4d90'}));
    await Listing.insertMany(initData.data);
    console.log("Data Was initlize");
}

initDb();