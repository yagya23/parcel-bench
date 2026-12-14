export function assert(ok, message) {
  if (!ok) throw new RangeError(message)
}
const lines = (s) =>
  s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
function number(s, min = 0, max = 1e6) {
  const n = Number(s)
  assert(
    typeof s === 'string' &&
      s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max,
    'Expected a number between ' + min + ' and ' + max,
  )
  return n
}
function integer(s, min = 0, max = 1000000) {
  const value = number(s, min, max)
  assert(Number.isInteger(value), 'Expected a whole number')
  return value
}
function fields(s, n, sep = '|') {
  const a = s.split(sep).map((x) => x.trim())
  assert(
    a.length === n && a.every(Boolean),
    'Expected ' + n + ' fields separated by ' + sep,
  )
  return a
}
export function compute(input) {
  const [head, ...items] = lines(input),
    capacity = integer(head, 1),
    boxes = []
  assert(items.length, 'Add at least one item')
  const sorted = items
    .map((s) => {
      const [name, n] = fields(s, 2)
      return { name, size: integer(n, 1, capacity) }
    })
    .sort((a, b) => b.size - a.size)
  for (const item of sorted) {
    let box = boxes.find((b) => b.free >= item.size)
    if (!box) {
      box = { free: capacity, names: [] }
      boxes.push(box)
    }
    box.free -= item.size
    box.names.push(item.name)
  }
  return {
    summary:
      boxes.length +
      ' boxes · ' +
      boxes.reduce((s, b) => s + b.free, 0) +
      ' unused units',
    columns: ['Box', 'Items', 'Used', 'Free'],
    rows: boxes.map((b, i) => [
      i + 1,
      b.names.join(', '),
      capacity - b.free,
      b.free,
    ]),
  }
}
export const example = '10\nCamera | 6\nBook | 3\nCase | 4\nLens | 5\nCable | 2'
