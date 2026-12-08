export const splitAccent = (text, accent) => {
	const at = accent ? text.indexOf(accent) : -1;
	if (at < 0) {
		return [{ text }];
	}
	return [{ text: text.slice(0, at) }, { text: accent, accent: true }, { text: text.slice(at + accent.length) }].filter((part) => part.text);
};
