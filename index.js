const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
//app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.listen(3000, () => console.log("Listening on port 3000"));

app.use("/", require("./routes/authRoute"));
