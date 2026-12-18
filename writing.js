

document.addEventListener("DOMContentLoaded", function () {

  const posters = {

    "Abra Cadaver": "IMG_8085.jpeg",

    "The Bridge Builder": "IMG_8086.jpeg",

    "Rage in the Cage": "IMG_8087.jpeg",

    "Johnny Behave": "IMG_8088.jpeg",

    "From Where I Stand": "IMG_8091.jpeg"

  };

  document.querySelectorAll("#writing article").forEach(card => {

    const heading = card.querySelector("h3");

    if (!heading) return;

    const file = posters[heading.textContent.trim()];

    if (!file) return;

    const img = document.createElement("img");

    img.src = file;

    img.alt = heading.textContent + " poster";

    img.style.cssText = "width:100%;border-radius:8px;margin-bottom:16px;";

    card.prepend(img);

  });

  const grid = document.querySelector("#writing .grid");

  const pilots = [

    ["A Warrior Within", "Revelation", "IMG_8089.jpeg"],

    ["Lotto Repo", "Dude Where's Your Car?", "IMG_8090.jpeg"]

  ];

  pilots.forEach(([title, episode, file]) => {

    const card = document.createElement("article");

    card.className = "card";

    card.innerHTML = `

      <img src="${file}" alt="${title} poster"

      style="width:100%;border-radius:8px;margin-bottom:16px;">

      <small>TELEVISION PILOT</small>

      <h3>${title}</h3>

      <p>${episode}</p>

      <a href="mailto:overdraftpicturesllc@gmail.com?subject=${encodeURIComponent(title)}">Request full work</a>

    `;

    grid.appendChild(card);

  });

});

