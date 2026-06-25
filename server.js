const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/marketpro", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const leadSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    service: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Lead = mongoose.model("Lead", leadSchema);

app.post("/api/leads", async (req, res) => {
    try {
        const lead = new Lead(req.body);
        await lead.save();

        res.status(201).json({
            success: true,
            message: "Lead submitted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get("/api/leads", async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            data: leads
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});