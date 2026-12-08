import '@testing-library/jest-dom';
import { capitalizeString } from '../../src/app/utils/capitalizeString';

describe('capitalizeString', () => {
    it('capitalizes the first letter', () => {
        const aString: string = 'test';
        expect(capitalizeString(aString)).toBe('Test');
    });

    it('does nothing to special characters', () => {
        const specialString: string = '@test';
        expect(capitalizeString(specialString)).toBe('@test');
    });
});