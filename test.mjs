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

import {allocate, available, budget, buildBank, rankedTokens, sampleAllocations, tokenize, value} from './site/bank.mjs'

test('letters, words, adjacent phrases and the complete idea remain distinct',()=>{
  const parts=tokenize(' Café   tools work. More tools! ')
  assert.deepEqual(parts.word,['café','tools','work','more','tools'])
  assert.deepEqual(parts.phrase,['café tools','tools work','more tools'])
  assert.deepEqual(parts.idea,['café tools work. more tools!'])
  assert.equal(parts.letter.filter(x=>x==='o').length,6)
  assert.deepEqual(tokenize('Cafe\u0301 ሰላም').word,['café','ሰላም'])
  assert.deepEqual(tokenize('!!!').letter,[])
})

test('the same phrase has one balance across spheres and repeated occurrences',()=>{
  const key='phrase:public libraries'
  const bank=buildBank(seed()), book=sampleAllocations(bank)
  assert.deepEqual([...bank.tokens.get(key).uses],[[0,1],[3,1]])
  assert.equal(value(book,key),3)
  const items=submit(seed(),'Mina','Campus','Public libraries near public libraries?')
  const expanded=buildBank(items)
  assert.equal(expanded.tokens.get(key).uses.get(items[0].id),2)
  assert.equal(rankedTokens(expanded,book)[0].credits,3)
  assert.equal(expanded.ideas.get(items[0].id).phrase.filter(v=>v===key).length,1)
  assert.equal(value(book,'word:public'),0)
})

test('each participant has a finite budget and can recover only personal credits',()=>{
  const bank=buildBank(seed()), original=sampleAllocations(bank)
  let book=original
  assert.equal(available(book,'Mina'),budget)
  assert.throws(()=>allocate(bank,book,'Mina','word:tools',-1))
  for(let i=0;i<budget;i++) book=allocate(bank,book,'Mina','word:tools',1)
  assert.equal(available(book,'Mina'),0)
  assert.throws(()=>allocate(bank,book,'Mina','letter:l',1))
  assert.equal(available(book,'Lee'),6)
  assert.equal(value(book,'word:tools'),12)
  assert.equal(value(original,'word:tools'),2)
  book=allocate(bank,book,'Mina','word:tools',-1)
  book=allocate(bank,book,'Mina','phrase:public libraries',1)
  assert.equal(value(book,'phrase:public libraries'),4)
  const assigned=rankedTokens(bank,book).reduce((n,row)=>n+row.credits,0)
  assert.equal(assigned+people.reduce((n,p)=>n+available(book,p),0),30)
})

test('invalid keys, owners and fractional transfers cannot change the ledger',()=>{
  const bank=buildBank(seed()), book=new Map()
  for(const args of [['Mina','word:missing-token',1],['__proto__','word:tools',1],['Lee','word:tools',.5]]) {
    assert.throws(()=>allocate(bank,book,...args))
  }
  const added=allocate(bank,book,'Mina','word:tools',1)
  assert.deepEqual(allocate(bank,added,'Mina','word:tools',-1),book)
  assert.equal(book.size,0)
})

test('a ballot and a token allocation change independently',()=>{
  const items=seed(),bank=buildBank(items),book=sampleAllocations(bank)
  const credited=allocate(bank,book,'Mina',bank.ideas.get(0).idea[0],1)
  assert.equal(tally(items[0]).total,84)
  assert.equal(tally(vote(items,0,'Mina','Down')[0]).total,85)
  assert.equal(value(credited,bank.ideas.get(0).idea[0]),2)
  assert.equal(value(credited,'phrase:public libraries'),3)
})
