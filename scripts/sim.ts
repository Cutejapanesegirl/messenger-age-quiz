import { MESSENGERS } from "../src/data/messengers.ts"
import { SCREEN_COUNT, simulateQuiz } from "../src/lib/model.ts"

const births = [1968, 1974, 1980, 1986, 1992, 1998, 2002, 2006, 2010, 2013]

let worst = 0
let total = 0
let covered = 0
const young = simulateQuiz(2010, (item, p) => p >= 0.4)
const old = simulateQuiz(1974, (item, p) => p >= 0.4)
const screenDiff = young.screens[1].filter((id) => !old.screens[1].includes(id)).length

console.log(`items ${MESSENGERS.length}`)
console.log("birth est  range            err cover picks")
for (const birth of births) {
  const result = simulateQuiz(birth, (item, p) => p >= 0.4)
  const err = result.summary.birth - birth
  const cover = birth >= result.summary.low && birth <= result.summary.high
  if (cover) covered += 1
  worst = Math.max(worst, Math.abs(err))
  total += Math.abs(err)
  console.log(
    `${birth}  ${String(result.summary.birth).padStart(4)}  ${result.summary.low}-${result.summary.high}  ${String(err).padStart(4)}  ${cover ? "yes" : "NO "}  ${result.picked.length}`,
  )
}
const mae = total / births.length
console.log(`MAE ${mae.toFixed(2)}  worst ${worst}  coverage ${covered}/${births.length}`)
console.log(`screen2 overlap-diff young vs old: ${screenDiff}`)
console.log(`young screen2: ${young.screens[1].join(", ")}`)
console.log(`old screen2: ${old.screens[1].join(", ")}`)
console.log(`screens young: ${young.screens.map((screen) => screen.length).join(",")}`)

if (MESSENGERS.length !== 90) process.exit(1)
if (young.screens.length !== SCREEN_COUNT) process.exit(1)
if (screenDiff < 4) {
  console.error("adaptive screens did not diverge")
  process.exit(1)
}
if (mae > 4 || worst > 7 || covered < 8) {
  console.error("estimate quality below target")
  process.exit(1)
}
