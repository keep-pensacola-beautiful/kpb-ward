import '@testing-library/jest-dom';
import { getFormattedDate } from '../../src/app/utils/getFormattedDate';

describe('getFormattedDate', () => {
    it('should return empty string when invalid format', () => {
        expect(getFormattedDate('12-8-2026')).toEqual('');
    });

    it('should return formatted string when valid date is provided', () => {
        expect(getFormattedDate('2026-03-02')).toEqual('March 2, 2026');
    });
});