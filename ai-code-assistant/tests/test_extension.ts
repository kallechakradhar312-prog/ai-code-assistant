import * as assert from 'assert';
import { getLanguageFromFileName } from '../vscode-extension/src/utils/helper';

suite('Extension Test Suite', () => {
    test('getLanguageFromFileName', () => {
        assert.strictEqual(getLanguageFromFileName('test.py'), 'python');
        assert.strictEqual(getLanguageFromFileName('app.js'), 'javascript');
        assert.strictEqual(getLanguageFromFileName('component.tsx'), 'typescript');
        assert.strictEqual(getLanguageFromFileName('unknown.xyz'), 'text');
    });
});