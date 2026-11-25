const avatar = document.querySelector('#avatar');
const hairAccessory = document.querySelector('#hairAccessory');
const randomButton = document.querySelector('#randomButton');
const resetButton = document.querySelector('#resetButton');
const lookCaption = document.querySelector('#lookCaption');
const freckleToggle = document.querySelector('#freckleToggle');
const brows = document.querySelector('#brows');

const state = {
  hairstyle: 'long',
  bangs: 'see-through',
  hairColor: '#49332e',
  skinColor: '#f3c9b0',
  lensColor: '#8a5a3d',
  lashes: 'natural',
  brow: 'natural',
  browName: '내추럴',
  blush: '#ef9a91',
  lipColor: '#c77883',
  outfit: 'dress',
  outfitColor: '#df8f9b',
  pinShape: 'bow',
  pinColor: '#ec8296',
  pinPosition: 'top-right',
  freckles: false
};
const defaults = { ...state };

const nameFor = (selector, value, attribute) => (
  document.querySelector(`${selector}[${attribute}="${value}"]`)?.dataset.name || '커스텀 컬러'
);

function paintAvatar() {
  avatar.dataset.hairstyle = state.hairstyle;
  avatar.dataset.bangs = state.bangs;
  avatar.dataset.outfit = state.outfit;
  avatar.dataset.pinPosition = state.pinPosition;
  avatar.dataset.lashes = state.lashes;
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
  hairAccessory.textContent = ({ bow: '🎀', star: '✦', flower: '✿', heart: '♥', none: '' })[state.pinShape];
  brows.dataset.shape = state.brow;

  document.querySelector('#hairColorName').textContent = nameFor('[data-color]', state.hairColor, 'data-color');
  document.querySelector('#skinColorName').textContent = nameFor('[data-skin]', state.skinColor, 'data-skin');
  document.querySelector('#lensColorName').textContent = nameFor('[data-lens]', state.lensColor, 'data-lens');
  document.querySelector('#browName').textContent = state.browName;
  document.querySelector('#lashName').textContent = ({
    natural: '내추럴', doll: '인형 속눈썹', cat: '캣 아이', none: '없음'
  })[state.lashes];
  document.querySelector('#blushName').textContent = nameFor('[data-blush]', state.blush, 'data-blush');
  document.querySelector('#lipColorName').textContent = nameFor('[data-lip]', state.lipColor, 'data-lip');
  document.querySelector('#outfitColorName').textContent = nameFor('[data-outfit-color]', state.outfitColor, 'data-outfit-color');
  document.querySelector('#pinColorName').textContent = nameFor('[data-pin-color]', state.pinColor, 'data-pin-color');
  document.querySelector('#pinPositionName').textContent = ({
    'top-right': '오른쪽 위', 'top-left': '왼쪽 위', 'side-right': '오른쪽 옆', 'side-left': '왼쪽 옆'
  })[state.pinPosition];
  lookCaption.textContent = `${({
    long: '롱 웨이브', bob: '단발', ponytail: '포니테일', updo: '로우 번'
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
bindChoice('button[data-brow]', 'brow', 'brow');
bindChoice('button[data-blush]', 'blush', 'blush');
bindChoice('button[data-lip]', 'lipColor', 'lip');
bindChoice('button[data-outfit]', 'outfit', 'outfit');
bindChoice('button[data-outfit-color]', 'outfitColor', 'outfitColor');
bindChoice('button[data-pin-shape]', 'pinShape', 'pinShape');
bindChoice('button[data-pin-color]', 'pinColor', 'pinColor');
bindChoice('button[data-pin-position]', 'pinPosition', 'pinPosition');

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
  Object.assign(state, defaults);
  const choices = [
    ['button[data-hairstyle]', 'hairstyle', 'hairstyle'],
    ['button[data-bangs]', 'bangs', 'bangs'],
    ['button[data-color]', 'color', 'hairColor'],
    ['button[data-skin]', 'skin', 'skinColor'],
    ['button[data-lens]', 'lens', 'lensColor'],
    ['button[data-lashes]', 'lashes', 'lashes'],
    ['button[data-brow]', 'brow', 'brow'],
    ['button[data-blush]', 'blush', 'blush'],
    ['button[data-lip]', 'lip', 'lipColor'],
    ['button[data-outfit]', 'outfit', 'outfit'],
    ['button[data-outfit-color]', 'outfitColor', 'outfitColor'],
    ['button[data-pin-shape]', 'pinShape', 'pinShape'],
    ['button[data-pin-color]', 'pinColor', 'pinColor'],
    ['button[data-pin-position]', 'pinPosition', 'pinPosition']
  ];
  choices.forEach(([selector, dataKey, stateKey]) => {
    const buttons = [...document.querySelectorAll(selector)];
    const selected = buttons.find((button) => button.dataset[dataKey] === state[stateKey]);
    setPressed(buttons, selected);
  });
  document.querySelectorAll('[data-custom-color]').forEach((input) => {
    input.value = defaults[input.dataset.customColor];
  });
  freckleToggle.checked = false;
  paintAvatar();
}

resetButton.addEventListener('click', resetLook);

randomButton.addEventListener('click', () => {
  const choose = (selector) => {
    const options = [...document.querySelectorAll(selector)];
    options[Math.floor(Math.random() * options.length)].click();
  };
  [
    'button[data-hairstyle]', 'button[data-bangs]', 'button[data-color]', 'button[data-skin]', 'button[data-lens]',
    'button[data-lashes]', 'button[data-brow]', 'button[data-blush]', 'button[data-lip]',
    'button[data-outfit]', 'button[data-outfit-color]', 'button[data-pin-shape]',
    'button[data-pin-color]', 'button[data-pin-position]'
  ].forEach(choose);
  freckleToggle.checked = Math.random() > 0.5;
  state.freckles = freckleToggle.checked;
  paintAvatar();
});

paintAvatar();
