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

async function fetchUsers() {
  const fet = await requestFetch("/api/get", {
    method: "GET",
    credentials: "include",
  });
  const data = await fet.json();
  renderUsers(data.result);
}

export async function addUser(user) {
  await requestFetch("/api/create", {
    method: "POST",
    body: user,
    credentials: "include",
  });
  await fetchUsers();
}
