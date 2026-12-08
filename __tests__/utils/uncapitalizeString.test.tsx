import '@testing-library/jest-dom';
import { uncapitalizeString } from '../../src/app/utils/uncapitalizeString';

describe('uncapitalizeString', () => {
    it('uncapitalizes the first letter', () => {
        const aString: string = 'Test';
        expect(uncapitalizeString(aString)).toBe('test');
    });

    it('does nothing to special characters', () => {
        const specialString: string = '@test';
        expect(uncapitalizeString(specialString)).toBe('@test');
    });
});