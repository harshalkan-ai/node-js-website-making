const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
const PORT = 2000;

// 🔥 Middleware (IMPORTANT)
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// 🔥 Schema
const contactSchema = new mongoose.Schema({
    name: String,
    icecream: String,
    email: String,
    password: String,
    address: String
});

const Contact = mongoose.model("Contact", contactSchema);

// 🔥 Routes
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.get("/payment", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "payment.html"));
});
app.get("/view", (req, res) => {
    res.redirect("/payment");   // or any page you want
});
app.get("/search", (req, res) => {
    res.redirect("/contact");   // or any page you want
});

// 🔥 POST ROUTE (SAVE DATA)
app.post("/contact", async (req, res) => {
    try {
        console.log("BODY:", req.body);

        const newContact = new Contact(req.body);

        const savedData = await newContact.save();

        console.log("✅ SAVED DATA:", savedData);

        res.send("Form submitted successfully! ✅");

    } catch (error) {
        console.log("🔥 ERROR:", error.message);
        res.send("Error saving data ❌");
    }
});

// 🔥 CONNECT DATABASE + START SERVER
mongoose.connect("mongodb://harshalkan_db_user:Harshal123@ac-9wxalbw-shard-00-00.g3c8mta.mongodb.net:27017,ac-9wxalbw-shard-00-01.g3c8mta.mongodb.net:27017,ac-9wxalbw-shard-00-02.g3c8mta.mongodb.net:27017/icecreamDB?ssl=true&replicaSet=atlas-z89zik-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => {
    console.log("✅ MongoDB Connected Successfully");

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.log("❌ MongoDB Error:", err);
});