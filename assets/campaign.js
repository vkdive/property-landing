(() => {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  const query = new URLSearchParams(window.location.search);

  document.querySelectorAll('a[data-campaign-link]').forEach((link) => {
    const destination = new URL(link.href, window.location.href);
    keys.forEach((key) => {
      if (query.has(key)) destination.searchParams.set(key, query.get(key));
    });
    link.href = destination.toString();
  });

  document.querySelectorAll('form[data-enquiry-form]').forEach((form) => {
    keys.forEach((key) => {
      const input = form.elements.namedItem(key);
      if (input) input.value = query.get(key) || '';
    });
    form.elements.namedItem('property_id').value = form.dataset.propertyId || '';
    form.elements.namedItem('referrer').value = document.referrer;
    form.elements.namedItem('landing_page').value = window.location.href;
  });
})();
