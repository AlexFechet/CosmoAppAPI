import {getPicture, getPictureByDate} from "../Services/apodService";
import {APOD} from "../Models/APOD";

export default class apodController {
    public constructor() {
    }

    static getTodayPicture(file: string) {
        return getPicture(file);
    }

    static getDateSpecificPicture(file: string, req) {
        return getPictureByDate(file, req.params.date);
    }

    static getPicturesStartEndDate(file: string, req_query) {
        let start_date = req_query.start_date || undefined;
        let end_date = req_query.end_date || undefined;
        if(start_date === undefined || end_date === undefined) {
            return 'bad dates'
        }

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
}