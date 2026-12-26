// Shared multiple-choice screen for daily lessons and extra practice.
(function () {
  const clean = value => String(value ?? '').trim();
  const key = value => clean(value).normalize('NFC').replace(/\s+/g, ' ').toLowerCase();
  WG.quizHasMeaning = word => Boolean(clean(word?.meaning) && clean(word?.target));

  function shuffle(items) {
    const copy = Array.from(items);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeChoices(word, pool, pickUrdu) {
    const correct = clean(pickUrdu ? word.target : word.meaning);
    const keys = new Set([key(correct)]);
    const choices = [{ text: correct, correct: true }];
    for (const entry of shuffle(pool)) {
      if (!WG.quizHasMeaning(entry) || key(entry.meaning) === key(word.meaning)) continue;
      const text = clean(pickUrdu ? entry.target : entry.meaning);
      if (keys.has(key(text))) continue;
      keys.add(key(text));
      choices.push({ text, correct: false });
      if (choices.length === 4) break;
    }
    return shuffle(choices);
  }

  WG.renderWordQuiz = function (root, { word, pool, pickUrdu = false, balloon = false, hear, coach, answer, advance }) {
    const choices = makeChoices(word, pool, pickUrdu);
    const hintLabel = pickUrdu ? 'Show Urdu' : 'Show meaning';
    root.innerHTML = `
      <section class="word-quiz">
        <div class="quiz-art">
          <div class="quiz-visual">
            <div class="quiz-picture">${WG.picHTML(word, 'small') || '📖'}</div>
            <div class="quiz-tools">
              <button type="button" class="wg-secondary quiz-hear" aria-label="Hear the word" title="Hear the word"><span aria-hidden="true">🔊</span></button>
              <button type="button" class="wg-secondary quiz-reveal" aria-label="${hintLabel}" title="${hintLabel}" aria-expanded="false" aria-controls="quiz-hint"><span aria-hidden="true">💡</span></button>
            </div>
          </div>
          <div class="quiz-mascot"></div>
        </div>
        <div class="quiz-question">
          <h2 class="quiz-prompt" tabindex="-1"></h2>
          <div id="quiz-hint" class="quiz-hint" hidden></div>
          <p id="quiz-instruction" class="quiz-instruction">${pickUrdu ? 'Choose the Urdu word' : 'What does this word mean?'}</p>
        </div>
        <div class="quiz-answer-area">
          <div class="quiz-options" role="group" aria-labelledby="quiz-instruction"></div>
          <div class="quiz-footer">
            <p role="status" class="quiz-status"></p>
            <button type="button" class="wg-primary quiz-continue" aria-label="Continue" disabled>Continue <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </section>`;
    const prompt = root.querySelector('.quiz-prompt');
    prompt.textContent = pickUrdu ? word.meaning : word.target;
    if (!pickUrdu) prompt.lang = 'ur';
    prompt.dir = 'auto';

    let missed = false;
    const buddy = WG.quizBuddy(() => {
      if (!missed) return false;
      if (coach) coach();
      else hear();
      return true;
    });
    root.querySelector('.quiz-mascot').append(buddy);

    root.querySelector('.quiz-hear').onclick = hear;
    const reveal = root.querySelector('.quiz-reveal');
    const hint = root.querySelector('.quiz-hint');
    const hintText = document.createElement('strong');
    hintText.textContent = pickUrdu ? word.target : word.meaning;
    hintText.dir = 'auto';
    if (pickUrdu) hintText.lang = 'ur';
    hint.append(hintText);
    if (word.mem) {
      const memory = document.createElement('span');
      memory.textContent = word.mem;
      hint.append(memory);
    }
    reveal.onclick = () => {
      const opening = hint.hidden;
      hint.hidden = !opening;
      reveal.setAttribute('aria-expanded', String(opening));
      const label = opening ? 'Hide hint' : hintLabel;
      reveal.setAttribute('aria-label', label);
      reveal.title = label;
      if (opening) WG.studyWord(word, 'assisted');
    };

    const options = root.querySelector('.quiz-options');
    if (balloon) options.classList.add('quiz-balloon-options');
    const status = root.querySelector('.quiz-status');
    const forward = root.querySelector('.quiz-continue');
    const buttons = choices.map((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option';
      button.dir = 'auto';
      if (pickUrdu) button.lang = 'ur';
      button.textContent = choice.text;
      button.onclick = () => {
        if (!forward.disabled) return;
        missed = !choices[index].correct;
        buttons.forEach((option, i) => {
          option.disabled = true;
          if (choices[i].correct) {
            option.dataset.result = 'correct';
            option.setAttribute('aria-label', choices[i].text + ', correct answer');
          } else if (i === index) option.dataset.result = 'missed';
        });
        if (missed) buddy.setAttribute('aria-label', 'Hear the answer with your garden buddy');
        status.textContent = missed ? 'Look for the ✓.' : 'Shabash! Correct.';
        forward.disabled = false;
        answer(choices[index].correct, choices[index].text);
        if (document.activeElement === button || document.activeElement === document.body) forward.focus({ preventScroll: true });
      };
      return button;
    });
    options.append(...buttons);
    forward.onclick = event => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      advance();
      if (event.detail === 0) document.querySelector('.quiz-prompt')?.focus({ preventScroll: true });
    };
  };
})();
