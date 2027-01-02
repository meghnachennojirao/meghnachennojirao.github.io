// Everything from the current home page. The page shows it as large cards after the journey, the menu as one quick wall.
import { art } from './art.js';
export const SITE = 'https://meghnachennojirao.github.io/';
// look: the card's palette (see .look-* in cards.css) ; w: columns out of 12 ; lead: full width on a phone
export const rooms = [
  { id: 'projects', name: 'More projects', line: 'Things to play with, watch and learn from.', cards: [
    { k: 'eeg', look: 'night', w: 7, lead: 1, t: 'EEG Lab', p: 'Follow the brain\'s currents to the scalp, then learn to read the waves.', s: '66 guided lessons', u: 'Research/EEG-lab/' },
    { k: 'brain', look: 'rose', w: 5, lead: 1, t: 'Visualising Brain', p: 'Travel through an MRI, then take apart a 3D brain.', s: 'MRI atlas and 3D anatomy', u: 'experiments/brain-atlas/' },
    { k: 'nav', look: 'sand', w: 3, t: 'Neuro Navigator', p: 'A changing maze, inspired by the brain\'s place cells.', s: 'Game', u: 'experiments/place-cells.html' },
    { k: 'chrono', look: 'sea', w: 3, t: 'ChronoG', p: 'Hit moving targets and bring the body clock back in rhythm.', s: 'Game', u: 'experiments/ChronoG/' },
    { k: 'cell', look: 'plum', w: 6, lead: 1, t: 'The Cell That Never Arrived', p: 'A film you can pause and play with. One missing cell links a white lock of hair, blue eyes and deafness in Waardenburg syndrome.', s: '20-minute film', u: 'experiments/interactives/the-cell-that-never-arrived/' },
    { k: 'atlas', look: 'sage', w: 5, lead: 1, t: 'Neural Atlas', p: 'A full neuroscience companion, from cells and senses to higher brain functions.', s: '51 lessons', u: 'neuroscience-course/' },
    { k: 'fmri', look: 'rust', w: 4, t: 'fMRI From Scratch', p: 'BOLD signals, models, open data and connections, page by page.', s: 'Course', u: 'fmri-course/' },
    { k: 'triple', look: 'sand', w: 3, t: 'Triple Switch', p: 'Three brain networks take turns while the brain rests.', s: 'Brain networks', u: 'lab/triple-switch/' },
    { k: 'stroop', look: 'sea', w: 4, t: 'Color And Numerical Stroop Test', p: 'Words, colours and numbers that disagree.', s: 'Experiment', u: 'experiments/stroop-effect.html' },
    { k: 'motion', look: 'night', w: 3, t: 'Motion After-effect', p: 'Stare at movement, and still things start to move.', s: 'Illusion', u: 'experiments/motion-aftereffect.html' },
    { k: 'flash', look: 'rose', w: 5, lead: 1, t: 'Flash Lag Illusion', p: 'See how the eye and brain guess where things will be.', s: 'Illusion', u: 'experiments/flash-lag-illusion.html' },
    { k: 'react', look: 'sage', w: 3, t: 'Reaction Time Test with Stats', p: 'What do colour and delay do to your speed?', s: 'Experiment', u: 'experiments/reaction-times.html' },
    { k: 'bind', look: 'sand', w: 4, t: 'Temporal Binding Game', p: 'Feel how the timing of an action bends what you notice.', s: 'Timing', u: 'experiments/temporal-binding-game.html' },
    { k: 'word', look: 'plum', w: 5, lead: 1, t: 'BioWordle', p: 'A biology word puzzle, with streaks and your guess history.', s: 'Word game', u: 'BioWordle/' },
  ] },
  { id: 'writing', name: 'Writing', line: 'Essays, reflections and scientific notes.', cards: [
    { k: 'child', look: 'sand', w: 7, lead: 1, t: 'Memories from my rustic childhood', p: 'Whispers of nature and simple joys across a childhood landscape.', s: 'Essay', u: 'blog/stories/memories-from-my-rustic-childhood.html' },
    { k: 'jasmine', look: 'sage', w: 5, lead: 1, t: 'The Arabian Jasmine', p: 'A nostalgic look at the Arabian Jasmine and its tie to home.', s: 'Essay', u: 'blog/stories/Arabian-Jasmine.html' },
    { k: 'peace', look: 'sea', w: 5, lead: 1, t: 'Choosing Peace', p: 'On anger, repair, and making peace with a feeling.', s: 'Reflection', u: 'blog/stories/Choosing-Peace.html' },
    { k: 'tnf', look: 'rose', w: 7, lead: 1, t: 'TNF-alpha\'s Influence on Depression and Inappetence', p: 'How one immune signal may touch mood and appetite.', s: 'Article, PDF', u: 'blog/articles/TNF_alpha_influence_on_Depression_and_Inappetance.pdf' },
  ] },
];
export const inCity = ['nav', 'brain', 'eeg', 'chrono', 'cell']; // these five stand in the city as places, the rest follow below as cards
const go = '<svg class="go" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.500 4H12v6.500"/></svg>';
const href = c => c.href || SITE + c.u;
const card = c => `<li class="card look-${c.look}${c.lead ? ' lead' : ''}" style="--w:${c.w}"><a href="${href(c)}">${art(c.k)}<h3>${c.t}</h3><p>${c.p}</p><span class="kind">${c.s}${go}</span></a></li>`;

export function fillPlaces(el) { const all = rooms.flatMap(r => r.cards); el.innerHTML = inCity.map(k => all.find(c => c.k === k)).map(c => `<li><a class="place" data-k="${c.k}" href="${href(c)}"><b>${c.t}</b><span>${c.p}</span></a></li>`).join(''); }
export function fillWork(el) {
  el.innerHTML = rooms.map(r => `<section id="${r.id}" aria-labelledby="${r.id}-name"><header class="room"><h2 id="${r.id}-name">${r.name}</h2><p>${r.line}</p></header><ul class="mosaic" data-rl-ignore="more-items">${r.cards.filter(c => !inCity.includes(c.k)).map(card).join('')}</ul></section>`).join('') + `
  <section id="about" aria-labelledby="about-name"><div class="bio">${art('about')}<div><h2 id="about-name">Curiosity across molecules, memory, and meaning.</h2>
    <p>I have spent most of my life wondering, "Why did I do that?" I looked for answers in psychology, then neuroscience, molecular biology, epigenetics, and brain networks. Over time, I realized it is not just the answers I enjoy; it is the pursuit itself.</p>
    <p>Whether it is molecules, hormones, trauma, or spirituality, I am drawn to uncovering truths from every angle. I find joy not only in science, but also in literature, poetry, and the stories the cosmos tell.</p>
    <p class="tags">Neuroscience, psychology, epigenetics, mindfulness, literature, healing, brain science</p>
    <a class="out" href="https://github.com/meghnachennojirao">GitHub${go}</a></div></div></section>
  <footer class="credit"><p>The opening drawing is redrawn in code after Santiago Ramón y Cajal, <i>Histologie du système nerveux</i>, 1911 (public domain).</p></footer>`;
}
const wide = new Set(['eeg', 'cell', 'child', 'brain']);
export function fillMenu(el, close) {
  const all = [...rooms.flatMap(r => r.cards), { k: 'about', look: 'sand', t: 'About', href: '#about' }, { k: 'git', look: 'night', t: 'GitHub', href: 'https://github.com/meghnachennojirao' }];
  el.innerHTML = `<div class="wall-top"><h2>Everything</h2><button class="icon" aria-label="Close the menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div><ul class="wall" data-rl-ignore="more-items">${all.map(c => `<li class="tile look-${c.look}${wide.has(c.k) ? ' wide' : ''}${c.k === 'tnf' ? ' long' : c.k === 'brain' ? ' short' : ''}"><a href="${href(c)}">${art(c.k)}<h3>${c.t}</h3></a></li>`).join('')}</ul>`;
  el.querySelector('button').addEventListener('click', close); el.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', close));
}
