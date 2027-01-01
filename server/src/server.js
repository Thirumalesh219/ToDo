const app = require("./app");
const mongoose = require("mongoose");
const initializeCronJobs = require('./jobs/sampleScheduler');
require("dotenv").config();

mongoose.connect(process.env.MONGO_URL).then(console.log("MongoDB Connected"));
initializeCronJobs();

const port = process.env.PORT || 3000;
app.listen(port, (req, res) => {
  console.log(`Running at http://localhost:${port}`);
});
