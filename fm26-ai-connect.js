/* FM26 — AI Universe : Gemma + GLM et modèles externes activés sur le Worker. */
/* Revue de développement Gemma + GLM disponible via le workflow AI Universe. */
/* Nouvelle passe de revue après extension des réponses des modèles. */
/* Revue demandée par GPT-6 via le relais de missions GitHub. */
/* Second tour de revue technique demandé par GPT-6. */
(function () {
  'use strict';
  if (window.FM26AIConnect) return;

  const endpoint = String(window.FM26_AI_ENDPOINT || '').trim().replace(/\/+$/, '');
  let connectionState = endpoint ? 'checking' : 'local';
  let requestBusy = false;
  const ux = window.FM26UX;

  function save() {
    try { if (typeof sv === 'function') sv(); } catch (_) {}
  }

  function showState() {
    const header = document.querySelector('.fm26-person-header');
    if (!header) return;
    const badge = header.querySelector('.b.h');
    if (!badge) return;
    const labels = {
      local: 'Simulation locale · API à brancher',
      checking: 'Vérification AI Universe…',
      ready: 'AI Universe connecté',
      missing: 'Service IA en cours d’activation',
      offline: 'Serveur IA indisponible'
    };
    const activeNames = Array.isArray(window.FM26AIProviderNames) ? window.FM26AIProviderNames : [];
    badge.textContent = connectionState === 'ready'
      ? 'AI Universe connecté · ' + activeNames.length + ' IA'
      : (labels[connectionState] || labels.offline);
    badge.title = connectionState === 'ready'
      ? 'Modèles actifs : ' + activeNames.join(', ')
      : 'Les conversations locales restent disponibles.';
  }

  function updateNotice() {
    const panel = document.querySelector('.fm26-conversation');
    if (!panel) return;
    const note = panel.querySelector('.fm26-choice-list + div + small.mu');
    if (note) {
      const names = Array.isArray(window.FM26AIProviderNames) && window.FM26AIProviderNames.length
        ? window.FM26AIProviderNames.join(', ')
        : 'les modèles disponibles sur Cloudflare';
      note.textContent = endpoint
        ? 'AI Universe : ton message et un résumé de carrière peuvent être transmis aux IA activées (' + names + '). N’écris aucune information personnelle.'
        : 'Mode local : les réponses sont simulées dans le navigateur. Aucune IA externe n’est contactée.';
    }
    showState();
  }

  function gameContext(key) {
    const club = typeof S !== 'undefined' && S ? (S.club || 'Club') : 'Club';
    const players = typeof S !== 'undefined' && S && Array.isArray(S.sq) ? S.sq : [];
    const currentPlayer = String(key).indexOf('player-') === 0
      ? players.find(p => Number(p.id) === Number(String(key).slice(7)))
      : null;
    const fixtures = typeof S !== 'undefined' && S && Array.isArray(S.fx) ? S.fx : [];
    const next = fixtures.filter(f => !f.played && (f.home === club || f.away === club))
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))[0] || null;
    const last = fixtures.filter(f => f.played && (f.home === club || f.away === club))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))[0] || null;
    let rank = null;
    try {
      const table = typeof tbl === 'function' ? tbl() : [];
      const row = Array.isArray(table) ? table.find(item => item.c === club) : null;
      if (row) rank = { position: table.indexOf(row) + 1, points: row.pts };
    } catch (_) {}

    return {
      club,
      league: typeof S !== 'undefined' && S ? (S.lg || '') : '',
      date: typeof S !== 'undefined' && S ? (S.date || '') : '',
      nextMatch: next ? { opponent: next.home === club ? next.away : next.home, date: next.date } : null,
      lastMatch: last ? { home: last.home, away: last.away, score: last.score, date: last.date } : null,
      standings: rank,
      activePlayer: currentPlayer ? {
        name: currentPlayer.name,
        position: currentPlayer.pos,
        rating: currentPlayer.ovr,
        morale: currentPlayer.morale,
        condition: currentPlayer.cond
      } : null,
      squadSnapshot: players.slice().sort((a, b) => (Number(b.ovr) || 0) - (Number(a.ovr) || 0))
        .slice(0, 6).map(player => ({
          name: player.name,
          position: player.pos,
          rating: player.ovr,
          morale: player.morale,
          condition: player.cond
        }))
    };
  }

  async function checkServer() {
    if (!endpoint) {
      connectionState = 'local';
      return;
    }
    connectionState = 'checking';
    showState();
    try {
      const healthUrl = endpoint.replace(/\/chat\/?$/, '/health');
      const response = await fetch(healthUrl, { method: 'GET', cache: 'no-store' });
      const data = await response.json();
      const activeNames = ['Google Gemma 4', 'Z.ai GLM-4.7-Flash'];
      if (data && data.providers && data.providers.gemini) activeNames.push('Google Gemini');
      if (data && data.providers && data.providers.mistral) activeNames.push('Mistral');
      if (data && data.providers && data.providers.openai) activeNames.push('ChatGPT via OpenAI API');
      window.FM26AIProviderNames = activeNames;
      connectionState = data && data.ready ? 'ready' : 'missing';
    } catch (_) {
      connectionState = 'offline';
    }
    showState();
    updateNotice();
  }

  const originalSend = ux && typeof ux.sendFree === 'function' ? ux.sendFree.bind(ux) : null;

  if (ux && originalSend) {
    ux.sendFree = async function () {
      const input = document.getElementById('fm26-free-message');
      const message = (input && input.value || '').trim();
      if (!message || typeof S === 'undefined' || !S) return;
      if (!endpoint) {
        return originalSend();
      }
      if (requestBusy) return;

      const key = S.activeTalk || 'president';
      const thread = S.chatThreads && S.chatThreads[key];
      if (!thread || !Array.isArray(thread.messages)) return originalSend();

      requestBusy = true;
      thread.messages.push({ from: 'me', text: message });
      const waiting = {
        from: 'them',
        text: 'AI Universe : Gemma prépare une réponse, GLM la relit, puis les autres IA activées apportent leur avis.'
      };
      thread.messages.push(waiting);
      thread.messages = thread.messages.slice(-30);
      if (input) input.value = '';
      save();
      try { if (typeof render === 'function') render(); } catch (_) {}

      const history = thread.messages.filter(item => item !== waiting && item.from !== 'status')
        .slice(-8).map(item => ({
          role: item.from === 'me' ? 'user' : 'assistant',
          content: String(item.text || '').slice(0, 900)
        }));

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            thread: { name: thread.name, role: thread.role },
            message,
            history,
            context: gameContext(key)
          })
        });
        let data = {};
        try { data = await response.json(); } catch (_) {}
        thread.messages = thread.messages.filter(item => item !== waiting);

        if (!response.ok || !data.ok) {
          thread.messages.push({
            from: 'them',
            text: 'AI Universe : ' + String(data.error || 'Le serveur n’a pas pu traiter la demande.')
          });
        } else {
          (Array.isArray(data.messages) ? data.messages : []).forEach(item => {
            const speaker = String(item.speaker || 'IA externe');
            thread.messages.push({
              from: 'them',
              text: speaker.toUpperCase() + '\n' + String(item.text || '')
            });
          });
          if (data.warning) {
            thread.messages.push({ from: 'them', text: '⚠ ' + String(data.warning) });
          }
          if (data.partial) connectionState = 'offline';
          else connectionState = 'ready';
          if (Array.isArray(S.careerEvents)) {
            const summary = (data.messages || []).map(item => String(item.speaker || '') + ' : ' + String(item.text || '')).join('\n');
            S.careerEvents.unshift({
              date: S.date,
              title: 'Échange AI Universe · ' + (thread.name || 'Club'),
              text: summary.slice(0, 1500)
            });
            S.careerEvents = S.careerEvents.slice(0, 40);
          }
        }
      } catch (_) {
        thread.messages = thread.messages.filter(item => item !== waiting);
        thread.messages.push({
          from: 'them',
          text: 'AI Universe : connexion impossible. Vérifie que le Worker est déployé et que son URL /chat est correcte.'
        });
        connectionState = 'offline';
      } finally {
        thread.messages = thread.messages.slice(-30);
        save();
        requestBusy = false;
        try { if (typeof render === 'function') render(); } catch (_) {}
        showState();
      }
    };
  }

  const target = document.getElementById('vw');
  if (target && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(updateNotice);
    observer.observe(target, { childList: true, subtree: true });
  }
  window.FM26AIConnect = {
    check: checkServer,
    get status() { return connectionState; },
    get active() { return !!endpoint; }
  };
  checkServer();
  updateNotice();
})();