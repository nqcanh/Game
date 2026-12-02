import { clearHistory, isStorageAvailable, loadHistory } from '../utils/storage';
import { copyTextSafe } from '../utils/clipboard';

export function initHistoryModal(onToast: (msg: string) => void) {
  const backdrop = document.getElementById('history-modal')!;
  const openBtn = document.getElementById('open-history-btn') as HTMLButtonElement;
  const closeBtn = document.getElementById('close-history-btn') as HTMLButtonElement;
  const clearBtn = document.getElementById('clear-history-btn') as HTMLButtonElement;
  const listEl = document.getElementById('history-list')!;
  const warnEl = document.getElementById('history-storage-warn')!;
  const countBadge = document.getElementById('history-count')!;

  function updateCount(): void {
    countBadge.textContent = String(loadHistory().length);
  }

  function render(): void {
    const items = loadHistory();
    warnEl.style.display = isStorageAvailable() ? 'none' : 'block';

    if (items.length === 0) {
      listEl.innerHTML = '<p style="text-align:center;margin:16px 0;">Chưa có lần xem nào được lưu.</p>';
      return;
    }

    listEl.innerHTML = items
      .map(
        (it) => `
      <div class="history-card">
        <div class="history-meta">
          <span>${it.dateText} • ${it.playerName} • ${it.stationName}</span>
          <strong>${it.stampText}</strong>
        </div>
        <p style="margin:0 0 6px;"><strong>${it.summary}</strong></p>
        <button type="button" class="btn btn-secondary history-copy-btn" data-id="${it.id}" style="padding:6px 12px;font-size:0.85rem;">
          Chép kết quả
        </button>
      </div>`
      )
      .join('');

    listEl.querySelectorAll('.history-copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = (btn as HTMLElement).dataset.id;
        const found = items.find((i) => i.id === id);
        if (!found) return;
        const ok = await copyTextSafe(found.copyText);
        onToast(ok ? 'Đã chép kết quả!' : 'Không thể chép trên trình duyệt này.');
      });
    });
  }

  openBtn.addEventListener('click', () => {
    render();
    backdrop.classList.add('open');
    closeBtn.focus();
  });

  closeBtn.addEventListener('click', () => {
    backdrop.classList.remove('open');
  });

  clearBtn.addEventListener('click', () => {
    clearHistory();
    updateCount();
    render();
    onToast('Đã xóa lịch sử.');
  });

  updateCount();

  return {
    refreshCount: updateCount,
    isOpen: () => backdrop.classList.contains('open')
  };
}
