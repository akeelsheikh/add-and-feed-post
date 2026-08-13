// const app=require('./src/app');

// //fix error dns
// const  dns=require("dns")
// //change dns
// dns.setServers(["1.1.1.1","0.0.0.0"]);


// app.listen(3000,() =>{
//   console.log("server is running on port 3000");
  
// })

require("dotenv").config()
const app = require('./src/app');
const connectDB = require('./src/db/db'); // path adjust if needed

const  dns=require("dns")
//change dns
dns.setServers(["1.1.1.1","0.0.0.0"]);

connectDB(); // 🔥 THIS LINE WAS MISSING

app.listen(3000, () => {
  console.log("server is running on port 3000");
});