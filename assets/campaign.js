(() => {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  const query = new URLSearchParams(window.location.search);
  const whatsappNumber = typeof window.VSREALTORS_WHATSAPP_NUMBER === 'string'
    ? window.VSREALTORS_WHATSAPP_NUMBER.replace(/\D/g, '')
    : '';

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

    const submitButton = form.querySelector('[type="submit"]');
    const status = form.querySelector('.form-status');
    if (!submitButton || !status) return;

    if (!/^\d{8,15}$/.test(whatsappNumber)) {
      submitButton.disabled = true;
      submitButton.textContent = 'WhatsApp number not configured';
      status.textContent = 'The sales WhatsApp number is not configured. Your details will not be sent or stored.';
      return;
    }

    submitButton.disabled = false;
    submitButton.textContent = 'Continue to WhatsApp';
    status.textContent = 'Your enquiry will open in WhatsApp for you to review and send.';

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const fields = Object.fromEntries(new FormData(form).entries());
      const labels = {
        property1: 'JP Nagar residences',
        property2: 'Property 02',
        property3: 'Property 03',
      };
      const message = [
        'Hello VS Realtors, I would like to enquire about ' + (labels[fields.property_id] || fields.property_id) + '.',
        '',
        `Name: ${fields.name}`,
        `Phone: ${fields.phone}`,
        `Email: ${fields.email || 'Not provided'}`,
        `Budget: ${fields.budget || 'Not provided'}`,
        `Configuration: ${fields.configuration || 'Not provided'}`,
        `Buying timeline: ${fields.timeline || 'Not provided'}`,
        `Buying for: ${fields.purchase_purpose || 'Not provided'}`,
        `Preferred contact: ${fields.preferred_contact || 'Not provided'}`,
        `Site visit: ${fields.site_visit_interest || 'Not provided'}`,
        `Message: ${fields.message || 'None'}`,
        `Campaign: ${fields.utm_source || 'direct'}${fields.utm_campaign ? ` / ${fields.utm_campaign}` : ''}`,
        `Page: ${fields.landing_page}`,
      ].join('\n');
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
      status.textContent = 'WhatsApp opened with your enquiry. Review the details and tap Send in WhatsApp.';
    });
  });
})();
