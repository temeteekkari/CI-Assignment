import { expect } from 'chai'
import toString from '../src/toString.js'

describe('toString()', function () {

    it('should convert positive numbers to strings', function() {
        expect(toString(123)).to.equal('123')
    })

    it('should convert negative numbers to strings', function() {
        expect(toString(-123)).to.equal('-123')
    })

    it('should convert decimal numbers to strings', function() {
        expect(toString(4.56)).to.equal('4.56')
    })

    it('should return an empty string when given null', function() {
        expect(toString(null)).to.equal('')
    })

    it('should return an empty string when given undefined', function() {
        expect(toString(undefined)).to.equal('')
    })

    it('should preserve the sign of negative zero', function() {
        expect(toString(-0)).to.equal('-0')
    })

    it('should return the same string when given a string', function() {
        expect(toString('test')).to.equal('test')
    })

    it('should convert arrays to strings', function() {
        expect(toString([1, 2, 3])).to.equal('1,2,3')
    })

    it('should convert nested arrays to strings', function() {
        expect(toString([1, [2, [3]]])).to.equal('1,2,3')
    })

    it('should convert empty arrays to empty strings', function() {
        expect(toString([])).to.equal('')
    })

    it('should convert symbols to a strings', function() {
        expect(toString(Symbol.iterator)).to.equal('Symbol(Symbol.iterator)')
    })

    it('should handle null and undefined inside arrays', function() {
        expect(toString([1, null, undefined, 2])).to.equal('1,,,2')
    })

})