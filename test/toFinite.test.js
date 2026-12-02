import { expect } from 'chai'
import toFinite from '../src/toFinite.js'

describe('toFinite()', function () {

    it('should return the same number when given a positive number', function() {
        expect(toFinite(10)).to.equal(10)
    })

    it('should return the same number when given a negative number', function() {
        expect(toFinite(-10)).to.equal(-10)
    })

    it('should return the same number when given a positive decimal number', function() {
        expect(toFinite(1.2)).to.equal(1.2)
    })

    it('should return the same number when given a negative decimal number', function() {
        expect(toFinite(-1.2)).to.equal(-1.2)
    })

    it('should convert numeric strings to numbers', function() {
        expect(toFinite('1.2')).to.equal(1.2)
    })

    it('should convert negative numeric strings to numbers', function() {
        expect(toFinite('-3.4')).to.equal(-3.4)
    })

    it('should return maximum value when given big number', function() {
        expect(toFinite(10e+500)).to.equal(Number.MAX_VALUE)
    })

    it('should return negative maximum value when given big negative number', function() {
        expect(toFinite(-10e+500)).to.equal(-Number.MAX_VALUE)
    })

    it('should return maximum value when given Infinity', function() {
        expect(toFinite(Infinity)).to.equal(Number.MAX_VALUE)
    })

    it('should return negative maximum value when given negative Infinity', function() {
        expect(toFinite(-Infinity)).to.equal(-Number.MAX_VALUE)
    })

    it('should return zero when given NaN', function() {
        expect(toFinite(NaN)).to.equal(0)
    })

    it('should return zero when given null', function() {
        expect(toFinite(null)).to.equal(0)
    })

    it('should return zero when given undefined', function() {
        expect(toFinite(undefined)).to.equal(0)
    })

    it('should return zero when given an empty string', function() {
        expect(toFinite('')).to.equal(0)
    })

    it('should return zero when given zero', function() {
        expect(toFinite(0)).to.equal(0)
    })

    it('should return zero when given a non-numeric string', function() {
        expect(toFinite('test')).to.equal(0)
    })

})