const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(express.static("public"));
app.use(express.json());

const storage = multer.diskStorage({
 destination: function (req, file, cb) {
  cb(null, "uploads/");
 },
 filename: function (req, file, cb) {
  cb(null, Date.now() + path.extname(file.originalname));
 }
});

const upload = multer({ storage: storage });

app.post("/upload", upload.single("image"), (req, res) => {

 const vendors = [
  {name:"Delhi Glass House", rating:"4.5"},
  {name:"Modern Furniture Works", rating:"4.3"},
  {name:"Premium Wood Designs", rating:"4.6"}
 ];

 res.json({
  message:"Image uploaded successfully",
  vendors:vendors
 });

});

app.listen(3000, ()=>{
 console.log("Server running on port 3000");
});