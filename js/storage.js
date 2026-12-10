// Сохранение черновика в браузере.
import { state, normalize, resetState } from './state.js';

export const storageKey = 'brandbook-draft';
let message = '';

export function loadDraft() {
    try {
        const raw = localStorage.getItem(storageKey);
        if (raw !== null) Object.assign(state, normalize(JSON.parse(raw)));
        // Проверяем возможность записи, даже если черновика ещё нет.
        localStorage.setItem(storageKey, JSON.stringify(state));
        message = 'Черновик сохраняется автоматически в этом браузере.';
    } catch (error) {
        resetState();
        message = 'Не удалось прочитать или сохранить черновик. Можно продолжить работу.';
    }
    renderStorageStatus();
}

export function saveDraft() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(state));
        message = 'Черновик сохраняется автоматически в этом браузере.';
    } catch (error) {
        message = 'Хранилище недоступно. Можно продолжить работу без сохранения.';
    }
    renderStorageStatus();
}

export function renderStorageStatus() {
    document.getElementById('storageStatus').textContent = message;
}
