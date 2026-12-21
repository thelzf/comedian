import data from './jokes.json';

export const SESSION_SIZE = 20;

const byId = {};
const allJokes = [];

data.categories.forEach((cat) => {
  byId[cat.id] = cat;
  cat.jokes.forEach((text, i) => {
    allJokes.push({ id: `${cat.id}-${i}`, catId: cat.id, text });
  });
});

// "Popularidade" determinística por piada, usada em "Em alta" e "Curtidas".
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}
export const popularity = (jokeId) => 200 + (hash(jokeId) % 4800);

export const getCategory = (id) => byId[id];
export const getJoke = (id) => allJokes.find((j) => j.id === id);

function allowed(joke, settings) {
  const cat = byId[joke.catId];
  if (cat.adult && !settings.improperLanguage) return false;
  return true;
}

export function getCategories(settings) {
  return data.categories.filter((c) => !c.adult || settings.improperLanguage);
}

export function getJokesFor(catId, settings) {
  const cat = byId[catId];
  if (cat.mix) return allJokes.filter((j) => allowed(j, settings));
  if (cat.trending) {
    return allJokes
      .filter((j) => allowed(j, settings))
      .sort((a, b) => popularity(b.id) - popularity(a.id))
      .slice(0, SESSION_SIZE);
  }
  return allJokes.filter((j) => j.catId === catId);
}

export function countFor(catId, settings) {
  return getJokesFor(catId, settings).length;
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

// Monta uma sessão de até 20 piadas, repetindo embaralhado se a categoria tiver menos.
export function buildSession(catId, settings) {
  const pool = getJokesFor(catId, settings);
  if (!pool.length) return [];
  const out = [];
  while (out.length < SESSION_SIZE) out.push(...shuffle(pool));
  return out.slice(0, SESSION_SIZE);
}

export function relativeDay(ts) {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const d1 = new Date(ts); d1.setHours(0, 0, 0, 0);
  const diff = Math.round((d0 - d1) / 86400000);
  if (diff <= 0) return 'Hoje';
  if (diff === 1) return 'Ontem';
  return `${diff} dias atrás`;
}
