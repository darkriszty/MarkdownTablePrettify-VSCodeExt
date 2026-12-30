import * as assert from 'assert';
import { getSupportLanguageIds } from '../../../src/extension/prettyfierFactory';

suite('prettyfierFactory getSupportLanguageIds', () => {
    test('includes markdown and skill by default', () => {
        const ids = getSupportLanguageIds();
        assert.ok(ids.includes('markdown'), 'expected markdown');
        assert.ok(ids.includes('skill'), 'expected skill for SKILL.md');
    });
});
