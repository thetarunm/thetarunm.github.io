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
