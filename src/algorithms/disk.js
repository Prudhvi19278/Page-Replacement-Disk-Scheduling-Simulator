export function runDiskAlgorithm(name, requests, head, direction = 'right') {
  let order = []
  if (name === 'FCFS') {
    order = [...requests]
  } else if (name === 'SSTF') {
    const remaining = [...requests]
    let current = head
    while (remaining.length) {
      let best = 0
      remaining.forEach((v, i) => {
        if (Math.abs(v - current) < Math.abs(remaining[best] - current)) best = i
      })
      current = remaining.splice(best, 1)[0]
      order.push(current)
    }
  } else if (name === 'SCAN') {
    const left = requests.filter(v => v < head).sort((a,b) => b-a)
    const right = requests.filter(v => v >= head).sort((a,b) => a-b)
    if (direction === 'right') order = [...right, 199, ...left]
    else order = [...left, 0, ...right]
  }
  const path = [head, ...order]
  const movement = path.slice(1).reduce((sum, value, i) => sum + Math.abs(value - path[i]), 0)
  return { order, path, movement }
}
