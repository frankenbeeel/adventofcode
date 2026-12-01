import { promises as fs } from 'fs'
const input = await fs.readFile('input', 'utf-8')
const inputData = input.split('\n')

function main() {
  let data = inputData.filter(d => d).map(d => parseInt(d))
  let dataArray = []

  data.map(d => {
    let index = dataArray.findIndex(val => {
      return val.number == d
    })
    if (index > -1) {
      dataArray[index] = {
        number: d,
        occurances: dataArray[index].occurances + 1,
      }
    } else {
      dataArray.push({ number: d, occurances: 1 })
    }
  })

  dataArray.sort((a, b) => b.occurances - a.occurances)

  let [first, second, third] = dataArray.slice(0, 3)
  let res1 = first.number * second.number * third.number
  console.log('Result 1: ', res1)

  let [thirdLast, secondLast, last] = dataArray.slice(dataArray.length - 3)
  let res2 = thirdLast.number * secondLast.number * last.number
  console.log('Result 2:', res2)
}

main()
