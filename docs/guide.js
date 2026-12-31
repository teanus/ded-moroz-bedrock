'use strict'
const $ = (q, parent = document) => parent.querySelector(q)
const $$ = (q, parent = document) => [...parent.querySelectorAll(q)]
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>'
const time = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
const video = $('video')
const player = $('#player')
const trailer = $('#trailer')
const recipe = $('#recipe')

const mobile = $('.mobile')
const nav = $('nav')
function switchNav(on) {
  mobile.setAttribute('aria-expanded', String(on))
  nav.classList.toggle('show', on)
}
mobile.onclick = () => switchNav(!nav.classList.contains('show'))
document.addEventListener('click', e => {if (!e.target.closest('.mobile')) switchNav(false)})
document.addEventListener('keydown', e => {if (e.key === 'Escape') switchNav(false)})

for (const d of [trailer, recipe]) {
  $('.x', d).onclick = () => d.close()
  d.addEventListener('click', e => {
    if (e.target !== d) return
    const r = d.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close()
  })
}
for (const b of $$('[data-video]')) {
  b.onclick = () => {
    player.pause()
    trailer.showModal()
    video.currentTime = Number(b.dataset.video)
    video.play().catch(() => {})
  }
}
trailer.addEventListener('cancel', () => video.pause())
trailer.addEventListener('close', () => video.pause())

function paint(el, key) {
  const i = blocks.findIndex(b => b.key === key)
  if (i < 0) return
  el.dataset.block = key
  el.style.backgroundPosition = (i % 10 * 100 / 9) + '% ' + (Math.floor(i / 10) * 100 / 24) + '%'
}
$$('[data-block]').forEach(el => paint(el, el.dataset.block))
const steps = [
  ['guide','Открой путеводитель','Подожди у входа несколько секунд. Возьми книгу из инвентаря и нажми «Использовать». Меню откроется и пустой рукой на доске −3 64 −31.','opening',4,'Встреча с Дедом Морозом и Снегурочкой'],
  ['advent_calendar','Забери первый подарок','Пустой рукой нажми на цифру 1 у календаря в точке 0 65 −27. Галочка отмечает полученный подарок. Следующая дверца откроется после 00:00 UTC.','advent',9,'Красная коробка выпрыгивает из окошка календаря'],
  ['samovar','Загляни на чай','Нажми пустой рукой на самовар в точке 3 65 −26. Выбери чашку и удерживай «Использовать». С подноса напротив возьми тульский пряник.','tea',14,'Самовар и тульские пряники на столе'],
  ['toy_train','Прокатись на поезде','В меню «Транспорт» выбери «К северной платформе», затем «На поезд». Поезд делает четыре остановки. На нужной нажми «Присесть».','train',19,'Поезд идёт мимо заснеженной станции']
]
function showStep(i) {
  const [, title, , name, at, alt] = steps[i]
  $$('#steps button').forEach((b, j) => {
    b.setAttribute('aria-pressed', String(j === i))
    $('small', b).hidden = j !== i
  })
  const img = $('#stepImg')
  img.src = 'media/' + name + '.webp'
  img.alt = alt
  img.parentElement.dataset.video = at
  img.parentElement.setAttribute('aria-label', title + '. Смотреть с ' + time(at))
  $('time', img.parentElement).textContent = time(at)
}
steps.forEach(([k, title, txt], i) => {
  const b = document.createElement('button')
  b.innerHTML = (i ? '<i></i>' : '<img src="media/guide.png" alt="">') + '<span>' + title + '<small>' + txt + '</small></span>'
  if (i) paint($('i', b), k)
  b.onclick = () => showStep(i)
  $('#steps').append(b)
})
showStep(0)

let timer
async function copy(text, btn) {
  let ok = false
  try {
    await navigator.clipboard.writeText(text)
    ok = true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
    ;(btn.closest('dialog') || document.body).append(field)
    field.select()
    try { ok = document.execCommand('copy') } catch {}
    field.remove()
    btn.focus({preventScroll:true})
  }
  if (!ok) { window.prompt('Скопируй команду', text); return }
  const notice = $('#notice')
  ;(btn.closest('dialog') || document.body).append(notice)
  notice.textContent = 'Команда скопирована'
  clearTimeout(timer)
  timer = setTimeout(() => {notice.textContent = ''}, 2200)
}

const locations = [
  ['Ярмарка',0,-30,'festival_board','Вечером у календаря ищи фонарщика Прохора. В книге открой «Жизнь посада» → «Где сейчас жители». У почтового ящика возьми подсказку для поиска пяти тайников.'],
  ['Главная ёлка',0,-12,'tabletop_fir','В полночь посмотри салют, поздравь жителя и прими гостинец. Если помогаешь Варе, оставайся на площади до двенадцатого удара.'],
  ['Дом Деда Мороза',0,24,'terembox','У крыльца резиденции спрятан подарок. В 23:00 отсюда начинается шествие. Иди за Дедом Морозом и Снегурочкой к ёлке.'],
  ['Каток',-31,-2,'ice_swan','Освободи слот обуви. На льду открой «Транспорт», выбери коньки и набери скорость.'],
  ['Русская баня',-89,-61,'bath_stove','Попроси Егора поддать берёзового или хвойного пара. Сядь на свободный полок у каменки и дождись угощения.'],
  ['Пряничная фабрика',-57,-76,'ginger_press','Выбери узор у Дарьи или на прессе. Проследи за пряником на конвейере. После звонка отнеси его к упаковочному столу под бантом.'],
  ['Почта Деда Мороза',-26,-77,'winter_mail','Для истории Вари выбери в книге «Последнее письмо» и нажми на почтовый стол. Для обычной доставки возьми письмо у Феди и открой «Письма и пожелания» → «Вести к адресату».'],
  ['Ледяной дворец',48,-76,'ice_dragon','У маяка 48 64 −83 начни поиски клада в лабиринте. За найденный сундук получишь ледяного дракона и 20 снежинок.'],
  ['Северный вокзал',0,-92,'station_clock','Нажми пустой рукой на колокол в зале 5 65 −97 или на перроне −4 64 −110. Звонницы ответят одним ударом. У Семёна можно зажечь путевые огни. Команда /time set night переводит куранты на 19:00.'],
  ['Северный перрон',0,-109,'toy_train','Подойди к указателю и выбери «Транспорт» → «На поезд». В кабине два места. На остановке нажми «Присесть», чтобы выйти.'],
  ['Чайная «У самовара»',-52,78,'samovar','У официанта Степана или в меню на столе выбери одно из 15 угощений. Порция стоит две снежинки.'],
  ['Зимний цирк',87,-70,'circus_ball','В кассе или у Фомы выбери номер с мишкой, лисёнком или Жар-птицей. У барабана можно повторить фокус Фомы.'],
  ['Избушка Бабы-яги',-87,-12,'magic_cauldron','Попроси Бабу-ягу позвать кота Баюна. Для зелья скорости разгадай загадку и смешай ягоды с сахаром в котле.'],
  ['Обсерватория',-86,36,'telescope','С 19:00 до 05:00 нажми на телескоп и посмотри на север, чуть выше горизонта. Днём Ася подскажет, когда вернуться за северным сиянием.'],
  ['Гостиница «Север»',86,-14,'chess','В книге открой «Гостиница» и выбери один из шести номеров. До конца дня UTC проживание стоит три снежинки. На втором этаже есть шахматы.'],
  ['Снежная арена',83,-55,'snow_fort','Запишись на снежную битву через «Афишу». В одиночку можно тренироваться на мишени. Здесь же появляется снежный голем.'],
  ['Гонки на санках',75,35,'race_start','Нажми на стартовый знак и выбери санки или пеший забег. Для общей гонки открой «Афишу». Двигайся на восток к первым воротам на 101 64 35.'],
  ['Выставка новинок',0,66,'retro_tv','Здесь собраны 130 новых блоков. Включи телевизор, заведи игрушечный поезд или позвони Деду Морозу.'],
  ['Старая выставка',17,-21,'gift_emerald','Восточная выставка собрала 120 блоков. Используй их пустой рукой для книги коллекции. В последнем ряду ищи миниатюры.'],
  ['Мастерская игрушек',51,31,'toy_robot','Закажи у Марфы паровозик, робота или лошадку. Освободи ячейку и подожди у станка 11 секунд.'],
  ['Пряничная лавка',-51,33,'tula_tray','Загляни к зайке Плюшу и нажми пустой рукой на стол в точке −52 64 40. Поднос с тульскими пряниками стоит в точке −47 65 39.'],
  ['Ледяной павильон',-52,-25,'crystal_tree','От катка иди на север к ледяному куполу. Осмотри выставку ледяных фигур и послушай «Полярную ночь».'],
  ['Мандариновая лавка',-40,-40,'mandarins','Попробуй мандарины на прилавке для ускорения. Купленный в меню мандарин сначала нужно очистить.'],
  ['Дом музыки',39,-44,'vinyl_player','Выбери одну из шести мелодий на проигрывателе. Чтобы музыка снова менялась на улицах, включи «Автоматически по карте».'],
  ['Прокат у катка',-51,-2,'conductor_cap','У фуражки выбери коньки. Освободи слот обуви и выходи на лёд. Санки удобнее брать на улице.'],
  ['Изба сказочника',-34,26,'fairy_books','У полки справа выбери одну из трёх сказок. У шахматной доски слева тебя ждут задачки.'],
  ['Пряничный домик',34,26,'russian_oven','Закажи у Алёны тульский пряник или медовик. Останься у стола до звонка. Готовый пряник можно упаковать в подарок.'],
  ['Западный перрон',-108,0,'train_stop','Здесь выходят к Бабе-яге и обсерватории. Для посадки коснись знака поезда.'],
  ['Восточный перрон',108,0,'train_stop','Рядом гостиница, арена и санная трасса. Для посадки коснись знака поезда.'],
  ['Южный перрон',0,108,'train_stop','Пройдись по южной выставке или загляни на чай. Для посадки коснись знака поезда.']
]
function locate(i) {
  const [name,x,z,k,txt] = locations[i]
  const area = $('#destination')
  area.innerHTML = '<i style="width:100px;margin-bottom:14px"></i><h3>' + name + '</h3><p>' + txt + '</p><div class="coord">X ' + x + ' · Y 64 · Z ' + z + '</div>'
  paint($('i',area), k)
  $('#where').value = String(i)
  $$('.pin').forEach((pin,j) => pin.setAttribute('aria-pressed', String(i === j)))
  $('#travel').onclick = e => copy('/tp @s ' + (x+.5) + ' 64 ' + (z+.5), e.currentTarget)
}
locations.forEach(([name,x,z],i) => {
  const p = document.createElement('button')
  p.textContent = i+1
  p.className = 'pin'
  p.title = name
  p.setAttribute('aria-label', (i+1) + '. ' + name)
  p.style.left = (x+128)/2.56 + '%'
  p.style.top = (z+128)/2.56 + '%'
  p.onclick = () => locate(i)
  $('#pins').append(p)
  $('#where').add(new Option((i+1) + '. ' + name, i))
})
$('#where').onchange = e => locate(Number(e.target.value))
locate(0)

const shows = [
  ['Бой курантов',116,'Каждый вечер в 23:00 от резиденции идёт шествие. Через минуту часы замирают на 56 секунд. После двенадцати ударов и салюта жители танцуют и обмениваются подарками. Поговори с одним из них, чтобы принять гостинец.'],
  ['Метель',95,'Собирай голубые искры у ёлки. Каждая искра даёт снежинку, а первые пять приносят дополнительную награду.'],
  ['Похищенные подарки',100,'Догони воришку на дорожке вокруг ёлки и нажми на него три раза с небольшими паузами. Можно ловить вместе.'],
  ['Снежная битва',110,'Через «Афишу» вступи в команду. Бросай снежки в соперников или попадай в звезду на полу в центре арены.'],
  ['Гонки на санках',160,'Начни на 75 64 35. Заходи в ворота по порядку. Если встанешь с санок, повторно запишись на старт через «Афишу».'],
  ['Нарядите ёлку',140,'Соберите шесть золотых огоньков у ёлки. Отнесите их к подставке 0 64 −8. Можно приносить по одному.'],
  ['Северное сияние',90,'С 19:00 до 05:00 смотри на север над площадью или отправляйся через «Афишу» к обсерватории.'],
  ['Фестиваль фонариков',100,'Запусти бумажный фонарик из «Афиши» или с подставки 2 64 −14. Подними взгляд к небу.'],
  ['Тайный Дед Мороз',95,'Выбери бесплатную посылку другому участнику и останься в мире до конца обмена. При игре в одиночку подарок отправит Дед Мороз.'],
  ['Снежный голем',130,'Бросай снежки в великана или нажимай на него вблизи. Отходи от центра во время морозной волны. За победу можно получить корону.']
]
for (const [n,t,txt] of shows) {
  const d = document.createElement('details')
  d.innerHTML = '<summary>' + n + '<span>' + time(t) + '</span></summary><p>' + txt + '</p>'
  $('#program').append(d)
  d.addEventListener('toggle', () => {
    if (d.open) $$('#program details').forEach(other => {if (other !== d) other.open = false})
    const current = $('#program details[open]')
    const index = current ? $$('#program details').indexOf(current) : 4
    const [key, start, label] = [
      ['fire',39,'Салют'], ['intro',0,'Площадь'], ['intro',0,'Площадь'],
      ['fly',24,'Афиша'], ['race',29,'Гонка'], ['opening',4,'Главная ёлка'],
      ['fire',39,'Ночное небо'], ['fire',39,'Ночное небо'], ['advent',9,'Подарки'], ['boss',34,'Голем']
    ][index]
    const feature = $('.feature .still')
    feature.dataset.video = start
    feature.setAttribute('aria-label', label + '. Смотреть с ' + time(start))
    $('img',feature).src = 'media/' + key + '.webp'
    $('img',feature).alt = label + ' в тизере'
    $('.watch',feature).innerHTML = icon('play') + label + ' в тизере'
    $('.feature p').textContent = [
      'Смотри на звонницы над вокзалом. Если колокола качаются беззвучно, в меню «Музыка и звуки» включи звуки окружения. Оставь ячейку для золотого подарка.',
      'На площади ищи холодные голубые огоньки. Они возвращаются на прежние места через 15 секунд.',
      'Ищи похитителя на круговой дорожке вокруг ёлки. Для победы нужно вернуть три посылки.',
      'В центре арены целься в звезду на полу в точке 83 64 −39. Для личной тренировки выбери «Играть одному» → «Снежный тир». С друзьями можно соревноваться командами.',
      'Нажми «Участвовать» в афише. В гонке следуй жёлтым стрелкам, пройди все шесть ворот и вернись на старт. Запомни время и попробуй побить свой рекорд.',
      'Жёлтые игрушки появляются вокруг ёлки. Больше игроков — быстрее украсите дерево.',
      'Между событиями сияние можно увидеть ночью у телескопа в обсерватории. Днём Ася подскажет время наблюдений.',
      'Встань у подставки рядом с главной ёлкой, чтобы запустить фонарик вместе с друзьями.',
      'Для обмена выбери посылку в меню события. Адвент-календарь на ярмарке выдаёт свои подарки по отдельному расписанию.',
      'На арене следи за здоровьем голема над его головой. За победу награды получат все, кто попал в него.'
    ][index]
  })
}

const featured = ['advent_calendar','gift_red','samovar','toy_train','retro_tv','tabletop_fir','ice_dragon','vinyl_player','telescope','sweet_shop','crystal_tree','rocking_chair']
const ordered = [...featured.map(k => blocks.find(b => b.key === k)), ...blocks.filter(b => !featured.includes(b.key))]
for (const [key, title] of Object.entries(groups)) $('#group').add(new Option(title, key))
function showBlock(b) {
  const cmd = '/give @s moroz:' + b.key
  $('#category').textContent = groups[b.group]
  $('#details').innerHTML = '<i></i><h3 id="recipeName">' + b.ru + '</h3><p><b>На верстаке</b><br>' + b.ingredients.join(' + ') + '</p><p>Выход за крафт · ' + b.count + (b.light ? '<br>Уровень света · ' + b.light : '') + '</p><code>' + cmd + '</code><button class="copy">' + icon('copy') + 'Скопировать команду</button>'
  paint($('#details i'),b.key)
  $('#details .copy').onclick = e => copy(cmd,e.currentTarget)
  recipe.showModal()
  recipe.scrollTop = 0
}
let page = 0
const norm = s => s.toLocaleLowerCase('ru').replaceAll('ё','е').trim()
function renderGrid() {
  const q = norm($('#find').value).split(/\s+/)
  const g = $('#group').value
  const fresh = $('#latest').checked
  const results = ordered.filter(b => {
    if ((g && b.group !== g) || (fresh && blocks.indexOf(b) < 120)) return false
    const haystack = norm([b.ru,'moroz:'+b.key,groups[b.group],...b.ingredients].join(' '))
    return q.every(word => haystack.includes(word))
  })
  const grid = $('#collection')
  const start = page*12
  grid.replaceChildren()
  if (!results.length) grid.innerHTML = '<p>Блоки не найдены. Попробуй другое название или выбери все группы.</p>'
  for (const b of results.slice(start, start+12)) {
    const card = document.createElement('button')
    card.className = 'card'
    card.innerHTML = '<i></i>' + b.ru
    paint($('i',card), b.key)
    card.onclick = () => showBlock(b)
    grid.append(card)
  }
  $('#count').textContent = results.length ? (start+1) + '–' + Math.min(start+12,results.length) + ' из ' + results.length : '0 из 250'
  $('#prev').disabled = page === 0
  $('#next').disabled = start+12 >= results.length
}
for (const el of $$('.filter input, .filter select')) el.oninput = () => { page = 0; renderGrid() }
function paginate(step) {
  page += step
  renderGrid()
  if ($('.filter').getBoundingClientRect().top < 0) $('.filter').scrollIntoView({block:'start'})
}
$('#prev').onclick = () => paginate(-1)
$('#next').onclick = () => paginate(1)
renderGrid()

const songs = [
  ['market','Снежная ярмарка','Вход, цирк и гонка'],
  ['posad','Зимний посад','Дневные улицы'],
  ['citrus','Мандариновый вечер','Чайная, фабрика и гостиница'],
  ['night','Полярная ночь','Обсерватория, метель и сияние'],
  ['midnight','До полуночи','Куранты и битва с големом'],
  ['palace','Резиденция Деда Мороза','Резиденция, дворец и тайный обмен']
]
let active = 0
function tracks() {
  $$('.track').forEach((el,i) => {
    const playing = !player.paused && i === active
    el.classList.toggle('active',i === active)
    el.setAttribute('aria-pressed',String(playing))
    $('span',el).innerHTML = playing ? '<svg><path d="M8 3v18m8-18v18" stroke-width="5"/></svg>' : icon('play')
  })
}
function play(i) {
  if (active !== i) {
    active = i
    player.src = 'media/' + songs[i][0] + '.mp3'
    $('#trackname').textContent = songs[i][1]
  }
  player.play().catch(() => {})
}
songs.forEach(([key,title,desc], i) => {
  const row = document.createElement('button')
  row.className = 'track'
  row.innerHTML = '<span></span><div>' + title + '<small>' + desc + '</small></div><em>' + (key === 'midnight' ? '0:30' : '0:48') + '</em>'
  row.onclick = () => active === i && !player.paused ? player.pause() : play(i)
  $('#tracks').append(row)
})
player.onpause = tracks
player.onplay = tracks
player.onended = () => {if (active+1 < songs.length) play(active+1)}
tracks()

const snow = $('#snowfall')
const ctx = snow.getContext('2d')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let frame = 0
function resize() {
  snow.width = snow.clientWidth
  snow.height = snow.clientHeight
}
resize()
addEventListener('resize',resize)
const flakes = Array.from({length:95}, () => [Math.random(), Math.random(), Math.random()])
function draw(ms) {
  const t = ms/1000
  ctx.clearRect(0,0,snow.width,snow.height)
  for (const [x,y,k] of flakes) {
    const r = Math.round(k*2)+1
    ctx.fillStyle = 'rgba(235,250,255,' + (.17+k*.65) + ')'
    ctx.fillRect(Math.round(x*snow.width+18*Math.sin(x*13+t*.42)),Math.round((y*snow.height+t*(12+k*27))%snow.height),r,r)
  }
  frame = requestAnimationFrame(draw)
}
function motionState() {
  cancelAnimationFrame(frame)
  if (!motion.matches && !document.hidden && snow.getBoundingClientRect().bottom>0) frame = requestAnimationFrame(draw)
}
new IntersectionObserver(motionState).observe(snow)
motion.addEventListener('change',motionState)
document.addEventListener('visibilitychange',motionState)
motionState()
