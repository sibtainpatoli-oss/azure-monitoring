const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

let requestCount = 0;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/request", (req, res) => {

    requestCount++;

    console.log(`Request received: ${requestCount}`);

    res.json({
        message: "Request successfully received by the server",
        requestCount: requestCount
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});