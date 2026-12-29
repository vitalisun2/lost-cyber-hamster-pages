(() => {
 const menu = document.querySelector('details');
 const links = [...menu.querySelectorAll('a')];
 const key = 'lch-pages-language';
 const current = document.documentElement.lang;
 const find = lang => links.find(a => a.hreflang === lang);
 if (current === 'en' && new URLSearchParams(location.search).get('lang') !== 'en') {
   let saved;
   try { saved = localStorage.getItem(key); } catch {}
   const target = find(saved) || (navigator.languages || [navigator.language]).map(tag => find(tag.toLowerCase().split('-')[0])).find(Boolean);
   if (target && target.hreflang !== current) {
     location.replace(target.href + location.hash);
     return;
   }
 }
 for (const link of links) {
   link.addEventListener('click', () => {
     try { localStorage.setItem(key, link.hreflang); } catch {}
     menu.open = false;
   });
 }
 document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
 document.addEventListener('keydown', e => {
   if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
 });
})();
