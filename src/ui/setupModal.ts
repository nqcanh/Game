import {
  ACCESSORY_OPTIONS,
  DEFAULT_CUSTOMIZATION,
  HAIR_COLORS,
  HAIR_STYLES,
  OUTFIT_PRESETS,
  PANTS_COLORS,
  SHIRT_COLORS,
  SKIN_COLORS
} from '../characters/chibiCharacter';
import { loadCharacterCustomization, saveCharacterCustomization } from '../utils/storage';
import type { CharacterCustomization } from '../utils/types';

type WardrobeTab = 'toc' | 'ao' | 'quan' | 'phu-kien' | 'mau-da';

export interface SetupModalOptions {
  onPreviewChange: (cfg: CharacterCustomization) => void;
  onConfirm: (cfg: CharacterCustomization) => void;
}

export function initSetupModal(opts: SetupModalOptions) {
  const overlay = document.getElementById('setup-overlay')!;
  const form = document.getElementById('setup-form') as HTMLFormElement;
  const nameInput = document.getElementById('player-name') as HTMLInputElement;
  const presetRow = document.getElementById('preset-options')!;
  const tabRow = document.getElementById('wardrobe-tabs')!;
  const panel = document.getElementById('wardrobe-panel')!;
  const randomBtn = document.getElementById('random-avatar-btn') as HTMLButtonElement;
  const resetBtn = document.getElementById('reset-avatar-btn') as HTMLButtonElement;
  const submitBtn = document.getElementById('enter-chua-btn') as HTMLButtonElement;

  let current: CharacterCustomization = {
    ...DEFAULT_CUSTOMIZATION,
    ...(loadCharacterCustomization() ?? {})
  };
  nameInput.value = current.name;

  let activeTab: WardrobeTab = 'toc';

  const emitPreview = () => {
    saveCharacterCustomization(current);
    opts.onPreviewChange({ ...current });
  };

  // Bộ dựng sẵn
  presetRow.innerHTML = '';
  OUTFIT_PRESETS.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mini-pill';
    btn.textContent = p.label;
    btn.addEventListener('click', () => {
      current = { ...current, ...p.config };
      renderPanel();
      emitPreview();
    });
    presetRow.appendChild(btn);
  });

  // 5 Tab: Tóc / Áo / Quần / Phụ kiện / Màu da
  const tabs: Array<{ id: WardrobeTab; label: string }> = [
    { id: 'toc', label: 'Tóc' },
    { id: 'ao', label: 'Áo' },
    { id: 'quan', label: 'Quần' },
    { id: 'phu-kien', label: 'Phụ kiện' },
    { id: 'mau-da', label: 'Màu da' }
  ];

  function renderTabs(): void {
    tabRow.innerHTML = '';
    tabs.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = 'mini-pill';
      btn.setAttribute('aria-selected', t.id === activeTab ? 'true' : 'false');
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeTab = t.id;
        renderTabs();
        renderPanel();
      });
      tabRow.appendChild(btn);
    });
  }

  function addColorSwatch(hex: number, label: string, selected: boolean, onPick: () => void): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    const cssHex = `#${hex.toString(16).padStart(6, '0')}`;
    btn.innerHTML = `<span class="swatch" style="background:${cssHex}"></span><span>${label}</span>`;
    btn.addEventListener('click', () => {
      onPick();
      renderPanel();
      emitPreview();
    });
    panel.appendChild(btn);
  }

  function addStylePill(label: string, selected: boolean, onPick: () => void): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      onPick();
      renderPanel();
      emitPreview();
    });
    panel.appendChild(btn);
  }

  function renderPanel(): void {
    panel.innerHTML = '';
    if (activeTab === 'toc') {
      HAIR_STYLES.forEach((st) =>
        addStylePill(st.label, current.hairStyle === st.id, () => {
          current.hairStyle = st.id;
        })
      );
      HAIR_COLORS.forEach((c) =>
        addColorSwatch(c.hex, c.label, current.hairColor === c.hex, () => {
          current.hairColor = c.hex;
        })
      );
    } else if (activeTab === 'ao') {
      SHIRT_COLORS.forEach((c) =>
        addColorSwatch(c.hex, c.label, current.shirtColor === c.hex, () => {
          current.shirtColor = c.hex;
        })
      );
    } else if (activeTab === 'quan') {
      PANTS_COLORS.forEach((c) =>
        addColorSwatch(c.hex, c.label, current.pantsColor === c.hex, () => {
          current.pantsColor = c.hex;
        })
      );
    } else if (activeTab === 'phu-kien') {
      ACCESSORY_OPTIONS.forEach((a) =>
        addStylePill(a.label, current.accessory === a.id, () => {
          current.accessory = a.id;
        })
      );
    } else {
      SKIN_COLORS.forEach((c) =>
        addColorSwatch(c.hex, c.label, current.skinColor === c.hex, () => {
          current.skinColor = c.hex;
        })
      );
    }
  }

  nameInput.addEventListener('input', () => {
    current.name = nameInput.value.slice(0, 16) || 'Hành hương';
    emitPreview();
  });

  randomBtn.addEventListener('click', () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    current = {
      ...current,
      hairStyle: pick(HAIR_STYLES).id,
      hairColor: pick(HAIR_COLORS).hex,
      shirtColor: pick(SHIRT_COLORS).hex,
      pantsColor: pick(PANTS_COLORS).hex,
      accessory: pick(ACCESSORY_OPTIONS).id,
      skinColor: pick(SKIN_COLORS).hex
    };
    renderPanel();
    emitPreview();
  });

  resetBtn.addEventListener('click', () => {
    current = { ...DEFAULT_CUSTOMIZATION, name: nameInput.value.trim().slice(0, 16) || 'Minh An' };
    renderPanel();
    emitPreview();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    current.name = nameInput.value.trim().slice(0, 16) || 'Hành hương';
    saveCharacterCustomization(current);
    opts.onConfirm({ ...current });
    overlay.classList.add('hidden');
  });

  renderTabs();
  renderPanel();

  return {
    getInitialConfig: () => ({ ...current }),
    showForEdit: () => {
      submitBtn.textContent = 'Cập nhật & Tiếp tục';
      overlay.classList.remove('hidden');
      nameInput.focus();
    },
    isOpen: () => !overlay.classList.contains('hidden')
  };
}
