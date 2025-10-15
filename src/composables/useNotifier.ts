import { useNotificationStore } from '@/stores/useNotificationStore';

export const useNotifier = () => {
    const store = useNotificationStore();

    const showSuccess = (message: string) => {
        store.addNotification(message, 'success');
    };

    const showError = (message: string) => {
        store.addNotification(message, 'error');
    };

    const showInfo = (message: string) => {
        store.addNotification(message, 'info');
    };

    const showWarning = (message: string) => {
        store.addNotification(message, 'warning');
    };

    return {
        showSuccess,
        showError,
        showInfo,
        showWarning,
    };
};