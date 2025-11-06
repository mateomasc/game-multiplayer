class Player {
  constructor({x, y, score, id}) {
    this.x = typeof x === 'number' ? x : Number(x) || 0;
    this.y = typeof y === 'number' ? y : Number(y) || 0;
    this.score = typeof score === 'number' ? score : Number(score) || 0;
    this.id = (typeof id !== 'undefined') ? id : Date.now();
  }

  movePlayer(dir, speed) {
    const s = Number(speed) || 0;
    switch (dir) {
      case 'up':
        this.y -= s;
        break;
      case 'down':
        this.y += s;
        break;
      case 'left':
        this.x -= s;
        break;
      case 'right':
        this.x += s;
        break;
      default:
        break;
    }
  }

  collision(item) {
    if (!item) return false;
    if (typeof item.x !== 'number' || typeof item.y !== 'number') return false;
    return this.x === item.x && this.y === item.y;
  }

  calculateRank(arr) {
    if (!Array.isArray(arr)) return `Rank: 1/1`;
    const sorted = arr.slice().sort((a, b) => b.score - a.score);
    const idx = sorted.findIndex(p => p.id === this.id);
    const rank = (idx === -1) ? sorted.length : idx + 1;
    return `Rank: ${rank}/${sorted.length}`;
  }
}

export default Player;
