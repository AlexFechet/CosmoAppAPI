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

export function getPicturesByStartEndDate(file : String, req_query) {
    let startDate = new Date(req_query.start_date);
    let endDate = new Date(req_query.end_date);

    let photoData = new Date(startDate);
    let result : object[] = [];
    while(photoData <= endDate) {
        let photos_result : object = getPictureByDate(file, photoData.toISOString().split("T")[0]);
        result.push(photos_result);
        photoData.setUTCDate(photoData.getUTCDate() + 1);
    }
    return result;
}

export function getCountService(file, count) {
    let data = fs.readFileSync(path.join(__dirname, '../responses/june05.json'), 'utf8').toString();
    let pictures : APOD[] = JSON.parse(data);
    fisherYatesShuffle(pictures);
    let result: object[] = [];
    let photos = pictures.slice(0, count);
    for(let i = 0; i < count; i++) {
        result.push(getPictureByDate(file, photos[i].date));
    }
    return result;
}

function fisherYatesShuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}