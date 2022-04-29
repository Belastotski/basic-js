const { NotImplementedError } = require('../extensions/index.js');

/**
 * Implement chainMaker object according to task description
 * 
 */
const chainMaker = {
  values: [],
  getLength() {
    this.values.length
  },
  addLink(value) {
    this.values.push(arguments.length? String(value): ' ')
    return this
  },
  removeLink(position) {
    if (position <= 0 || position > this.values.length || !this.values.length || !Number.isInteger(position)) {
      this.values.length = 0;
      throw new Error("You can't remove incorrect link!");
    } else {
      this.values.splice(position-1,1)
   }
    return this;
  },
  reverseChain() {
    this.values.reverse()
    return this;
  },
  finishChain() {
    let res =`( ${this.values.join( ' )~~( ' )} )`;
    this.values.length = 0;
    return res;
  }
};

module.exports = {
  chainMaker
};
