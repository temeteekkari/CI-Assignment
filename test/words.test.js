import { expect } from 'chai'
import words from '../src/words.js'

describe('words()', function () {

    const testString = 'fred, barney & pebbles'

    it('Should return fred, barney, pebbles when testString is given as input', function () {
        expect(words(testString)).to.deep.equal(['fred', 'barney', 'pebbles'])
    })

    it('Should return fred, barney, &, pebbles when testString is given as input and pattern /[^, ]+/g', function () {
        expect(words(testString, /[^, ]+/g)).to.deep.equal(['fred', 'barney', '&', 'pebbles'])
    })

    it('Should return the input string in an array when the input string does not contain any spaces and pattern not defined', function () {
        expect(words('testtest')).to.deep.equal(['testtest'])
    })

    it('Should throw when the input is null', function () {
        expect(() => words(null)).to.throw()
    })

    it('Should return an empty array when string contains no words', function () {
        expect(words('')).to.deep.equal([])
    })

    it('Should return an empty array when pattern does not match the string', function () {
        expect(words('fred barney', /[0-9]+/g)).to.deep.equal([])
    })
})