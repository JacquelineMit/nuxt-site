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

export async function fetchUsers() {
  const response = await fetch(`api/users/get`, {
    method: "GET",
    credentials: "include",
  });

  const body = await response.json();
  return body.result;
}

export async function addUser(user) {
  const formData = new FormData();
  formData.append("name", user.name);
  formData.append("email", user.email);
  const response = await fetch(`api/user/create`, {
    method: "POST",
    body: formData,
    credentials: "include",
  });
  const body = await response.json();
  await fetchUsers();
  return body.result;
}
