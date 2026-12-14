import {available, allocate, budget, buildBank, levels, rankedTokens, sampleAllocations, tokenize, value} from './bank.mjs'
import {people,spheres,choices,seed,submit,vote,tally} from './room.mjs'
const $ = id => document.getElementById(id)
const colors = ['#00d650','#acb4ff','#f9966e']
const labels = ['↑  Up','—  Neutral','↓  Down']
let items=seed(), person=people[0], sphere=spheres[0], index=0
const inRoom=()=>items.filter(i=>i.sphere===sphere)


const levelNames = {letter:'Letters',word:'Words',phrase:'Phrases',idea:'Idea'}
const helper = {
  letter:'Choose a letter to see how often it appears across ideas.',
  word:'Each word has one balance, wherever it appears.',
  phrase:'Choose a pair of neighboring words. The same phrase can carry value across ideas.',
  idea:'Value the whole idea separately from the words that make it up.'
}
let bank = buildBank(items), book = sampleAllocations(bank)
let selected = 'phrase:public libraries'
const currentItem = () => inRoom()[index]
const amount = key => book.get(key)?.[person] ?? 0
const format = (n, name) => n + ' ' + name + (n === 1 ? '' : 's')

function node(tag, text, cls) {
  const result = document.createElement(tag)
  if (text !== undefined) result.textContent = text
  if (cls) result.className = cls
  return result
}
function button(label, action) {
  const b = node('button',label)
  b.type = 'button'
  b.onclick = action
  return b
}
function browse(id, key) {
  const row = items.find(item=>item.id===id)
  sphere = row.sphere
  index = inRoom().findIndex(item=>item.id===id)
  selected = key
  render()
  $('prompt').focus({preventScroll:true})
  document.querySelector('.workspace').scrollIntoView({block:'start'})
}
function selectToken(key, focusId) {
  selected = key
  renderBank()
  if (focusId) $(focusId).focus({preventScroll:true})
}
function renderBank() {
  const id = currentItem().id
  const groups = bank.ideas.get(id)
  if (!bank.tokens.get(selected)?.uses.has(id)) selected = groups.phrase[0] || groups.word[0] || groups.idea[0]
  const token = bank.tokens.get(selected)
  const level = token.level
  $('levels').replaceChildren(...levels.map(name=>{
    const tab = button(levelNames[name],()=>selectToken(groups[name][0], 'level-'+name))
    tab.id = 'level-'+name
    tab.setAttribute('aria-pressed',String(level===name))
    tab.disabled = !groups[name].length
    return tab
  }))
  $('token-help').textContent = helper[level]
  $('tokens').replaceChildren(...groups[level].map((key,i)=>{
    const part = bank.tokens.get(key)
    const b = button(part.text,()=>selectToken(key,'token-'+i))
    b.id = 'token-'+i
    b.setAttribute('aria-pressed',String(key===selected))
    b.setAttribute('aria-label',part.text+' · '+format(value(book,key),'credit'))
    if (book.has(key)) b.append(node('sup',value(book,key)))
    return b
  }))
  $('token-level').textContent = 'Selected '+level
  $('selected-token').textContent = token.text
  $('inspect-uses').textContent = 'Used in '+format(token.uses.size,'idea')+' ↘'
  $('token-total').textContent = value(book,selected)
  $('personal-total').textContent = amount(selected)
  const left = available(book,person)
  $('give').disabled = left===0
  $('take').disabled = amount(selected)===0
  $('credit-meter').replaceChildren(...Array.from({length:budget},(_,i)=>node('span',undefined,i<left?'unused':'')))
  $('balance').textContent = person+' · '+left+' of '+budget+' credits left'
  renderLedger()
  $('trace-title').textContent = '“'+token.text+'”'
  const count = [...token.uses.values()].reduce((n,c)=>n+c,0)
  $('trace-note').textContent = format(count,'occurrence')+' across '+format(token.uses.size,'idea')+'. Reuse leaves the balance unchanged.'
  $('trace-list').replaceChildren(...[...token.uses.keys()].map(ideaId=>{
    const row = items.find(item=>item.id===ideaId)
    const b = button('',()=>browse(row.id,selected))
    b.append(node('small',row.sphere+' / '+row.author+' · '+token.uses.get(row.id)+'×'),node('span',row.text))
    b.setAttribute('aria-current',String(row.id===id))
    return b
  }))
  $('position').textContent = format(value(book,groups.idea[0]),'credit')+' · '+format(tally(currentItem()).total,'vote')+' ↓'
}

function renderLedger(){
  const id = currentItem().id
  const ranked = rankedTokens(bank,book)
  const total = ranked.reduce((sum,row)=>sum+row.credits,0)
  $('bank-stats').textContent = format(total,'credit')+' assigned · '+format(bank.tokens.size,'distinct token')+' from '+format(items.length,'idea')
  const filter=$('ledger-filter').value
  const query=$('find-token').value.normalize('NFC').toLowerCase().replaceAll('’', "'").trim().replace(/\s+/gu,' ')
  const source=filter==='valued' ? ranked : [...bank.tokens.values()].filter(t=>t.level===filter)
    .map(t=>({...t,credits:value(book,t.key)})).sort((a,b)=>b.credits-a.credits || a.text.localeCompare(b.text))
  const matches=source.filter(t=>t.text.includes(query))
  if(!matches.length) {
    $('bank-list').textContent='No matching entries. Try a different level or search term.'
    return
  }
  $('bank-list').replaceChildren(...matches.map(row=>{
    const target = row.uses.has(id) ? id : row.uses.keys().next().value
    const b = button('',()=>browse(target,row.key))
    b.setAttribute('aria-pressed',String(row.key===selected))
    b.append(node('small',row.level),node('span',row.text),node('strong',String(row.credits)))
    const yours = amount(row.key)
    if (yours) b.children[1].append(node('small',yours+' yours','yours'))
    b.setAttribute('aria-label',row.level+' '+row.text+', '+format(row.credits,'credit')+', '+yours+' yours')
    return b
  }))
}
$('ledger-filter').onchange=$('find-token').oninput=renderLedger
$('position').onclick=()=>$('ballot').focus()

function moveCredit(delta) {
  book = allocate(bank,book,person,selected,delta)
  renderBank()
}
$('give').onclick=()=>moveCredit(1)
$('take').onclick=()=>moveCredit(-1)
$('show-bank').onclick=()=>$('bank').focus()
$('inspect-uses').onclick=()=>$('uses').focus()
$('input').oninput=()=>{
  const groups=tokenize($('input').value)
  $('preview').textContent=levels.map(name=>format(new Set(groups[name]).size,name)).join(' · ')
}

function render(){
  const group=inRoom(), item=group[index], own=person===item.author
  const choice=item.votes[person], {total,percentages,counts,shares}=tally(item)
  $('person').value=person
  $('sphere').value=sphere
  $('idea').replaceChildren(...group.map((row,i)=>new Option('Idea '+(i+1)+' of '+group.length,i)))
  $('idea').value=index
  $('prompt').textContent=item.text
  $('by').textContent=item.author+'  ·  '+sphere
  $('ballot-text').textContent=item.text
  renderBank()
  $('status').textContent=own?'Your idea. Switch participant to cast a vote.':choice?'You voted '+choice.toLowerCase()+'. Select it again to undo.':'Votes are free. They never change a token’s value.'
  $('total').textContent=total
  $('ring').replaceChildren()
  $('legend').replaceChildren()
  let offset=0
  for(let i=0;i<3;i++){
    const button=$('vote'+i)
    button.disabled=own
    button.setAttribute('aria-pressed',choice===choices[i])
    const row=document.createElement('div')
    const label=document.createElement('span')
    label.textContent=choices[i]+'  ·  '+counts[i]
    label.style.setProperty('--dot',colors[i])
    const value=document.createElement('b')
    value.textContent=total ? percentages[i]+'%' : '—'
    row.append(label,value)
    $('legend').append(row)
    for(let k=0;k<Math.round(144*(offset+shares[i]))-Math.round(144*offset);k++){
      const line=document.createElementNS('http://www.w3.org/2000/svg','line')
      const thick=(k+Math.round(144*offset))%6===0
      for(const [attr,val] of Object.entries({x1:115,x2:115,y1:6,y2:thick?33:26,stroke:colors[i],'stroke-width':2.5,transform:'rotate('+((k+Math.round(144*offset))*2.5)+' 115 115)'}))line.setAttribute(attr,val)
      $('ring').append(line)
    }
    offset+=shares[i]
  }
  $('list').replaceChildren()
  const activity=items.filter(p=>p.author===person || p.votes[person])
  $('history').textContent=person+'’s ideas and votes'
  if(!activity.length)$('list').textContent='Your activity will appear here after you post or vote.'
  for(const entry of activity){
    const link=document.createElement('button')
    link.textContent=(entry.author===person?'Posted':entry.votes[person])+' · '+entry.sphere+'   /   '+entry.text
    link.onclick=()=>{sphere=entry.sphere; index=inRoom().indexOf(entry); render(); $('prompt').focus()}
    $('list').append(link)
  }
}

for(const p of people)$('person').add(new Option(p,p))
for(const s of spheres)$('sphere').add(new Option(s,s))
$('person').onchange=e=>{person=e.target.value;render()}
$('sphere').onchange=e=>{sphere=e.target.value;index=0;render()}
$('idea').onchange=e=>{index=Number(e.target.value);render()}
$('reset').onclick=()=>{$('ledger-filter').value='valued';$('find-token').value='';items=seed();bank=buildBank(items);book=sampleAllocations(bank);selected='phrase:public libraries';index=0;sphere=spheres[0];person=people[0];render()}
$('theme').onclick=()=>{$('theme').textContent=document.body.classList.toggle('dark')?'Light mode':'Dark mode'}
$('prev').onclick=()=>{index=(index+inRoom().length-1)%inRoom().length;render()}
$('next').onclick=()=>{index=(index+1)%inRoom().length;render()}
choices.forEach((choice,i)=>{
  const b=document.createElement('button')
  b.id='vote'+i;b.textContent=labels[i]
  b.onclick=()=>{items=vote(items,inRoom()[index].id,person,choice);render()}
  $('choices').append(b)
})
$('new').onclick=()=>{
  $('scope').textContent=sphere+'  /  '+person
  $('input').value='';$('preview').textContent='';$('error').textContent=''
  $('dialog').showModal();$('input').focus()
}
$('cancel').onclick=()=>$('dialog').close()
$('form').onsubmit=e=>{
  e.preventDefault()
  try{
    items=submit(items,person,sphere,$('input').value)
    bank=buildBank(items);selected=bank.ideas.get(items[0].id).idea[0]
    index=0;render();$('dialog').close();$('prompt').focus()
  }catch(error){$('error').textContent=error.message}
}
render()
