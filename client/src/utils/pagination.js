import { PAGE_SIZE } from "../config/constants";

export const getPageCount = (total) =>
  Math.max(1, Math.ceil(total / PAGE_SIZE));
