(() => {
  const atlas = document.querySelector('.atlas-layout');
  if (!atlas) return;

  const copy = {
    hermes: {
      number: '01 / 02',
      tab: 'tab-hermes',
      kicker: 'OVERSEAS → OVERLAND CONNECTIVITY',
      title: 'One connected view across transport legs.',
      text: 'Combine overseas shipment context with overland networks, plant and delivery-location analysis to support visibility across international and domestic movement.',
      flow: 'International + domestic legs',
      method: 'Lane context · network analysis · multimodal planning'
    },
    athena: {
      number: '02 / 02',
      tab: 'tab-athena',
      kicker: 'OVERSEAS AIR-TO-SEA CONVERSION',
      title: 'Find where mode conversion can be assessed.',
      text: 'Compare air shipment weight and volume, supplier-to-plant lanes, frequency and sea-mode ratecard coverage to identify shipments for conversion analysis.',
      flow: 'Air shipment → sea-mode assessment',
      method: 'Weight · volume · lane · frequency · ratecard'
    }
  };

  const fields = {
    number: document.querySelector('#atlas-number'),
    kicker: document.querySelector('#atlas-kicker'),
    title: document.querySelector('#atlas-story-title'),
    text: document.querySelector('#atlas-story-text'),
    flow: document.querySelector('#atlas-data-value'),
    method: document.querySelector('#atlas-method-value'),
    panel: document.querySelector('#atlas-story-copy')
  };

  function setRoute(route) {
    const item = copy[route];
    if (!item) return;
    atlas.dataset.route = route;
    fields.number.textContent = item.number;
    fields.kicker.textContent = item.kicker;
    fields.title.textContent = item.title;
    fields.text.textContent = item.text;
    fields.flow.textContent = item.flow;
    fields.method.textContent = item.method;
    fields.panel.setAttribute('aria-labelledby', item.tab);
    document.querySelectorAll('[data-route-choice]').forEach(button => {
      const selected = button.dataset.routeChoice === route;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }

  document.querySelectorAll('[data-route-choice]').forEach((button, index, buttons) => {
    button.addEventListener('click', () => setRoute(button.dataset.routeChoice));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = buttons[(index + (event.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length];
      next.focus();
      setRoute(next.dataset.routeChoice);
    });
  });
})();
