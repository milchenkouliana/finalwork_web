// Общие данные и состояние конструктора.
export const palettes = [
    { name: 'Красный манифест', colors: ['#B92B32', '#F5B6C8', '#24191C', '#E9AD59'], accent: 3 },
    { name: 'Черничный джем', colors: ['#29267D', '#D8ED79', '#ABA4EB', '#171631'], accent: 2 },
    { name: 'Ботаника', colors: ['#D3DBA4', '#303F29', '#F0B7C7', '#D56839'], accent: 3 },
    { name: 'Апельсиновая типография', colors: ['#F29B49', '#42243E', '#DFC5E9', '#A63D25'], accent: 3 },
    { name: 'Голубой час', colors: ['#ADCBE6', '#652337', '#E3C55D', '#273D57'], accent: 2 },
    { name: 'Горький шоколад', colors: ['#402820', '#F0A99B', '#C6CA83', '#8A5544'], accent: 2 },
    { name: 'Лимонная глава', colors: ['#E7E65D', '#283D9D', '#E994B5', '#252526'], accent: 2 },
    { name: 'Пыльная сирень', colors: ['#C8B6DF', '#39263F', '#B8D66D', '#65754A'], accent: 2 }
];

export const fonts = [
    { name: 'Cormorant Garamond', family: 'Georgia, serif' },
    { name: 'Prata', family: 'Georgia, serif' },
    { name: 'Yeseva One', family: 'Georgia, serif' },
    { name: 'Lora', family: 'Georgia, serif' },
    { name: 'Unbounded', family: 'Arial, sans-serif' },
    { name: 'Dela Gothic One', family: 'Arial, sans-serif' },
    { name: 'Oswald', family: 'Arial, sans-serif' },
    { name: 'Onest', family: 'Arial, sans-serif' }
];

export const layouts = { type: 'Типографическая', modular: 'Модульная' };

export const defaults = Object.freeze({
    name: 'Между строк',
    slogan: 'У каждой истории есть свой читатель',
    audience: 'Студенты от 18 до 25 лет',
    goal: 'Знакомить читателей с новыми произведениями и авторами',
    character: 'Интеллектуальный, смелый, творческий',
    paletteId: 0,
    fontId: 2,
    fontSize: 72,
    fontWeight: 400,
    layoutId: 'type',
    previewText: 'У каждой истории есть свой читатель'
});

// Единый объект, который используют все разделы.
export const state = { ...defaults };

// Проверяем данные перед восстановлением или изменением.
export function normalize(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Некорректные данные брендбука');
    }
    const result = { ...defaults };
    for (const [key, limit] of Object.entries({ name: 60, slogan: 120, previewText: 180 })) {
        if (typeof data[key] === 'string') result[key] = data[key].slice(0, limit);
    }
    if (Number.isInteger(data.paletteId) && palettes[data.paletteId]) result.paletteId = data.paletteId;
    if (Number.isInteger(data.fontId) && fonts[data.fontId]) result.fontId = data.fontId;
    if (Number.isFinite(data.fontSize)) {
        result.fontSize = Math.min(100, Math.max(24, Math.round(data.fontSize / 2) * 2));
    }
    if (Object.hasOwn(layouts, data.layoutId)) result.layoutId = data.layoutId;
    return result;
}

export function setState(changes) {
    Object.assign(state, normalize({ ...state, ...changes }));
}

export function resetState() {
    Object.assign(state, defaults);
}

export function brandName() { return state.name.trim() || defaults.name; }
export function brandSlogan() { return state.slogan.trim() || defaults.slogan; }
export function colorRoles(palette) {
    return palette.colors.map((_, i) => i === 0 ? 'Фон' : i === 1 ? 'Текст' : i === palette.accent ? 'Акцент' : 'Дополнительный');
}
