const { NotImplementedError } = require('../extensions/index.js');

/**
 * Given some integer, find the maximal number you can obtain
 * by deleting exactly one digit of the given number.
 *
 * @param {Number} n
 * @return {Number}
 *
 * @example
 * For n = 152, the output should be 52
 *
 */
function deleteDigit(n) {
const arr = [...(n+'')];
max = 0;
for (var i = 0; i < arr.length; i++) {
  let tmp = [...arr];
  tmp.splice(i, 1);
  let sum = +tmp.join('');
  if (sum > max) max = sum;
}
return max;
}


module.exports = {
  deleteDigit
};
