import '@testing-library/jest-dom';
import {
    isFormDataEntryValueNullOrBlank,
    isFormDataEntryValueArrayNullOrEmpty,
    validateComboBox,
    validateDate,
    validatePounds,
    validateCount,
    validateSimpleTextField
} from '../../src/app/utils/commonFormValidation';
import { ErrorModel } from '../../src/app/models';

describe('isFormDataEntryValueNullOrBlank', () => {
    it('should be true for null object', () => {
        expect(isFormDataEntryValueNullOrBlank(null)).toBe(true);
    });

    it('should be true for blank objects', () => {
        expect(isFormDataEntryValueNullOrBlank('')).toBe(true);
    });

    it('should be false for a truthy object', () => {
        const truthyObject: FormDataEntryValue = 'truthy';
        expect(isFormDataEntryValueNullOrBlank(truthyObject)).toBe(false);;
    });
});

describe('isFormDataEntryValueArrayNullOrEmpty', () => {
    it('should be true for null object', () => {
        expect(isFormDataEntryValueArrayNullOrEmpty(null)).toBe(true);
    });

    it('should be true for empty array', () => {
        expect(isFormDataEntryValueArrayNullOrEmpty([])).toBe(true);
    });

    it('should be false for a non-empty array', () => {
        const anArray: FormDataEntryValue[] = ['truthy'];
        expect(isFormDataEntryValueArrayNullOrEmpty(anArray)).toBe(false);
    });
});

describe('validateComboBox', () => {
    const getByCode_Dao_Mock: any = { getByCode: async () => { return { code: '1', name: 'one' }}};
    const getById_Dao_Mock: any = { getById: async () => { return { id: '1', name: 'one' }}};

    it('should return an error when selectedId is blank', () => {
        return validateComboBox(new Map(), '', '', '', '', null).then(({ selection, errors }) => {
            expect(selection).toBeNull();
            expect(errors.size).toBeGreaterThan(0);
        });
    });

    it('should return an error when selection cannot be retrieved', () => {
        return validateComboBox(new Map(), '1', '', '', '', null).then(({ selection, errors }) => {
            expect(selection).toBeNull();
            expect(errors.size).toBeGreaterThan(0);
        });
    });

    it('should return a truthy selection when successful retrieval by code', () => {
        return validateComboBox(new Map(), '1', '', '', '', getByCode_Dao_Mock).then(({ selection, errors }) => {
            expect(selection).not.toBeNull();
            expect(selection.code).toStrictEqual('1');
            expect(selection.name).toStrictEqual('one');
            expect(errors.size).toBeLessThan(1);
        });
    });

    it('should return a truthy selection when successful retrieval by id', () => {
        return validateComboBox(new Map(), '1', '', '', '', getById_Dao_Mock).then(({ selection, errors }) => {
            expect(selection).not.toBeNull();
            expect(selection.id).toStrictEqual('1');
            expect(selection.name).toStrictEqual('one');
            expect(errors.size).toBeLessThan(1);
        });
    });
});

describe('validateDate', () => {
    it('should return error when date is null', () => {
        const nullDateObject = null;
        const validationObj: { date: string | null, errors: Map<string, ErrorModel> } =
            validateDate(new Map(), nullDateObject, '');
        expect(validationObj.date).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when date is invalid format', () => {
        const invalidDateObject = 'wrong';
        const validationObj: { date: string | null, errors: Map<string, ErrorModel> } =
            validateDate(new Map(), invalidDateObject, '');
        expect(validationObj.date).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when date is in future', () => {
        const futureDateObject = new Date(Date.now());
        futureDateObject.setMonth(futureDateObject.getMonth() + 1);
        const validationObj: { date: string | null, errors: Map<string, ErrorModel> } = validateDate(
            new Map(),
            `${futureDateObject.getMonth()}/${futureDateObject.getDate()}/${futureDateObject.getFullYear()}`,
            ''
        );
        expect(validationObj.date).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return a truthy date when value is valid', () => {
        const validDateObject = new Date(Date.now());
        const validationObj: { date: string | null, errors: Map<string, ErrorModel> } = validateDate(
            new Map(),
            `${validDateObject.getMonth()}/${validDateObject.getDate()}/${validDateObject.getFullYear()}`,
            ''
        );
        expect(validationObj.date).not.toBeNull();
        expect(validationObj.date).toEqual(`${validDateObject.getMonth()}/${validDateObject.getDate()}/${validDateObject.getFullYear()}`);
        expect(validationObj.errors.size).toBeLessThan(1);
    });
});

describe('validatePounds', () => {
    it('should return error when value is null', () => {
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), null, '', '', 1000, false);
        expect(validationObj.pounds).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is non-numeric', () => {
        const nonNumericValue: FormDataEntryValue = 'wrong';
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), nonNumericValue, '', '', 1000, false);
        expect(validationObj.pounds).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is negative', () => {
        const negativeValue: FormDataEntryValue = '-1';
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), negativeValue, '', '', 1000, true);
        expect(validationObj.pounds).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is zero and zero is not allowed', () => {
        const zeroValue: FormDataEntryValue = '0';
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), zeroValue, '', '', 1000, false);
        expect(validationObj.pounds).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value exceeds max pounds', () => {
        const exceedingValue: FormDataEntryValue = '1001';
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), exceedingValue, '', '', 1000, false);
        expect(validationObj.pounds).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return truthy pounds when value is valid', () => {
        const validValue: FormDataEntryValue = '50';
        const validationObj: { pounds: number | null, errors: Map<string, ErrorModel> } =
            validatePounds(new Map(), validValue, '', '', 1000, false);
        expect(validationObj.pounds).not.toBeNull();
        expect(validationObj.pounds).toStrictEqual(50);
        expect(validationObj.errors.size).toBeLessThan(1);
    });
});

describe('validateCount', () => {
    it('should return error when value is null', () => {
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), null, '', '', 100, '', false);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is non-numeric', () => {
        const nonNumericValue: FormDataEntryValue = 'wrong';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), nonNumericValue, '', '', 100, '', false);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value has decimal and decimal is not allowed', () => {
        const decimalValue: FormDataEntryValue = '10.25';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), decimalValue, '', '', 100, '', false);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value has too many digits after decimal', () => {
        const decimalValue: FormDataEntryValue = '10.25';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), decimalValue, '', '', 100, '', false, 1);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is negative', () => {
        const negativeValue: FormDataEntryValue = '-1';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), negativeValue, '', '', 100, '', true);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is zero and zero is not allowed', () => {
        const zeroValue: FormDataEntryValue = '0';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), zeroValue, '', '', 100, '', false);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value exceeds max count', () => {
        const exceedingValue: FormDataEntryValue = '105';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), exceedingValue, '', '', 100, '', false);
        expect(validationObj.count).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return truthy count when value is valid', () => {
        const validValue: FormDataEntryValue = '10.25';
        const validationObj: { count: number | null, errors: Map<string, ErrorModel> } =
            validateCount(new Map(), validValue, '', '', 100, '', false, 2);
        expect(validationObj.count).not.toBeNull();
        expect(validationObj.count).toEqual(10.25);
        expect(validationObj.errors.size).toBeLessThan(1);
    });
});

describe('validateSimpleTextField', () => {
    it('should return error when value is null', () => {
        const validationObj: { text: string | null, errors: Map<string, ErrorModel> } =
            validateSimpleTextField(new Map(), null, '', '', 20);
        expect(validationObj.text).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return error when value is longer than max length', () => {
        const longValue: FormDataEntryValue = 'abcdefghijklmnopqrstuvwxyz';
        const validationObj: { text: string | null, errors: Map<string, ErrorModel> } =
            validateSimpleTextField(new Map(), longValue, '', '', 20);
        expect(validationObj.text).toBeNull();
        expect(validationObj.errors.size).toBeGreaterThan(0);
    });

    it('should return truthy text when value is valid', () => {
        const validValue: FormDataEntryValue = 'some text';
        const validationObj: { text: string | null, errors: Map<string, ErrorModel> } =
            validateSimpleTextField(new Map(), validValue, '', '', 20);
        expect(validationObj.text).not.toBeNull();
        expect(validationObj.text).toEqual('some text');
        expect(validationObj.errors.size).toBeLessThan(1);
    });
});

