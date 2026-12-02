import { promises as fs } from 'fs'
let input = await fs.readFile('input', 'utf-8')
input = input.trim()

const rank = {
  r: 0,
  v: 1,
  b: 2,
  g: 3,
  y: 4,
  o: 5,
}

function main() {
  let instructions = input
    .replaceAll('r', 0)
    .replaceAll('o', 1)
    .replaceAll('y', 2)
    .replaceAll('g', 3)
    .replaceAll('b', 4)
    .replaceAll('v', 5)

  let part1 = calculateSteps([...instructions])
  console.log('Part 1: ', part1)

  const sorted = input
    .trim()
    .split('')
    .sort((a, b) => rank[a] - rank[b])
    .join('')

  instructions = sorted
    .replaceAll('r', 0)
    .replaceAll('o', 1)
    .replaceAll('y', 2)
    .replaceAll('g', 3)
    .replaceAll('b', 4)
    .replaceAll('v', 5)

  let part2 = calculateSteps(instructions)
  console.log('Part 2: ', part2)
}

main()
function calculateSteps(instructions) {
  let currentPos = 0
  let steps = 0

  for (let i = 0; i < instructions.length; i++) {
    let nextPos = instructions[i]
    let stepsToNextWaypoint = (nextPos - currentPos + 6) % 6
    if (stepsToNextWaypoint == 0) {
      steps += 6
    } else {
      steps += stepsToNextWaypoint
    }
    currentPos = instructions[i]
  }
  return steps
}
