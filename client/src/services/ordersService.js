import { request } from "./api";

export function getOrders() {
  return request("/orders").then((page) => page.content || []);
}
