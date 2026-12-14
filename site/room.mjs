export const people = ['Mina', 'Owen', 'Lee']
export const spheres = ['Global', 'Campus']
export const choices = ['Up', 'Neutral', 'Down']

export function seed() {
  return [
    [0, 'Mara', 'Should public libraries lend tools and equipment alongside books?', [64, 12, 8]],
    [0, 'Alex', 'Would you trade one parking space on your street for a community garden?', [37, 11, 19]],
    [0, 'Ali', 'Should cities trial a car-free day every month?', [48, 20, 21]],
    [1, 'Ivy', 'Should public libraries open empty meeting rooms for evening study?', [27, 4, 2]],
    [1, 'Jo', 'Should the dining hall publish its daily food waste?', [19, 10, 5]]
  ].map(([s, author, text, base], id) => ({id, sphere:spheres[s], author, text, base, votes:{}}))
}
function check(items, person, sphere){
  if (!Array.isArray(items) || !people.includes(person) || !spheres.includes(sphere))
    throw Error('Select a participant and a sphere.')
}

export function submit(items, person, sphere, input) {
  check(items, person, sphere)
  const text = String(input ?? '').trim().replace(/\s+/g,' ')
  if(text.length < 8 || text.length > 180) throw Error('Write an idea between 8 and 180 characters.')
  if(items.some(p=>p.sphere===sphere && p.text.toLowerCase()===text.toLowerCase()))
    throw Error('That idea already exists in this sphere.')
  if(items.length >= 105) throw Error('This room is full. Reset the example to continue.')
  return [{id:items.length,author:person,sphere,text,base:[0,0,0],votes:{}}, ...items]
}

export function vote(items, id, person, choice) {
  const item=items.find(p=>p.id===id)
  check(items,person,item?.sphere)
  if(item.author===person) throw Error('Switch participant to vote on your own idea.')
  if(!choices.includes(choice)) throw Error('Choose Up, Neutral or Down.')
  const votes={...item.votes}
  if(votes[person]===choice) delete votes[person]
  else votes[person]=choice
  return items.map(p=>p===item ? {...item,votes} : p)
}

export function tally(item){
  const counts = choices.map((label,i)=>item.base[i]+Object.values(item.votes).filter(v=>v===label).length)
  const total = counts.reduce((a,b)=>a+b,0)
  const shares = counts.map(c=>total ? c/total : 0)
  // Use cumulative boundaries so rounded percentages always total exactly 100.
  let sum=0
  const percentages = shares.map(share=>{
    const start=Math.round(sum*100)
    sum+=share
    return Math.round(sum*100)-start
  })
  return {counts,total,shares,percentages}
}
