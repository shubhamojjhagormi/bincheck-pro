const express = require("express");
const cors = require("cors");
const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

const app = express();
app.use(cors());

app.get("/api/bin/:bin", async (req, res) => {
    const bin = req.params.bin;
    try {
        const response = await fetch(`https://lookup.binlist.net/${bin}`);
        const data = await response.json();
        res.json({
            scheme: data.scheme || "N/A",
            type: data.type || "N/A",
            bank: data.bank?.name || "N/A",
            country: data.country?.name || "N/A"
        });
    } catch {
        res.status(500).json({ error: "Failed" });
    }
});

app.listen(process.env.PORT || 5000, () => console.log("Server running"));