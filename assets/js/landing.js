const mobileNavigation = document.querySelector('.mobile-nav')
const menuButton = mobileNavigation.querySelector('summary')

mobileNavigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileNavigation.open) {
    mobileNavigation.open = false
    menuButton.focus()
  }
})

mobileNavigation.addEventListener('focusout', (event) => {
  if (!mobileNavigation.contains(event.relatedTarget)) mobileNavigation.open = false
})

mobileNavigation.addEventListener('click', (event) => {
  const link = event.target.closest('a')
  if (!link) return

  if (!link.hash) {
    mobileNavigation.open = false
    return
  }

  const section = document.getElementById(link.hash.slice(1))
  if (section) {
    section.tabIndex = -1
    section.focus({ preventScroll: true })
  }
  mobileNavigation.open = false
})

for (const portrait of document.querySelectorAll('.member-portrait img')) {
  const useInitials = () => { portrait.hidden = true }
  if (portrait.complete && !portrait.naturalWidth) useInitials()
  else portrait.addEventListener('error', useInitials, { once: true })
}

function enableVideoPlayer(lesson) {
  const player = lesson.querySelector('[data-video-id]')
  if (!player) return

  const thumbnail = player.querySelector('img')
  const play = player.querySelector('.video-play')
  play.hidden = false

  play.addEventListener('click', () => {
    const video = new URL(`https://www.youtube-nocookie.com/embed/${player.dataset.videoId}`)
    video.search = new URLSearchParams({
      autoplay: '0',
      playsinline: '1',
      hl: 'pt-br',
      cc_lang_pref: 'pt',
    })

    const frame = document.createElement('iframe')
    frame.title = `Player do YouTube: ${lesson.querySelector('h3').textContent}`
    frame.referrerPolicy = 'strict-origin-when-cross-origin'
    frame.allow = 'encrypted-media; picture-in-picture'
    frame.allowFullscreen = true
    frame.inert = true
    frame.addEventListener('load', () => {
      const moveFocus = document.activeElement === play
      thumbnail.remove()
      play.remove()
      frame.inert = false
      if (moveFocus) frame.focus({ preventScroll: true })
    }, { once: true })
    frame.src = video.href

    play.setAttribute('aria-disabled', 'true')
    play.querySelector('.video-play-label').textContent = 'Carregando player…'
    player.append(frame)
  }, { once: true })
}

const activeLesson = document.getElementById('video-lesson')
const lessonMenu = document.querySelector('.video-lesson-menu')
const firstChoice = lessonMenu.querySelector('[aria-current="true"]')
const firstLesson = activeLesson.cloneNode(true)
const lessonPosition = lessonMenu.querySelector('.video-menu-position')
const widePlaylist = window.matchMedia('(min-width: 880px)')
const lessonCount = lessonMenu.querySelector('.video-lesson-list').children.length
let currentChoice = firstChoice

function syncLessonMenu() {
  lessonMenu.open = widePlaylist.matches
}

enableVideoPlayer(activeLesson)
syncLessonMenu()
widePlaylist.addEventListener('change', syncLessonMenu)

lessonMenu.addEventListener('click', (event) => {
  const choice = event.target.closest('[data-video-choice]')
  if (!choice || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()

  if (choice !== currentChoice) {
    const number = choice.dataset.videoChoice
    const source = choice === firstChoice ? firstLesson : document.getElementById(`video-template-${number}`).content
    activeLesson.replaceChildren(...source.cloneNode(true).childNodes)
    enableVideoPlayer(activeLesson)

    currentChoice.removeAttribute('aria-current')
    choice.setAttribute('aria-current', 'true')
    currentChoice = choice
    lessonPosition.textContent = `Aula ${number} de ${lessonCount}`
  }

  if (!widePlaylist.matches) lessonMenu.open = false
  activeLesson.querySelector('h3').focus()
})

// Animação "espiando" do mascote Cappy — espelhada de nguysutf/cappyo (Cappy/index.tsx)
// Dispara quando o quadro do Laboratório entra na viewport (para o usuário ver a subida)
const peekStage = document.querySelector('.notebook-stage')
const peekActor = document.querySelector('.cappy-peek-actor')
if (peekStage && peekActor && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const eyelids = Array.from(peekActor.querySelectorAll('.cappy-eyelid'))
  let started = false

  const startPeek = () => {
    if (started) return
    started = true

    peekActor.animate(
      [
        { transform: 'translateY(105%)' },
        { transform: 'translateY(105%)', offset: 0.1 },
        { transform: 'translateY(4%)', offset: 0.32 },
        { transform: 'translateY(9%)', offset: 0.4 },
        { transform: 'translateY(6%) rotate(-6deg)', offset: 0.55 },
        { transform: 'translateY(6%) rotate(6deg)', offset: 0.72 },
        { transform: 'translateY(6%) rotate(0)', offset: 0.85 },
        { transform: 'translateY(6%)' },
      ],
      { duration: 2800, easing: 'cubic-bezier(.3,.8,.4,1)', fill: 'both' },
    )

    const blink = () => {
      for (const el of eyelids) {
        el.animate(
          [
            { transform: 'scaleY(0)' },
            { transform: 'scaleY(1.05)', offset: 0.45 },
            { transform: 'scaleY(1.05)', offset: 0.55 },
            { transform: 'scaleY(0)' },
          ],
          { duration: 220, easing: 'ease-in-out' },
        )
      }
    }

    window.setTimeout(blink, 2950)
    window.setTimeout(blink, 3300)
    window.setTimeout(() => {
      window.setInterval(blink, 3500)
    }, 3300)
  }

  if ('IntersectionObserver' in window) {
    peekActor.style.transform = 'translateY(105%)'
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          startPeek()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(peekStage)
  } else {
    startPeek()
  }
}

// Trilha interativa em zigue-zague com curva SVG — portada de nguysutf/cappyo (ModuleSection + LessonNode)
const JOURNEY_MODULES = {
  'sql-basico': {
    number: 1,
    color: 'primary',
    title: 'SQL Básico',
    description: 'O que é um banco de dados, tabelas e o seu primeiro SELECT.',
    total: 5,
    lessons: [
      { id: 'sql-intro-01', title: 'Comandos básicos' },
      { id: 'sql-intro-02', title: 'Selecionando colunas' },
      { id: 'sql-intro-03', title: 'Filtrando dados' },
      { id: 'sql-intro-04', title: 'Ordenando resultados' },
      { id: 'sql-intro-05', title: 'Desafio: SELECT completo' },
    ],
  },
  manipulacao: {
    number: 2,
    color: 'success',
    title: 'Manipulação de Dados',
    description: 'Inserir, atualizar e remover registros.',
    total: 6,
    lessons: [
      { id: 'dml-01', title: 'INSERT' },
      { id: 'dml-02', title: 'UPDATE' },
      { id: 'dml-03', title: 'DELETE' },
      { id: 'dml-04', title: 'Transações seguras' },
      { id: 'dml-05', title: 'Desafio: manipulação' },
    ],
  },
  'where-avancado': {
    number: 3,
    color: 'warning',
    title: 'WHERE Avançado',
    description: 'Filtros com AND, OR, IN, BETWEEN, LIKE e NULL.',
    total: 5,
    lessons: [
      { id: 'where-01', title: 'AND, OR e NOT' },
      { id: 'where-02', title: 'IN e BETWEEN' },
      { id: 'where-03', title: 'LIKE e IS NULL' },
      { id: 'where-04', title: 'Comparações e funções' },
      { id: 'where-05', title: 'Desafio: filtros' },
    ],
  },
  tabelas: {
    number: 4,
    color: 'info',
    title: 'Gerenciamento de Tabelas',
    description: 'Criar e alterar tabelas, tipos de dados e chaves.',
    total: 7,
    lessons: [
      { id: 'ddl-01', title: 'CREATE TABLE' },
      { id: 'ddl-02', title: 'Chaves primárias' },
      { id: 'ddl-03', title: 'ALTER e DROP' },
      { id: 'ddl-04', title: 'Relacionamentos' },
      { id: 'ddl-05', title: 'Desafio: modele seu banco' },
    ],
  },
  join: {
    number: 5,
    color: 'secondary',
    title: 'JOIN',
    description: 'Combinar dados de várias tabelas.',
    total: 6,
    lessons: [
      { id: 'join-01', title: 'INNER JOIN' },
      { id: 'join-02', title: 'LEFT JOIN' },
      { id: 'join-03', title: 'Aliases e múltiplos JOINs' },
      { id: 'join-04', title: 'JOIN com agregações' },
      { id: 'join-05', title: 'Desafio final' },
    ],
  },
}

const SVG_NS = 'http://www.w3.org/2000/svg'
const journeyPreview = document.querySelector('.journey-preview')
const journeyPath = document.querySelector('[data-journey-path]')

const NODE_ICONS = {
  completed:
    '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
  current:
    '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',
  locked:
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
}

if (journeyPreview && journeyPath) {
  const kickerEl = journeyPreview.querySelector('[data-journey-kicker]')
  const titleEl = journeyPreview.querySelector('[data-journey-title]')
  const descEl = journeyPreview.querySelector('[data-journey-desc]')
  const moduleButtons = Array.from(document.querySelectorAll('[data-module-select]'))
  const items = Array.from(journeyPath.querySelectorAll('.journey-item'))
  let currentModuleId = 'sql-basico'
  let activeStep = 2

  const drawCurve = () => {
    const existing = journeyPath.querySelector('.journey-svg')
    if (existing) existing.remove()

    const base = journeyPath.getBoundingClientRect()
    const nodes = Array.from(journeyPath.querySelectorAll('[data-no]'))
    if (nodes.length < 2) return

    const points = nodes.map((node) => {
      const r = node.getBoundingClientRect()
      return {
        x: r.left + r.width / 2 - base.left,
        y: r.top + r.height / 2 - base.top,
        status: node.dataset.no,
      }
    })

    const svg = document.createElementNS(SVG_NS, 'svg')
    svg.setAttribute('class', 'journey-svg')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('width', '100%')
    svg.setAttribute('height', '100%')

    for (let i = 1; i < points.length; i++) {
      const ini = points[i - 1]
      const fim = points[i]
      const midY = (ini.y + fim.y) / 2
      const path = document.createElementNS(SVG_NS, 'path')
      path.setAttribute('d', `M ${ini.x} ${ini.y} C ${ini.x} ${midY}, ${fim.x} ${midY}, ${fim.x} ${fim.y}`)
      const segClass =
        ini.status === 'completed' && fim.status === 'completed'
          ? 'journey-seg-done'
          : ini.status === 'completed' && fim.status === 'current'
            ? 'journey-seg-active'
            : 'journey-seg-todo'
      path.setAttribute('class', segClass)
      svg.appendChild(path)
    }

    journeyPath.prepend(svg)
  }

  const renderSteps = () => {
    const mod = JOURNEY_MODULES[currentModuleId]
    if (!mod) return

    items.forEach((item, idx) => {
      const lesson = mod.lessons[idx]
      if (!lesson) return
      const status = idx < activeStep ? 'completed' : idx === activeStep ? 'current' : 'locked'
      const btn = item.querySelector('.journey-node')
      const label = item.querySelector('.journey-node-title')

      item.className = `journey-item journey-item--${status}`

      let bubble = item.querySelector('.journey-bubble')
      if (status === 'current') {
        if (!bubble) {
          bubble = document.createElement('span')
          bubble.className = 'journey-bubble'
          bubble.setAttribute('aria-hidden', 'true')
          bubble.textContent = 'Começar'
          item.prepend(bubble)
        }
      } else if (bubble) {
        bubble.remove()
      }

      btn.className = `journey-node ${
        status === 'completed' ? 'journey-node--golden' : status === 'current' ? 'journey-node--active' : 'journey-node--locked'
      }`
      btn.dataset.no = status
      btn.setAttribute('aria-pressed', String(status === 'current'))
      const statusLabel =
        status === 'completed' ? 'concluída na prévia' : status === 'current' ? 'selecionada na prévia' : 'próxima etapa na prévia'
      btn.setAttribute('aria-label', `Lição ${idx + 1}: ${lesson.title}, ${statusLabel}`)
      btn.innerHTML = NODE_ICONS[status]
      label.textContent = lesson.title
    })

    window.requestAnimationFrame(drawCurve)
  }

  const updateModule = (moduleId) => {
    const mod = JOURNEY_MODULES[moduleId]
    if (!mod) return

    currentModuleId = moduleId
    activeStep = 2
    journeyPreview.dataset.module = mod.color
    kickerEl.textContent = `Módulo ${mod.number} · ${mod.total} lições`
    titleEl.textContent = mod.title
    descEl.textContent = mod.description

    moduleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.moduleSelect === moduleId))
    })

    renderSteps()
  }

  moduleButtons.forEach((btn) => {
    btn.addEventListener('click', () => updateModule(btn.dataset.moduleSelect))
  })

  items.forEach((item, idx) => {
    const btn = item.querySelector('.journey-node')
    btn.addEventListener('click', () => {
      activeStep = idx
      renderSteps()
    })
  })

  drawCurve()
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(drawCurve)
    ro.observe(journeyPath)
  }
}

// Animação "acertou" da Cappy comemorando com confetes — portada de nguysutf/cappyo (Cappy/index.tsx)
const feedbackBar = document.querySelector('[data-feedback-bar]')
if (feedbackBar) {
  const actor = feedbackBar.querySelector('.cappy-celebrate-actor')
  const shadow = feedbackBar.querySelector('.cappy-celebrate-shadow')
  const fx = feedbackBar.querySelector('.cappy-celebrate-fx')
  const replayBtn = feedbackBar.querySelector('[data-feedback-replay]')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const rnd = (a, b) => a + Math.random() * (b - a)

  const playCelebrate = () => {
    if (reducedMotion.matches || !actor || !shadow || !fx) return
    const s = 0.52
    const timing = { duration: 1100, easing: 'cubic-bezier(.3,.7,.4,1)' }

    actor.animate(
      [
        { transform: 'translateY(0) scale(1,1)' },
        { transform: 'translateY(0) scale(1.14,.82)', offset: 0.18 },
        { transform: `translateY(${-70 * s}px) scale(.9,1.12) rotate(-3deg)`, offset: 0.45 },
        { transform: 'translateY(0) scale(1.16,.84)', offset: 0.66 },
        { transform: `translateY(${-14 * s}px) scale(.97,1.04) rotate(2deg)`, offset: 0.8 },
        { transform: 'translateY(0) scale(1.04,.97)', offset: 0.92 },
        { transform: 'translateY(0) scale(1,1)' },
      ],
      timing,
    )

    shadow.animate(
      [
        { transform: 'scaleX(1)', opacity: 1 },
        { transform: 'scaleX(1.15)', offset: 0.18 },
        { transform: 'scaleX(.55)', opacity: 0.5, offset: 0.45 },
        { transform: 'scaleX(1.15)', opacity: 1, offset: 0.66 },
        { transform: 'scaleX(1)' },
      ],
      timing,
    )

    window.setTimeout(() => {
      const colors = ['#facc15', '#7c3aed', '#22c55e', '#f97316', '#ec4899', '#38bdf8']
      for (let i = 0; i < 24; i++) {
        const ang = rnd(-Math.PI * 0.95, -Math.PI * 0.05)
        const v = rnd(65, 135) * s
        const x = Math.cos(ang) * v
        const y = Math.sin(ang) * v
        const piece = document.createElement('span')
        piece.className = 'cappy-confetti'
        piece.style.width = `${rnd(6, 10) * s}px`
        piece.style.height = `${rnd(10, 16) * s}px`
        piece.style.background = colors[i % colors.length]
        piece.style.borderRadius = '2px'
        piece.style.marginTop = `${-22 * s}px`
        fx.appendChild(piece)
        piece.animate(
          [
            { transform: 'translate(0,0) rotate(0)', opacity: 1 },
            { transform: `translate(${x}px,${y}px) rotate(${rnd(180, 540)}deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(${x * 1.25}px,${y + 110 * s}px) rotate(${rnd(540, 900)}deg)`, opacity: 0 },
          ],
          { duration: rnd(1100, 1600), easing: 'cubic-bezier(.2,.8,.4,1)' },
        ).onfinish = () => piece.remove()
      }
    }, 420)
  }

  replayBtn?.addEventListener('click', playCelebrate)

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          playCelebrate()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(feedbackBar)
  }
}

// Laboratório interativo de SQL — consultas e dados reais de sampleDatabases.ts (base Loja)
const LAB_PRESETS = {
  ativos: {
    codeHtml:
      '<span class="sql-kw">SELECT</span> nome, email\n<span class="sql-kw">FROM</span> clientes\n<span class="sql-kw">WHERE</span> ativo = <span class="sql-lit">true</span>;',
    columns: ['nome', 'email'],
    rows: [
      ['Ana Souza', 'ana@email.com'],
      ['Bruno Lima', 'bruno@email.com'],
      ['Diego Alves', null],
      ['Elisa Rocha', 'elisa@email.com'],
    ],
    ms: 2,
  },
  clientes: {
    codeHtml: '<span class="sql-kw">SELECT</span> nome, cidade, ativo\n<span class="sql-kw">FROM</span> clientes;',
    columns: ['nome', 'cidade', 'ativo'],
    rows: [
      ['Ana Souza', 'Curitiba', 'true'],
      ['Bruno Lima', 'São Paulo', 'true'],
      ['Carla Dias', 'Curitiba', 'false'],
      ['Diego Alves', 'Santos', 'true'],
      ['Elisa Rocha', 'São Paulo', 'true'],
    ],
    ms: 1,
  },
  filtrar: {
    codeHtml:
      '<span class="sql-kw">SELECT</span> nome, cidade\n<span class="sql-kw">FROM</span> clientes\n<span class="sql-kw">WHERE</span> cidade = <span class="sql-str">\'Curitiba\'</span>;',
    columns: ['nome', 'cidade'],
    rows: [
      ['Ana Souza', 'Curitiba'],
      ['Carla Dias', 'Curitiba'],
    ],
    ms: 1,
  },
  ordenar: {
    codeHtml:
      '<span class="sql-kw">SELECT</span> nome, preco\n<span class="sql-kw">FROM</span> produtos\n<span class="sql-kw">ORDER BY</span> preco <span class="sql-kw">DESC</span>;',
    columns: ['nome', 'preco'],
    rows: [
      ['Mochila', '129.90'],
      ['Fone de ouvido', '89.00'],
      ['Garrafa térmica', '54.50'],
      ['Mouse', '45.00'],
      ['Caderno', '18.90'],
      ['Caneta azul', '2.50'],
    ],
    ms: 2,
  },
  join: {
    codeHtml:
      '<span class="sql-kw">SELECT</span> clientes.nome, produtos.nome <span class="sql-kw">AS</span> produto, pedidos.quantidade\n<span class="sql-kw">FROM</span> pedidos\n<span class="sql-kw">INNER JOIN</span> clientes <span class="sql-kw">ON</span> clientes.id = pedidos.cliente_id\n<span class="sql-kw">INNER JOIN</span> produtos <span class="sql-kw">ON</span> produtos.id = pedidos.produto_id;',
    columns: ['nome', 'produto', 'quantidade'],
    rows: [
      ['Ana Souza', 'Caderno', '2'],
      ['Ana Souza', 'Caneta azul', '10'],
      ['Bruno Lima', 'Mochila', '1'],
      ['Diego Alves', 'Mouse', '1'],
      ['Elisa Rocha', 'Garrafa térmica', '2'],
      ['Bruno Lima', 'Caderno', '3'],
    ],
    ms: 3,
  },
}

const labWidget = document.querySelector('[data-lab-widget]')
if (labWidget) {
  const codeEl = labWidget.querySelector('[data-lab-code]')
  const countEl = labWidget.querySelector('[data-lab-count]')
  const timeEl = labWidget.querySelector('[data-lab-time]')
  const theadEl = labWidget.querySelector('[data-lab-thead]')
  const tbodyEl = labWidget.querySelector('[data-lab-tbody]')
  const resultWrap = labWidget.querySelector('[data-lab-result]')
  const runBtn = labWidget.querySelector('[data-lab-run]')
  const exampleBtns = Array.from(labWidget.querySelectorAll('[data-lab-example]'))
  let activeKey = 'ativos'

  const renderPreset = (key, flash = true) => {
    const preset = LAB_PRESETS[key]
    if (!preset) return
    activeKey = key

    codeEl.innerHTML = preset.codeHtml

    const headRow = document.createElement('tr')
    for (const col of preset.columns) {
      const th = document.createElement('th')
      th.scope = 'col'
      th.textContent = col
      headRow.appendChild(th)
    }
    theadEl.replaceChildren(headRow)

    const bodyRows = preset.rows.map((vals) => {
      const tr = document.createElement('tr')
      for (const val of vals) {
        const td = document.createElement('td')
        if (val === null) {
          td.className = 'lab-null'
          td.textContent = 'NULL'
        } else {
          td.textContent = val
        }
        tr.appendChild(td)
      }
      return tr
    })
    tbodyEl.replaceChildren(...bodyRows)

    countEl.textContent = `${preset.rows.length} linhas retornadas`
    timeEl.textContent = `Tempo de execução: ${preset.ms} ms`

    exampleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.labExample === key))
    })

    if (flash && resultWrap) {
      resultWrap.classList.remove('lab-result--flash')
      void resultWrap.offsetWidth
      resultWrap.classList.add('lab-result--flash')
      window.setTimeout(() => resultWrap.classList.remove('lab-result--flash'), 420)
    }
  }

  exampleBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderPreset(btn.dataset.labExample, true))
  })

  runBtn?.addEventListener('click', () => renderPreset(activeKey, true))
}
