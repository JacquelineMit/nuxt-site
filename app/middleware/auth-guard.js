import { checkAuth } from "~/api";

export default defineNuxtRouteMiddleware(async (to, from) => {
  const res = await checkAuth();
  if (!res.result) {
    navigateTo("/");
  }
});
