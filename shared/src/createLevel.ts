export function createLevel(): number[][] {
    let level: number[][] = []
    let n: number = 0
    let m: number = 0
    for (let i = 0; i < 225; i++) {
        level.push([n, m, 0])
        n++
        if (n === 15) {
            n = 0
            m++
        }
    }
  return level;
}