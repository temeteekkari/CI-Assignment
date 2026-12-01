import { expect } from 'chai'
import eq from '../src/eq.js'

describe('eq()', function () {

    it('should return true when comparing equal strings', function() {
        expect(eq("test", "test")).to.be.true
    })

    it('should return false when comparing different strings', function() {
        expect(eq("test", "answer")).to.be.false
    })

    it('should return true when comparing equal characters', function() {
        expect(eq('a', 'a')).to.be.true
    })

    it('should return false when comparing different characters', function() {
        expect(eq('a', 'b')).to.be.false
    })

    it('should return true when comparing equal numbers', function() {
        expect(eq(1, 1)).to.be.true
    })

    it('should return false when comparing different numbers', function() {
        expect(eq(1, 2)).to.be.false
    })

    it('should return true when comparing NaN with NaN', function() {
        expect(eq(NaN, NaN)).to.be.true
    });

    it('should return true when comparing null with null', function() {
        expect(eq(null, null)).to.be.true
    });

    it('should return true when comparing same object', function() {
        const obj = {key: "value"}
        expect(eq(obj, obj)).to.be.true
    });

    it('should return false when comparing different objects', function() {
        expect(eq({key: "value"}, {key: "answer"})).to.be.false
    });

    it('should return false when comparing different object with same properties', function() {
        expect(eq({key: "value"}, {key: "value"})).to.be.false
    });

    it('should return true when comparing same array', function() {
        const arr = [1, 2, 3]
        expect(eq(arr, arr)).to.be.true
    });

    it('should return false when comparing different arrays', function() {
        expect(eq([1, 2, 3], [3, 2, 1])).to.be.false
    });

    it('should return false when comparing different array with same properties', function() {
        expect(eq([1, 2, 3], [1, 2, 3])).to.be.false
    });
    
    it('should return true when comparing the same function', function() {
        function fn() { return 1; }
        expect(eq(fn, fn)).to.be.true;
    });

    it('should return false when comparing different functions with same implementation', function() {
        function fn1() { return 1; }
        function fn2() { return 1; }
        expect(eq(fn1, fn2)).to.be.false;
    });

})