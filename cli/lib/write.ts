import { createHash } from 'node:crypto';
import { createWriteStream, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format } from 'vite-plus/fmt';
import type { Presets } from '#src/types.ts';

export const write = async (opts: { presets: Presets; baseDir: string; calendarName: string }) => {
	for (const [y2XXX, preset] of Object.entries(opts.presets)) {
		const yyyy = y2XXX.slice(1);

		writeFileSync(
			join(opts.baseDir, `${yyyy}.json`),
			(await format(`${yyyy}.json`, JSON.stringify(preset), { useTabs: true })).code,
		);
	}

	const json = JSON.stringify(opts.presets).replaceAll('"y', '"');

	writeFileSync(
		join(opts.baseDir, 'basic.json'),
		(await format('basic.json', json, { useTabs: true })).code,
	);

	const ics = {
		header:
			'BEGIN:VCALENDAR\r\n' +
			'VERSION:2.0\r\n' +
			'PRODID:-//GitHub@hyunbinseo//holidays-kr//KO\r\n' +
			`X-WR-CALNAME:${opts.calendarName}\r\n` +
			'X-WR-TIMEZONE:Asia/Seoul\r\n' +
			'X-WR-CALDESC:https://github.com/hyunbinseo/holidays-kr\r\n',
		dtStamp: new Date().toISOString().replace(/-|:/g, '').slice(0, 15) + 'Z',
	};

	const basicIcsStream = createWriteStream(join(opts.baseDir, 'basic.ics'), 'utf8');
	basicIcsStream.write(ics.header);

	for (const [y2XXX, preset] of Object.entries(opts.presets)) {
		const yyyy = y2XXX.slice(1);
		if (!preset) throw new TypeError();

		// CSV
		const csvStream = createWriteStream(join(opts.baseDir, `${yyyy}.csv`), 'utf8');
		csvStream.write('\ufeff' + 'Start date,Subject\n');
		for (const [dateString, subjects] of Object.entries(preset)) {
			if (!subjects) throw new TypeError();
			for (const subject of subjects) {
				csvStream.write(`${dateString},${subject}\n`);
			}
		}
		csvStream.end();

		// ICS
		const icsStream = createWriteStream(join(opts.baseDir, `${yyyy}.ics`), 'utf8');
		icsStream.write(ics.header);
		for (const [dateString, subjects] of Object.entries(preset)) {
			if (!subjects) throw new TypeError();
			for (const subject of subjects) {
				const yyyyMMdd = dateString.replaceAll('-', '');
				const hash = createHash('md5').update(subject).digest('hex');
				const icsEvent =
					'BEGIN:VEVENT\r\n' +
					`DTSTART;VALUE=DATE:${yyyyMMdd}\r\n` +
					`DTSTAMP:${ics.dtStamp}\r\n` +
					`UID:${yyyyMMdd}-${hash}\r\n` +
					`SUMMARY:${subject}\r\n` +
					'CLASS:PUBLIC\r\n' + // 공개
					'TRANSP:TRANSPARENT\r\n' + // !바쁨
					'END:VEVENT\r\n';
				icsStream.write(icsEvent);
				basicIcsStream.write(icsEvent);
			}
		}
		icsStream.write('END:VCALENDAR\r\n');
		icsStream.end();
	}

	basicIcsStream.write('END:VCALENDAR\r\n');
	basicIcsStream.end();
};
