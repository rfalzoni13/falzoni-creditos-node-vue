import moment from "moment";

export const useDate = (date: Date) => {
    return moment(date).format('DD/MM/YYYY');
}
