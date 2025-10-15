<template>
  <div class="demo-card">
    <h2>Демонстрация 1: Отправка по кнопке</h2>
    <p>Просто декілька кнопок, який відправляє один і той самий текст з різними типами повідомлення.</p>
    <div class="button-group">
      <button @click="showSuccess('Операция успешно завершена!')">Успех (Success)</button>
      <button @click="showError('Произошла критическая ошибка!')">Ошибка (Error)</button>
      <button @click="showInfo('Обновление системы запланировано на 03:00.')">Информация (Info)</button>
      <button @click="showWarning('Ваша подписка скоро истечет.')">Предупреждение (Warning)</button>
    </div>

    <div class="form-demo">
      <h2>Демонстрация 2: Кастомное сообщение</h2>
      <input v-model="customMessage" placeholder="Текст сообщения" type="text" />
      <select v-model="customType">
        <option value="info">Info</option>
        <option value="success">Success</option>
        <option value="error">Error</option>
        <option value="warning">Warning</option>
      </select>
      <button @click="sendCustomNotification" :disabled="!customMessage">Отправить</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useNotifier } from '@/composables/useNotifier';
import type { NotificationType } from '@/types/notification';

const { showSuccess, showError, showInfo, showWarning } = useNotifier();

const customMessage = ref('Пользовательское уведомление!');
const customType = ref<NotificationType>('info');

const sendCustomNotification = () => {
  switch (customType.value) {
    case 'success': showSuccess(customMessage.value); break;
    case 'error': showError(customMessage.value); break;
    case 'warning': showWarning(customMessage.value); break;
    case 'info':
    default: showInfo(customMessage.value); break;
  }
  customMessage.value = '';
};
</script>

<style scoped>
.demo-card {
  padding: 20px;
  margin: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  max-width: 600px;
}
.button-group button, .form-demo button {
  margin: 5px;
  padding: 10px;
}
.form-demo {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px dashed #eee;
}
.form-demo input, .form-demo select {
  margin-right: 10px;
  padding: 8px;
}
</style>