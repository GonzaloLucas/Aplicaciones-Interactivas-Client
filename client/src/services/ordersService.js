import { request } from "./api";

export async function getOrders() {
  const page = await request("/orders");
  return page.content || [];
}
