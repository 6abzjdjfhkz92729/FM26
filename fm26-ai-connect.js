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
  let modelCatalog = [];
  let aiSelection = 'collaboration';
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
    const badgeText = connectionState === 'ready'
      ? 'AI Universe connecté · ' + activeNames.length + ' moteurs configurés'
      : (labels[connectionState] || labels.offline);
    if (badge.textContent !== badgeText) badge.textContent = badgeText;
    badge.title = connectionState === 'ready'
      ? 'Moteurs configurés ; tests récents à confirmer : ' + activeNames.join(', ')
      : 'Les conversations locales restent disponibles.';
  }

  function insertModelSelector(panel) {
    const messages = panel.querySelector('#fm26-chat-messages');
    if (!messages) return;

    let control = panel.querySelector('.fm26-ai-model-control');
    if (!control) {
      control = document.createElement('div');
      control.className = 'fm26-ai-model-control';
      control.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin:12px 0;padding:10px;border:1px solid #ffffff20;border-radius:10px;background:#111126';
      const label = document.createElement('label');
      label.htmlFor = 'fm26-ai-model-select';
      label.textContent = 'Choisir les IA pour cette discussion';
      label.style.cssText = 'font-size:12px;font-weight:700;color:#d8cdf8';
      const select = document.createElement('select');
      select.id = 'fm26-ai-model-select';
      select.setAttribute('aria-label', 'Choisir un mode ou un moteur IA');
      select.style.cssText = 'width:100%;padding:9px;border-radius:8px;border:1px solid #ffffff30;background:#17172d;color:#fff';
      select.addEventListener('change', function () {
        aiSelection = select.value || 'collaboration';
      });
      control.appendChild(label);
      control.appendChild(select);
      messages.parentNode.insertBefore(control, messages);
    }

    const select = control.querySelector('select');
    if (!select) return;
    const signature = modelCatalog.map(model => model.id).join('|');
    if (select.dataset.catalogSignature !== signature) {
      const collaboration = document.createElement('option');
      collaboration.value = 'collaboration';
      collaboration.textContent = 'Collaboration — Gemma 4 + GLM-4.7 (2 IA)';
      const council = document.createElement('option');
      council.value = 'council';
      council.textContent = 'Conseil des 7 — tous les moteurs (quota plus élevé)';
      const options = [collaboration, council];
      if (modelCatalog.length) {
        const group = document.createElement('optgroup');
        group.label = 'Choisir un seul moteur';
        modelCatalog.forEach(model => {
          const option = document.createElement('option');
          option.value = 'model:' + model.id;
          option.textContent = model.name;
          group.appendChild(option);
        });
        options.push(group);
      }
      select.replaceChildren(...options);
      select.dataset.catalogSignature = signature;
      const availableValues = Array.from(select.options).map(option => option.value);
      if (!availableValues.includes(aiSelection)) aiSelection = 'collaboration';
    }
    select.value = aiSelection;
  }

  function updateNotice() {
    const panel = document.querySelector('.fm26-conversation');
    if (!panel) return;
    insertModelSelector(panel);
    const note = panel.querySelector('.fm26-choice-list + div + small.mu');
    if (note) {
      const names = Array.isArray(window.FM26AIProviderNames) && window.FM26AIProviderNames.length
        ? window.FM26AIProviderNames.join(', ')
        : 'les modèles disponibles sur Cloudflare';
      const noticeText = endpoint
        ? 'AI Universe : choisis un moteur ou la collaboration ci-dessus. Le Conseil des 7 consomme davantage le quota gratuit partagé de Cloudflare. Évite les informations personnelles.'
        : 'Mode local : les réponses sont simulées dans le navigateur. Aucune IA externe n’est contactée.';
      if (note.textContent !== noticeText) note.textContent = noticeText;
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
      modelCatalog = data && Array.isArray(data.chat_models)
        ? data.chat_models.filter(model => model && model.id && model.name && model.selectable !== false)
        : [];
      window.FM26AIModelCatalog = modelCatalog.slice();
      const activeNames = modelCatalog.length
        ? modelCatalog.map(model => model.name)
        : ['Google Gemma 4', 'Z.ai GLM-4.7-Flash'];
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
      const selected = aiSelection;
      const waitingText = selected === 'council'
        ? 'AI Universe : le Conseil des 7 prépare ses avis. Ce mode utilise davantage le quota.'
        : selected.indexOf('model:') === 0
          ? 'AI Universe : le moteur sélectionné prépare sa réponse.'
          : 'AI Universe : Gemma prépare une proposition et GLM la relit.';
      const waiting = { from: 'them', text: waitingText };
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
            context: gameContext(key),
            aiMode: selected === 'council' ? 'council' : 'collaboration',
            modelId: selected.indexOf('model:') === 0 ? selected.slice(6) : 'collaboration'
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