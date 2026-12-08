import '@testing-library/jest-dom';
import { isBlank } from '../../src/app/utils/isBlank';

describe('isBlank', () => {
    it('should be true if str is null', () => {
        expect(isBlank(null)).toBe(true);
    });

    it('should be true if str is undefined', () => {
        expect(isBlank(undefined)).toBe(true);
    });

    it('should be true if str only has whitespace', () => {
        expect(isBlank('    ')).toBe(true);
    });

    it('should be false if str has content', () => {
        expect(isBlank('some content')).toBe(false);
    });
});