export function runPageAlgorithm(name, pages, capacity) {
  const frames = []
  const history = []
  let faults = 0
  let pointer = 0
  const lastUsed = new Map()

  pages.forEach((page, index) => {
    const before = [...frames]
    let hit = frames.includes(page)
    if (!hit) {
      faults++
      if (frames.length < capacity) {
        frames.push(page)
      } else if (name === 'FIFO') {
        frames[pointer] = page
        pointer = (pointer + 1) % capacity
      } else if (name === 'LRU') {
        let victimIndex = 0
        let oldest = Infinity
        frames.forEach((frame, i) => {
          const usedAt = lastUsed.has(frame) ? lastUsed.get(frame) : -1
          if (usedAt < oldest) { oldest = usedAt; victimIndex = i }
        })
        frames[victimIndex] = page
      } else if (name === 'Optimal') {
        let victimIndex = 0
        let farthest = -1
        frames.forEach((frame, i) => {
          const next = pages.slice(index + 1).indexOf(frame)
          const distance = next === -1 ? Infinity : next
          if (distance > farthest) { farthest = distance; victimIndex = i }
        })
        frames[victimIndex] = page
      }
    }
    lastUsed.set(page, index)
    history.push({ page, frames: [...frames], hit, before })
  })
  return { history, faults, hits: pages.length - faults, hitRate: pages.length ? ((pages.length - faults) / pages.length * 100) : 0 }
}
