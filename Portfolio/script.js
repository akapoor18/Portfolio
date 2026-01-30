var typed = new Typed("#element", {
  strings: ["Web Designer.", "Web Developer.", "Artist."],
  typeSpeed: 60,
  backSpeed: 50,
  loop: true,
});

function createCard(img, name) {
  const skillCard = document.createElement("div");
  skillCard.className = "skillCard";

  skillCard.innerHTML = `
    <img src="images/${img}.png" alt="">
    <div>${name}</div>
  `;

  document.querySelector(".SCardContain").appendChild(skillCard);

  observer.observe(skillCard); // observe AFTER creation
}

// Intersection Observer
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

createCard("HTML", "HTML");
createCard("CSS", "CSS");
createCard("JS", "JavaScript");

const projects = [
  {
    img: "Spotify.png",
    title: "Spotify Clone",
    desc: "A front-end Spotify clone with a custom UI, playlist cards, and basic audio playback built using HTML, CSS, and JavaScript.",
    live: "https://spotify-player-clone-300.netlify.app/",
    github: "https://github.com/akapoor18/spotify-clone"
  },
  {
    img: "clock.png",
    title: "Analog and Digital Clock",
    desc: "A responsive analog-and-digital clock featuring smooth hand animations and a 12-hour time display, built using HTML, CSS, and JavaScript.",
    live: "https://analog-and-digital-clock-3000.netlify.app/",
    github: "https://github.com/akapoor18/Digital-and-Analog-Clock"
  },
  {
    img: "funProposal.png",
    title: "Fun Proposal",
    desc: "A playful proposal page with a runaway “No” button, cute image, and interactive fun built using HTML, CSS & JavaScript.",
    live: "https://funproposal-6500.netlify.app/",
    github: "https://github.com/akapoor18/Fun-Proposal"
  },
  // Add more projects here in the future
];

const projectGrid = document.querySelector(".project");

projects.forEach(project => {
  const pbox = document.createElement("div");
  pbox.className = "pbox";

  pbox.innerHTML = `
    <div class="pcard">
      <img src="images/${project.img}" alt="${project.title}" />
      <div class="pinfo flex jCent aCent">
        <h1>${project.title}</h1>
        <p>${project.desc}</p>
        <div class="plink">
          <a href="${project.live}" target="_blank" aria-label="Live Project">
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
          <a href="${project.github}" target="_blank" aria-label="GitHub Repository">
            <i class="fa-brands fa-github"></i>
          </a>
        </div>
      </div>
    </div>
    <h2>${project.title}</h2>
  `;

  projectGrid.appendChild(pbox);
});


const toggle = document.querySelector('.checkbox');

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    // Light mode
    document.documentElement.style.setProperty('--bg', '#1a1d1a');       // background
    document.documentElement.style.setProperty('--bgHead', '#2b302b'); // header
    document.documentElement.style.setProperty('--txt', '#ff3203');      // main text
    document.documentElement.style.setProperty('--txtHover', '#ffa303'); // hover text
    document.documentElement.style.setProperty('--deftxt', '#ffffff');   // default text
    document.documentElement.style.setProperty('--txtless', '#ff320379'); // semi-transparent
  } else {
    // Dark mode
    document.documentElement.style.setProperty('--bg', '#1e1f4a');
    document.documentElement.style.setProperty('--bgHead', '#2b2c69');
    document.documentElement.style.setProperty('--txt', '#faff00');
    document.documentElement.style.setProperty('--txtHover', '#bef000');
    document.documentElement.style.setProperty('--deftxt', '#ffffff');
    document.documentElement.style.setProperty('--txtless', '#fbff0079');
  }
});
// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.head');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
});
