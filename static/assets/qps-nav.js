// The Services menu opens on a click too (the kit opens it on hover and focus). On a desktop the click toggles the
// panel; in the phone sheet it opens the links in place. Escape, a click outside or focus leaving closes it.
(function () {
	var item = document.querySelector('.nav__item[data-services]');
	if (!item) return;
	var btn = item.querySelector('button.nav__link');
	var wide = window.matchMedia('(min-width: 1024px)');
	var set = function (open) {
		item.classList.toggle(wide.matches ? 'is-open' : 'is-expanded', open);
		btn.setAttribute('aria-expanded', String(open));
		var expand = item.querySelector('.nav__expand');
		if (expand) expand.setAttribute('aria-expanded', String(open));
	};
	var isOpen = function () { return item.classList.contains(wide.matches ? 'is-open' : 'is-expanded'); };
	btn.addEventListener('click', function () { set(!isOpen()); });
	// runs before the kit's Escape (which blurs the focus), so the focus returns to the Services button
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape' || !isOpen()) return;
		e.stopImmediatePropagation();
		set(false);
		btn.focus();
	}, true);
	document.addEventListener('click', function (e) { if (wide.matches && isOpen() && !item.contains(e.target)) set(false); });
	item.addEventListener('focusout', function (e) { if (wide.matches && !item.contains(e.relatedTarget)) set(false); });
	wide.addEventListener('change', function () { item.classList.remove('is-open', 'is-expanded'); btn.setAttribute('aria-expanded', 'false'); });
})();

// The transparent bar (header.nav--over, over the full-width hero): clear at the top of the page, solid off-white
// once the page has scrolled 50px. Without this script the bar stays solid, so it never shows white words
// over a light section.
(function () {
	var nav = document.querySelector('header.nav--over');
	if (!nav) return;
	var queued = false;
	var update = function () {
		queued = false;
		nav.classList.toggle('is-top', window.scrollY < 50);
	};
	var queue = function () { if (!queued) { queued = true; requestAnimationFrame(update); } };
	window.addEventListener('scroll', queue, { passive: true });
	update();
})();
