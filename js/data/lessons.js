// Leçons animées : une par point de grammaire (même identifiant que dans grammar.js).
// Les sous-titres (fr) sont en français ; les phrases en anglais sont lues par une voix native.
// Dans une phrase, *mot* est surligné ; dans un tableau, « work|ed » sépare radical et terminaison.
// Scènes : title, ex, conj, timeline, vs, tip, move, quiz (voir js/media.js).
window.LESSONS = {
  past_vs_perfect: {
    yt: 'past simple vs present perfect explained',
    scenes: [
      { t: 'title', h: 'Past simple ou present perfect', sub: 'L’erreur n° 1 des francophones', fr: 'Le passé composé français se traduit tantôt par le past simple, tantôt par le present perfect. Tout dépend du lien avec maintenant.' },
      { t: 'timeline', events: [{ kind: 'point', at: -0.6, tl: 'I *finished* my internship in June.', fr: 'Un moment précis et terminé : past simple.' }, { kind: 'link', at: -0.6, tl: 'I *have finished* my internship.', fr: 'Ce qui compte, c’est le résultat aujourd’hui : je suis libre.' }], fr: 'Même action, deux regards : une date dans le passé, ou un lien avec le présent.' },
      { t: 'vs', a: { h: 'PAST SIMPLE', sub: 'yesterday, in 2019, last week, two days ago', ex: [['She *worked* at BNP for two years.', 'Elle n’y travaille plus.']] }, b: { h: 'PRESENT PERFECT', sub: 'since, for, yet, already, ever, so far', ex: [['She *has worked* at BNP for two years.', 'Elle y travaille encore.']] }, fr: 'Avec for, le temps change tout le sens : terminé ou toujours en cours.' },
      { t: 'quiz', q: 'I ___ my supervisor yesterday.', hint: 'meet, avec « yesterday »', opts: ['met', 'have met'], a: 'met', expl: 'Yesterday est un moment terminé : past simple.', fr: 'À toi.' },
      { t: 'quiz', q: 'We ___ three models so far.', hint: 'test, avec « so far »', opts: ['have tested', 'tested'], a: 'have tested', expl: 'So far : jusqu’à maintenant, donc present perfect.', fr: 'Encore une.' },
      { t: 'tip', tip: 'Jamais de present perfect avec une date ou <b>ago</b>. Et <b>since</b> + point de départ, <b>for</b> + durée.', ex: [['I *have lived* here *since* September.'], ['I *have lived* here *for* three months.']], fr: 'Depuis se traduit par since ou for, toujours avec le present perfect.' },
      { t: 'quiz', q: 'I ___ in Brussels since 2021.', hint: 'live, avec « since »', opts: ['have lived', 'live', 'lived'], a: 'have lived', fr: 'Dernière question : le piège du « j’habite depuis ».' },
    ],
  },

  narrative_tenses: {
    yt: 'narrative tenses past continuous past perfect',
    scenes: [
      { t: 'title', h: 'Raconter une histoire', sub: 'Past simple, past continuous, past perfect', fr: 'Pour raconter, trois temps travaillent ensemble, chacun avec un rôle précis.' },
      { t: 'timeline', events: [{ kind: 'span', from: -0.95, to: -0.3, tl: 'I *was presenting* my results…', fr: 'Past continuous : l’action en cours, le décor.' }, { kind: 'point', at: -0.55, tl: '…when the projector *died*.', fr: 'Past simple : l’événement qui interrompt.' }], fr: 'Le past continuous installe la scène ; le past simple fait avancer l’histoire.' },
      { t: 'quiz', q: 'While we ___ the data, the server crashed.', hint: 'clean, action en cours', opts: ['were cleaning', 'cleaned', 'had cleaned'], a: 'were cleaning', fr: 'À toi.' },
      { t: 'timeline', events: [{ kind: 'point', at: -0.85, tl: 'The meeting *had* already *started*…', fr: 'Past perfect : ce qui s’était passé avant.' }, { kind: 'point', at: -0.45, tl: '…by the time I *arrived*.', fr: 'Le repère dans le passé.' }], fr: 'Le past perfect remonte encore plus loin, avant un autre moment passé.' },
      { t: 'quiz', q: 'When I logged in, someone ___ the file.', hint: 'delete, action antérieure', opts: ['had deleted', 'was deleting', 'has deleted'], a: 'had deleted', fr: 'Que s’était-il passé avant ?' },
      { t: 'tip', tip: 'Si les événements sont racontés dans l’ordre, le <b>past simple</b> suffit. Le past perfect sert à revenir en arrière.', ex: [['I *arrived*, *opened* the laptop and *saw* the error.']], fr: 'Inutile de mettre du past perfect partout.' },
    ],
  },

  future_forms: {
    yt: 'future forms will going to present continuous',
    scenes: [
      { t: 'title', h: 'Le futur sous toutes ses formes', sub: 'will, going to, present continuous et les autres', fr: 'L’anglais choisit sa forme de futur selon le degré de préparation.' },
      { t: 'ex', ex: [['The phone’s ringing. *I’ll get* it.', 'will : décision sur le moment'], ['*I’m going to apply* to ING.', 'going to : intention déjà décidée'], ['*I’m meeting* my supervisor on Friday.', 'present continuous : rendez-vous fixé']], fr: 'Décidé maintenant, décidé avant, ou déjà inscrit dans l’agenda.' },
      { t: 'quiz', q: 'I ___ my supervisor at 10 tomorrow, it’s in my calendar.', hint: 'meet, rendez-vous organisé', opts: ['am meeting', 'will meet', 'meet'], a: 'am meeting', fr: 'À toi.' },
      { t: 'timeline', events: [{ kind: 'span', from: 0.45, to: 0.95, tl: 'This time next year, *I’ll be working* in Barcelona.', fr: 'Future continuous : en cours à un moment futur.' }, { kind: 'point', at: 0.4, tl: 'By June, *I’ll have finished* my thesis.', fr: 'Future perfect : terminé avant un moment futur.' }], fr: 'Deux formes plus avancées, très utiles en entretien.' },
      { t: 'quiz', q: 'By the end of the month, we ___ the pilot.', hint: 'complete, terminé avant un moment futur', opts: ['will have completed', 'will be completing', 'complete'], a: 'will have completed', fr: 'Dernière question.' },
    ],
  },

  conditionals: {
    yt: 'conditionals mixed conditionals explained',
    scenes: [
      { t: 'title', h: 'Les conditionnels', sub: 'Réel, hypothèse, regret et mixte', fr: 'Quatre structures, une règle d’or : jamais de would juste après if.' },
      { t: 'ex', ex: [['If the model *drifts*, we*’ll retrain* it.', 'réel : présent, puis will'], ['If I *had* more data, I *would get* better results.', 'hypothèse : prétérit, puis would'], ['If we *had tested* it, we *would have spotted* the bug.', 'regret : past perfect, puis would have']], fr: 'Plus on s’éloigne de la réalité, plus on recule dans les temps.' },
      { t: 'quiz', q: 'If I ___ you, I would accept the offer.', hint: 'be, hypothèse (registre soutenu)', opts: ['were', 'would be', 'am'], a: 'were', fr: 'À toi.' },
      { t: 'tip', tip: 'Le conditionnel <b>mixte</b> relie un passé imaginaire à un présent imaginaire.', ex: [['If I *had studied* finance, I *would be* a trader now.']], fr: 'Condition dans le passé, conséquence aujourd’hui.' },
      { t: 'quiz', q: 'If I ___ about the deadline, I would have started earlier.', hint: 'know, regret (passé)', opts: ['had known', 'would have known', 'knew'], a: 'had known', expl: 'Jamais would après if : If I had known.', fr: 'Le piège le plus fréquent.' },
    ],
  },

  modals_deduction: {
    yt: 'modal verbs of deduction must have might have',
    scenes: [
      { t: 'title', h: 'Les modaux de déduction', sub: 'must, can’t, might, should have', fr: 'Pour dire à quel point tu es sûr, au présent comme au passé.' },
      { t: 'ex', ex: [['It *must be* a bug.', 'quasi certain'], ['It *might be* the data.', 'possible'], ['That *can’t be* right.', 'impossible']], fr: 'Must pour la quasi-certitude, might, may ou could pour la possibilité, can’t pour l’impossibilité.' },
      { t: 'move', from: 'He forgot.', to: 'He *must have forgotten*.', note: 'Au passé : modal + have + participe passé.', fr: 'Pour une déduction sur le passé, on ajoute have et le participe.' },
      { t: 'quiz', q: 'She’s not answering. She ___ left already.', hint: 'Déduction quasi certaine sur le passé', opts: ['must have', 'should have', 'can’t have'], a: 'must have', fr: 'À toi.' },
      { t: 'ex', h: 'Regret et reproche', ex: [['We *should have checked* the logs.', 'on ne l’a pas fait'], ['You *needn’t have printed* it.', 'tu l’as fait pour rien']], fr: 'Should have exprime un regret : la bonne action n’a pas été faite.' },
      { t: 'quiz', q: 'That ___ been Marc, he’s on holiday.', hint: 'Impossibilité dans le passé', opts: ['can’t have', 'mustn’t have', 'shouldn’t have'], a: 'can’t have', expl: 'L’impossibilité se dit can’t have, jamais mustn’t have.', fr: 'Dernière question.' },
    ],
  },

  passive: {
    yt: 'passive voice causative have something done',
    scenes: [
      { t: 'title', h: 'Le passif et le causatif', sub: 'La langue des rapports et de la banque', fr: 'Là où le français dit « on », l’anglais professionnel utilise volontiers le passif.' },
      { t: 'move', from: 'The bank stores the data on-premise.', to: 'The data *is stored* on-premise.', note: 'L’objet devient sujet ; be au bon temps, puis le participe passé.', fr: 'Ce qui compte devient le sujet de la phrase.' },
      { t: 'ex', ex: [['The model *was trained* last year.'], ['The results *have been published*.'], ['The report *is being reviewed*.']], fr: 'Seul be change de temps ; le participe reste toujours le même.' },
      { t: 'quiz', q: 'The new policy ___ next month.', hint: 'implement, passif futur', opts: ['will be implemented', 'will implement', 'is implementing'], a: 'will be implemented', fr: 'À toi.' },
      { t: 'tip', tip: 'Le <b>causatif</b> : faire faire quelque chose par quelqu’un. <b>have</b> + objet + participe passé.', ex: [['I *had* my laptop *repaired*.', 'Je l’ai fait réparer.']], fr: 'Tu n’as pas réparé toi-même ton ordinateur : quelqu’un l’a fait pour toi.' },
      { t: 'quiz', q: 'We need to get the contract ___ by legal.', hint: 'check, causatif', opts: ['checked', 'check', 'to check'], a: 'checked', fr: 'Dernière question.' },
    ],
  },

  reported_speech: {
    yt: 'reported speech explained',
    scenes: [
      { t: 'title', h: 'Le discours indirect', sub: 'Rapporter ce qu’on t’a dit', fr: 'Après said ou told, on recule souvent d’un temps, comme en français.' },
      { t: 'move', from: '"I am busy."', to: 'He said he *was* busy.', fr: 'Le présent devient prétérit.' },
      { t: 'ex', ex: [['They said they *had finished*.', '« We have finished. »'], ['She said she *would call*.', '« I will call. »'], ['He asked if I *could* help.', '« Can you help? »']], fr: 'Have finished devient had finished, will devient would, can devient could.' },
      { t: 'vs', a: { h: 'SAY', sub: 'sans personne', ex: [['She *said* that the deadline was Friday.']] }, b: { h: 'TELL', sub: '+ personne', ex: [['She *told me* that the deadline was Friday.']] }, fr: 'Jamais « said me » : on dit said, ou told me.' },
      { t: 'quiz', q: 'My supervisor ___ me that the draft was too long.', hint: 'Verbe de parole + personne', opts: ['told', 'said', 'said to'], a: 'told', fr: 'À toi.' },
      { t: 'quiz', q: 'He asked me where ___.', hint: 'Question indirecte : ordre affirmatif', opts: ['the meeting was', 'was the meeting', 'is the meeting'], a: 'the meeting was', fr: 'Dernière question : dans une question indirecte, plus d’inversion.' },
    ],
  },

  relative_clauses: {
    yt: 'relative clauses defining non-defining',
    scenes: [
      { t: 'title', h: 'Les propositions relatives', sub: 'who, which, that, whose, where', fr: 'Pour relier deux idées dans une même phrase, sans répéter le nom.' },
      { t: 'ex', ex: [['The analyst *who* built the model left.', 'who : une personne'], ['The model *which* we deployed is open-source.', 'which : une chose'], ['The client *whose* account was blocked called.', 'whose : dont, la possession']], fr: 'Who pour les personnes, which pour les choses, whose pour la possession.' },
      { t: 'vs', a: { h: 'SANS VIRGULES', sub: 'indispensable au sens', ex: [['The model *that* we deployed is open-source.']] }, b: { h: 'AVEC VIRGULES', sub: 'information en plus', ex: [['The model, *which* was trained in-house, is open-source.']] }, fr: 'That est interdit entre virgules : on y met which ou who.' },
      { t: 'quiz', q: 'Our RAG system, ___ runs on-premise, keeps the data inside the bank.', hint: 'Relative entre virgules (chose)', opts: ['which', 'that', 'who'], a: 'which', fr: 'À toi.' },
      { t: 'tip', tip: 'Dans une relative sans virgules, on peut supprimer le relatif s’il est complément.', ex: [['The model *we deployed* is open-source.']], fr: 'Très naturel à l’oral : the model we deployed.' },
      { t: 'quiz', q: 'That’s the professor ___ book I read.', hint: 'Possession (dont)', opts: ['whose', 'who', 'which'], a: 'whose', fr: 'Dernière question.' },
    ],
  },

  gerund_infinitive: {
    yt: 'gerund or infinitive verb patterns',
    scenes: [
      { t: 'title', h: 'Gérondif ou infinitif', sub: 'enjoy working ou want to work', fr: 'Après certains verbes, l’anglais veut -ing ; après d’autres, to. Il faut les connaître.' },
      { t: 'vs', a: { h: '+ -ING', sub: 'avoid, enjoy, consider, suggest, finish', ex: [['I *enjoy working* with data.'], ['We *considered using* a smaller model.']] }, b: { h: '+ TO', sub: 'want, decide, plan, manage, afford', ex: [['I *want to work* in finance.'], ['We *managed to reduce* costs.']] }, fr: 'Deux familles de verbes à mémoriser.' },
      { t: 'quiz', q: 'I look forward to ___ from you.', hint: 'look forward to + ?', opts: ['hearing', 'hear'], a: 'hearing', expl: 'Ici to est une préposition : après une préposition, toujours -ing.', fr: 'À toi : le grand classique des courriels.' },
      { t: 'vs', a: { h: 'STOP TO', sub: 's’arrêter pour', ex: [['He *stopped to check* the logs.']] }, b: { h: 'STOP -ING', sub: 'arrêter de', ex: [['He *stopped checking* the logs.']] }, fr: 'Avec stop, remember ou try, le sens change.' },
      { t: 'quiz', q: 'Please remember ___ the file before Friday.', hint: 'remember : penser à faire', opts: ['to send', 'sending'], a: 'to send', fr: 'Dernière question.' },
    ],
  },

  articles: {
    yt: 'articles a an the zero article',
    scenes: [
      { t: 'title', h: 'a, the ou rien', sub: 'Les articles en anglais', fr: 'L’erreur typique du francophone : mettre the partout.' },
      { t: 'vs', a: { h: 'RIEN', sub: 'une généralité', ex: [['*Banks* are investing in AI.', 'Les banques en général.'], ['*Data* is valuable.']] }, b: { h: 'THE', sub: 'quelque chose de précis', ex: [['*The banks* in this report are European.'], ['*The data* we collected is clean.']] }, fr: 'Pour parler en général, pas d’article. The seulement pour quelque chose de précis et connu.' },
      { t: 'quiz', q: 'Quelle phrase parle des banques en général ?', opts: ['Banks are investing in AI.', 'The banks are investing in AI.'], a: 'Banks are investing in AI.', expl: 'Une généralité au pluriel : pas d’article.', fr: 'À toi.' },
      { t: 'tip', tip: 'Les métiers prennent <b>a</b> ou <b>an</b>, contrairement au français.', ex: [['She is *an* engineer.'], ['I want to be *a* data scientist.']], fr: 'Jamais « she is engineer ».' },
      { t: 'quiz', q: 'My brother is ___ accountant.', hint: 'Métier', opts: ['an', 'a', '(rien)'], a: 'an', fr: 'Dernière question.' },
    ],
  },

  countability: {
    yt: 'uncountable nouns information advice research',
    scenes: [
      { t: 'title', h: 'Les indénombrables', sub: 'information, advice, research, feedback', fr: 'Ces mots se mettent au pluriel en français, jamais en anglais.' },
      { t: 'ex', ex: [['Thanks for the *information*.', 'jamais informations'], ['Can I give you *some advice*?', 'jamais an advice'], ['We did *a lot of research*.'], ['I need *your feedback*.']], fr: 'Pas de s, pas de a. Pour compter : a piece of advice, a piece of information.' },
      { t: 'quiz', q: 'Could you give me some ___?', hint: 'advice, indénombrable', opts: ['advice', 'advices', 'an advice'], a: 'advice', fr: 'À toi.' },
      { t: 'vs', a: { h: 'MUCH · LITTLE', sub: 'indénombrable', ex: [['How *much* time do we have?']] }, b: { h: 'MANY · FEW', sub: 'dénombrable', ex: [['How *many* clients do we have?']] }, fr: 'Much et little avec l’indénombrable, many et few avec le dénombrable.' },
      { t: 'quiz', q: 'We don’t have ___ evidence yet.', hint: 'evidence, indénombrable', opts: ['much', 'many'], a: 'much', fr: 'Dernière question.' },
    ],
  },

  prepositions: {
    yt: 'dependent prepositions verbs adjectives',
    scenes: [
      { t: 'title', h: 'Les prépositions qui suivent', sub: 'depend on, interested in, responsible for', fr: 'Beaucoup de verbes et d’adjectifs imposent leur préposition. Elles s’apprennent en bloc.' },
      { t: 'ex', ex: [['It *depends on* the data.', 'pas depends of'], ['I’m *interested in* risk management.'], ['Who is *responsible for* compliance?'], ['I’m *applying for* a job at ING.']], fr: 'Apprends le verbe avec sa préposition, comme un seul mot.' },
      { t: 'quiz', q: 'Our results depend ___ the quality of the data.', hint: 'Préposition après depend', opts: ['on', 'of', 'from'], a: 'on', fr: 'À toi.' },
      { t: 'tip', tip: 'Certains verbes n’ont <b>aucune</b> préposition en anglais : discuss, enter, answer, attend.', ex: [['We *discussed the* results.', 'pas discussed about'], ['I *attended the* meeting.']], fr: 'Discuss about et attend to a meeting sont des fautes fréquentes.' },
      { t: 'quiz', q: 'Let’s discuss ___ budget tomorrow.', hint: 'discuss + ?', opts: ['the', 'about the', 'on the'], a: 'the', fr: 'Dernière question.' },
    ],
  },

  false_friends: {
    yt: 'false friends French English',
    scenes: [
      { t: 'title', h: 'Les faux amis', sub: 'Des mots qui se ressemblent et trahissent', fr: 'Ils ressemblent au français, mais ne veulent pas dire la même chose.' },
      { t: 'vs', a: { h: 'ACTUALLY', sub: 'en fait', ex: [['*Actually*, I disagree.']] }, b: { h: 'CURRENTLY', sub: 'actuellement', ex: [['I’m *currently* working on my thesis.']] }, fr: 'Actually ne veut jamais dire actuellement.' },
      { t: 'vs', a: { h: 'EVENTUALLY', sub: 'finalement', ex: [['*Eventually*, the client agreed.']] }, b: { h: 'POSSIBLY', sub: 'éventuellement', ex: [['We could *possibly* extend the deadline.']] }, fr: 'Eventually signifie à la fin, après un moment.' },
      { t: 'quiz', q: 'I’m ___ looking for an internship in a bank.', hint: 'actuellement', opts: ['currently', 'actually', 'eventually'], a: 'currently', fr: 'À toi.' },
      { t: 'ex', ex: [['I *attended* the conference.', 'assister à'], ['The deadline is Friday.', 'délai : deadline, jamais delay'], ['That’s a *sensible* decision.', 'raisonnable, pas sensible']], fr: 'Trois pièges de plus, fréquents en réunion.' },
      { t: 'quiz', q: 'Sorry for the ___: the train was late.', hint: 'retard', opts: ['delay', 'deadline'], a: 'delay', fr: 'Dernière question.' },
    ],
  },

  irregular_verbs: {
    yt: 'irregular verbs pronunciation',
    scenes: [
      { t: 'title', h: 'Les verbes irréguliers', sub: 'Ceux du monde professionnel', fr: 'Les grands classiques, plus quelques verbes de réunion que tout le monde écorche.' },
      { t: 'conj', rows: [['lead', 'led · led'], ['seek', 'sought · sought'], ['arise', 'arose · arisen'], ['withdraw', 'withdrew · withdrawn'], ['undertake', 'undertook · undertaken']], fr: 'Écoute chaque série et répète-la : base, prétérit, participe.' },
      { t: 'ex', h: 'La prononciation qui piège', ex: [['I *read* the report yesterday.', 'read au passé se dit « red »'], ['She *caught* the train.'], ['He *taught* us a lot.'], ['We *bought* new servers.']], fr: 'Caught, taught, bought, brought, thought : tous avec le même son « or ».' },
      { t: 'quiz', q: 'She ___ the team for two years.', hint: 'lead, prétérit', opts: ['led', 'leaded', 'lead'], a: 'led', fr: 'À toi.' },
      { t: 'quiz', q: 'Several issues have ___ since the launch.', hint: 'arise, participe passé', opts: ['arisen', 'arose', 'arised'], a: 'arisen', fr: 'Dernière question.' },
    ],
  },

  inversion: {
    yt: 'inversion negative adverbials cleft sentences',
    scenes: [
      { t: 'title', h: 'Inversion et emphase', sub: 'Pour insister à l’écrit ou en présentation', fr: 'Un niveau C1 se reconnaît à ces structures d’insistance, bien dosées.' },
      { t: 'move', from: 'I have never seen such accurate results.', to: 'Never *have I* seen such accurate results.', note: 'Adverbe négatif en tête, puis l’auxiliaire avant le sujet, comme dans une question.', fr: 'L’adverbe négatif passe devant et entraîne l’inversion.' },
      { t: 'ex', ex: [['*Not only did it* reduce costs, but it also improved quality.'], ['*Rarely do* banks share their data.'], ['*Only then did we* realise the problem.']], fr: 'Not only, rarely, only then : même mécanique.' },
      { t: 'quiz', q: 'Not only ___ the latency, but it also cut costs.', hint: 'Inversion après not only (prétérit)', opts: ['did it reduce', 'it reduced', 'it did reduce'], a: 'did it reduce', fr: 'À toi.' },
      { t: 'tip', tip: 'Les phrases clivées mettent un élément en valeur : <b>What we need is…</b>, <b>It was… that…</b>', ex: [['*What we need is* more data.'], ['*It was* the latency *that* caused the problem.']], fr: 'Très efficace à l’oral pour souligner ton argument principal.' },
      { t: 'quiz', q: '___ you need any help, please let me know.', hint: 'Conditionnel inversé (if you should)', opts: ['Should', 'Would', 'Had'], a: 'Should', fr: 'Dernière question : la formule de fin de courriel.' },
    ],
  },

  wishes: {
    yt: 'wish if only would rather',
    scenes: [
      { t: 'title', h: 'Wish, if only, would rather', sub: 'Exprimer un regret ou un souhait', fr: 'Comme avec les conditionnels, on recule d’un temps pour sortir de la réalité.' },
      { t: 'ex', ex: [['I wish I *spoke* Dutch.', 'regret sur le présent : prétérit'], ['I wish I *had started* earlier.', 'regret sur le passé : past perfect'], ['I wish the server *would* stop crashing.', 'agacement : would']], fr: 'Présent, passé ou agacement : trois structures après wish.' },
      { t: 'quiz', q: 'I wish I ___ more time to finish the thesis.', hint: 'have, regret sur le présent', opts: ['had', 'have', 'would have'], a: 'had', fr: 'À toi.' },
      { t: 'ex', ex: [['*I’d rather* stay home tonight.', 'je préfère'], ['*I’d rather you didn’t* tell him.', 'je préférerais que tu ne…'], ['It’s high time we *left*.', 'il est grand temps que']], fr: 'Would rather et it’s time sont suivis du prétérit quand une autre personne est en jeu.' },
      { t: 'quiz', q: 'If only I ___ that email!', hint: 'not send, regret sur le passé', opts: ['hadn’t sent', 'didn’t send', 'wouldn’t send'], a: 'hadn’t sent', fr: 'Dernière question.' },
    ],
  },

  registro: {
    yt: 'academic English formal register hedging',
    scenes: [
      { t: 'title', h: 'Registre professionnel', sub: 'Exposés, rapports, courriels', fr: 'Monter en registre sans devenir pompeux : des connecteurs, des verbes précis et de la nuance.' },
      { t: 'ex', h: 'Connecteurs', ex: [['*However*, the data is confidential.', 'au lieu de but'], ['*Therefore*, we chose an on-premise model.', 'au lieu de so'], ['*Furthermore*, latency is reduced.', 'au lieu de also']], fr: 'Remplace but, so et also par leurs équivalents d’exposé.' },
      { t: 'quiz', q: 'The model is accurate. ___, it is too slow for production.', hint: 'Équivalent soutenu de « but »', opts: ['However', 'Therefore', 'Furthermore'], a: 'However', fr: 'À toi.' },
      { t: 'ex', h: 'Verbes précis', ex: [['The results *demonstrate* a clear improvement.', 'au lieu de show'], ['We *examined* three approaches.', 'au lieu de looked at'], ['We *obtained* the data from the bank.', 'au lieu de got']], fr: 'Des verbes plus précis que get, show ou look at.' },
      { t: 'tip', tip: 'L’anglais académique <b>nuance</b> : il évite d’affirmer trop fort.', ex: [['The evidence *suggests that* retrieval improves accuracy.'], ['This *may* be due to the small sample.']], fr: 'Suggests, appears, may : la prudence est une marque de sérieux.' },
      { t: 'quiz', q: 'These findings ___ that the approach is reliable.', hint: 'Verbe nuancé (sembler indiquer)', opts: ['suggest', 'prove', 'say'], a: 'suggest', fr: 'Dernière question.' },
    ],
  },

  used_to: {
    yt: 'used to would be used to get used to explained',
    scenes: [
      { t: 'title', h: 'Used to, would, be used to', sub: 'Trois formes, trois sens', fr: 'Ces formes se ressemblent mais ne disent pas la même chose : une habitude terminée, un souvenir répété, ou le fait d’être habitué.' },
      { t: 'timeline', events: [{ kind: 'habit', from: -0.95, to: -0.35, tl: 'I *used to* live in Charleroi.', fr: 'Une situation passée qui n’est plus vraie aujourd’hui.' }], fr: 'Used to décrit le passé par contraste avec le présent.' },
      { t: 'quiz', q: 'I ___ have long hair, believe it or not.', hint: 'État passé terminé', opts: ['used to', 'would', 'am used to'], a: 'used to', expl: 'Would ne marche pas pour un état.', fr: 'À toi.' },
      { t: 'vs', a: { h: 'USED TO + VERBE', sub: 'habitude passée', ex: [['I *used to work* late.', 'Avant, je travaillais tard.']] }, b: { h: 'BE USED TO + -ING', sub: 'être habitué', ex: [['I’m *used to working* late.', 'J’ai l’habitude de travailler tard.']] }, fr: 'Presque les mêmes mots, deux sens différents : l’un parle du passé, l’autre du présent.' },
      { t: 'tip', tip: '<b>Get used to</b> = s’habituer, c’est un processus. Toujours suivi de <b>-ing</b> ou d’un nom.', ex: [['I’m *getting used to* the Spanish timetable.', 'Je m’habitue aux horaires espagnols.']], fr: 'Très utile pour parler d’un Erasmus.' },
      { t: 'quiz', q: 'After three months, I’m used to ___ dinner at ten.', hint: 'have, après be used to', opts: ['having', 'have', 'had'], a: 'having', expl: 'Be used to est suivi de -ing.', fr: 'Dernière question.' },
    ],
  },

  cleft: {
    yt: 'cleft sentences what it is emphasis English',
    scenes: [
      { t: 'title', h: 'Mettre en relief', sub: 'What we need is…', fr: 'Pour insister à l’oral comme à l’écrit, l’anglais réorganise la phrase. C’est l’équivalent de « ce que…, c’est ».' },
      { t: 'move', from: 'We need more data.', to: '*What* we need *is* more data.', note: 'What + proposition, puis is, puis l’élément mis en valeur.', fr: 'L’information importante arrive à la fin.' },
      { t: 'quiz', q: '___ surprised me was the cost.', hint: 'Mise en relief : « ce qui »', opts: ['What', 'That', 'It'], a: 'What', expl: 'What surprised me was… : ce qui m’a surpris, c’est…', fr: 'À toi.' },
      { t: 'move', from: 'My supervisor suggested RAG.', to: '*It was* my supervisor *who* suggested RAG.', note: 'It was… who pour une personne, it was… that pour le reste.', fr: 'L’équivalent exact de « c’est mon encadrant qui… ».' },
      { t: 'ex', h: 'À l’oral', ex: [['*The thing is*, we don’t have the data.', 'le problème, c’est que'], ['*What I mean is*, the scope is too wide.', 'ce que je veux dire, c’est que'], ['*All* I need *is* one more week.', 'il me faut seulement']], fr: 'Ces débuts de phrase te donnent aussi le temps de réfléchir.' },
      { t: 'quiz', q: 'The reason we chose Mistral is ___ it runs on-premise.', hint: 'Conjonction après « the reason… is »', opts: ['that', 'because of', 'why'], a: 'that', expl: 'The reason… is that : la forme la plus soignée.', fr: 'Dernière question.' },
    ],
  },

  linking: {
    yt: 'linking words although despite however whereas',
    scenes: [
      { t: 'title', h: 'Les connecteurs logiques', sub: 'although, despite, however, whereas', fr: 'Les connecteurs structurent un raisonnement. Le piège : certains veulent une phrase complète, d’autres un simple nom.' },
      { t: 'vs', a: { h: 'ALTHOUGH', sub: '+ sujet et verbe', ex: [['*Although* it was raining, we went out.', 'Même s’il pleuvait, on est sortis.']] }, b: { h: 'DESPITE', sub: '+ nom ou -ing', ex: [['*Despite* the rain, we went out.', 'Malgré la pluie, on est sortis.']] }, fr: 'Même sens, construction différente.' },
      { t: 'quiz', q: '___ the high cost, the bank adopted the system.', hint: 'Opposition + nom', opts: ['Despite', 'Although', 'However'], a: 'Despite', expl: 'The high cost est un nom : despite.', fr: 'À toi.' },
      { t: 'ex', h: 'Cause, conséquence, but', ex: [['The project was delayed *due to* staff shortages.', 'cause + nom'], ['The data was biased. *As a result*, the model failed.', 'conséquence'], ['We anonymised the data *so as to* comply with the GDPR.', 'but + verbe']], fr: 'Ces trois connecteurs donnent un ton professionnel.' },
      { t: 'tip', tip: '<b>However</b> ne relie pas deux propositions avec une simple virgule. Il ouvre une nouvelle phrase et il est suivi d’une virgule.', ex: [['The model is accurate. *However*, it is slow.']], fr: 'Erreur fréquente à l’écrit : « it is accurate, however it is slow ».' },
      { t: 'quiz', q: 'Retail banks serve individuals, ___ investment banks serve corporations.', hint: 'Comparer deux faits opposés', opts: ['whereas', 'despite', 'so that'], a: 'whereas', expl: 'Whereas oppose deux faits : alors que.', fr: 'Dernière question.' },
    ],
  },
};
