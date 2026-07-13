import express from 'express';
import * as fs from "node:fs";
import path from 'path';
import { fileURLToPath } from 'url';
import {APOD} from "../Models/APOD";
import apodController from "../Controller/apodController";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8000;
app.use(express.json());
const router = express.Router();
router.get('/test', (req, res) => res.send('Hello world !'));
app.use('/', router);

router.get('/apod/today', (req, res) => {
    res.send(apodController.getTodayPicture('../responses/today.json'));
});

router.get('/apod/photos/:date', (req, res) => {
    res.send(apodController.getDateSpecificPicture('../responses/june05.json', req));
});

router.get('/apod/photos/', (req, res) => {
    let paginationStart = req.query.pagination_start || undefined;
    let paginationEnd = req.query.pagination_end || undefined;
    let count = req.query.count;

    if(paginationStart !== undefined || paginationEnd !== undefined) {
        res.send(apodController.getPicturesWithPagination('../responses/june05.json', req.query));
    } else if(count !== undefined) {
        res.send(apodController.getPicturesCount('../responses/june05.json', count));
    } else {
        res.send(apodController.getPicturesStartEndDate('../responses/june05.json', req.query));
    }
});

app.listen(port, () => {
    console.log(`Test backend is running on port ${port}`);
});
