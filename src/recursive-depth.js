const { NotImplementedError } = require('../extensions/index.js');

/**
 * Implement class DepthCalculator with method calculateDepth
 * that calculates deoth of nested array
 * 
 * @example
 * 
 * const depthCalc = new DepthCalculator();
 * depthCalc.calculateDepth([1, 2, 3, 4, 5]) => 1
 * depthCalc.calculateDepth([1, 2, 3, [4, 5]]) => 2
 * depthCalc.calculateDepth([[[]]]) => 3
 *
 */
class DepthCalculator {
  maxDepth = 1
  calculateDepth(arr,i=1) {
      i === 1 && (this.maxDepth = 1)
      arr.forEach(val => Array.isArray(val) && this.calculateDepth(val, i+1)  )
      return i > this.maxDepth? this.maxDepth = i: this.maxDepth
    }
  }

module.exports = {
  DepthCalculator
};
