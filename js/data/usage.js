// Usage des mots : un exemple en contexte et un conseil d'emploi, pour les mots où la construction compte.
// Format d'une ligne : "mot exact de vocab.js | phrase d'exemple | traduction | conseil (facultatif)".
// Dans la phrase, le mot travaillé est entre *astérisques*, dans la forme exacte de la phrase :
// c'est ce passage que l'exercice « Phrases à compléter » efface. Sans astérisques, la phrase sert d'exemple seulement.
// Pour les autres mots, la fiche se complète avec l'IA et reste ensuite enregistrée.
(function (global) {
  const USAGE = {};
  const add = (theme, block) => {
    for (const line of block.split('\n')) {
      if (!line.trim()) continue;
      const [tl, ex, fr, note] = line.split('|').map(s => (s || '').trim());
      USAGE[theme + ':' + tl] = { ex, fr, note: note || '' };
    }
  };

  add('meetings', `
Could you elaborate on that? | That’s interesting. *Could you elaborate on that?* | C’est intéressant. Pouvez-vous développer ? | « Elaborate on » : la préposition « on » est indispensable. Plus simple : « Could you say more about that? ».
Just to clarify, … | *Just to clarify*, the deadline is Friday, not Monday? | Juste pour clarifier, l’échéance est vendredi, pas lundi ? | Sert à vérifier sans contredire. Très naturel en réunion.
I see where you’re coming from. | *I see where you’re coming from*, but the data says otherwise. | Je comprends ton point de vue, mais les données disent autre chose. | Reconnaître le point de vue de l’autre avant d’exprimer un désaccord : très britannique.
Let’s circle back to that. | Good question. *Let’s circle back to that* at the end. | Bonne question. Revenons-y à la fin. | Jargon de bureau, courant en entreprise. Plus neutre : « Let’s come back to that later ».
I’d like to follow up on … | *I’d like to follow up on* last week’s action points. | J’aimerais revenir sur les actions décidées la semaine dernière.
I’m not sure I follow. | Sorry, *I’m not sure I follow*. Could you give an example? | Pardon, je ne suis pas sûr de suivre. Pourrais-tu donner un exemple ? | Façon polie de dire qu’on est perdu, sans accuser l’autre d’être confus.
I’ll get back to you on that. | I don’t have the figures here, *I’ll get back to you on that*. | Je n’ai pas les chiffres ici, je reviens vers vous là-dessus. | La réponse idéale quand on ne sait pas : honnête et professionnelle.
on the same page | Before we start coding, let’s make sure we’re all *on the same page*. | Avant de coder, assurons-nous que nous sommes tous d’accord. | Avec « be » : « we’re on the same page ».
Off the top of my head, … | *Off the top of my head*, I’d say about 20% of the loans. | De tête, je dirais environ 20 % des prêts. | Prévient que le chiffre n’est pas vérifié.
`);

  add('phrasal', `
to carry out | We *carried out* the tests on the bank’s own servers. | Nous avons mené les tests sur les serveurs de la banque. | Avec « research », « tests », « an analysis », « a survey ». Plus formel : « conduct ».
to come up with | My supervisor *came up with* a better evaluation method. | Mon encadrant a trouvé une meilleure méthode d’évaluation. | Toujours avec ses deux particules : « come up with an idea, a solution ».
to figure out | I still haven’t *figured out* why the model fails on long documents. | Je n’ai toujours pas compris pourquoi le modèle échoue sur les longs documents. | Courant à l’oral. À l’écrit : « determine », « work out ».
to point out | The reviewer *pointed out* a flaw in the methodology. | Le relecteur a souligné une faille dans la méthodologie. | « Point out that » + phrase : faire remarquer que.
to set up | We *set up* a secure environment for the pilot. | Nous avons mis en place un environnement sécurisé pour le pilote. | En un mot, « setup » est le nom : « the setup ».
to roll out | The bank will *roll out* the tool to all branches next year. | La banque déploiera l’outil dans toutes les agences l’année prochaine. | Déploiement progressif. Le nom : « a rollout ».
to look into | I’ll *look into* the latency issue this afternoon. | Je me pencherai sur le problème de latence cet après-midi. | Promesse d’examiner, très fréquente en réunion.
to rule out | We can’t *rule out* a data leak at this stage. | Nous ne pouvons pas exclure une fuite de données à ce stade.
to back up | Can you *back up* that claim with data? | Peux-tu étayer cette affirmation avec des données ? | Deux sens : étayer (un argument) et sauvegarder (des fichiers). Le nom : « a backup ».
to break down | Let me *break down* the costs by department. | Je détaille les coûts par département. | Décomposer. Sans complément, « break down » veut dire tomber en panne.
to bring up | She *brought up* the question of data ownership. | Elle a soulevé la question de la propriété des données.
to deal with | Who *deals with* client complaints? | Qui s’occupe des réclamations des clients ? | Toujours avec « with ». Plus formel : « handle », « address ».
to run into (a problem) | We *ran into* a problem with the embeddings. | Nous nous sommes heurtés à un problème avec les embeddings.
to sort out | Don’t worry, IT will *sort out* your access today. | Ne t’inquiète pas, l’informatique réglera ton accès aujourd’hui. | Britannique et courant. Plus formel : « resolve ».
to turn down | He *turned down* the offer from the investment bank. | Il a refusé l’offre de la banque d’investissement. | Pour une offre, une invitation. Plus formel : « decline ».
to narrow down | We *narrowed down* the options to two open-source models. | Nous avons réduit les options à deux modèles open source. | « Narrow down to » : réduire à.
to account for | Mortgages *account for* 40% of the bank’s loans. | Les prêts immobiliers représentent 40 % des prêts de la banque. | Deux sens : représenter une part, et expliquer (« that accounts for the delay »).
to fall behind | I *fell behind* with my literature review. | J’ai pris du retard dans mon état de l’art. | « Fall behind with » ou « on » une tâche.
to wrap up | Let’s *wrap up* the meeting with the next steps. | Concluons la réunion avec les prochaines étapes. | Courant et professionnel pour conclure.
to sign off on | The risk committee must *sign off on* the model first. | Le comité des risques doit d’abord valider le modèle.
to hand in | I have to *hand in* my thesis by the end of June. | Je dois rendre mon mémoire d’ici fin juin. | Plus formel : « submit ».
to stand out | Your experience with RAG really *stands out*. | Ton expérience avec le RAG se démarque vraiment. | « Stand out from the crowd » : sortir du lot.
to look forward to (doing) | I *look forward to* working with your team. | Je me réjouis de travailler avec votre équipe. | « To » est une préposition : verbe en -ing, jamais « to work ».
`);

  add('idioms', `
the bottom line | *The bottom line* is that the model must stay on-premise. | L’essentiel, c’est que le modèle doit rester sur site.
a ballpark figure | Can you give me *a ballpark figure* for the cost? | Peux-tu me donner un ordre de grandeur du coût ?
a steep learning curve | Moving to Barcelona was *a steep learning curve*. | Le départ à Barcelone m’a obligé à apprendre énormément, très vite. | Faux ami logique : « steep » (raide) veut dire qu’on apprend beaucoup, vite, pas que c’est mauvais.
back to square one | The client rejected the design, so we’re *back to square one*. | Le client a refusé la conception, donc retour à la case départ.
low-hanging fruit | Let’s start with the *low-hanging fruit*: the duplicated data. | Commençons par les gains faciles : les données en double.
to hit the ground running | I want to *hit the ground running* when I start in September. | Je veux être opérationnel tout de suite quand je commencerai en septembre.
in a nutshell | *In a nutshell*, RAG lets the model answer with the bank’s own documents. | En bref, le RAG permet au modèle de répondre avec les documents de la banque.
to keep an eye on | We need to *keep an eye on* the error rate. | Il faut surveiller le taux d’erreur.
to get the hang of | I’m finally *getting the hang of* British humour. | Je commence enfin à piger l’humour britannique. | Suivi d’un nom ou d’un -ing.
a red flag | Missing logs are *a red flag* for the auditors. | Des journaux manquants sont un signal d’alarme pour les auditeurs.
`);

  add('collocations', `
to make a decision | The board will *make a decision* next week. | Le conseil prendra une décision la semaine prochaine. | « Make », pas « take », dans l’usage le plus courant (« take a decision » existe en anglais britannique).
to conduct research | I *conducted research* on sovereign RAG during my internship. | J’ai mené des recherches sur le RAG souverain pendant mon stage. | « Research » est indénombrable : jamais « researches ».
to raise a concern | The compliance team *raised a concern* about data storage. | L’équipe conformité a exprimé une inquiétude sur le stockage des données.
to address an issue | We *addressed the issue* in the second version. | Nous avons traité le problème dans la deuxième version. | « Address » est transitif : pas de « to » après.
to meet a deadline | We worked all weekend to *meet the deadline*. | Nous avons travaillé tout le week-end pour respecter l’échéance. | Le contraire : « miss a deadline ».
to draw a conclusion | It’s too early to *draw a conclusion*. | Il est trop tôt pour tirer une conclusion.
to pose a risk | Outdated models *pose a risk* to the bank. | Les modèles obsolètes représentent un risque pour la banque. | « Pose a risk to » quelqu’un ou quelque chose.
to take into account | We *took into account* the cost of the GPUs. | Nous avons pris en compte le coût des GPU. | Avec un complément long, il se place après : « take into account the cost ».
to bear in mind | *Bear in mind* that the data is anonymised. | Garde à l’esprit que les données sont anonymisées.
to play a key role | Retrieval *plays a key role* in the quality of the answers. | La recherche documentaire joue un rôle clé dans la qualité des réponses. | « Play a key role in » + nom ou -ing.
a sharp increase | There was *a sharp increase* in fraud attempts. | Il y a eu une forte hausse des tentatives de fraude. | « A sharp increase in » : la préposition est « in ».
to make progress | I’ve *made* good *progress* this week. | J’ai bien avancé cette semaine. | « Progress » est indénombrable : « make progress », jamais « a progress ».
to give a presentation | I’m *giving a presentation* to the risk team on Monday. | Je fais une présentation à l’équipe risques lundi. | « Give » ou « deliver », pas « make », dans un contexte soigné.
`);

  add('formal', `
nevertheless | The results are promising. *Nevertheless*, more tests are needed. | Les résultats sont prometteurs. Néanmoins, d’autres tests sont nécessaires.
furthermore | *Furthermore*, the system never sends data outside the bank. | De plus, le système n’envoie jamais de données hors de la banque.
whereas | Retail banks serve individuals, *whereas* investment banks advise companies. | Les banques de détail servent les particuliers, alors que les banques d’investissement conseillent les entreprises.
albeit | The model improved, *albeit* slowly. | Le modèle s’est amélioré, quoique lentement. | Suivi d’un adjectif, d’un adverbe ou d’un nom, pas d’une phrase complète.
hence | The data is sensitive, *hence* the on-premise deployment. | Les données sont sensibles, d’où le déploiement sur site. | Souvent suivi d’un simple nom : « hence the delay ».
thereby | The bank automated the checks, *thereby* reducing costs. | La banque a automatisé les contrôles, réduisant ainsi les coûts. | Suivi d’un verbe en -ing.
in light of | *In light of* these results, we recommend a second pilot. | À la lumière de ces résultats, nous recommandons un second pilote.
with regard to | *With regard to* privacy, all data stays in Belgium. | En ce qui concerne la confidentialité, toutes les données restent en Belgique. | « Regard » au singulier dans cette locution.
to some extent | *To some extent*, the model replaces manual checks. | Dans une certaine mesure, le modèle remplace les contrôles manuels.
arguably | This is *arguably* the most important chapter. | C’est sans doute le chapitre le plus important. | Nuance une affirmation qu’on peut défendre.
it is worth noting that | *It is worth noting that* the test set was small. | Il convient de noter que le jeu de test était petit.
consequently | The server crashed; *consequently*, the demo was postponed. | Le serveur a planté ; en conséquence, la démo a été reportée.
to mitigate | Encryption helps *mitigate* the risk of a leak. | Le chiffrement aide à atténuer le risque de fuite. | Avec « risk », « impact », « effects ».
to leverage | We *leverage* the bank’s internal documents to answer questions. | Nous tirons parti des documents internes de la banque pour répondre aux questions. | Très fréquent en entreprise ; plus neutre : « use ».
to entail | The project *entails* a full audit of the data. | Le projet implique un audit complet des données. | Suivi d’un nom ou d’un -ing, jamais « to ».
to outline | In this chapter, I *outline* the methodology. | Dans ce chapitre, j’expose la méthodologie dans ses grandes lignes.
I would be grateful if you could … | *I would be grateful if you could* send me the dataset. | Je vous serais reconnaissant de m’envoyer le jeu de données. | Suivi de la base verbale. Formule polie classique.
`);

  add('hedging', `
I’d argue that … | *I’d argue that* data quality matters more than model size. | Je dirais que la qualité des données compte plus que la taille du modèle.
The evidence suggests that … | *The evidence suggests that* smaller models are enough. | Les données suggèrent que des modèles plus petits suffisent. | Plus prudent que « shows », idéal dans un mémoire.
That may be true, but … | *That may be true, but* the cost is still too high. | C’est peut-être vrai, mais le coût reste trop élevé.
I beg to differ. | With respect, *I beg to differ*. | Avec tout mon respect, je ne suis pas d’accord. | Poli mais ferme, un peu soutenu.
`);

  add('falsefriends', `
actually | *Actually*, the model runs on a single GPU. | En fait, le modèle tourne sur un seul GPU. | « Actually » = en fait. « Actuellement » se dit « currently ».
currently | I’m *currently* writing my thesis in Barcelona. | J’écris actuellement mon mémoire à Barcelone.
eventually | *Eventually*, we chose an open-source model. | Finalement, nous avons choisi un modèle open source. | « Eventually » = finalement, au bout du compte. « Éventuellement » se dit « possibly ».
sensible | Moving the data in-house was a *sensible* decision. | Garder les données en interne était une décision raisonnable. | « Sensible » = raisonnable. « Sensible » (fragile, délicat) se dit « sensitive ».
sensitive | Client records are highly *sensitive* data. | Les dossiers clients sont des données très sensibles.
to attend | I *attended* a conference on AI in finance. | J’ai assisté à une conférence sur l’IA en finance. | Transitif : « attend a meeting », sans « to ».
to realise | I *realised* the file was wrong. | Je me suis rendu compte que le fichier était faux. | Réaliser un projet : « carry out ».
training | I did a *training* course in data protection. | J’ai suivi une formation en protection des données.
lecture | The *lecture* on risk management starts at nine. | Le cours magistral sur la gestion des risques commence à neuf heures.
delay | Sorry for the *delay* in replying. | Désolé pour le retard de ma réponse. | « Delay » = retard. Le délai (date limite) : « deadline ».
deadline | The *deadline* for the first draft is 15 March. | La date limite du premier jet est le 15 mars.
to resume | We’ll *resume* the meeting after lunch. | Nous reprendrons la réunion après le déjeuner. | « Résumer » se dit « summarise ».
`);

  add('emails', `
I am writing to enquire about | *I am writing to enquire about* the internship in your risk team. | Je vous écris pour me renseigner sur le stage dans votre équipe risques. | « Enquire about » est britannique ; en américain, « inquire about ».
Further to our conversation | *Further to our conversation*, please find the slides attached. | Suite à notre conversation, veuillez trouver les diapositives ci-jointes.
Could you please confirm | *Could you please confirm* the time of the meeting? | Pourriez-vous confirmer l’heure de la réunion ?
at your earliest convenience | Please send the signed form *at your earliest convenience*. | Merci d’envoyer le formulaire signé dès que possible. | Poli et sans pression ; « ASAP » est trop sec dans un courriel formel.
to follow up on | I’m writing to *follow up on* my application. | Je vous écris pour relancer ma candidature.
a gentle reminder | Just *a gentle reminder* that the report is due tomorrow. | Juste un petit rappel : le rapport est attendu demain.
to reschedule | Would it be possible to *reschedule* our call to Thursday? | Serait-il possible de déplacer notre appel à jeudi ?
to keep someone in the loop | Please *keep me in the loop* on the decision. | Merci de me tenir informé de la décision. | Le pronom se place au milieu : « keep me in the loop ».
Yours sincerely | Thank you for your time. *Yours sincerely* | Merci pour votre temps. Veuillez agréer mes salutations distinguées. | « Yours sincerely » quand tu connais le nom du destinataire ; « Yours faithfully » après « Dear Sir or Madam ».
`);

  add('career', `
internship | I did a six-month *internship* in a research lab. | J’ai fait un stage de six mois dans un laboratoire de recherche.
to apply for a position | I’d like to *apply for the position* of junior data scientist. | Je souhaite postuler au poste de data scientist junior. | « Apply for » un poste ; « apply to » une entreprise.
I’m a quick learner. | *I’m a quick learner*: I learned Spanish in a few months. | J’apprends vite : j’ai appris l’espagnol en quelques mois. | Plus convaincant avec une preuve concrète juste après.
notice period | My *notice period* is one month. | Mon préavis est d’un mois.
`);

  global.USAGE = USAGE;
})(typeof window !== 'undefined' ? window : globalThis);
