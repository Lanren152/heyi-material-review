const ASSET_ROOT = './assets/material-v3/';
const backgroundAssets = [
  'panorama-base-paper-v1.webp',
  'panorama-coffee-masses-v1.webp',
  'panorama-top-atmosphere-v1.webp',
];
const schemes = [
  { id: 'current-flow', kind: '现有方案 01', title: '纸雕流光', description: '当前默认方案。三层折面完整，纸张厚度和暖光关系最稳定。', image: 'panorama-bottom-ribbon-flow-v1.webp' },
  { id: 'current-silk', kind: '现有方案 02', title: '绸带叠韵', description: '弧线更舒展，层间阴影更深，整体更像连续绸带。', image: 'panorama-bottom-ribbon-silk-v1.webp' },
  { id: 'current-gold', kind: '现有方案 03', title: '金笺轻浪', description: '米金高光更清楚，视觉更轻，底部装饰存在感较低。', image: 'panorama-bottom-ribbon-gold-v1.webp' },
  { id: 'current-amber', kind: '现有方案 04', title: '沉香潮汐', description: '深咖底影与琥珀折面更重，适合需要沉稳收束的版本。', image: 'panorama-bottom-ribbon-amber-v1.webp' },
  { id: 'formal-a', kind: '正式候选 A', title: '纸雕光带', description: '正式连续母版：保留纸雕厚度，减少平行层数，只留一条窄暖光边。', image: 'panorama-bottom-ribbon-formal-a-v1.webp', formal: true },
  { id: 'formal-b', kind: '正式候选 B', title: '柔光绸带', description: '正式连续母版：降低纸面重量，让连续光缘和透明暖光成为主角。', image: 'panorama-bottom-ribbon-formal-b-v1.webp', formal: true },
  { id: 'formal-c', kind: '正式候选 C · 首选探索', title: '纸雕与柔光混合', description: '正式连续母版：一层主纸雕折面加一条连续光缘，同时保留材质和通透感。', image: 'panorama-bottom-ribbon-formal-c-v1.webp', formal: true },
];

const grid = document.querySelector('#schemeGrid');
const template = document.querySelector('#schemeTemplate');
const status = document.querySelector('#choiceStatus');
let globalView = 'series';
let cardIndex = 0;
let votedId = null;

function previewFor(scheme) {
  const stage = document.createElement('div');
  stage.className = 'stage-canvas';
  stage.dataset.scheme = scheme.id;
  const base = document.createElement('div');
  base.className = 'series-base';
  backgroundAssets.forEach((asset) => {
    const image = document.createElement('img');
    image.src = `${ASSET_ROOT}${asset}`;
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    base.append(image);
  });
  if (globalView === 'card') {
    stage.classList.add('is-card');
    stage.style.setProperty('--card-index', cardIndex);
  } else if (globalView === 'bottom') {
    stage.classList.add('is-bottom');
  }
  stage.append(base);
  const ribbon = document.createElement('img');
  ribbon.className = 'ribbon-asset';
  ribbon.src = `${ASSET_ROOT}${scheme.image}`;
  ribbon.alt = `${scheme.title}底部纸带`;
  stage.append(ribbon);
  return stage;
}

function render() {
  grid.replaceChildren();
  schemes.forEach((scheme) => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('.scheme-card');
    card.dataset.schemeId = scheme.id;
    card.querySelector('.scheme-kind').textContent = scheme.kind;
    card.querySelector('.scheme-title').textContent = scheme.title;
    card.querySelector('.scheme-description').textContent = scheme.description;
    card.querySelector('.stage-canvas').replaceWith(previewFor(scheme));
    const vote = card.querySelector('.vote-button');
    vote.setAttribute('aria-pressed', String(votedId === scheme.id));
    if (votedId === scheme.id) {
      card.classList.add('is-voted');
      vote.textContent = '已选这个方案';
    }
    vote.addEventListener('click', () => {
      votedId = scheme.id;
      status.textContent = `当前倾向：${scheme.title}。这个选择只用于本页评审，不会修改正式编辑器。`;
      render();
    });
    grid.append(fragment);
  });
}

document.querySelectorAll('[data-global-view]').forEach((button) => button.addEventListener('click', () => {
  globalView = button.dataset.globalView;
  document.querySelectorAll('[data-global-view]').forEach((item) => item.classList.toggle('is-active', item === button));
  document.querySelector('.card-switch').classList.toggle('is-hidden', globalView !== 'card');
  render();
}));
document.querySelectorAll('[data-card-index]').forEach((button) => button.addEventListener('click', () => {
  cardIndex = Number(button.dataset.cardIndex);
  document.querySelectorAll('[data-card-index]').forEach((item) => item.classList.toggle('is-active', item === button));
  render();
}));
render();
