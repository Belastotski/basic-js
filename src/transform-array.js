const { NotImplementedError } = require('../extensions/index.js');

/**
 * Create transformed array based on the control sequences that original
 * array contains
 * 
 * @param {Array} arr initial array
 * @returns {Array} transformed array
 * 
 * @example
 * 
 * transform([1, 2, 3, '--double-next', 4, 5]) => [1, 2, 3, 4, 4, 5]
 * transform([1, 2, 3, '--discard-prev', 4, 5]) => [1, 2, 4, 5]
 * 
 */
function transform(arr ) {
  if (!Array.isArray(arr)) throw  new Error("'arr' parameter must be an instance of the Array!");
  let controls = {
    '--discard-next': (i, arr) => i !== arr.length - 1 && (arr[i + 1] = '--com'),
    '--discard-prev': (i, arr, res) => i && res.length && res.pop(),
    '--double-next': (i, arr, res) => i !== arr.length - 1 && res.push(arr[i + 1]),
    '--double-prev': (i, arr, res) => i && res.push(arr[i - 1])
  }
  return [...arr].reduce((res, val, i, arr) => {
    val in controls ? controls[val](i, arr, res) : res.push(val)
    return res
  }, []).filter(v => v !== '--com')
}

module.exports = {
  transform
};
