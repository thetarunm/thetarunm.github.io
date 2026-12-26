/* ============================================================
   Your links and your readme live here.

   Posts, projects and "working on now" are edited on the page
   itself, in admin mode. The copies below are spares: visitors
   see them only when the page can't reach its database.
   ============================================================ */

const NOW = [
  { title: 'This terminal', text: 'Teaching it to rain.' },
];

const POSTS = [
  {
    date: '26 Dec 2026',
    title: 'The terminal is up',
    text: `First post. This corner is for random things I feel like writing down.`,
  },
];

const PROJECTS = [
  { id: 'benchmate', name: 'Benchmate', value: 'virtual lab for Class 12 chemistry practicals', url: 'https://benchmate-lab.onrender.com/#/', icon: 'flask' },
  { id: 'sundown', name: 'Sundown Racers', value: 'racing game you play in the browser', url: 'https://sundown-racers.onrender.com', icon: 'car' },
];

/* What you are probably doing, in Chennai time. The site shows these in order, one every 5 seconds.
   night is 12 am to 7 am, day is 7 am to 12 am. Keep each one under 31 letters so it fits on a phone. */
const STATUS = {
  night: [
    'Tarun M must be sleeping...',
    'Dreaming in green code...',
    'Recharging. Do not unplug...',
    'Snoring in binary: 01 01 01...',
    'Nila is keeping watch...',
    'Shh. Big day tomorrow...',
    'Five more minutes...',
  ],
  day: [
    'Hustling...',
    'Studying. Do not disturb...',
    'Solving one more problem...',
    'Building something new...',
    'Balancing equations...',
    'Fixing one last bug...',
    'Chai break. Back in 5...',
    'Back to the books...',
  ],
};

/* "Listening to". Fill in listenbrainz, or lastfm and key, and take the word hidden off the music section in index.html, so nothing jumps while the page loads. */
const MUSIC = { listenbrainz: '', lastfm: '', key: '' };

/* What the "ls" command shows. "copy" copies the text instead of opening a page. */
const LINKS = [
  { id: 'github', name: 'GitHub', value: 'futurefelix09', url: 'https://github.com/futurefelix09', icon: 'github' },
  { id: 'sundown', name: 'Sundown Racers', value: 'play my racing game', url: 'https://sundown-racers.onrender.com', icon: 'car' },
  { id: 'youtube', name: 'YouTube', value: '@the.tarunm', url: 'https://www.youtube.com/@the.tarunm', icon: 'youtube' },
  { id: 'instagram', name: 'Instagram', value: '@thetarunm', url: 'https://www.instagram.com/thetarunm/', icon: 'instagram' },
  { id: 'discord', name: 'Discord', value: 'futurefelix', copy: 'futurefelix', icon: 'discord' },
  { id: 'email', name: 'Email', value: 'thetarunm@gmail.com', url: 'mailto:thetarunm@gmail.com', icon: 'mail' },
];

/* What "cat readme.txt" says. */
const README = `I am Tarun. I make short animated films, a racing game, and a chemistry lab that runs in your browser.

ls shows where to find me. projects shows what I have built.

P.S. Files that start with a dot are hidden. ls -a shows them. I would rather you did not.`;
