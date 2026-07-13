import {getCountPictures, getPicture, getPictureByDate, getPicturesByStartEndDate} from "../Services/apodService";
import {APOD} from "../Models/APOD";
import fs from "node:fs";
import path from "path";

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

        return getPicturesByStartEndDate(file, req_query);
    }

    static getPicturesWithPagination(file: string, req_query) {
        let start_date = req_query.start_date || undefined;
        let end_date = req_query.end_date || undefined;
        let count = req_query.count || undefined;

        let paginationStart = req_query.pagination_start || undefined;
        let paginationEnd = req_query.pagination_end || undefined;

        if(paginationStart === undefined || paginationEnd === undefined) {
            return 'bad parameters'
        }

        let result: object[] = [];

        // if(start_date === undefined || end_date === undefined) {
        //     if(count !== undefined) {
        //         result =
        //     }
        // }

        if(count === undefined) {
            if(start_date !== undefined && end_date !== undefined) {
                result = getPicturesByStartEndDate(file, req_query);
            }
        }

        console.log(paginationStart, paginationEnd, result.length);
        return result.slice(paginationStart, paginationEnd + 1);
    }

    static getPicturesCount(file: string, count: number) {
        let result: object[] = [];
        let pictures = getCountPictures(file, count);
        for(let i = 0; i < count; i++) {
            result.push(getPictureByDate(file, pictures[i].date));
        }
        return result;
    }
}