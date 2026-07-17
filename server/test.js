const mongoose = require("mongoose");

const uri =
  "mongodb://127.0.0.1:27017/zcare";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ CONNECTED");
    process.exit(0);
  })
  .catch((err) => {
    console.error("ERROR:", err);
    process.exit(1);
  });
