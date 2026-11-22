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

  const section = document.getElementById(link.hash.slice(1))
  section.tabIndex = -1
  section.focus({ preventScroll: true })
  mobileNavigation.open = false
})

const captureLink = document.querySelector('[data-capture-link]')
const captureTrigger = document.querySelector('[data-capture-trigger]')

captureLink.addEventListener('click', async (event) => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()

  try {
    await import('@ui-sdk/web/dialog')
    captureLink.hidden = true
    captureTrigger.hidden = false
    captureTrigger.focus()
    captureTrigger.click()
  } catch {
    window.location.assign(captureLink.href)
  }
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
