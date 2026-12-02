import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

describe('toNumber()', function () {

    it('Should return a number when input is a number', function () {
        expect(toNumber(3.2)).to.deep.equal(3.2)
    })

    it('Should return a number when input is a number as a string', function () {
        expect(toNumber('3.2')).to.deep.equal(3.2)
    })

    it('Should return NaN when input is not a number', function () {
        expect(toNumber('a')).to.be.NaN
    })

    it('Should return Infinity when input is Infinity', function () {
        expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it('Should return NaN when input is a symbol', function () {
        expect(toNumber(Symbol.iterator)).to.be.NaN
    })

    it('Should return 1 when input is ["1"]', function () {
        expect(toNumber(['1'])).to.equal(1)
    })

    it('Should return NaN when input is a function', function () {
        function fn() { return 1; }
        expect(toNumber(fn)).to.be.NaN
    })

    it('Should return 0 when input is null', function () {
        expect(toNumber(null)).to.equal(0)
    })

    it('Should convert Number object to number', function () {
        expect(toNumber(new Number(10))).to.equal(10)
    })

    it('Should convert object without valueOf function', function () {
        const value = {
            valueOf: 10,
            toString: function () {
                return '10'
            }
        }
        expect(toNumber(value)).to.equal(10)
    })

    it('Should return 0 when input is 0', function () {
        expect(toNumber(0)).to.equal(0)
    })

    it('Should return 0 when input is false', function () {
        expect(toNumber(false)).to.equal(0)
    })

    it('Should return 0 when object valueOf returns 0', function () {
        const value = {
            valueOf: function () {
                return 0
            }
        }
        expect(toNumber(value)).to.equal(0)
    })

    it('Should convert binary string to number', function () {
        expect(toNumber('0b1010')).to.equal(10)
    })


    it('Should convert octal string to number', function () {
        expect(toNumber('0o10')).to.equal(8)
    })

    it('Should return NaN when input is signed hexadecimal string', function () {
        expect(toNumber('+0x10')).to.be.NaN
        expect(toNumber('-0x10')).to.be.NaN
    })

})