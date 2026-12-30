// The chime scheduler owns the clock and the audio. This module only animates
// two fixtures. Do not give these the moroz_scene family swept by theatre.js.
const id='moroz:belfry'
const towers=[-10.5,11.5].map((x,i)=>({
  at:{x,y:74.5,z:-94.5},direction:i===0?1:-1,entity:undefined,sample:undefined
}))
const valid=e=>!!e&&(typeof e.isValid==='function'?e.isValid():e.isValid===true)

function resolveBell(dim,tower){
  const {at}=tower
  if(!dim.getBlock(at))return
  // Reuse any fixture in this socket after a script reload. Never remove
  // manually summoned bells elsewhere or duplicate one across chunk borders.
  const matches=dim.getEntities({type:id,location:at,maxDistance:.35})
  const fixture=matches[0]||dim.spawnEntity(id,at)
  for(const other of matches.slice(1))if(valid(other))other.remove()
  if(!valid(fixture))return
  fixture.setRotation({x:0,y:0})
  tower.entity=fixture
  tower.sample=undefined
  return fixture
}

export function bells(dim,elapsed,index=1){
  const t=Math.floor(elapsed)
  const signed=t>=0&&t<40?(t+1)*(index%2?1:-1):0
  for(const tower of towers){
    try{
      const e=valid(tower.entity)?tower.entity:resolveBell(dim,tower)
      if(!e)continue
      const sample=tower.direction*signed
      if(sample===tower.sample)continue
      e.setProperty('moroz:stroke',sample)
      tower.sample=sample
    }catch{
      // The two towers occupy different chunks. A missing chunk must not
      // suppress the other bell or interrupt the train and station scheduler.
      tower.entity=undefined
      tower.sample=undefined
    }
  }
}
