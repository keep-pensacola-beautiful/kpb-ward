import '@testing-library/jest-dom';
import { ifErrorThenGetErrorText } from '../../src/app/utils/ifErrorThenGetErrorText';
import { ErrorModel } from '../../src/app/models';

describe('ifErrorThenGetErrorText', () => {
    it('should return empty string if no errors', () => {
        expect(ifErrorThenGetErrorText(new Map(), '')).toEqual('');
    });

    it('should return empty string if no error matching provided input ID', () => {
        let errors: Map<string, ErrorModel> = new Map();
        errors.set('id-1', { inputId: '', fieldName: '', message: 'message one' });
        errors.set('id-2', { inputId: '', fieldName: '', message: 'message two' });
        expect(ifErrorThenGetErrorText(errors, 'id-3')).toEqual('');
    });

    it('should return error message if an error matches the provided input ID', () => {
        let errors: Map<string, ErrorModel> = new Map();
        errors.set('id-1', { inputId: '', fieldName: '', message: 'message one' });
        errors.set('id-2', { inputId: '', fieldName: '', message: 'message two' });
        expect(ifErrorThenGetErrorText(errors, 'id-1')).toEqual('message one');
    });
});