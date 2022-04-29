const { NotImplementedError } = require('../extensions/index.js');

/**
 * Create a repeating string based on the given parameters
 *  
 * @param {String} str string to repeat
 * @param {Object} options options object 
 * @return {String} repeating string
 * 
 *
 * @example
 * 
 * repeater('STRING', { repeatTimes: 3, separator: '**', 
 * addition: 'PLUS', additionRepeatTimes: 3, additionSeparator: '00' })
 * => 'STRINGPLUS00PLUS00PLUS**STRINGPLUS00PLUS00PLUS**STRINGPLUS00PLUS00PLUS'
 *
 */
 function repeater(str, options) {
  let repeatTimes = Number(options.repeatTimes) || 1
  let separator = options.separator || '+'
  let addition = options.addition !== undefined? String(options.addition) : ''
  let additionRepeatTimes = addition ? options.additionRepeatTimes || 1 : 0
  let additionSeparator = options.additionSeparator || '|'
  return Array(repeatTimes)
        .fill(String(str).concat(Array(additionRepeatTimes)
                         .fill(addition)
                         .join(additionSeparator)))
        .join(separator)
}

module.exports = {
  repeater
};
