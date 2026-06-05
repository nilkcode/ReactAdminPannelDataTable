import { format } from "date-fns";

export const FormateDate = (date) => {
  return format(new Date(date), "dd MMM yyyy");
};