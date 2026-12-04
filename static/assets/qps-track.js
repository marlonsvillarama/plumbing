// Counts tap-to-call, tap-to-text and sent quote forms (BRIEF §3, §11) in Plausible, once its script is on the page.
// No cookies, nothing personal: only the event name and the page it happened on.
(function () {
	var send = function (name) { if (typeof window.plausible === 'function') window.plausible(name, { props: { path: location.pathname } }); };
	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('a[href]');
		if (!a) return;
		var href = a.getAttribute('href') || '';
		if (href.indexOf('tel:') === 0) send('Call');
		else if (href.indexOf('sms:') === 0) send('Text');
	});
	if (document.querySelector('[data-quote-sent]')) send('Quote sent');
})();
