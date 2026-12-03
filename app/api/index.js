export async function checkAuth() {
  const requestFetch = await useRequestFetch();

  let data;
  try {
    data = requestFetch("/api/check-auth", {
      credentials: "include",
    });
  } catch {
    return null;
  }

  return data;
}
