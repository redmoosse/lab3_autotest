const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');

chai.use(sinonChai);
const { expect } = chai;

const Matrix = require('../matrix');
const { gauss_forward, gauss_backward, gauss } = require('../gauss_functions');

describe('Mock тести для класу Matrix', () => {
    let m;
    let mock;

    beforeEach(() => {
        m = new Matrix(2);
        mock = sinon.mock(m);
    });

    afterEach(() => {
        mock.restore();
    });

    it('gauss_forward: викликає mull_add з потрібним коефіцієнтом при ненульовому діагональному елементі', () => {
        mock.expects('get_rows').atLeast(1).returns(2);
        mock.expects('get_cols').atLeast(1).returns(3);
        mock.expects('get').withArgs(0, 0).twice().returns(2);
        mock.expects('get').withArgs(1, 0).once().returns(4);
        mock.expects('mull_add').once().withArgs(1, 0, -2);
        mock.expects('swap_with_nonzero_row').never();

        gauss_forward(m);
        mock.verify();
    });

    it('gauss_forward: викликає swap_with_nonzero_row при нульовому діагональному елементі', () => {
        mock.expects('get_rows').atLeast(1).returns(2);
        mock.expects('get_cols').atLeast(1).returns(3);
        mock.expects('get').withArgs(0, 0).once().returns(0);
        mock.expects('swap_with_nonzero_row').once().withArgs(0);
        mock.expects('mull_add').never();

        gauss_forward(m);
        mock.verify();
    });

    it('gauss_backward: обчислює розв’язки за допомогою mock-відповідей методу get', () => {
        mock.expects('get_rows').atLeast(1).returns(2);
        mock.expects('get_cols').atLeast(1).returns(3);
        mock.expects('get').withArgs(1, 2).once().returns(6);
        mock.expects('get').withArgs(1, 1).once().returns(2);
        mock.expects('get').withArgs(0, 1).once().returns(1);
        mock.expects('get').withArgs(0, 2).once().returns(5);
        mock.expects('get').withArgs(0, 0).once().returns(2);

        const result = gauss_backward(m);
        expect(result).to.deep.equal([1, 3]);
        mock.verify();
    });

    it('gauss: повертає null, якщо exists_wrong_row повертає true', () => {
        mock.expects('get_rows').atLeast(1).returns(2);
        mock.expects('get_cols').atLeast(1).returns(3);
        mock.expects('get').atLeast(1).returns(1);
        mock.expects('mull_add').once();
        mock.expects('exists_wrong_row').once().returns(true);
        mock.expects('exists_zero_row').never();

        expect(gauss(m)).to.be.null;
        mock.verify();
    });

    it('gauss: повертає null, якщо exists_zero_row повертає true', () => {
        mock.expects('get_rows').atLeast(1).returns(2);
        mock.expects('get_cols').atLeast(1).returns(3);
        mock.expects('get').atLeast(1).returns(1);
        mock.expects('mull_add').once();
        mock.expects('exists_wrong_row').once().returns(false);
        mock.expects('exists_zero_row').once().returns(true);

        expect(gauss(m)).to.be.null;
        mock.verify();
    });
});
