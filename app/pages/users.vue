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
  <MainForm title="Таблица">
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

    <template #after-form>
      <UTable :data="data" :columns="columns" />
    </template>
  </MainForm>
</template>
