import { OUTFITS } from '../characters/chibiCharacter';
import type { OutfitId } from '../utils/types';

export interface SetupModalOptions {
  onOutfitPreview: (outfit: OutfitId) => void;
  onNamePreview: (name: string) => void;
  onEnterTemple: (name: string, outfit: OutfitId) => void;
}

export function initSetupModal(opts: SetupModalOptions) {
  const overlay = document.getElementById('setup-overlay')!;
  const form = document.getElementById('setup-form') as HTMLFormElement;
  const nameInput = document.getElementById('player-name') as HTMLInputElement;
  const outfitContainer = document.getElementById('outfit-options')!;
  const submitBtn = document.getElementById('enter-chua-btn') as HTMLButtonElement;

  let selectedOutfit: OutfitId = 'ao-dai-do';

  outfitContainer.innerHTML = '';
  OUTFITS.forEach((outfit) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'outfit-btn';
    btn.setAttribute('aria-pressed', outfit.id === selectedOutfit ? 'true' : 'false');
    btn.dataset.outfit = outfit.id;

    const hex = `#${outfit.bodyColor.toString(16).padStart(6, '0')}`;
    btn.innerHTML = `<span class="swatch" style="background:${hex}"></span><span>${outfit.label}</span>`;

    btn.addEventListener('click', () => {
      selectedOutfit = outfit.id;
      outfitContainer.querySelectorAll('.outfit-btn').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      opts.onOutfitPreview(selectedOutfit);
    });

    outfitContainer.appendChild(btn);
  });

  nameInput.addEventListener('input', () => {
    opts.onNamePreview(nameInput.value.slice(0, 16));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const clean = nameInput.value.trim().slice(0, 16) || 'Hành hương';
    opts.onEnterTemple(clean, selectedOutfit);
    overlay.classList.add('hidden');
  });

  return {
    showForEdit: () => {
      submitBtn.textContent = 'Cập nhật & Tiếp tục';
      overlay.classList.remove('hidden');
      nameInput.focus();
    },
    hide: () => overlay.classList.add('hidden'),
    isOpen: () => !overlay.classList.contains('hidden')
  };
}
