// The client's own photographs (from its current Wix site and its Facebook page), with their sizes, so every <img> carries width and
// height, and a srcset when an 800px copy exists. Captions name the job type; the suburb is the client's to add.

const p = (file, w, h, alt, caption, small = w > 900) => ({ src: `/assets/img/${file}.jpg`, small: small ? `/assets/img/${file}-800.jpg` : null, w, h, alt, caption });

export const photos = {
	plumber: p('qps-bathroom-plumber', 2200, 1650, 'A Quality Plumbing Solutions plumber fitting the waste under a new vanity, a stone bath under the window behind', 'Bathroom renovation, plumbing in progress'),
	bathroom: p('qps-bathroom-finished', 1200, 1600, 'A finished bathroom with a round lit mirror, a wall-hung vanity and a walk-in shower', 'Bathroom renovation, finished'),
	bath: p('qps-bath-sunset', 1600, 653, 'A stone bath under a window at sunset in a bathroom the team plumbed', 'Freestanding bath install'),
	hotWater: p('qps-hot-water-unit', 1200, 965, 'A white instant gas hot water unit mounted on a timber wall outside', 'Instant gas hot water install'),
	trench: p('qps-drain-trench', 1400, 1050, 'New drain pipes laid in an open trench across a lawn beside a house', 'New drains for a house'),
	roots: p('qps-tree-roots-drain', 1400, 1002, 'Tree roots growing through a broken concrete drain', 'Root-damaged drain, before repair'),
	ruralTrench: p('qps-rural-trench', 2600, 996, 'An open trench running across farmland toward bush-covered hills', 'Rural water main trench'),
	quad: p('qps-quad-pipes', 2000, 1125, 'A quad bike carrying a bundle of white pipe up a wet bush track', 'Pipe carried in by quad'),
	farmDrain: p('qps-farm-drain-line', 2000, 1125, 'A storm water line laid in a trench along a new rural building', 'Storm water for a new farm building'),
	hut: p('qps-rural-hut', 1400, 1050, 'A plumber unloading tools from a quad trailer beside a hut on a remote hillside', 'Remote hut, back-country job'),
	shed: p('qps-rural-shed', 900, 675, 'A farm shed on a green hillside with a quad bike parked beside it', 'Farm shed plumbing'),
	ute: p('qps-ute-tank', 1200, 2133, 'A ute towing a water tank on a trailer down a bush track', 'Water tank delivery to a rural site'),
	tanks: p('qps-water-tanks', 747, 421, 'Two green water tanks set into fresh ground on a farm', 'Water tanks installed on a farm'),
	// looks like a stock photograph (from the client's Emergency page): replace with the client's own before launch
	burst: p('qps-burst-pipe', 1400, 933, 'Water spraying from a split in a copper pipe', 'Burst copper pipe'),
	van: p('qps-van', 578, 432, 'The Quality Plumbing Solutions work van in its green and red livery', 'The QPS van'),
	// from the client's Facebook page (client to confirm reuse)
	// the logo baked into the original's top-right sky was painted out (the menu carries the logo)
	vanField: p('qps-van-field', 1600, 1196, 'The Quality Plumbing Solutions van on a gravel farm track beside a dry paddock under a clear blue sky', 'The QPS van on a farm track'),
	vanSunset: p('qps-van-sunset', 1600, 1200, 'The Quality Plumbing Solutions van parked on a farm track above the Manawatū at sunset', 'The QPS van on a rural job at sunset'),
	pump: p('qps-pump-install', 1200, 900, 'New pressure pipework and fittings for a water pump, set in long grass on a farm', 'Farm water pump install'),
	uteSign: p('qps-ute-sign', 960, 720, 'The Quality Plumbing Solutions ute and sign beside the Apiti Domain sign', 'The QPS ute on a job at Apiti Domain'),
	houseTank: p('qps-house-tank', 1600, 1200, 'A new green water tank with its downpipe, installed beside a house', 'Water tank for a house'),
	drainBefore: p('qps-drain-before', 1200, 900, 'A new drain trench cut across a back lawn, the turf lifted and stacked beside it', 'During: the new drain trench across the lawn'),
	drainAfter: p('qps-drain-after', 1134, 883, 'The same back lawn re-laid and level, with only a grate showing where the drain runs', 'After: lawn re-laid, the drain out of sight')
};
