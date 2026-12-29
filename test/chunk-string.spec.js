/**
 * @fileoverview Tests for chunkString(), which wraps CLI messages.
 */

import expect from 'expect';
import {describe, it} from 'mocha';
import stripAnsi from 'strip-ansi';
import {chunkString} from '../src/cli/util.js';

describe('chunkString', () => {
	it('should keep visible text around ANSI colour codes', () => {
		const message =
			"<linearGradient> definition 'notes-top' is unused\n" +
			'  At node \u001B[1m<linearGradient>\u001B[22m (2:4)';

		const chunks = chunkString(message, 60);

		expect(chunks.map((chunk) => stripAnsi(chunk))).toEqual([
			"<linearGradient> definition 'notes-top' is unused",
			'  At node <linearGradient> (2:4)',
		]);
	});
});
