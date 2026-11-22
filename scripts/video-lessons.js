const playlistUrl = 'https://www.youtube.com/playlist?list=PLAzgd3suwIbg'

// Ordem do roteiro pedagógico, da primeira consulta ao JOIN.
const lessons = [
  {
    title: 'SQL básico',
    video: {
      id: 'vm5PZmgsnV8',
      title: 'SQL para iniciantes: SELECT, WHERE e ORDER BY na prática (Aula 1) | Cappyo',
      description: 'Entenda como um banco de dados funciona e pratique com os dados de uma loja de exemplo. Escolha o que consultar com SELECT e FROM, filtre com WHERE e ordene o resultado com ORDER BY.',
      duration: 415,
      captions: 'Legendas automáticas em português',
      thumbnail: './assets/images/videoaula-1.webp',
    },
  },
  {
    title: 'Manipulação de dados',
    video: {
      id: 'r3sg4Bwa4Nc',
      title: 'SQL para iniciantes: INSERT, UPDATE e DELETE na prática (Aula 2) | Cappyo',
      description: 'Aprenda a inserir, atualizar e excluir registros com INSERT, UPDATE e DELETE. Veja como WHERE delimita quais linhas serão alteradas.',
      duration: 380,
      captions: 'Legendas automáticas em português',
      thumbnail: './assets/images/videoaula-2.webp',
    },
  },
  {
    title: 'WHERE avançado',
    video: {
      id: '_a-e3x4P8JI',
      title: 'SQL: AND, OR, NOT, IN, BETWEEN, LIKE e NULL no WHERE (Aula 3) | Cappyo',
      description: 'Combine condições em WHERE e pratique filtros por lista, intervalo, padrão de texto e valores ausentes.',
      duration: 489,
      captions: 'Legendas automáticas em português',
      thumbnail: './assets/images/videoaula-3.webp',
    },
  },
  {
    title: 'Gerenciamento de tabelas',
    video: {
      id: 'LOU50S-UUzs',
      title: 'Criar, alterar e apagar tabelas em SQL: CREATE TABLE, ALTER TABLE e DROP TABLE (Aula 4) | Cappyo',
      description: 'Conheça a estrutura de uma tabela e veja como criá-la, adicionar uma coluna e remover a tabela com comandos SQL.',
      duration: 371,
      captions: 'Legendas automáticas em português',
      thumbnail: './assets/images/videoaula-4.webp',
    },
  },
  {
    title: 'JOIN',
    video: {
      id: '-8QAt5AyPQw',
      title: 'SQL JOIN na prática: INNER JOIN, LEFT JOIN e ON (Aula 5 – última aula) | Cappyo',
      description: 'Relacione clientes e pedidos com ON e compare os resultados de INNER JOIN e LEFT JOIN.',
      duration: 485,
      captions: 'Legendas automáticas em português',
      thumbnail: './assets/images/videoaula-5.webp',
    },
  },
]

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function renderDuration(duration) {
  const minutes = Math.floor(duration / 60)
  const seconds = duration % 60
  return `<time datetime="PT${minutes}M${seconds}S">${minutes} min ${seconds} s</time>`
}

function renderVideo({ id, title, description, duration, captions, thumbnail, thumbnailSmall, unavailable }) {
  const responsiveThumbnail = thumbnailSmall
    ? ` srcset="${thumbnailSmall} 768w, ${thumbnail} 1280w" sizes="(max-width: 879px) 92vw, 775px"`
    : ''
  const tools = unavailable
    ? `<p class="video-meta video-meta-unavailable">Vídeo indisponível no YouTube</p>
          <a class="text-link" href="./docs/roteiro.html">Consultar o roteiro</a>`
    : `<p class="video-meta">${renderDuration(duration)} · ${escapeText(captions)}</p>
          <a class="text-link video-external" href="https://youtu.be/${id}" target="_blank" rel="noopener noreferrer" aria-label="Abrir aula no YouTube (nova aba)">Abrir aula no YouTube <span class="arrow" aria-hidden="true"></span></a>`

  return `<h3 tabindex="-1">${escapeText(title)}</h3>
        <div class="video-player"${unavailable ? '' : ` data-video-id="${id}"`}>
          <img src="${thumbnail}"${responsiveThumbnail} width="1280" height="720" loading="lazy" decoding="async" alt="">${unavailable ? '' : `
          <button class="video-play" type="button" hidden>
            <span class="video-play-label"><span class="play-icon" aria-hidden="true"></span> Carregar player</span>
          </button>`}
        </div>
        <div class="video-tools">
          ${tools}
        </div>
        <p class="video-details">${escapeText(description)}</p>`
}

function renderLessonEntry({ title, video, number }, selected) {
  const status = video ? (video.unavailable ? 'Indisponível' : `Disponível · ${renderDuration(video.duration)}`) : 'Em breve'
  const body = `<span class="video-lesson-number">${String(number).padStart(2, '0')}</span>
            <span>
              <strong class="video-lesson-name">${escapeText(title)}</strong>
              <span class="video-lesson-status">${status}</span>
            </span>`

  return video && !video.unavailable
    ? `<li><a class="video-lesson-entry" data-video-choice="${number}" href="https://youtu.be/${video.id}" target="_blank" rel="noopener noreferrer" aria-controls="video-lesson"${selected ? ' aria-current="true"' : ''}>
            ${body}
            <span class="video-lesson-selected" aria-hidden="true">Selecionada</span>
          </a></li>`
    : `<li><div class="video-lesson-entry">${body}</div></li>`
}

export function renderVideoLessons() {
  const entries = lessons.map((lesson, index) => ({ ...lesson, number: index + 1 }))
  const published = entries.filter(({ video }) => video && !video.unavailable)
  const initial = published[0]
  const featured = initial ?? entries.find(({ video }) => video)
  const menuLabel = initial ? 'Selecionar aula' : 'Ver lista de aulas'
  const position = initial ? `Aula ${initial.number} de ${entries.length}` : `${entries.length} aulas`

  return `<div class="video-playlist">
      <article class="video-lesson" id="video-lesson">
        ${featured ? renderVideo(featured.video) : '<p>As aulas serão disponibilizadas aqui.</p>'}
      </article>
      <details class="video-lesson-menu" open>
        <summary>${menuLabel} <span class="video-menu-position">${position}</span></summary>
        <h3 class="video-menu-heading">Aulas</h3>
        <ol class="video-lesson-list">
          ${entries.map(entry => renderLessonEntry(entry, entry === initial)).join('\n          ')}
        </ol>
        <div class="video-playlist-actions">
          <a class="text-link video-external" href="${playlistUrl}" target="_blank" rel="noopener noreferrer" aria-label="Abrir playlist no YouTube (nova aba)">Abrir playlist no YouTube <span class="arrow" aria-hidden="true"></span></a>
        </div>
      </details>${published.slice(1).map(({ number, video }) => `\n      <template id="video-template-${number}">${renderVideo(video)}</template>`).join('')}
    </div>`
}
