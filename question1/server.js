const express = require("express");
const connectToDb = require("./configs/mongodb.config");
const restaurantRouter = require("./routes/restaurant.routes");
const reviewRouter = require("./routes/review.routes");

const app = express();

connectToDb();
app.use(express.json());

app.use("/restaurant", restaurantRouter);
app.use("/review", reviewRouter);

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
