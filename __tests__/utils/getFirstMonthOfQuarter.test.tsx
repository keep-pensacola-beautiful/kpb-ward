import '@testing-library/jest-dom';
import { getFirstMonthOfQuarter } from '../../src/app/utils/getFirstMonthOfQuarter';

describe('getFirstMonthOfQuarter', () => {
    it('should return -1 if quarter is less than 1', () => {
        expect(getFirstMonthOfQuarter(0)).toStrictEqual(-1);
    });

    it('should return -1 if quarter is greater than 4', () => {
        expect(getFirstMonthOfQuarter(5)).toStrictEqual(-1);
    });

    it('should return October for quarter 1', () => {
        expect(getFirstMonthOfQuarter(1)).toStrictEqual(10);
    });

    it('should return January for quarter 2', () => {
        expect(getFirstMonthOfQuarter(2)).toStrictEqual(1);
    });

    it('should return April for quarter 3', () => {
        expect(getFirstMonthOfQuarter(3)).toStrictEqual(4);
    });

    it('should return July for quarter 4', () => {
        expect(getFirstMonthOfQuarter(4)).toStrictEqual(7);
    });
});