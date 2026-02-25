document.addEventListener('mousedown', (event) => {
    if (event.button !== 1) return;
    if (event.target.closest('a, button')) return;

    const postElement = event.target.closest('.feed-shared-update-v2, [data-urn^="urn:li:activity:"], [data-id^="urn:li:activity:"]');
    if (postElement) {
        let urn = postElement.getAttribute('data-urn') || postElement.getAttribute('data-id');
        if (urn) {
            const activityId = urn.split(':').pop();
            const postUrl = `https://www.linkedin.com/feed/update/urn:li:activity:${activityId}/`;
            event.preventDefault();
            window.open(postUrl, '_blank');
        }
    }
}, true);
