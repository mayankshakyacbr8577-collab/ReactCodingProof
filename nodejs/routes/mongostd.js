const exprwss = require('express-ws');
const express = require('express');
const router = express.Router();
const Student = require('../db/StudentSchema');
router.ws("/", async(ws, req) => {
    try {
        const studentsData = await Student.find();
        if(!studentsData) {
            ws.close();
            return;
        }
        ws.send(JSON.stringify(studentsData));
    }
    catch (error) {
        ws.close();
    }
});

module.exports = router;