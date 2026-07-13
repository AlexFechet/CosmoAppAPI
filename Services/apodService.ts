import {APOD} from "../Models/APOD";
import {fileURLToPath} from "url";
import fs from "node:fs";
import path from "path";

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export function getPicture(file: String) {
    let data = fs.readFileSync(path.join(__dirname, file), 'utf8').toString();
    const photo : APOD = JSON.parse(data);
    if(photo === undefined) {
        return '404 Not Found';
    }
    return ({"data": photo.date, "title": photo.title, "explanation": photo.explanation, "url": photo.url});
}

export function getPictureByDate(file : String, date) {
    let data = fs.readFileSync(path.join(__dirname, '../responses/june05.json'), 'utf8').toString();
    const pictures : APOD[] = JSON.parse(data);
    let photo = pictures.find(p => p.date === date);
    if(photo === undefined) {
        return ({"error": '404 Not Found'});
    }
    return ({"data": photo.date, "title": photo.title, "explanation": photo.explanation, "url": photo.url});
}