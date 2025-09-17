const express = require('express');
const app = express();
const port = 4000;

let keyDict = {};

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/set', (req, res) => {
    for (let [k, v] of Object.entries(req.query)) {
        keyDict[k] = v;

        console.log("Incoming pair to store:");
        console.log(k, v);
    }

    console.log("Current saved Keys:")
    console.log(keyDict);
    
    res.send(req.query);
});

app.get('/get', (req, res) => {
    console.log("Current saved Keys:");
    console.log(keyDict);
    if (req.query && req.query.key && keyDict[req.query.key]) {
        res.send(keyDict[req.query.key]);
    }
    else {
        res.send("not found");
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});