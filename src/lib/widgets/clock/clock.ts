import type { ClockWidgetConfig } from '../../dashboard/types';

export interface FormattedClock {
	time: string;
	date: string;
	meridiem?: string;
}

type ClockOptions = Pick<ClockWidgetConfig, 'format' | 'locale'>;

function timeFormatter(options: ClockOptions): Intl.DateTimeFormat {
	return new Intl.DateTimeFormat(options.locale, {
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hourCycle: options.format === '12h' ? 'h12' : 'h23'
	});
}

function dateFormatter(options: ClockOptions): Intl.DateTimeFormat {
	return new Intl.DateTimeFormat(options.locale, {
		weekday: 'long',
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}

function partValue(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string {
	return parts.find((part) => part.type === type)?.value ?? '';
}

/** Format a Date into display strings for the clock widget. */
export function formatClock(date: Date, options: ClockOptions = {}): FormattedClock {
	const parts = timeFormatter(options).formatToParts(date);
	const hour = partValue(parts, 'hour');
	const minute = partValue(parts, 'minute');
	const second = partValue(parts, 'second');
	const dayPeriod = partValue(parts, 'dayPeriod');

	const formatted: FormattedClock = {
		time: `${hour}:${minute}:${second}`,
		date: dateFormatter(options).format(date)
	};

	if (options.format === '12h' && dayPeriod) {
		formatted.meridiem = dayPeriod;
	}

	return formatted;
}

/** Milliseconds until the next whole second boundary. */
export function msUntilNextSecond(now: Date): number {
	return 1000 - now.getMilliseconds();
}
