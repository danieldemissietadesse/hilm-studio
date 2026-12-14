import {test} from 'node:test'
import assert from 'node:assert/strict'
import {submit,vote,seed,tally,people,choices} from './site/room.mjs'
const sample=seed()
test('one vote per participant and change without double counting',()=>{
 const a=vote(sample,0,'Mina','Neutral'), b=vote(a,0,'Mina','Up'), c=vote(b,0,'Mina','Up')
 assert.equal(tally(a[0]).total,85)
 assert.deepEqual(tally(b[0]).counts,[65,12,8])
 assert.deepEqual(sample,c)
})
test('room isolation and normalized duplicates',()=>{
 const a=submit(sample,'Mina','Global','Test this thing?')
 assert.throws(()=>submit(a,'Lee','Global',' test THIS    thing? '))
 assert.equal(submit(a,'Lee','Campus','Test this thing?').length,7)
 assert.equal(sample.length,5)
})
test('no self-votes and no fake participants',()=>{
 const a=submit(sample,'Lee','Global','Ask the audience')
 assert.throws(()=>vote(a,5,'Lee','Up'))
 assert.throws(()=>vote(a,5,'__proto__','Up'))
 assert.throws(()=>vote(a,99,'Lee','Up'))
 assert.throws(()=>vote(a,5,'Mina','Other'))
 assert.equal(tally(a[0]).total,0)
 assert.equal(tally(vote(a,5,'Owen','Down')[0]).total,1)
})
test('reject malformed posts',()=>{
 for(const input of ['',null,'  short   ','a'.repeat(181)])assert.throws(()=>submit(sample,'Mina','Global',input))
 assert.throws(()=>submit(sample,'Lee','Other','A long idea'))
})
test('rounded results conserve all votes for every three-person combination',()=>{
 for(const first of choices)for(const second of choices)for(const third of choices){
  let state=sample
  ;[first,second,third].forEach((v,i)=>{state=vote(state,1,people[i],v)})
  const t=tally(state[1])
  assert.equal(t.percentages.reduce((a,b)=>a+b),100)
  assert.equal(t.total,70)
 }
})
