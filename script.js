const demons = document.getElementById("demons");
const files = ["./players/1.json", "./players/2.json", "./players/4.json", "./players/5.json", "./players/6.json", "./players/7.json", "./players/8.json"];

let index = 1;
const seen = new Set();

const allLevels = [];
async function loadLevels(user) {

  const res = await fetch(`https://api.aredl.net/v2/api/aredl/profile/${user}`);
  const profile = await res.json();
  const verifier = profile.username;

  allLevels.push(
    ...profile.records.map(record => ({
      ...record,
      verifier: profile.username
    }))
  );
}

async function main() {
  await loadLevels("trenaxy");
  await loadLevels("avenuwe");
  await loadLevels("kingmoose_yt");
  await loadLevels("0l1_.");
  await loadLevels("mate2920");
  await loadLevels("frost3dyt");
  await loadLevels("macchstro");

  console.log(allLevels);

  allLevels.sort((a, b) => a.level.position - b.level.position);
  demons.innerHTML = "";
  for (const level of allLevels) {
    const key = level.level.name;
    if (seen.has(key)) continue;
    seen.add(key);
    const embed = level.video_url
      .replace("watch?v=", "embed/")
      .replace("youtu.be/", "youtube.com/embed/")
    demons.innerHTML += `
      <iframe src="${embed}" width="640" height="360" id="video${index}" loading="lazy" style="aspect-ratio: 16 / 9; max-width: 640px; width: 100%; height: auto;"></iframe>
      <h2>${index}.  ${level.level.name} (#${level.level.position})</h2>
      <p>verifier: ${level.verifier}</p>
    `;
    index++;
  }
  index = 1;
}

main();
