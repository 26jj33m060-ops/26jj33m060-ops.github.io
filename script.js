const avatar = document.querySelector('#avatar');
const hairAccessory = document.querySelector('#hairAccessory');
const randomButton = document.querySelector('#randomButton');
const resetButton = document.querySelector('#resetButton');
const genderGate = document.querySelector('#genderGate');
const appContent = document.querySelector('#appContent');
const lookCaption = document.querySelector('#lookCaption');
const freckleToggle = document.querySelector('#freckleToggle');
const brows = document.querySelector('#brows');
const beard = document.querySelector('#beard');

const state = {
  gender: 'female',
  hairstyle: 'long',
  bangs: 'none',
  hairColor: '#49332e',
  skinColor: '#f3c9b0',
  lensColor: '#8a5a3d',
  lashes: 'natural',
  beard: 'none',
  beardX: 0,
  beardY: 0,
  brow: 'natural',
  browName: '내추럴',
  blush: '#ef9a91',
  lipColor: '#c77883',
  outfit: 'dress',
  outfitColor: '#514652',
  pinShape: 'bow',
  pinColor: '#ec8296',
  pinPosition: 'top-right',
  freckles: false
};
const defaults = { ...state };
const maleDefaults = {
  hairstyle: 'm-two-block',
  bangs: 'm-curtain',
  hairColor: '#171416',
  lashes: 'm-none',
  beard: 'hipster',
  beardX: 0,
  beardY: 0,
  brow: 'm-natural',
  browName: '내추럴',
  blush: '#d99a8b',
  lipColor: '#a86d72',
  outfit: 'm-tee',
  outfitColor: '#8292ad',
  pinShape: 'none',
  pinColor: '#b7bcc5',
  pinPosition: 'side-right'
};

const nameFor = (selector, value, attribute) => (
  [...document.querySelectorAll(selector)].find((option) => (
    option.getAttribute(attribute) === value
    && (!option.dataset.genderOption || option.dataset.genderOption === state.gender)
  ))?.dataset.name || '커스텀 컬러'
);

function paintBeardPosition() {
  avatar.style.setProperty('--beard-x', `${state.beardX}px`);
  avatar.style.setProperty('--beard-y', `${state.beardY}px`);
}

function paintAvatar() {
  avatar.dataset.gender = state.gender;
  appContent.dataset.gender = state.gender;
  avatar.dataset.hairstyle = state.hairstyle;
  avatar.dataset.bangs = state.bangs;
  avatar.dataset.outfit = state.outfit;
  avatar.dataset.pinPosition = state.pinPosition;
  avatar.dataset.lashes = state.lashes;
  avatar.dataset.beard = state.beard;
  paintBeardPosition();
  avatar.style.setProperty('--hair-color', state.hairColor);
  avatar.style.setProperty('--skin-color', state.skinColor);
  avatar.style.setProperty('--lens-color', state.lensColor);
  avatar.style.setProperty('--brow-color', state.hairColor);
  avatar.style.setProperty('--blush-color', state.blush);
  avatar.style.setProperty('--lip-color', state.lipColor);
  avatar.style.setProperty('--outfit-color', state.outfitColor);
  avatar.style.setProperty('--pin-color', state.pinColor);
  avatar.classList.toggle('has-freckles', state.freckles);
  hairAccessory.dataset.shape = state.pinShape;
  hairAccessory.textContent = ({
    bow: '🎀', star: '✦', flower: '✿', heart: '♥', none: '', 'm-clip': '▬', 'm-earring': '✧'
  })[state.pinShape];
  brows.dataset.shape = state.brow;

  document.querySelector('#hairColorName').textContent = nameFor('[data-color]', state.hairColor, 'data-color');
  document.querySelector('#skinColorName').textContent = nameFor('[data-skin]', state.skinColor, 'data-skin');
  document.querySelector('#lensColorName').textContent = nameFor('[data-lens]', state.lensColor, 'data-lens');
  const lashNames = {
    natural: '내추럴', doll: '인형 속눈썹', cat: '캣 아이', none: '없음',
    'm-natural': '내추럴', 'm-none': '없음'
  };
  document.querySelector('#lashName').textContent = lashNames[state.lashes];
  document.querySelector('#maleLashName').textContent = lashNames[state.lashes];
  document.querySelector('#maleBeardName').textContent = ({
    none: '없음', hipster: '힙스터 수염', goatee: '구티 수염', mustache: '콧수염'
  })[state.beard];
  document.querySelector('#browName').textContent = state.browName;
  document.querySelector('#maleBrowName').textContent = state.browName;
  const blushName = nameFor('[data-blush]', state.blush, 'data-blush');
  const lipName = nameFor('[data-lip]', state.lipColor, 'data-lip');
  document.querySelector('#blushName').textContent = blushName;
  document.querySelector('#maleBlushName').textContent = blushName;
  document.querySelector('#lipColorName').textContent = lipName;
  document.querySelector('#maleLipName').textContent = lipName;
  document.querySelector('#outfitColorName').textContent = nameFor('[data-outfit-color]', state.outfitColor, 'data-outfit-color');
  document.querySelector('#pinColorName').textContent = nameFor('[data-pin-color]', state.pinColor, 'data-pin-color');
  document.querySelector('#pinColorTitle').textContent = state.gender === 'male' ? '액세서리 색' : '핀 색';
  document.querySelector('#pinPositionTitle').textContent = state.gender === 'male' ? '액세서리 위치' : '핀 위치';
  document.querySelector('[data-custom-color="pinColor"]').setAttribute('aria-label', state.gender === 'male' ? '직접 액세서리 색 고르기' : '직접 핀 색 고르기');
  document.querySelector('#hairStyleTitle').textContent = state.gender === 'male' ? '남성 헤어스타일' : '여성 헤어스타일';
  document.querySelector('#bangsTitle').textContent = state.gender === 'male' ? '앞머리와 가르마' : '앞머리 스타일';
  document.querySelector('#outfitTitle').textContent = state.gender === 'male' ? '남성 의상' : '여성 의상';
  document.querySelector('#editorTitle').textContent = state.gender === 'male' ? '남성 스타일 꾸미기' : '여성 스타일 꾸미기';
  document.querySelector('#hairAccessoryTitle').textContent = state.gender === 'male' ? '스타일 포인트' : '헤어핀 모양';
  document.querySelector('#pinPositionName').textContent = ({
    'top-right': '오른쪽 위', 'top-left': '왼쪽 위', 'side-right': state.gender === 'male' ? '오른쪽 귀' : '오른쪽 옆',
    'side-left': state.gender === 'male' ? '왼쪽 귀' : '왼쪽 옆'
  })[state.pinPosition];
  lookCaption.textContent = `${({
    long: '롱 웨이브', 's-wave': 'S컬 웨이브', layered: '롱 레이어드', hush: '허쉬컷',
    medium: '미디엄 레이어드', 'medium-curl': '중단발 C컬', bob: 'C컬 단발', 'bob-layered': '레이어드 단발',
    short: '숏컷', ponytail: '포니테일', updo: '로우 번', twin: '양갈래', bun: '똥머리',
    'm-two-block': '투블럭 가르마', 'm-comma': '쉼표 머리', 'm-side-part': '포마드 가르마',
    'm-crop': '크롭컷', 'm-textured': '텍스처드 컷', 'm-crew': '크루컷', 'm-buzz': '버즈컷', 'm-wave': '내추럴 웨이브'
  })[state.hairstyle]}의 오늘 룩`;
}

function setPressed(buttons, selected) {
  buttons.forEach((button) => {
    const active = button === selected;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function bindChoice(selector, stateKey, dataKey, afterChange) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((button) => button.addEventListener('click', () => {
    state[stateKey] = button.dataset[dataKey];
    if (stateKey === 'brow') state.browName = button.textContent.trim();
    setPressed(buttons, button);
    if (afterChange) afterChange(button);
    paintAvatar();
  }));
}

document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach((item) => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('[data-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tab.dataset.tab;
  });
}));

bindChoice('button[data-hairstyle]', 'hairstyle', 'hairstyle');
bindChoice('button[data-bangs]', 'bangs', 'bangs');
bindChoice('button[data-color]', 'hairColor', 'color');
bindChoice('button[data-skin]', 'skinColor', 'skin');
bindChoice('button[data-lens]', 'lensColor', 'lens');
bindChoice('button[data-lashes]', 'lashes', 'lashes');
bindChoice('button[data-beard]', 'beard', 'beard', () => {
  state.beardX = 0;
  state.beardY = 0;
});
bindChoice('button[data-brow]', 'brow', 'brow');
bindChoice('button[data-blush]', 'blush', 'blush');
bindChoice('button[data-lip]', 'lipColor', 'lip');
bindChoice('button[data-outfit]', 'outfit', 'outfit', (button) => {
  const defaultColors = {
    dress: '#514652',
    jacket: '#f2eee8',
    knit: '#8794c9',
    party: '#e2b77f',
    'm-uniform': '#5c756c',
    'm-suit': '#2e3a54'
  };
  if (!defaultColors[button.dataset.outfit]) return;
  state.outfitColor = defaultColors[button.dataset.outfit];
  const colors = [...document.querySelectorAll('button[data-outfit-color]')];
  const selectedColor = colors.find((color) => (
    color.dataset.outfitColor === state.outfitColor
    && (!color.dataset.genderOption || color.dataset.genderOption === state.gender)
  ));
  setPressed(colors, selectedColor);
  document.querySelector('[data-custom-color="outfitColor"]').value = state.outfitColor;
});
bindChoice('button[data-outfit-color]', 'outfitColor', 'outfitColor');
bindChoice('button[data-pin-shape]', 'pinShape', 'pinShape');
bindChoice('button[data-pin-color]', 'pinColor', 'pinColor');
bindChoice('button[data-pin-position]', 'pinPosition', 'pinPosition');

function setBeardPosition(x, y) {
  state.beardX = Math.max(-48, Math.min(48, x));
  state.beardY = Math.max(-54, Math.min(54, y));
  paintBeardPosition();
}

let beardDrag = null;
beard.addEventListener('pointerdown', (event) => {
  if (state.gender !== 'male' || state.beard === 'none') return;
  const bounds = beard.getBoundingClientRect();
  beardDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    offsetX: state.beardX,
    offsetY: state.beardY,
    scaleX: bounds.width / beard.offsetWidth || 1,
    scaleY: bounds.height / beard.offsetHeight || 1
  };
  beard.setPointerCapture(event.pointerId);
  beard.classList.add('is-dragging');
  event.preventDefault();
});

beard.addEventListener('pointermove', (event) => {
  if (!beardDrag || beardDrag.pointerId !== event.pointerId) return;
  setBeardPosition(
    beardDrag.offsetX + (event.clientX - beardDrag.startX) / beardDrag.scaleX,
    beardDrag.offsetY + (event.clientY - beardDrag.startY) / beardDrag.scaleY
  );
});

function finishBeardDrag(event) {
  if (!beardDrag || beardDrag.pointerId !== event.pointerId) return;
  beardDrag = null;
  beard.classList.remove('is-dragging');
}

beard.addEventListener('pointerup', finishBeardDrag);
beard.addEventListener('pointercancel', finishBeardDrag);
beard.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 10 : 2;
  const offsets = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, -step],
    ArrowDown: [0, step]
  };
  const offset = offsets[event.key];
  if (state.gender !== 'male' || state.beard === 'none' || !offset) return;
  event.preventDefault();
  setBeardPosition(state.beardX + offset[0], state.beardY + offset[1]);
});

const choiceBindings = [
  ['button[data-hairstyle]', 'hairstyle', 'hairstyle'],
  ['button[data-bangs]', 'bangs', 'bangs'],
  ['button[data-color]', 'color', 'hairColor'],
  ['button[data-skin]', 'skin', 'skinColor'],
  ['button[data-lens]', 'lens', 'lensColor'],
  ['button[data-lashes]', 'lashes', 'lashes'],
  ['button[data-beard]', 'beard', 'beard'],
  ['button[data-brow]', 'brow', 'brow'],
  ['button[data-blush]', 'blush', 'blush'],
  ['button[data-lip]', 'lip', 'lipColor'],
  ['button[data-outfit]', 'outfit', 'outfit'],
  ['button[data-outfit-color]', 'outfitColor', 'outfitColor'],
  ['button[data-pin-shape]', 'pinShape', 'pinShape'],
  ['button[data-pin-color]', 'pinColor', 'pinColor'],
  ['button[data-pin-position]', 'pinPosition', 'pinPosition']
];

function syncLookControls() {
  choiceBindings.forEach(([selector, dataKey, stateKey]) => {
    const buttons = [...document.querySelectorAll(selector)];
    const selected = buttons.find((button) => (
      button.dataset[dataKey] === state[stateKey]
      && (!button.dataset.genderOption || button.dataset.genderOption === state.gender)
    ));
    setPressed(buttons, selected);
  });
  document.querySelectorAll('[data-custom-color]').forEach((input) => {
    input.value = state[input.dataset.customColor];
  });
  freckleToggle.checked = state.freckles;
  paintAvatar();
}

document.querySelectorAll('.gender-option').forEach((button) => {
  button.addEventListener('click', () => {
    Object.assign(state, defaults, { gender: button.dataset.gender });
    if (state.gender === 'male') Object.assign(state, maleDefaults);
    syncLookControls();
    genderGate.hidden = true;
    appContent.inert = false;
  });
});

const customColorOptions = {
  hairColor: 'button[data-color]',
  skinColor: 'button[data-skin]',
  lensColor: 'button[data-lens]',
  blush: 'button[data-blush]',
  lipColor: 'button[data-lip]',
  outfitColor: 'button[data-outfit-color]',
  pinColor: 'button[data-pin-color]'
};

document.querySelectorAll('[data-custom-color]').forEach((input) => {
  input.addEventListener('input', () => {
    const key = input.dataset.customColor;
    state[key] = input.value;
    setPressed(document.querySelectorAll(customColorOptions[key]), null);
    paintAvatar();
  });
});

freckleToggle.addEventListener('change', () => {
  state.freckles = freckleToggle.checked;
  paintAvatar();
});

function resetLook() {
  const gender = state.gender;
  Object.assign(state, defaults);
  state.gender = gender;
  if (gender === 'male') Object.assign(state, maleDefaults);
  syncLookControls();
}

resetButton.addEventListener('click', resetLook);

randomButton.addEventListener('click', () => {
  const choose = (selector) => {
    const options = [...document.querySelectorAll(selector)].filter((button) => (
      !button.dataset.genderOption || button.dataset.genderOption === state.gender
    ));
    if (!options.length) return;
    options[Math.floor(Math.random() * options.length)].click();
  };
  [
    'button[data-hairstyle]', 'button[data-bangs]', 'button[data-color]', 'button[data-skin]', 'button[data-lens]',
    'button[data-lashes]', 'button[data-beard]', 'button[data-brow]', 'button[data-blush]', 'button[data-lip]',
    'button[data-outfit]', 'button[data-outfit-color]', 'button[data-pin-shape]',
    'button[data-pin-color]', 'button[data-pin-position]'
  ].forEach(choose);
  freckleToggle.checked = Math.random() > 0.5;
  state.freckles = freckleToggle.checked;
  paintAvatar();
});

paintAvatar();
