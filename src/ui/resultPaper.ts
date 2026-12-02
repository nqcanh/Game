import { copyTextSafe } from '../utils/clipboard';
import type { ResultPayload } from '../utils/types';

export function initResultPaper(onToast: (msg: string) => void) {
  const backdrop = document.getElementById('result-modal')!;
  const stationEl = document.getElementById('result-station')!;
  const stampEl = document.getElementById('result-stamp')!;
  const titleEl = document.getElementById('result-title')!;
  const subEl = document.getElementById('result-sub')!;
  const bodyEl = document.getElementById('result-body')!;
  const copyBtn = document.getElementById('copy-result-btn') as HTMLButtonElement;
  const closeBtn = document.getElementById('close-result-btn') as HTMLButtonElement;

  let currentCopyText = '';

  copyBtn.addEventListener('click', async () => {
    if (!currentCopyText) return;
    const ok = await copyTextSafe(currentCopyText);
    onToast(ok ? 'Đã chép kết quả vào bộ nhớ tạm!' : 'Không thể tự động chép trên trình duyệt này.');
  });

  closeBtn.addEventListener('click', () => {
    backdrop.classList.remove('open');
  });

  return {
    show(payload: ResultPayload) {
      stationEl.textContent = payload.stationName;
      stampEl.textContent = payload.stampText;
      titleEl.textContent = payload.title;
      subEl.textContent = payload.subtitle ?? '';
      subEl.style.display = payload.subtitle ? 'block' : 'none';

      bodyEl.innerHTML = payload.lines
        .map((line) =>
          line.label
            ? `<p class="paper-line"><strong>${line.label}:</strong> ${line.text}</p>`
            : `<p class="paper-line">${line.text}</p>`
        )
        .join('');

      currentCopyText = payload.copyText;
      backdrop.classList.add('open');
      closeBtn.focus();
    },
    isOpen: () => backdrop.classList.contains('open')
  };
}
