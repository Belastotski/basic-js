const { NotImplementedError } = require('../extensions/index.js');

/**
 * Extract season from given date and expose the enemy scout!
 * 
 * @param {Date | FakeDate} date real or fake date
 * @returns {String} time of the year
 * 
 * @example
 * 
 * getSeason(new Date(2020, 02, 31)) => 'spring'
 * 
 */
function getSeason(date) {
  if (!date) return 'Unable to determine the time of year!'
  const season = [
    'winter',
    'spring',
    'summer',
    'autumn'
  ]
    // if (Object.keys(date).length) return new Error()
  try{
    date.toJSON()
    return date.getMonth() === 11?  season[0] : season[Math.floor((date.getMonth() + 1)/3)]
  } catch (e) {
    throw new Error('Invalid date!');
  }
}

module.exports = {
  getSeason
};
