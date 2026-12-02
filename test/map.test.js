import { expect } from 'chai'
import map from '../src/map.js'

describe('map()', function () {

    function multiplyByTwo(n) {
        return n * 2
    }

    function square(n) {
        return n * n
    }

    function addIndex(value, index) {
        return value + index
    }

    function getMaxValue(value, index, array) {
        return Math.max(...array)
    }

    function toUpperCase(str) {
        return str.toUpperCase()
    }

    function isGreaterThanOne(value) {
        return value > 1
    }

    it('should multiply each number by two', function() {
        expect(map([1, 2, 3], multiplyByTwo)).to.deep.equal([2, 4, 6])
    })

    it('should return squared numbers', function() {
        expect(map([2, 3, 4], square)).to.deep.equal([4, 9, 16])
    })

    it('should return an empty array when given an empty array', function() {
        expect(map([], multiplyByTwo)).to.deep.equal([])
    })

    it('should add each element index to its value', function() {
        expect(map([0, 0, 0], addIndex)).to.deep.equal([0, 1, 2])
    })

    it('should pass the original array to iteratee in every iteration', function() {
        expect(map([2, 8, -4, 10, 3], getMaxValue)).to.deep.equal([10, 10, 10, 10, 10])
    })
    
    it('should convert strings to uppercase', function() {
        expect(map(['test', 'answer'], toUpperCase)).to.deep.equal(['TEST', 'ANSWER'])
    })

    it('should return an array of booleans', function() {
        expect(map([1, 2, 3], isGreaterThanOne)).to.deep.equal([false, true, true])
    })

    it('should throw an error when iteratee is not a function', function() {
        expect(() => map([1, 2, 3], null)).to.throw()
    });

    it('should return an empty array when given null', function() {
        expect(map(null, multiplyByTwo)).to.deep.equal([])
    })

})