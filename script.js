const demons = document.getElementById("demons");
const files = ["./players/1.json", "./players/2.json", "./players/3.json", "./players/4.json", "./players/5.json"];

async function loadLevels() {
  const allLevels = [];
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
      <h2>${level.name} (#${level.position})</h2>
      <p>verifier: ${level.player}</p>
      <iframe src="${level.videoEmbed}" width="640" height="360" id="video"></iframe>
    `;
  }
}

loadLevels();
