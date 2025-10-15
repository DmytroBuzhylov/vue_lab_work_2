<template>
  <div class="notifications-center">
    <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="['notification', notification.type]"
        @click="removeNotification(notification.id)"
    >
      {{ notification.message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useNotificationStore } from '@/stores/useNotificationStore';
import type { Notification } from '@/types/notification';

const store = useNotificationStore();
const { notifications } = storeToRefs(store);
const { removeNotification } = store;

const TIMEOUT_DURATION = 3000;

watch(notifications, (newNotifications, oldNotifications) => {
  if (newNotifications.length > oldNotifications.length) {
    const newNotification = newNotifications[newNotifications.length - 1];

    setTimeout(() => {
      if (store.notifications.some(n => n.id === newNotification.id)) {
        removeNotification(newNotification.id);
      }
    }, TIMEOUT_DURATION);
  }
}, { deep: true });

</script>

<style scoped>
.notifications-center {
  position: fixed;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notification {
  padding: 10px 20px;
  border-radius: 5px;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.success {
  background-color: green;
}
.error {
  background-color: red;
}
.info {
  background-color: deepskyblue;
}
.warning {
  background-color: orange;
}
</style>