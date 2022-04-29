const { NotImplementedError } = require('../extensions/index.js');

/**
 * Implement class VigenereCipheringMachine that allows us to create
 * direct and reverse ciphering machines according to task description
 * 
 * @example
 * 
 * const directMachine = new VigenereCipheringMachine();
 * 
 * const reverseMachine = new VigenereCipheringMachine(false);
 * 
 * directMachine.encrypt('attack at dawn!', 'alphonse') => 'AEIHQX SX DLLU!'
 * 
 * directMachine.decrypt('AEIHQX SX DLLU!', 'alphonse') => 'ATTACK AT DAWN!'
 * 
 * reverseMachine.encrypt('attack at dawn!', 'alphonse') => '!ULLD XS XQHIEA'
 * 
 * reverseMachine.decrypt('AEIHQX SX DLLU!', 'alphonse') => '!NWAD TA KCATTA'
 * 
 */
class VigenereCipheringMachine {
  constructor(param= true) {
    this.param = param? val => val: val => val.split('').reverse().join('')  ;
  }

  paramCorrect(x,y) {if (!(x && y && x.length && y.length)) throw new Error('Incorrect arguments!') }

  isLatinLetter = symbol => symbol.toUpperCase().charCodeAt(0) > 64 && symbol.toUpperCase().charCodeAt(0) < 91

  encrypt(message, key) {
    this.paramCorrect(message, key)
    let j = 0;
    return this.param(message.toUpperCase()
        .split('')
        .map(value => this.isLatinLetter(value)?
            String.fromCharCode((value.charCodeAt(0) + key.toUpperCase().charCodeAt(j++ % key.length)) % 26 + 65)
            :value)
        .join(''))
  }
  decrypt(encryptedMessage,key) {
    this.paramCorrect(encryptedMessage, key)
    let j = 0;
    return this.param(encryptedMessage.toUpperCase().split('')
        .map(value => this.isLatinLetter(value)?
            String.fromCharCode((value.charCodeAt(0) +26 - key.toUpperCase().charCodeAt(j++ % key.length)) % 26 + 65):
            value).join(''))

  }
}

module.exports = {
  VigenereCipheringMachine
};
