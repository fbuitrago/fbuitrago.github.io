/* Draws the Outreach and press section from outreach-list.js, newest first, with a language filter. */
{
  const box = document.getElementById('media'), buttons = document.querySelectorAll('.filter button');
  const names = { en: 'English', es: 'Spanish', pt: 'Portuguese', it: 'Italian' };
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const list = typeof OUTREACH === 'undefined' ? null : [...OUTREACH].filter(Boolean).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  const make = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
  const nice = date => { const [y, m] = date.split('-'); return (m ? months[m - 1] + ' ' : '') + y; };

  function thumb(o) {                                  // YouTube links get their picture automatically
    const a = make('a', '', 'thumb'), id = (o.link.match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([\w-]{11})/) || [])[1];
    const src = o.image || (id && 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg');
    a.href = o.link; a.tabIndex = -1; a.setAttribute('aria-hidden', 'true');
    if (src) { const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.onerror = () => img.remove(); img.src = src; a.append(img); }
    return a;
  }
  function group(type, title, lang) {
    const items = list.filter(o => o.type === type && (lang === 'all' || o.language.split(' ').includes(lang)));
    if (!items.length) return null;
    const block = make('div', '', 'block'), ul = make('ul');
    for (const o of items) {
      const li = make('li'), a = make('a', o.title), time = make('time', nice(o.date), 'small');
      a.href = o.link; a.lang = o.language.split(' ')[0]; time.dateTime = o.date;
      li.append(a, make('span', [o.where, o.language.split(' ').map(l => names[l] || l).join(' and ')].filter(Boolean).join(', '), 'small'), time);
      if (type === 'video') { li.className = 'video'; li.prepend(thumb(o)); }
      ul.append(li);
    }
    block.append(make('h3', title), ul);
    return block;
  }
  function draw(lang) {
    const left = make('div'), right = make('div');
    left.append(...[group('video', 'Videos', lang), group('radio', 'Radio and podcasts', lang)].filter(Boolean));
    right.append(...[group('press', 'Newspapers, magazines and press releases', lang)].filter(Boolean));
    box.replaceChildren(left, right);
  }
  if (!list) box.textContent = 'The list could not be read. Check assets/js/outreach-list.js for a missing quote or comma.';
  else {
    draw('all');
    buttons.forEach(b => b.addEventListener('click', () => { buttons.forEach(o => o.setAttribute('aria-pressed', o === b)); draw(b.value); }));
  }
}
