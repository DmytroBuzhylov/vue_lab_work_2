import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Notification, NotificationType } from '@/types/notification';

export const useNotificationStore = defineStore('notification', () => {
    const notifications = ref<Notification[]>([]);
    let nextId = 0;

    const addNotification = (message: string, type: NotificationType) => {
        const notification: Notification = {
            id: nextId++,
            message,
            type,
        };
        notifications.value.push(notification);
    };

    const removeNotification = (id: number) => {
        notifications.value = notifications.value.filter(n => n.id !== id);
    };

    return { notifications, addNotification, removeNotification };
});