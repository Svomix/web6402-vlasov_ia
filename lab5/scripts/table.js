const tableBody = document.querySelector('.history-table__body');
const errorBox = document.querySelector('.history__error');
const REFRESH_INTERVAL_MS = 30000;

function createHistoryRow(item) {
    const row = document.createElement('div');
    row.className = 'history-table__row history-table__row_item';

    row.innerHTML = `
        <div class="history-table__cell">
            <img class="history-table__preview" alt="Сцена">
        </div>
        <div class="history-table__cell history-table__cell_center"></div>
        <div class="history-table__cell"></div>
        <div class="history-table__cell history-table__cell_center">
            <span class="status"></span>
        </div>
        <div class="history-table__cell history-table__cell_center"></div>
        <div class="history-table__cell history-table__cell_right">
            <a class="history-table__link">Открыть в диалоге</a>
        </div>`;

    const img = row.querySelector('.history-table__preview');
    img.src = item.preview;

    const cells = row.querySelectorAll('.history-table__cell');
    cells[1].textContent = item.prompt;
    cells[2].textContent = item.model;
    row.querySelector('.status').textContent = item.status;
    cells[4].textContent = item.time;
    row.querySelector('.history-table__link').href = item.link;

    return row;
}

async function fetchHistory() {
    const response = await fetch('http://localhost:8000/history');
    if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
    }
    const result = await response.json();
    if (!Array.isArray(result.data)) {
        throw new Error('Некорректный формат данных от сервера');
    }
    return result.data;
}

async function loadHistory() {
    errorBox.textContent = '';
    try {
        const items = await fetchHistory();
        tableBody.replaceChildren(...items.map(createHistoryRow));
    } catch (err) {
        console.error('Не удалось загрузить историю:', err);
        errorBox.textContent = 'Ошибка загрузки данных. Проверьте, запущен ли сервер.';
    }
}

async function autoRefreshHistory() {
    await loadHistory();
    setTimeout(autoRefreshHistory, REFRESH_INTERVAL_MS);
}

autoRefreshHistory().catch(console.error);