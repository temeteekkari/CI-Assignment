import { expect } from 'chai'
import filter from '../src/filter.js'

describe('filter()', function () {

    const testUsers = [
        { 'user': 'user1', 'active': true },
        { 'user': 'user2', 'active': false },

    ]

    it('Should return user1', function () {
        expect(filter(testUsers, ({ active }) => active)).to.deep.equal([{ 'user': 'user1', 'active': true }])
    })

    it('Should return an empty array', function () {
        expect(filter(testUsers, ({ notInElement }) => notInElement)).to.deep.equal([])
    })

    it('Should return user1 and user2', function () {
        expect(filter(testUsers, ({ active }) => active === true || active === false)).to.deep.equal([{ 'user': 'user1', 'active': true }, { 'user': 'user2', 'active': false }])
    })

    it('Should return all elements when all elements match', function () {

        const numbers = [1, 2, 3, 4, 5, 6, 7]

        expect(filter(numbers, n => n < 10)).to.deep.equal(numbers)
    })

    it('Should return an empty array when no elements match', function () {

        const numbers = [1, 2, 3, 4, 5, 6, 7]

        expect(filter(numbers, n => n > 10)).to.deep.equal([])
    })

    it('Should return an empty array when the input array is empty', function () {

        expect(filter([], n => n > 10)).to.deep.equal([])
    })

    it('Should return a new array instead of modifying the original', function () {
        const numbers = [1, 2, 3]

        expect(filter(numbers, n => n > 1)).to.not.equal(numbers)
    })

    it('Should return [] input is null', function () {
        expect(filter(null, n => n > 0)).to.deep.equal([])
    })

    it('Should return [] input is undefined', function () {
        expect(filter(undefined, n => n > 0)).to.deep.equal([])
    })
})