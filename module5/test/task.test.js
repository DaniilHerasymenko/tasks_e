const { assert, should, expect } = require('chai');
should()

//Test data
const str1 = "lorem";
const str2 = "ipsum";

const arr1 = [4, 6, 5, 2, 3];
const user1 = {
  firstName: "John",
  secondName: "Watson",
  age: 36,
  childs: [
    {
      firstName: "Santiago",
      age: 12,
    },
    {
      firstName: "Joan",
      age: 8,
    },
  ],
};

describe('Interfaces in Chai', ()=> {
  //Assert interface
  it('validate string using Assert', () => {
        assert.isString(str2, 'provided element is not a string');
    });

  it('validate arrays using Assert', () => {
        assert.isArray(arr1);
        assert.lengthOf(arr1, 5);
    });

  // it('Provide failed test with array using Assert', () => {
  //       assert.isNotArray(arr1);
  //   });

  //Should interface
  it('validate string using Should', () => {
        str1.should.be.a('string');
    });
  
  it('check text in a string using Should', () => {
        str1.should.equal('lorem');
    });
  
  it('check element in the array using Should', () => {
        arr1.should.be.an('array').that.includes(6);
    });

  it('check property in an object using Should', () => {
        user1.should.have.property('firstName').equal('John');
    });

  //Expect interface
  it('complex rule using Expect', () => {
        expect(str2).to.be.a('string').and.equal('ipsum');
    });
  
  it('check all numbers in array using Expect', () => {
        expect(arr1).to.have.members([2, 3, 4, 5, 6]);
    });
  
  it('validate object using Expect', () => {
        expect(user1).to.be.an('object');
    });

  it('check nested property in an object using Expect', () => {
        expect(user1.childs).to.have.lengthOf(2);
    });
  
  it('check object`s value of nested property using Expect', () => {
        expect(user1.childs[0]).to.deep.include({ firstName: "Santiago" });
    });
});