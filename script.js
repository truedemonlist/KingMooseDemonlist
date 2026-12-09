const levels = [];

levels.splice(0, 0, {
  name: "silent clubstep",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/qblmXbsdc4M" },
  ]
});
levels.splice(1, 0, {
  name: "unknown",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/udvz6OpYKcE" },
  ]
});
levels.splice(2, 0, {
  name: "Escape Room",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/t665xrC9Np4" },
  ]
});
levels.splice(3, 0, {
  name: "Shardscapes",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/Nh7OpCL5xd4" },
  ]
});
levels.splice(4, 0, {
  name: "Wasureta",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/Zw3hqpvJD40" },
  ]
});
levels.splice(5, 0, {
  name: "Rauchkammer",
  victors: [
    { name: "humptwe",  video: "https://www.youtube.com/embed/4iLakDr4uBg" },
  ]
});
levels.splice(1, 0, {
  name: "Zodiac",
  victors: [
    { name: "andybandy",  video: "https://www.youtube.com/embed/WBHKYwJ7SOo" },
  ]
});
levels.splice(5, 0, {
  name: "Congregation",
  victors: [
    { name: "andybandy",  video: "https://www.youtube.com/embed/x9w3lLL6w1s" },
  ]
});
levels.splice(7, 0, {
  name: "astral divinity",
  victors: [
    { name: "andybandy",  video: "https://www.youtube.com/embed/gxwZKJlCkFQ" },
  ]
});
levels.splice(8, 0, {
  name: "bloodbath",
  victors: [
    { name: "andybandy",  video: "https://www.youtube.com/embed/ePV7GzN31fI" },
    { name: "KingToller",  video: "https://www.youtube.com/embed/THgZUX-Nd_s" }
  ]
});
levels.splice(9, 0, {
  name: "nowdead",
  victors: [
    { name: "andybandy",  video: "https://www.youtube.com/embed/o6oP68zy9es" },
  ]
});
levels.splice(7, 0, {
  name: "stalemate redux",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/KPR1JOKrVks" },
  ]
});
levels.splice(8, 0, {
  name: "athanatos",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/s4mm-uS37UY" },
  ]
});
levels.splice(11, 0, {
  name: "aftermath",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/cb6htFWpYqA" },
  ]
});
levels.splice(12, 0, {
  name: "the flawless",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/FJbzta26e34" },
  ]
});
levels.splice(14, 0, {
  name: "ion",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/Ra0Oitd4gH4" },
  ]
});
levels.splice(15, 0, {
  name: "cataclysm",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/zGWxvJ_-mQk" },
  ]
});
levels.splice(16, 0, {
  name: "supernova",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/pKieyPHWLGY" },
  ]
});
levels.splice(17, 0, {
  name: "sweater weather",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/QSt5qz2sVcs" },
  ]
});
levels.splice(18, 0, {
  name: "precipitance",
  victors: [
    { name: "KingToller",  video: "https://www.youtube.com/embed/PViJwJ_524g" },
  ]
});

levels.forEach((level, i) => {
  console.log(`${level.name}`);
})

const demons = document.getElementById("demons");

for (let i = 0; i < levels.length; i++) {
  const card = document.createElement("div");
  card.innerHTML = `
  <h1>${i + 1}. ${levels[i].name}</h1>
  <iframe src="${levels[i].victors[0].video}" width = "640" height = "480" id="video"></iframe>
  `
  demons.appendChild(card);
}
