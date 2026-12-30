import {world,system,ItemStack} from '@minecraft/server'

export const foods=[
  [
    "food_mandarin",
    "Мандарин"
  ],
  [
    "food_olivier",
    "Салат оливье"
  ],
  [
    "food_shuba",
    "Селёдка под шубой"
  ],
  [
    "food_caviar",
    "Красная икра"
  ],
  [
    "food_pelmeni",
    "Пельмени"
  ],
  [
    "food_kholodets",
    "Холодец"
  ],
  [
    "food_medovik",
    "Медовик"
  ],
  [
    "food_napoleon",
    "Торт «Наполеон»"
  ],
  [
    "food_sushki",
    "Сушки"
  ],
  [
    "food_baranka",
    "Баранка с маком"
  ],
  [
    "food_lollipop",
    "Петушок на палочке"
  ],
  [
    "food_cocoa",
    "Горячий шоколад"
  ],
  [
    "food_mors",
    "Клюквенный морс"
  ],
  [
    "food_sbiten",
    "Пряный сбитень"
  ],
  [
    "food_buratino",
    "Лимонад «Буратино»"
  ]
]
const buffs={
  "moroz:food_mandarin": [
    "speed",
    200
  ],
  "moroz:food_olivier": [
    "regeneration",
    120
  ],
  "moroz:food_shuba": [
    "water_breathing",
    700
  ],
  "moroz:food_caviar": [
    "water_breathing",
    900
  ],
  "moroz:food_pelmeni": [
    "strength",
    240
  ],
  "moroz:food_kholodets": [
    "resistance",
    360
  ],
  "moroz:food_medovik": [
    "absorption",
    500
  ],
  "moroz:food_napoleon": [
    "slow_falling",
    360
  ],
  "moroz:food_sushki": [
    "haste",
    360
  ],
  "moroz:food_baranka": [
    "night_vision",
    700
  ],
  "moroz:food_lollipop": [
    "jump_boost",
    500
  ],
  "moroz:food_cocoa": [
    "regeneration",
    160
  ],
  "moroz:food_mors": [
    "speed",
    400
  ],
  "moroz:food_sbiten": [
    "resistance",
    500
  ],
  "moroz:food_buratino": [
    "jump_boost",
    600
  ],
  "moroz:food_peeled": [
    "speed",
    400
  ]
}
const RAW='moroz:food_mandarin', PEELED='moroz:food_peeled'

// Keep the same slot, even with a full inventory. Do not replace a stack
// that the player swapped out between the read-only event and system.run.
world.beforeEvents.itemUse.subscribe(e=>{
  if(e.itemStack?.typeId!==RAW)return
  const p=e.source,slot=p.selectedSlotIndex
  e.cancel=true
  system.run(()=>{
    if(!(typeof p.isValid==='function'?p.isValid():p.isValid))return
    const inventory=/** @type {import('@minecraft/server').EntityInventoryComponent | undefined} */(p.getComponent('minecraft:inventory'))
    const inv=inventory?.container
    const s=inv?.getItem(slot)
    if(s?.typeId!==RAW)return
    const peeled=new ItemStack(PEELED,s.amount)
    inv.setItem(slot,peeled)
    p.onScreenDisplay.setActionBar('§6Мандарины очищены · '+s.amount+' §fТеперь можно есть!')
    p.playSound('random.pop',{pitch:1.3,volume:0.6})
  })
})

world.afterEvents.itemCompleteUse.subscribe(({source:p,itemStack:s})=>{
  const buff=buffs[s?.typeId]
  if(!buff||p.typeId!=='minecraft:player')return
  const [name,duration]=buff
  const old=p.getEffect(name)
  if(old&&(old.amplifier>0||old.duration>=duration||old.duration<0))return
  p.addEffect(name,duration,{amplifier:0,showParticles:false})
})
