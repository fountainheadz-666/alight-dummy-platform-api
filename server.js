const express = require('express');
// ...existing code...
const app = express();
const port = process.env.PORT || 3000;

const dummyData = require('./data.json');

app.get('/getHealthDatachange', (req, res) => {
    let prsnIntnId = req.query.personIntnId;
    let planBrndCd = req.query.planBrndCd;
    console.log("Received query parameters:", req.query);

    // If neither query parameter provided, return all data
    if (!prsnIntnId && !planBrndCd) {
        console.log("No query parameters provided, returning all data.");
        return res.json(dummyData);
    }else {
        let filteredData = dummyData.dataAssignments;
        if (prsnIntnId != null) {
            filteredData = filteredData.filter(item => item.prsnIntnId === prsnIntnId);
           
    }

        if (planBrndCd != null) {
            filteredData = filteredData.filter(item => item.planBrndCd === planBrndCd);
        }

        return res.json(filteredData);
    }   

    
});


// Route with a single path variable
app.get('/getHealthDatachange/:personIntnId', (req, res) => {
    const personIntnId = req.params.personIntnId;
    const filteredData = dummyData.dataAssignments.filter(item => item.prsnIntnId === personIntnId);
    res.json(filteredData);
});

app.listen(port, () => {
    console.log(`API listening at http://localhost:${port}`);
});
// ...
