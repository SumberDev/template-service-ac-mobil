let open = $state(false);
/** Status modal booking, dipakai oleh navbar, hero, dan bagian lokasi. */
export const booking = {
	get open() {
		return open;
	},
	set open(v) {
		open = v;
	},
	show() {
		open = true;
	}
};
