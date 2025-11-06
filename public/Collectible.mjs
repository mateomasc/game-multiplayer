class Collectible {
  constructor({x, y, value, id}) {
    this.x = typeof x === 'number' ? x : Number(x) || 0;
    this.y = typeof y === 'number' ? y : Number(y) || 0;
    this.value = typeof value === 'number' ? value : Number(value) || 1;
    this.id = (typeof id !== 'undefined') ? id : Date.now();
  }

}

/*
  Note: Attempt to export this for use
  in server.js
*/
try {
  module.exports = Collectible;
} catch(e) {}

export default Collectible;
