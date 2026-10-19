import { request } from "./api";

export function getOrders() {
  return request("/orders").then((page) => page.content || []);
}

export function getMyOrders() {
  return request("/orders/my-orders").then((page) => page.content || []);
}
