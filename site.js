// Progressive enhancement: retain the current section when switching language.
// The links also work when JavaScript is disabled.
(() => {
  const links = document.querySelectorAll('a.language');
  for (const link of links) {
    const base = link.getAttribute('href').split('#')[0];
    const update = () => {
      const fragment = window.location.hash;
      let id = '';
      try { id = decodeURIComponent(fragment.slice(1)); } catch (_) {}
      link.setAttribute('href', id && document.getElementById(id) ? base + '#' + encodeURIComponent(id) : base);
    };
    update();
    window.addEventListener('hashchange', update);
  }
})();
