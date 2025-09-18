const express = require('express');
const fs = require('fs');
const app = express();
module.exports = app;

const PORT = 4000;
const DB_FILE = "./db.json"

/**
 * basic hello world, can also probe to confirm server is online
 */
app.get('/', (req, res) => {
    res.send('Hello World!');
});

/**
 * When your server receives a request on http://localhost:4000/set?somekey=somevalue
 * it should store the passed key and value in memory. 
 */
app.get('/set', (req, res) => {
    // retrieve our "database" from file storage
    // needed to overwrite a 'hit'
    let keyDict = JSON.parse(fs.readFileSync(DB_FILE));

    if (Object.entries(req.query).length > 0) {
        for (let [k, v] of Object.entries(req.query)) {
            keyDict[k] = v;

            console.log("Incoming pair to store:");
            console.log(k, v);
        }

        console.log("Current saved Keys:")
        console.log(keyDict);

        // persist the key dictionary back to our "database"
        fs.writeFileSync(DB_FILE, JSON.stringify(keyDict));
        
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

    // retrieve our "database" from file storage
    const keyDict = JSON.parse(fs.readFileSync(DB_FILE));
    console.log("Current saved Keys:");
    console.log(keyDict);

    if (req.query && req.query.key && keyDict[req.query.key]) {
        res.send(keyDict[req.query.key]);
    }
    else {
        res.status(400).send("not found");
    }
});

try {
    app.listen(PORT, () => {
        console.log(`Example app listening on port ${PORT}`)
    });
} catch (err) {
    console.log(err);
}
