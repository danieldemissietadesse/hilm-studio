import {people,spheres,choices,seed,submit,vote,tally} from './room.mjs'
const $ = id => document.getElementById(id)
const colors = ['#00d650','#acb4ff','#f9966e']
const labels = ['↑  Up','—  Neutral','↓  Down']
let items=seed(), person=people[0], sphere=spheres[0], index=0
const inRoom=()=>items.filter(i=>i.sphere===sphere)

function render(){
  const group=inRoom(), item=group[index], own=person===item.author
  const choice=item.votes[person], {total,percentages,counts,shares}=tally(item)
  $('person').value=person
  $('sphere').value=sphere
  $('idea').replaceChildren(...group.map((row,i)=>new Option('Idea '+(i+1)+' of '+group.length,i)))
  $('idea').value=index
  $('prompt').textContent=item.text
  $('by').textContent=item.author+'  ·  '+sphere
  $('position').textContent='Free vote'
  $('status').textContent=own?'Your idea. Switch participant to cast a vote.':choice?'You voted '+choice.toLowerCase()+'. Select it again to undo.':'One vote per person. Change your vote at any time.'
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
$('reset').onclick=()=>{items=seed();index=0;sphere=spheres[0];person=people[0];render()}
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
  $('input').value='';$('error').textContent=''
  $('dialog').showModal();$('input').focus()
}
$('cancel').onclick=()=>$('dialog').close()
$('form').onsubmit=e=>{
  e.preventDefault()
  try{
    items=submit(items,person,sphere,$('input').value)
    index=0;render();$('dialog').close();$('prompt').focus()
  }catch(error){$('error').textContent=error.message}
}
render()
