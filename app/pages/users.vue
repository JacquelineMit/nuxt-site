<script setup>
import { h, onMounted, ref, resolveComponent } from "vue";

definePageMeta({
  middleware: ["auth-guard"],
});

// Nuxt открыт на localhost:3000, сервер API — на localhost:3001
const API = "http://localhost:3001";

const data = ref([]);
const name = ref("");
const email = ref("");
const errorMessage = ref("");

async function fetchUsers() {
  try {
    const response = await fetch(`api/users/get`, {
      method: "GET",
      credentials: "include",
    });

    const result = await response.json();
    data.value = result.result ?? [];
    errorMessage.value = "";
  } catch (error) {
    console.error("Ошибка загрузки пользователей:", error);
    errorMessage.value = error.message;
  }
}

async function addUser() {
  const formData = new FormData();
  formData.append("name", name.value.trim());
  formData.append("email", email.value.trim());

  const response = await fetch(`api/user/create`, {
    method: "POST",
    body: formData,
    credentials: "include",
  });

  name.value = "";
  email.value = "";
  errorMessage.value = "";

  await fetchUsers();
}

// Загрузить пользователей при открытии страницы
onMounted(fetchUsers);

const UButton = resolveComponent("UButton");

const columns = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Имя" },
  { accessorKey: "email", header: "Электронная почта" },
  {
    id: "actions",
    header: "Действия",
    cell: ({ row }) =>
      h(UButton, {
        label: "Удалить",
        color: "error",
        variant: "soft",
        size: "sm",
        onClick: () => removeUser(row.original.id),
      }),
  },
];
</script>

<template>
  <main class="main">
    <h1 class="title">Таблица пользователей</h1>
    <form class="form" @submit.prevent="addUser">
      <UFormField class="cont-input" label="Name" name="name">
        <UInput
          v-model="name"
          placeholder="Имя пользователя"
          aria-label="Имя пользователя"
          required
        />
      </UFormField>
      <UFormField class="cont-input" label="Email" name="email">
        <UInput
          v-model="email"
          type="email"
          placeholder="Электронная почта"
          aria-label="Электронная почта"
          required
        />
      </UFormField>

      <UButton type="submit" label="Добавить пользователя" />
    </form>
    <UTable :data="data" :columns="columns" class="flex-1" />
  </main>
</template>

<style>
.main {
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  display: grid;
  place-items: center;
  background-color: #edf4ef;
  border: 10px solid #d4e3d8;
  border-radius: 20px;
}
.title {
  text-align: center;
  font-size: 30px;
  font-family: "Roboto", Arial, sans-serif;
  font-weight: bold;
}
.form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background-color: #eef9f1;
  border: 5px solid #d4e3d8;
  border-radius: 20px;
  padding: 30px;
}
</style>
