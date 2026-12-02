import { expect } from 'chai'
import slice from '../src/slice.js'

describe('slice()', function () {

    const testArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    it('Should return first three elements when start=0 and end=3', function () {
        expect(slice(testArray, 0, 3)).to.deep.equal([1, 2, 3])
    })

    it('Should return all items starting from index 5 when start=5 and end not given', function () {
        expect(slice(testArray, 5)).to.deep.equal([6, 7, 8, 9, 10])
    })

    it('Should return all items when start and end are not given', function () {
        expect(slice(testArray)).to.deep.equal(testArray)
    })

    it('Should return last three elemenents when start=-3', function () {
        expect(slice(testArray, -3)).to.deep.equal([8, 9, 10])
    })

    it('Should return first three elemenents when start=0 and end=-7', function () {
        expect(slice(testArray, 0, -7)).to.deep.equal([1, 2, 3])
    })

    it('Should return an empty array if input array is empty', function () {
        expect(slice([], 3, 6)).to.deep.equal([])
    })

    it('Should return an empty array if input array is null', function () {
        expect(slice(null, 3, 6)).to.deep.equal([])
    })

    it('Should return an empty array if input array is undefined', function () {
        expect(slice(undefined, 3, 6)).to.deep.equal([])
    })

    it('Should return an empty array if start > end', function () {
        expect(slice(testArray, 6, 3)).to.deep.equal([])
    })

    it('Should return all elements when start is less than negative array length', function () {
        expect(slice(testArray, -15)).to.deep.equal(testArray)
    })
})