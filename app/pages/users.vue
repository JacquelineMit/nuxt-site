<script setup>
import { h, onMounted, ref, resolveComponent } from "vue";
import { fetchUsers, addUser } from "~/api";

definePageMeta({
  middleware: ["auth-guard"],
});

const data = ref([]);
const name = ref("");
const email = ref("");

const onAddUser = async () => {
  await addUser({
    name: name.value.trim(),
    email: email.value.trim(),
  });
  updateTable();
  clearUserData();
};

const clearUserData = () => {
  name.value = "";
  email.value = "";
};

const updateTable = async () => {
  data.value = await fetchUsers();
};

onMounted(updateTable);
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
    <form class="form" @submit.prevent="onAddUser">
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

<style scoped>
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
