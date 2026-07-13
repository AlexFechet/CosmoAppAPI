import express from 'express';
import * as fs from "node:fs";
import path from 'path';
import { fileURLToPath } from 'url';
import {dataInterface} from "../fileTypes/dataInterface";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8000;
app.use(express.json());
const router = express.Router();
router.get('/test', (req, res) => res.send('Hello world !'));
app.use('/', router);

router.get('/apod/today', (req, res) => {
    let data = fs.readFileSync(path.join(__dirname, '../responses/today.json'), 'utf8').toString();
    res.send(JSON.parse(data));
});

router.get('/apod/photos/:date', (req, res) => {
    let data = fs.readFileSync(path.join(__dirname, '../responses/june05.json'), 'utf8').toString();

    const pictures : dataInterface[] = JSON.parse(data);

    let pictureData = req.params.date;

    let photo = pictures.find(p => p.date === pictureData);

    if(photo === undefined) {
        res.send('404 Not Found');
    } else {
        res.send({"data": photo.date, "title": photo.title, "explanation": photo.explanation, "url": photo.url});
    }
});

app.listen(port, () => {
    console.log(`Test backend is running on port ${port}`);
});
