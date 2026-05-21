const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
.then(async () => {
    console.log("connected to DB");

    await Listing.deleteMany({});

    // ✅ YAHI EK LINE CHANGE HAI
    initData.data = initData.data.map((obj) => ({...obj, owner:"69f9d4455be3a37ee9fcb81d"}));
    
    await Listing.insertMany(initData.data);

    console.log("data was initialized");
    mongoose.connection.close();
})
.catch((err) => {
    console.log(err);
});