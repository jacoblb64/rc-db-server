const express = require('express');
const app = express();
module.exports = app;

const port = 4000;
let keyDict = {};

app.get('/', (req, res) => {
    res.send('Hello World!');
});

/**
 * When your server receives a request on http://localhost:4000/set?somekey=somevalue
 * it should store the passed key and value in memory. 
 */
app.get('/set', (req, res) => {
    if (Object.entries(req.query).length > 0) {
        for (let [k, v] of Object.entries(req.query)) {
            keyDict[k] = v;

            console.log("Incoming pair to store:");
            console.log(k, v);
        }

        console.log("Current saved Keys:")
        console.log(keyDict);
        
        res.setHeader("Content-Type", "application/json");
        res.send(req.query);
    }
    else {
        res.setHeader("Content-Type", "text/plain");
        res.status(400).send("no query params sent");
    }

});

/**
 * When it receives a request on http://localhost:4000/get?key=somekey
 * it should return the value stored at somekey.
 */
app.get('/get', (req, res) => {
    res.setHeader("Content-Type", "text/plain");

    console.log("Current saved Keys:");
    console.log(keyDict);
    if (req.query && req.query.key && keyDict[req.query.key]) {
        res.send(keyDict[req.query.key]);
    }
    else {
        res.status(400).send("not found");
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});