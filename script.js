const demons = document.getElementById("demons");
const files = ["./players/1.json", "./players/2.json", "./players/4.json", "./players/5.json", "./players/6.json", "./players/7.json", "./players/8.json"];

let index = 1;

const allLevels = [];

async function loadLevels() {
  const seen = new Set();

  for (const file of files) {
    const res = await fetch(file);
    const levels = await res.json();

    for (const level of levels) {
      const key = level.name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      allLevels.push(level);
    }
  }

  allLevels.sort((a, b) => a.position - b.position);
  for (const level of allLevels) {
    demons.innerHTML += `
      <iframe src="${level.videoEmbed}" width="640" height="360" id="video${index}" loading="lazy" style="aspect-ratio: 16 / 9; max-width: 640px; width: 100%; height: auto;"></iframe>
      <h2>${index}.  ${level.name} (#${level.position})</h2>
      <p>verifier: ${level.player}</p>
    `;
    index++;
  }
}

loadLevels();
