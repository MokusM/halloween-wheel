const pad = (value) => String(value).padStart(2, '0');

export const formatClock = (seconds, hours = false) => {
	const tail = `${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
	return hours ? `${pad(Math.floor(seconds / 3600))}:${tail}` : tail;
};

export const formatTime = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const nextMidnight = () => {
	const date = new Date();
	date.setHours(24, 0, 0, 0);
	return date.getTime();
};
