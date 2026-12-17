const translations = {
  fr: {
    brandLine: "Ensemble, veillons", listen: "Écouter", pilot: "Unis pour notre quartier",
    welcome: "La sécurité commence<br>près de chez nous.", intro: "Un lieu simple pour partager un danger, découvrir les bons gestes et veiller les uns sur les autres.",
    reportDanger: "Signaler un danger", seeNeighborhood: "Voir mon quartier", together: "Prendre soin les uns des autres",
    emergencyTitle: "Danger immédiat ?", emergencyText: "N’attendez pas une réponse dans l’application. Appelez directement les secours.", numberNote: "Numéros indicatifs : disponibilité et couverture à confirmer auprès des autorités.",
    community: "La communauté", neighborhoodTitle: "Veillons sur notre quartier", neighborhoodIntro: "Des repères utiles, des gestes qui protègent, un même esprit d’entraide.",
    localityTitle: "Ma localité", localityIntro: "Choisissez votre zone du plus grand au plus précis.",
    territoryNote: "Les régions et départements sont proposés; les communes et quartiers/villages sont à saisir.",
    region: "Région", department: "Département", commune: "Commune / ville", locality: "Quartier / village",
    allRegions: "Toutes les régions", chooseRegion: "Choisir une région", chooseDepartment: "Choisir un département",
    chooseRegionFirst: "Choisir la région d’abord", communePlaceholder: "Saisir une commune", localityPlaceholder: "Saisir un quartier ou village",
    mapKicker: "Autour de vous", mapTitle: "Carte de ma position", locateMe: "Me localiser",
    mapPrivacy: "La position n’est demandée qu’après votre clic. OpenStreetMap reçoit vos coordonnées pour charger la carte; Rewmi ne les enregistre pas.",
    mapLoading: "Recherche de votre position…", mapCredit: "Carte © OpenStreetMap", openMap: "Ouvrir en grand",
    mapFound: "Position trouvée", mapPermissionDenied: "Autorisation de localisation refusée. Vous pouvez choisir votre localité manuellement.",
    mapUnavailable: "Position introuvable. Vérifiez le GPS et réessayez, ou choisissez votre localité manuellement.",
    mapTimeout: "La recherche a pris trop de temps. Réessayez ou choisissez votre localité manuellement.",
    mapUnsupported: "La géolocalisation n’est pas disponible dans ce navigateur.",
    navHome: "Accueil", navMap: "Carte", navReport: "Alerter", navTips: "Conseils",
    demoMode: "Exemples — pas d'alertes réelles", selectCity: "Ma localité", sampleNotice: "Les cartes ci-dessous sont fictives.",
    localInfo: "Infos locales", latestUpdates: "À savoir", learnTogether: "On apprend ensemble", safetyTips: "Les bons gestes", campaignNote: "Des gestes simples, à partager en famille.",
    takeAction: "Agir ensemble", reportTitle: "Un danger ?<br>Envoie une alerte.", reportIntro: "Tu peux écrire, prendre une photo ou enregistrer un message. L’alerte est gardée sur cet ordinateur.",
    localPrivacy: "Ton signalement reste sur cet ordinateur (base non chiffrée) et n’est pas publié.", whatHappened: "Que se passe-t-il ?", shortTitle: "En quelques mots",
    mediaTitle: "Envoie vite, sans écrire", mediaIntro: "Choisis une photo, un message vocal ou une courte vidéo.", quick: "Rapide",
    photo: "Photo", photoHint: "Prendre ou choisir", audio: "Message vocal", audioHint: "Enregistrer · 60 s max",
    video: "Vidéo", videoHint: "Filmer · 30 s max", choosePhoto: "Choisir une photo", chooseAudio: "Choisir un audio",
    chooseVideo: "Choisir une vidéo", mediaPrivacy: "Médias stockés localement, sans chiffrement. Aucun média n’est partagé avec Copilot sans votre accord.",
    addDetails: "Ajouter quelques précisions (facultatif)", savedTitle: "Alerte enregistrée",
    savedText: "Elle reste sur cet ordinateur. Les secours ne sont pas prévenus.",
    copilotTitle: "Copilot vous accompagne", copilotIntro: "Demandez de l’aide pour clarifier l’alerte ou réfléchir aux prochaines étapes.",
    copilotDisclosure: "Copilot reçoit votre résumé seulement si vous l’autorisez. L’envoi des médias demande un accord séparé.",
    shareSummary: "J’autorise l’envoi du résumé de l’alerte à Copilot.", shareMedia: "J’autorise aussi l’envoi des photos, audios ou vidéos à Copilot.",
    questionLabel: "Votre question à Copilot", copilotPlaceholder: "Ex. : Aide-moi à résumer cette alerte.",
    askCopilot: "Demander à Copilot", copilotConsentError: "Cochez l’accord avant de contacter Copilot.",
    copilotError: "Copilot est indisponible. Votre alerte reste enregistrée.", copilotUnavailable: "Installez les dépendances Rewmi pour activer Copilot.",
    copilotWorking: "Copilot prépare une réponse…", copilotAnswer: "Réponse de Copilot", speakAnswer: "Lire la réponse",
    recorderTitle: "Enregistrement", recordingReady: "Prêt quand vous l’êtes.", stopRecording: "Terminer",
    cancelRecording: "Annuler", recordingAudio: "Enregistrement audio…", recordingVideo: "Enregistrement vidéo…",
    recordingFailed: "Impossible d’accéder au micro ou à la caméra. Vérifiez l’autorisation du navigateur ou choisissez un fichier.",
    noMediaOrText: "Ajoutez une courte description ou choisissez une photo, un audio ou une vidéo.",
    fileTooLarge: "Fichier trop volumineux. Maximum : photo 8 Mo, audio 8 Mo, vidéo 24 Mo.",
    mediaTypeError: "Ce format de fichier n’est pas pris en charge.", removeMedia: "Retirer ce média",
    uploadWorking: "Enregistrement de l’alerte…", recordingLimit: "Durée maximale atteinte.",
    titlePlaceholder: "Ex. : Eau sur la route", details: "Un peu plus de détails", detailsPlaceholder: "Décris le danger, sans donner de nom.",
    city: "Ville / commune", area: "Quartier ou lieu public", areaPlaceholder: "Ex. : près du marché",
    safetyRule: "Je ne partage aucun nom, numéro, photo ou information personnelle. J’appelle les secours si quelqu’un est en danger maintenant.",
    sendReport: "Envoyer le signalement", footerNote: "Une communauté plus attentive commence par un geste simple.", safetyInfo: "Sécurité & confidentialité",
    cities: "Toutes les villes", choose: "Choisir", categoryNames: ["Route", "Inondation", "Incendie", "Santé", "Sécurité", "Autre"],
    categoryIcons: ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"], pending: "Exemple fictif", noAlerts: "Pas d’information locale pour cette ville. Tu peux être le premier à partager un signalement.",
    reportSuccess: "Signalement enregistré sur cet ordinateur. Il n'est pas publié et les secours ne le reçoivent pas.",
    reportError: "Envoi impossible. Vérifie ta connexion locale et réessaie.", listenMessage: "Rewmi vous aide à rester informé, à apprendre les bons gestes et à signaler un danger. En cas d'urgence, appelez directement les secours.",
    police: "Police", fire: "Pompiers", samu: "SAMU", reportTitleInputLabel: "Titre du danger", otherCity: "Autre commune",
  },
  en: {
    brandLine: "Together, looking out", listen: "Listen", pilot: "Looking out for our neighbourhood",
    welcome: "Safety begins<br>close to home.", intro: "A simple place to share a danger, learn safety tips and look out for one another.",
    reportDanger: "Report a danger", seeNeighborhood: "See my area", together: "Looking after one another",
    emergencyTitle: "Immediate danger?", emergencyText: "Do not wait for a reply in the app. Call emergency services directly.", numberNote: "Indicative numbers: confirm local availability and coverage with authorities.",
    community: "Our community", neighborhoodTitle: "Looking out for our neighbourhood", neighborhoodIntro: "Useful local information and simple ways to help keep one another safe.",
    localityTitle: "My locality", localityIntro: "Choose your area from broad to specific.",
    territoryNote: "Regions and departments are listed; type in your commune and neighbourhood/village.",
    region: "Region", department: "Department", commune: "Commune / town", locality: "Neighbourhood / village",
    allRegions: "All regions", chooseRegion: "Choose a region", chooseDepartment: "Choose a department",
    chooseRegionFirst: "Choose a region first", communePlaceholder: "Enter a commune", localityPlaceholder: "Enter a neighbourhood or village",
    mapKicker: "Around you", mapTitle: "Map of my location", locateMe: "Locate me",
    mapPrivacy: "Your location is requested only after you click. OpenStreetMap receives your coordinates to load the map; Rewmi does not store them.",
    mapLoading: "Finding your location…", mapCredit: "Map © OpenStreetMap", openMap: "Open full map",
    mapFound: "Location found", mapPermissionDenied: "Location permission denied. You can choose your locality manually.",
    mapUnavailable: "Location unavailable. Check GPS and try again, or choose your locality manually.",
    mapTimeout: "Location search timed out. Try again or choose your locality manually.",
    mapUnsupported: "Geolocation is not available in this browser.",
    navHome: "Home", navMap: "Map", navReport: "Alert", navTips: "Tips",
    demoMode: "Examples — no live alerts", selectCity: "My locality", sampleNotice: "The cards below are fictional.",
    localInfo: "Local information", latestUpdates: "Worth knowing", learnTogether: "Learning together", safetyTips: "Safety tips", campaignNote: "Simple tips to share with your family.",
    takeAction: "Take action together", reportTitle: "See danger?<br>Send an alert.", reportIntro: "Write, take a photo or record a message. The alert stays on this computer.",
    localPrivacy: "Your report stays on this computer (unencrypted database) and is not published.", whatHappened: "What happened?", shortTitle: "In a few words",
    mediaTitle: "Send it fast, no typing", mediaIntro: "Choose a photo, voice message or short video.", quick: "Quick",
    photo: "Photo", photoHint: "Take or choose", audio: "Voice message", audioHint: "Record · max 60 sec",
    video: "Video", videoHint: "Record · max 30 sec", choosePhoto: "Choose a photo", chooseAudio: "Choose audio",
    chooseVideo: "Choose video", mediaPrivacy: "Media is stored locally, unencrypted. Nothing is shared with Copilot without your permission.",
    addDetails: "Add details (optional)", savedTitle: "Alert saved",
    savedText: "It stays on this computer. Emergency services were not notified.",
    copilotTitle: "Copilot can help", copilotIntro: "Ask for help clarifying the alert or considering next steps.",
    copilotDisclosure: "Copilot receives the summary only if you allow it. Sharing media requires separate permission.",
    shareSummary: "I agree to send the alert summary to Copilot.", shareMedia: "I also agree to send photos, audio or video to Copilot.",
    questionLabel: "Your question for Copilot", copilotPlaceholder: "e.g. Help me summarize this alert.",
    askCopilot: "Ask Copilot", copilotConsentError: "Give permission before contacting Copilot.",
    copilotError: "Copilot is unavailable. Your alert is still saved.", copilotUnavailable: "Install Rewmi dependencies to enable Copilot.",
    copilotWorking: "Copilot is preparing a reply…", copilotAnswer: "Copilot reply", speakAnswer: "Read the reply",
    recorderTitle: "Recording", recordingReady: "Ready when you are.", stopRecording: "Finish recording",
    cancelRecording: "Cancel", recordingAudio: "Recording audio…", recordingVideo: "Recording video…",
    recordingFailed: "Cannot access the microphone or camera. Check browser permission or choose a file.",
    noMediaOrText: "Add a short description or choose a photo, audio or video.",
    fileTooLarge: "File is too large. Maximum: photo 8 MB, audio 8 MB, video 24 MB.",
    mediaTypeError: "This file format is not supported.", removeMedia: "Remove this media",
    uploadWorking: "Saving alert…", recordingLimit: "Maximum recording time reached.",
    titlePlaceholder: "e.g. Water on the road", details: "A little more detail", detailsPlaceholder: "Describe the danger without naming anyone.",
    city: "City / municipality", area: "Neighbourhood or public place", areaPlaceholder: "e.g. near the market",
    safetyRule: "I will not share any name, number, photo or personal information. I will call emergency services if someone is in danger now.",
    sendReport: "Send report", footerNote: "A more caring community begins with one simple action.", safetyInfo: "Safety & privacy",
    cities: "All cities", choose: "Choose", categoryNames: ["Road", "Flood", "Fire", "Health", "Safety", "Other"],
    categoryIcons: ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"], pending: "Fictional example", noAlerts: "No local information for this city yet. You can be the first to share a report.",
    reportSuccess: "Report saved on this computer. It is not published and emergency services will not receive it.",
    reportError: "Could not send. Check your local connection and try again.", listenMessage: "Rewmi helps you stay informed, learn safety tips and report a danger. In an emergency, call emergency services directly.",
    police: "Police", fire: "Fire", samu: "Ambulance", reportTitleInputLabel: "Danger title", otherCity: "Other municipality",
  },
  wo: {
    brandLine: "Bokk, xoolante", listen: "Déglu", pilot: "Bokk ngir sunu dëkk",
    welcome: "Kaaraange dafa tambalee<br>ci sunu wetu.", intro: "Bérab bu yomb ngir wax ci njàqare, jàng jëf yu baax, te xoolante.",
    reportDanger: "Waxal njàqare", seeNeighborhood: "Xool sunu dëkk", together: "Nañu toppatoo sunu bopp",
    emergencyTitle: "Njàqare bu gaaw?", emergencyText: "Bul xaar tontu ci aplikasioŋ bi. Wooyal ndimbal yi.", numberNote: "Nimero yi ay misaal lañu: seetal ci kilifa yi.",
    community: "Sunu bokk", neighborhoodTitle: "Nañu xoolante ci sunu dëkk", neighborhoodIntro: "Xibaar yi am solo ak jëf yu yomb ngir aar sunu bopp.",
    demoMode: "Misaal yi — du xibaar dëgg", selectCity: "Dëkk bi", sampleNotice: "Kart yi ci suuf ay misaal lañu.",
    localInfo: "Xibaaru dëkk", latestUpdates: "Xibaar yi am solo", learnTogether: "Nañu jàngandoo", safetyTips: "Jëf yu baax", campaignNote: "Jëf yu yomb ngir wax ko ci sa njaboot.",
    takeAction: "Nañu liggéeyandoo", reportTitle: "Gis nga njàqare?<br>Wax ko.", reportIntro: "Tànnal li am, te wax li nga gis. Amul soxla compte.",
    localPrivacy: "Sa xibaar day des ci ordinatëër bii te du feeñ.", whatHappened: "Lan moo xew?", shortTitle: "Wax ko ci gàtt",
    titlePlaceholder: "Misaal: ndox ci yoon wi", details: "Yeneen leeral", detailsPlaceholder: "Wax li am te bul jox tur kenn.",
    city: "Dëkk / komun", area: "Kartye walla bérab bu ñépp xam", areaPlaceholder: "Misaal: wetu marse bi",
    safetyRule: "Duma joxe tur, nimero, nataal walla xibaaru bopp. Su kenn nekk ci njàqare léegi, dina woo ndimbal yi.",
    sendReport: "Yónnee xibaar bi", footerNote: "Dëkk bu xoolante dafa tambalee ci jëf ju yomb.", safetyInfo: "Kaaraange ak sutura",
    cities: "Dëkk yépp", choose: "Tànn", categoryNames: ["Yoon", "Ndox bu bari", "Safara", "Wér-gu-yaram", "Kaaraange", "Beneen"],
    categoryIcons: ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"], pending: "Misaal, du dëgg", noAlerts: "Amul xibaar ci dëkk bii léegi. Man nga yónnee xibaar bu njëkk bi.",
    reportSuccess: "Xibaar bi denc nañu ko ci ordinatëër bii. Du feeñ te fajkat yi jotuñu ko.",
    reportError: "Yónnee bi antuwul. Seetal jokkoo bi te jéemaat.", listenMessage: "Rewmi day dimbali la nga am xibaar, jàng jëf yu baax, te wax ci njàqare. Su njàqare amee, woo ndimbal yi.",
    police: "Polis", fire: "Sàppeur", samu: "SAMU", reportTitleInputLabel: "Tur njàqare bi", otherCity: "Beneen komun",
  },
  fuc: {
    brandLine: "Enɗam e reenag", listen: "Heɗo", pilot: "Nde’en reenat saare men",
    welcome: "Kisal fuɗɗotoo<br>e nder saare men.", intro: "Nokku laaɓɗo ngam hollude caɗeele, janngude ko haani waɗde, e reenag men.",
    reportDanger: "Hollu caɗeele", seeNeighborhood: "Yiy saare am", together: "Reenat men fof",
    emergencyTitle: "Caɗeele ɗoɗɗi?", emergencyText: "Taa sabbo jaabawol e aplikasioŋ oo. Noddu ballal ɗon e ɗon.", numberNote: "Limɗe ɗee ko misaal: ƴeewto e kilifaaji.",
    community: "Jamaa men", neighborhoodTitle: "Reenat saare men", neighborhoodIntro: "Kabaruuji nafɗi e golle laaɓɗe ngam reenag gooto goɗɗo.",
    demoMode: "Janngirɗe — alaa kabaruuji goonga", selectCity: "Diiwal am", sampleNotice: "Kartuuji ɗii fuu ko misaal.",
    localInfo: "Kabaruuji saare", latestUpdates: "Ko haani anndude", learnTogether: "Janngondiren", safetyTips: "Ko haani waɗde", campaignNote: "Ko haani waɗde, share e galle maa.",
    takeAction: "Gollondiren", reportTitle: "A yi'i caɗeele?<br>Hollu men.", reportIntro: "Suɓo caɗeele ɗee, tintin ko yi'iɗaa. A hatojii sosde konte.",
    localPrivacy: "Kabaru maa heddoto e ordinatëër oo, tee hoytaake.", whatHappii: "Hol ko waɗi?", shortTitle: "Ko seeɗa",
    titlePlaceholder: "Yeru: ndiyam e laawol", details: "Cifag mum seeɗa", detailsPlaceholder: "Cif caɗeele ɗee, taa wi'u innde neɗɗo.",
    city: "Diiwal / komuna", area: "Saare walla nokku jamaa", areaPlaceholder: "Yeru: ɓadii luumo",
    safetyRule: "Mi hollataa innde, limngal, nate walla kabaruuji keeriiɗi. So neɗɗo woni e caɗeele jooni, mi nodda ballal.",
    sendReport: "Neld kabaruuji", footerNote: "Jamaa reenotoo fuɗɗotoo e golle seeɗɗe.", safetyInfo: "Kisal e sutura",
    cities: "Diiwal fof", choose: "Suɓo", categoryNames: ["Laawol", "Ndiyam", "Jayngol", "Cellal", "Kisal", "Goɗɗum"],
    categoryIcons: ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"], pending: "Misaal, wonaa goonga", noAlerts: "Alaa kabaruuji nokku ngal. Aɗa waawi nellude kabaru arandeejo.",
    reportSuccess: "Kabaru maa denciraama e ordinatëër oo. Hoytaaka, tee ballal heɓaani ɗum.",
    reportError: "Neldude horiima. Ƴeewto jokkol maa, puɗɗito.", listenMessage: "Rewmi wallata maa heɓde kabaruuji, janngude ko haani waɗde, e hollude caɗeele. So caɗeele ɗiɗi, noddu ballal.",
    police: "Polis", fire: "Sappur", samu: "SAMU", reportTitleInputLabel: "Innde caɗeele", otherCity: "Komuna goɗɗo",
  },
  srr: {
    brandLine: "Nde’ak, naxal", listen: "Nde’", pilot: "Nde’ak o ndok o’ndok",
    welcome: "Kisal o’ndok<br>o ndok o’ndok.", intro: "O ne’ o laaɓ, noxal o caɗ, jàng o jëf o baax, nde’ak.",
    reportDanger: "Noxal o caɗ", seeNeighborhood: "Noxal o ndok", together: "Nde’ak o’ndok",
    emergencyTitle: "Caɗ o gaaw?", emergencyText: "Taa xaar o tontu ci aplikasioŋ. Wooyal ndimbal yi.", numberNote: "Nimero yi misaal lañu: seetal ci kilifa yi.",
    community: "O bokk", neighborhoodTitle: "Nde’ak ci sunu ndok", neighborhoodIntro: "Xibaar o solo, jëf o aar, ndimbal o’ndok.",
    demoMode: "Misaal — du xibaar o dëgg", selectCity: "Dëkk", sampleNotice: "Kart yi ay misaal lañu.",
    localInfo: "Xibaar o dëkk", latestUpdates: "Xibaar", learnTogether: "Jàngandoo", safetyTips: "Jëf o baax", campaignNote: "Jëf o yomb, wax ko ci sa kër.",
    takeAction: "Liggéeyandoo", reportTitle: "Gis caɗ?<br>Noxal.", reportIntro: "Tànn caɗ, wax li nga gis. Amul soxla compte.",
    localPrivacy: "Sa xibaar day des ci ordinatëër te du feeñ.", whatHappened: "Lan moo xew?", shortTitle: "Ci gàtt",
    titlePlaceholder: "Misaal: ndox ci yoon", details: "Yeneen leeral", detailsPlaceholder: "Wax caɗ te bul joxe tur.",
    city: "Dëkk / komun", area: "Kartye walla bérab bu ñépp xam", areaPlaceholder: "Misaal: wetu marse",
    safetyRule: "Duma joxe tur, nimero, nataal walla xibaaru bopp. Su kenn nekk ci caɗ léegi, woo ndimbal yi.",
    sendReport: "Yónnee xibaar", footerNote: "Dëkk bu xoolante tambalee ci jëf ju yomb.", safetyInfo: "Kaaraange ak sutura",
    cities: "Dëkk yépp", choose: "Tànn", categoryNames: ["Yoon", "Ndox bu bari", "Safara", "Wér-gu-yaram", "Kaaraange", "Beneen"],
    categoryIcons: ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"], pending: "Misaal, du dëgg", noAlerts: "Amul xibaar ci dëkk bii. Man nga yónnee xibaar bu njëkk bi.",
    reportSuccess: "Xibaar denc nañu ko ci ordinatëër. Du feeñ te ndimbal yi jotuñu ko.",
    reportError: "Yónnee bi antuwul. Seetal jokkoo te jéemaat.", listenMessage: "Rewmi day dimbali nga am xibaar, jàng jëf yu baax, te wax ci caɗ. Su caɗ amee, woo ndimbal yi.",
    police: "Polis", fire: "Sàppeur", samu: "SAMU", reportTitleInputLabel: "Tur caɗ bi", otherCity: "Beneen komun",
  },
};

const categories = ["road", "flood", "fire", "health", "safety", "other"];
const categoryIcons = ["🚧", "🌧️", "🔥", "🩺", "🛟", "✳"];
const categoryLabels = {
  fr: ["Route", "Inondation", "Incendie", "Santé", "Sécurité", "Autre"],
  en: ["Road", "Flood", "Fire", "Health", "Safety", "Other"],
  wo: ["Yoon", "Ndox bu bari", "Safara", "Wér-gu-yaram", "Kaaraange", "Beneen"],
  fuc: ["Laawol", "Ndiyam", "Jayngol", "Cellal", "Kisal", "Goɗɗum"],
  srr: ["Yoon", "Ndox bu bari", "Safara", "Wér-gu-yaram", "Kaaraange", "Beneen"],
};
const translatedCampaigns = {
  en: [
    ["Rain", "When rain gets heavy", "Stay away from rising water. Never enter a flooded street, even on foot. Help children and anyone who needs support.", "Stay away from floodwater"],
    ["Fire", "If there is a fire", "Leave the building without collecting belongings. Do not go back inside. Call emergency services from a safe place.", "Get out and call for help"],
    ["Road", "Safer journeys", "Look both ways before crossing. Wear light-coloured clothing at night if possible. Avoid using your phone while crossing.", "Look before crossing"],
  ],
  wo: [
    ["Taw", "Su taw bi baree", "Sore ndox mu yokku. Bul dugg ci mbedd mi ndox def, doonte ci sa tànk. Dimbali xale yi ak ñi soxla ndimbal.", "Sore ndox mu yokku"],
    ["Safara", "Su safara amee", "Génn ci kër gi te bul jël sa alal. Bul dellusi. Woo ndimbal yi ci bérab bu wóor.", "Génn te woo ndimbal"],
    ["Yoon", "Kaaraange ci yoon", "Xool ci ñaari wet yi bala ngay jaar. Guddi, sol yére bu leer bu fekkee mën nga. Bul jëfandikoo telefon bi ci yoon.", "Xool bala ngay jaar"],
  ],
  fuc: [
    ["Ndiyam", "So ndiyam hewii", "Taa ɓadii ndiyam ɗam no ɓeydoo. Taa yah e laawol ndiyam hebi, haa e dow koyɗe. Wallu sukaaɓe e ɓe cokli walla.", "Taa ɓadii ndiyam"],
    ["Jayngol", "So jayngol wonii", "Yaltu e suudu, taa ƴettu jawdi maa. Taa ruttito e nder suudu. Noddu ballal e nokku hisɗo.", "Yaltu, noddu ballal"],
    ["Laawol", "Hisnude e laawol", "Ƴeewto bannuuji ɗiɗi hade maa yahde. So jemma, ɓornoo kolte ɓalɗe so aɗa waawi. Taa huutor telefon maa e laawol.", "Ƴeewto hade maa yahde"],
  ],
};
let state;
let locale = "fr";

function text(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function tr(key) {
  return translations[locale][key] ?? translations.fr[key] ?? key;
}

function replaceSelectOptions(select, placeholder, values, selectedValue) {
  const prompt = text("option", placeholder);
  prompt.value = "";
  const options = values.map((value) => {
    const option = text("option", value);
    option.value = value;
    return option;
  });
  select.replaceChildren(prompt, ...options);
  select.value = values.includes(selectedValue) ? selectedValue : "";
}

function updateTerritorySelects() {
  if (!state?.territories) return;
  const regions = Object.keys(state.territories);
  const controls = [
    { region: "localityRegion", department: "localityDepartment", all: true },
    { region: "reportRegion", department: "reportDepartment", all: false },
  ];
  controls.forEach(({ region, department, all }) => {
    const regionSelect = document.getElementById(region);
    const departmentSelect = document.getElementById(department);
    const selectedRegion = regionSelect.value;
    const selectedDepartment = departmentSelect.value;
    replaceSelectOptions(
      regionSelect,
      tr(all ? "allRegions" : "chooseRegion"),
      regions,
      selectedRegion,
    );
    const departments = state.territories[regionSelect.value] || [];
    replaceSelectOptions(
      departmentSelect,
      regionSelect.value ? tr("chooseDepartment") : tr("chooseRegionFirst"),
      departments,
      selectedDepartment,
    );
    departmentSelect.disabled = !regionSelect.value;
  });
}

function renderLocale(language) {
  locale = translations[language] ? language : "fr";
  document.documentElement.lang = locale;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[locale][element.dataset.i18n] ?? translations.fr[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = translations[locale][element.dataset.i18nPlaceholder] ?? translations.fr[element.dataset.i18nPlaceholder];
    if (value) element.placeholder = value;
  });
  updateTerritorySelects();
  renderCategories();
  renderCommunity();
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.replaceChildren();
  categories.forEach((category, index) => {
    const label = document.createElement("label");
    label.className = "category-option";
    label.setAttribute("role", "radio");
    label.setAttribute("aria-checked", String(index === 0));
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "category";
    input.value = category;
    input.required = true;
    input.checked = index === 0;
    input.addEventListener("change", () => {
      grid.querySelectorAll(".category-option").forEach((option) => option.setAttribute("aria-checked", String(option === label)));
    });
    label.append(input, text("span", categoryIcons[index]), text("span", (categoryLabels[locale] || categoryLabels.fr)[index]));
    label.children[1].className = "category-icon";
    grid.append(label);
  });
}

const mediaLimits = { photo: 8 * 1024 * 1024, audio: 8 * 1024 * 1024, video: 24 * 1024 * 1024 };
const mediaAccepts = {
  photo: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
  audio: ["audio/aac", "audio/mp3", "audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav", "audio/webm", "audio/x-wav", "audio/3gpp"],
  video: ["video/mp4", "video/webm", "video/quicktime", "video/3gpp"],
};
const mediaInputs = {
  photo: document.getElementById("photoInput"),
  audio: document.getElementById("audioInput"),
  video: document.getElementById("videoInput"),
};
const mediaFiles = new Map();
const mediaPreviewUrls = new Map();
let activeReportId = null;
let recorder = null;
let recorderStream = null;
let recordingChunks = [];
let recordingKind = null;
let recordingStarted = 0;
let recordingTimer = null;
let cancelCurrentRecording = false;

function mediaSize(files = mediaFiles) {
  return [...files.values()].reduce((total, item) => total + item.blob.size, 0);
}

function mediaLabel(kind) {
  return translations[locale][kind] || translations.fr[kind];
}

function mediaExtension(mimeType) {
  const subtype = mimeType.split("/")[1]?.split(";")[0] || "bin";
  return ({ jpeg: "jpg", "x-wav": "wav", "quicktime": "mov", "3gpp": "3gp" })[subtype] || subtype;
}

function renderMediaPreview() {
  const preview = document.getElementById("mediaPreview");
  preview.replaceChildren();
  for (const [kind, item] of mediaFiles) {
    const row = document.createElement("div");
    row.className = "media-file";
    if (kind === "photo") {
      const image = document.createElement("img");
      image.className = "media-thumbnail";
      image.src = mediaPreviewUrls.get(kind);
      image.alt = mediaLabel(kind);
      row.append(image);
    } else {
      const player = document.createElement(kind === "audio" ? "audio" : "video");
      player.className = "media-player";
      player.src = mediaPreviewUrls.get(kind);
      player.controls = true;
      player.preload = "metadata";
      if (kind === "video") player.playsInline = true;
      row.append(player);
    }
    const description = text("span", `${mediaLabel(kind)} · ${(item.blob.size / (1024 * 1024)).toFixed(1)} Mo`);
    const remove = text("button", "×");
    remove.type = "button";
    remove.className = "remove-media";
    remove.setAttribute("aria-label", translations[locale].removeMedia || translations.fr.removeMedia);
    remove.addEventListener("click", () => {
      mediaFiles.delete(kind);
      URL.revokeObjectURL(mediaPreviewUrls.get(kind));
      mediaPreviewUrls.delete(kind);
      renderMediaPreview();
    });
    row.append(description, remove);
    preview.append(row);
  }
  const shareMedia = document.getElementById("shareMedia");
  if (shareMedia) {
    shareMedia.disabled = mediaFiles.size === 0;
    if (shareMedia.disabled) shareMedia.checked = false;
  }
}

function setSelectedMedia(kind, blob) {
  const accepted = mediaAccepts[kind];
  if (!accepted.includes(blob.type.split(";", 1)[0].toLowerCase())) {
    showFormError(translations[locale].mediaTypeError);
    return false;
  }
  if (blob.size > mediaLimits[kind] || mediaSize() - (mediaFiles.get(kind)?.blob.size || 0) + blob.size > 40 * 1024 * 1024) {
    showFormError(translations[locale].fileTooLarge);
    return false;
  }
  mediaFiles.set(kind, { blob, name: `${kind}.${mediaExtension(blob.type)}` });
  if (mediaPreviewUrls.has(kind)) URL.revokeObjectURL(mediaPreviewUrls.get(kind));
  mediaPreviewUrls.set(kind, URL.createObjectURL(blob));
  showFormMessage("");
  renderMediaPreview();
  return true;
}

function showFormError(message) {
  const element = document.getElementById("formMessage");
  element.textContent = message;
  element.className = "form-message error";
}

function showFormMessage(message) {
  const element = document.getElementById("formMessage");
  element.textContent = message;
  element.className = "form-message";
}

function updateRecordingClock() {
  const elapsed = Math.floor((Date.now() - recordingStarted) / 1000);
  const maximum = recordingKind === "audio" ? 60 : 30;
  document.getElementById("recorderStatus").textContent =
    `${recordingKind === "audio" ? translations[locale].recordingAudio : translations[locale].recordingVideo} ${elapsed}/${maximum}s`;
  if (elapsed >= maximum && recorder?.state === "recording") {
    document.getElementById("recorderStatus").textContent = translations[locale].recordingLimit;
    recorder.stop();
  }
}

function stopRecorderStream() {
  if (recordingTimer) clearInterval(recordingTimer);
  recordingTimer = null;
  recorderStream?.getTracks().forEach((track) => track.stop());
  recorderStream = null;
  document.getElementById("recorderPreview").srcObject = null;
}

function discardRecording() {
  cancelCurrentRecording = true;
  if (recorder?.state === "recording") recorder.stop();
  stopRecorderStream();
  recordingChunks = [];
  document.getElementById("recorderDialog").close();
}

async function beginRecording(kind) {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    showFormError(translations[locale].recordingFailed);
    mediaInputs[kind].click();
    return;
  }
  try {
    recordingKind = kind;
    cancelCurrentRecording = false;
    recorderStream = await navigator.mediaDevices.getUserMedia({
      audio: kind === "audio",
      video: kind === "video" ? { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } } : false,
    });
    const supportedTypes = kind === "audio"
      ? ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]
      : ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
    const mimeType = supportedTypes.find((type) => MediaRecorder.isTypeSupported(type));
    recorder = mimeType ? new MediaRecorder(recorderStream, { mimeType }) : new MediaRecorder(recorderStream);
    recordingChunks = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) recordingChunks.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(recordingChunks, { type: recorder.mimeType || recordingChunks[0]?.type || "" });
      if (!cancelCurrentRecording && blob.size) setSelectedMedia(kind, blob);
      recordingChunks = [];
      stopRecorderStream();
      if (document.getElementById("recorderDialog").open) document.getElementById("recorderDialog").close();
    };
    document.getElementById("recorderPreview").hidden = kind !== "video";
    document.getElementById("audioIndicator").hidden = kind !== "audio";
    document.getElementById("recorderPreview").srcObject = kind === "video" ? recorderStream : null;
    document.getElementById("recorderStatus").textContent =
      kind === "audio" ? translations[locale].recordingAudio : translations[locale].recordingVideo;
    document.getElementById("recorderDialog").showModal();
    recordingStarted = Date.now();
    recordingTimer = setInterval(updateRecordingClock, 1000);
    recorder.start();
  } catch {
    stopRecorderStream();
    showFormError(translations[locale].recordingFailed);
    mediaInputs[kind].click();
  }
}

Object.entries(mediaInputs).forEach(([kind, input]) => {
  input.addEventListener("change", () => {
    const [file] = input.files || [];
    input.value = "";
    if (file) setSelectedMedia(kind, file);
  });
  document.getElementById(`${kind}Button`).addEventListener("click", () => {
    if (kind === "photo") input.click();
    else beginRecording(kind);
  });
  document.getElementById(`${kind}Import`).addEventListener("click", () => input.click());
});
document.getElementById("stopRecording").addEventListener("click", () => {
  if (recorder?.state === "recording") recorder.stop();
});
document.getElementById("cancelRecording").addEventListener("click", discardRecording);
document.getElementById("recorderDialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  discardRecording();
});

function renderCommunity() {
  if (!state) return;
  const region = document.getElementById("localityRegion").value;
  const department = document.getElementById("localityDepartment").value;
  const commune = document.getElementById("localityCommune").value.trim().toLocaleLowerCase();
  const locality = document.getElementById("localityVillage").value.trim().toLocaleLowerCase();
  const reports = state.reports.filter((report) => (
    (!region || report.region === region)
    && (!department || report.department === department)
    && (!commune || (report.city || "").toLocaleLowerCase().includes(commune))
    && (!locality || (report.area || "").toLocaleLowerCase().includes(locality))
  ));
  const list = document.getElementById("alertList");
  list.replaceChildren();
  document.getElementById("alertCount").textContent = String(reports.length);
  if (!reports.length) {
    const empty = text("p", translations[locale].noAlerts);
    empty.className = "alert-empty";
    list.append(empty);
  }
  reports.forEach((report) => {
    const card = document.createElement("article");
    card.className = "alert-card";
    const meta = document.createElement("div");
    meta.className = "alert-meta";
    const chip = text("span", (translations[locale].categoryNames[categories.indexOf(report.category)] || translations[locale].categoryNames[5]));
    chip.className = "alert-chip";
    const status = text("span", translations[locale].pending);
    status.className = "alert-status";
    meta.append(chip, status);
    const title = text("h4", report.title);
    const description = text("p", report.description);
    const address = [...new Set([report.region, report.department, report.city, report.area].filter(Boolean))];
    const place = text("div", `⌖ ${address.join(" · ")}`);
    place.className = "alert-place";
    card.append(meta, title, description, place);
    list.append(card);
  });

  const campaigns = document.getElementById("campaignList");
  campaigns.replaceChildren();
  state.campaigns.forEach((campaign) => {
    const card = document.createElement("article");
    card.className = "campaign-card";
    const icon = text("span", campaign.icon);
    icon.className = "campaign-icon";
    icon.setAttribute("aria-hidden", "true");
    const copy = document.createElement("div");
    const translated = translatedCampaigns[locale]?.[state.campaigns.indexOf(campaign)];
    const category = text("div", translated?.[0] || campaign.category);
    category.className = "campaign-category";
    const title = text("h4", translated?.[1] || campaign.title);
    const body = text("p", translated?.[2] || campaign.body);
    const action = text("span", translated?.[3] || campaign.action);
    action.className = "campaign-action";
    copy.append(category, title, body, action);
    card.append(icon, copy);
    campaigns.append(card);
  });

  const emergency = document.getElementById("emergencyContacts");
  emergency.replaceChildren();
  state.emergency_contacts.forEach((contact, index) => {
    const label = [translations[locale].police, translations[locale].fire, translations[locale].samu][index];
    const link = document.createElement("a");
    link.className = "call-button";
    link.href = `tel:${contact.number}`;
    link.setAttribute("aria-label", `${label}, ${contact.number}`);
    const number = text("strong", contact.number);
    const name = text("small", label);
    link.append(number, name);
    emergency.append(link);
  });
}

function showMapError(error) {
  const message = {
    1: tr("mapPermissionDenied"),
    2: tr("mapUnavailable"),
    3: tr("mapTimeout"),
  }[error.code] || tr("mapUnavailable");
  document.getElementById("mapStatus").textContent = message;
}

function showMapForPosition(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  const span = 0.012;
  const bounds = [
    longitude - span,
    latitude - span,
    longitude + span,
    latitude + span,
  ].join(",");
  const params = new URLSearchParams({
    bbox: bounds,
    layer: "mapnik",
    marker: `${latitude},${longitude}`,
  });
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?${params}`;
  const frame = document.getElementById("mapFrame");
  const embed = document.getElementById("mapEmbed");
  const iframe = document.createElement("iframe");
  iframe.title = tr("mapTitle");
  iframe.src = mapUrl;
  iframe.loading = "eager";
  iframe.referrerPolicy = "no-referrer";
  iframe.allowFullscreen = true;
  iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
  embed.replaceChildren(iframe);
  document.getElementById("openMapLink").href =
    `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;
  frame.hidden = false;
  document.getElementById("mapStatus").textContent =
    `${tr("mapFound")}${position.coords.accuracy ? ` · ±${Math.round(position.coords.accuracy)} m` : ""}`;
}

function locateNeighborhood() {
  document.getElementById("neighborhood").scrollIntoView({ behavior: "smooth", block: "start" });
  const status = document.getElementById("mapStatus");
  const button = document.getElementById("locateMapButton");
  document.getElementById("mapFrame").hidden = true;
  document.getElementById("mapEmbed").replaceChildren();
  if (!navigator.geolocation) {
    status.textContent = tr("mapUnsupported");
    return;
  }
  button.disabled = true;
  status.textContent = tr("mapLoading");
  navigator.geolocation.getCurrentPosition(
    (position) => {
      showMapForPosition(position);
      button.disabled = false;
    },
    (error) => {
      showMapError(error);
      button.disabled = false;
    },
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 },
  );
}

async function loadApp() {
  try {
    const response = await fetch("/api/bootstrap");
    if (!response.ok) throw new Error("Chargement impossible.");
    state = await response.json();
    renderLocale(document.getElementById("language").value);
  } catch {
    document.getElementById("alertList").append(text("p", "Rewmi ne peut pas joindre son serveur local. Relance l’application."));
  }
}

document.getElementById("language").addEventListener("change", (event) => {
  localStorage.setItem("rewmi-language", event.target.value);
  renderLocale(event.target.value);
});
document.getElementById("localityRegion").addEventListener("change", () => {
  document.getElementById("localityDepartment").value = "";
  updateTerritorySelects();
  renderCommunity();
});
document.getElementById("localityDepartment").addEventListener("change", renderCommunity);
document.getElementById("localityCommune").addEventListener("input", renderCommunity);
document.getElementById("localityVillage").addEventListener("input", renderCommunity);
document.getElementById("reportRegion").addEventListener("change", () => {
  document.getElementById("reportDepartment").value = "";
  updateTerritorySelects();
});
document.getElementById("locateNeighborhood").addEventListener("click", (event) => {
  event.preventDefault();
  locateNeighborhood();
});
document.getElementById("locateMapButton").addEventListener("click", locateNeighborhood);
document.getElementById("mobileLocate").addEventListener("click", locateNeighborhood);
document.getElementById("readPage").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    document.getElementById("formMessage").textContent = "La lecture vocale n'est pas disponible dans ce navigateur.";
    return;
  }
  window.speechSynthesis.cancel();
  const message = new SpeechSynthesisUtterance(translations[locale].listenMessage);
  message.lang = { fr: "fr-FR", en: "en-GB", wo: "fr-SN", fuc: "fr-SN", srr: "fr-SN" }[locale];
  window.speechSynthesis.speak(message);
});
document.getElementById("reportForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector(".button-submit");
  const message = document.getElementById("formMessage");
  const formData = new FormData(form);
  const body = new FormData();
  for (const field of ["category", "title", "description", "region", "department", "city", "area", "safety_ack"]) {
    body.append(field, formData.get(field) || "");
  }
  for (const [kind, item] of mediaFiles) body.append(`media_${kind}`, item.blob, item.name);
  button.disabled = true;
  message.className = "form-message";
  message.textContent = translations[locale].uploadWorking;
  try {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: { "X-Rewmi-Request": "1" },
      body,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || translations[locale].reportError);
    activeReportId = result.id;
    showFormMessage(translations[locale].reportSuccess);
    form.reset();
    updateTerritorySelects();
    renderCategories();
    mediaFiles.clear();
    for (const previewUrl of mediaPreviewUrls.values()) URL.revokeObjectURL(previewUrl);
    mediaPreviewUrls.clear();
    renderMediaPreview();
    document.getElementById("copilotQuestion").value = "";
    document.getElementById("shareSummary").checked = false;
    document.getElementById("shareMedia").checked = false;
    const afterSubmit = document.getElementById("afterSubmit");
    afterSubmit.hidden = false;
    const askButton = document.getElementById("askCopilot");
    const copilotStatus = document.getElementById("copilotStatus");
    askButton.disabled = true;
    copilotStatus.textContent = translations[locale].copilotWorking;
    try {
      const copilotStatusResponse = await fetch("/api/copilot/status");
      const copilotStatusResult = await copilotStatusResponse.json();
      if (copilotStatusResult.available) {
        askButton.disabled = false;
        copilotStatus.textContent = "";
      } else {
        copilotStatus.textContent = translations[locale].copilotUnavailable;
      }
    } catch {
      askButton.disabled = false;
      copilotStatus.textContent = "";
    }
    afterSubmit.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    message.textContent = error.message || translations[locale].reportError;
    message.classList.add("error");
  } finally {
    button.disabled = false;
  }
});

document.getElementById("askCopilot").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const status = document.getElementById("copilotStatus");
  const answer = document.getElementById("copilotAnswer");
  const shareSummary = document.getElementById("shareSummary").checked;
  const shareMedia = document.getElementById("shareMedia").checked;
  if (!activeReportId) return;
  if (!shareSummary) {
    status.textContent = translations[locale].copilotConsentError;
    return;
  }
  button.disabled = true;
  status.textContent = translations[locale].copilotWorking;
  answer.hidden = true;
  try {
    const response = await fetch(`/api/reports/${activeReportId}/copilot`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Rewmi-Request": "1" },
      body: JSON.stringify({
        question: document.getElementById("copilotQuestion").value.trim()
          || document.getElementById("copilotQuestion").placeholder,
        language: locale,
        share_consent: true,
        include_media: shareMedia,
        share_media_consent: shareMedia,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || translations[locale].copilotError);
    answer.replaceChildren();
    const answerTitle = text("strong", translations[locale].copilotAnswer);
    const answerText = text("p", result.answer);
    answerText.className = "copilot-answer-text";
    answer.append(answerTitle, answerText);
    if ("speechSynthesis" in window) {
      const speak = text("button", translations[locale].speakAnswer);
      speak.type = "button";
      speak.className = "text-button";
      speak.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(result.answer);
        utterance.lang = { fr: "fr-FR", en: "en-GB", wo: "fr-SN", fuc: "fr-SN", srr: "fr-SN" }[locale];
        window.speechSynthesis.speak(utterance);
      });
      answer.append(speak);
    }
    answer.hidden = false;
    status.textContent = "";
  } catch (error) {
    status.textContent = error.message || translations[locale].copilotError;
  } finally {
    button.disabled = false;
  }
});

document.getElementById("safetyLink").addEventListener("click", (event) => {
  event.preventDefault();
  window.alert("Rewmi fonctionne sur cet ordinateur seulement. Les signalements sont enregistrés en attente et ne sont ni publiés, ni transmis aux secours. Les cartes visibles sont des exemples fictifs. Avant toute diffusion, faites confirmer les numéros d’urgence, les traductions et les règles locales de confidentialité.");
});
const savedLanguage = localStorage.getItem("rewmi-language");
if (savedLanguage && translations[savedLanguage]) document.getElementById("language").value = savedLanguage;

const rewmiPopup = document.getElementById("rewmiActionDialog");
const rewmiPopupTitle = document.getElementById("rewmiPopupTitle");
const rewmiPopupText = document.getElementById("rewmiPopupText");
document.querySelectorAll("[data-popup]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!rewmiPopup || !rewmiPopupTitle || !rewmiPopupText) return;
    rewmiPopupTitle.textContent = trigger.dataset.popup || "Rewmi";
    rewmiPopupText.textContent = trigger.dataset.popupText || "Votre action a été prise en compte.";
    if (typeof rewmiPopup.showModal === "function") rewmiPopup.showModal();
    else rewmiPopup.setAttribute("open", "");
  });
});
document.querySelectorAll("[data-feed-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-feed-tab]").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

const reportDialog = document.getElementById("rewmiReportDialog");
document.getElementById("homeReportButton")?.addEventListener("click", () => {
  if (!reportDialog) return;
  if (typeof reportDialog.showModal === "function") reportDialog.showModal();
  else reportDialog.setAttribute("open", "");
});
document.getElementById("closeReportWizard")?.addEventListener("click", () => reportDialog?.close());
document.getElementById("rewmiReportWizard")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("wizardStatus");
  const submit = form.querySelector(".chat-send");
  const chatInput = document.querySelector(".chat-input");
  const messageText = chatInput?.textContent.trim() || "";
  if (!messageText) {
    status.textContent = "Écrivez le message du signalement dans la barre de composition.";
    return;
  }
  submit.disabled = true;
  status.textContent = "Envoi sécurisé en cours…";
  const values = new FormData(form);
  const categoryMap = { road: "road", security: "safety", fire: "fire", health: "health" };
  const body = new FormData();
  body.append("category", categoryMap[values.get("category")] || "other");
  body.append("title", messageText.slice(0, 100));
  body.append("description", messageText);
  body.append("region", "Dakar");
  body.append("department", "");
  body.append("city", "Dakar");
  body.append("area", "");
  body.append("safety_ack", "on");
  for (const field of ["media_photo", "media_gallery", "media_audio", "media_video", "media_document"]) {
    const file = form.elements[field]?.files?.[0];
    if (file) body.append(field, file, file.name);
  }
  try {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: { "X-Rewmi-Request": "1" },
      body,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Impossible d'envoyer le signalement.");
    status.textContent = "Signalement envoyé · suivi " + result.id.slice(0, 8).toUpperCase();
    form.reset();
    setTimeout(() => reportDialog?.close(), 1200);
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

const chatMic = document.getElementById("chatMic");
const chatInput = document.querySelector(".chat-input");
function refreshComposerAction() {
  if (!chatMic || !chatInput) return;
  const hasText = Boolean(chatInput.textContent.trim());
  chatMic.classList.toggle("ready-to-send", hasText);
  chatMic.textContent = hasText ? "➤" : "🎙";
  chatMic.setAttribute("aria-label", hasText ? "Envoyer" : "Dictée vocale");
}
chatInput?.addEventListener("input", refreshComposerAction);
chatMic?.addEventListener("click", () => {
  if (chatInput?.textContent.trim()) {
    document.getElementById("rewmiReportWizard")?.requestSubmit();
    return;
  }
  const status = document.getElementById("wizardStatus");
  status.textContent = "Maintenez pour dicter avec le micro de votre appareil.";
});
document.getElementById("chatEmoji")?.addEventListener("click", () => {
  if (!chatInput) return;
  chatInput.textContent = `${chatInput.textContent} 🙂`;
  chatInput.focus();
  refreshComposerAction();
});
refreshComposerAction();

const rewmiAgentSearch = document.getElementById("rewmiAgentSearch");
const rewmiAgentQuestion = document.getElementById("rewmiAgentQuestion");
const rewmiAgentConsent = document.getElementById("rewmiAgentConsent");
let pendingAgentQuestion = "";
rewmiAgentSearch?.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = rewmiAgentQuestion.value.trim();
  if (!question) return;
  pendingAgentQuestion = question;
  rewmiAgentConsent.hidden = false;
});
document.getElementById("rewmiAgentCancel")?.addEventListener("click", () => {
  rewmiAgentConsent.hidden = true;
});
document.getElementById("rewmiAgentAllow")?.addEventListener("click", async () => {
  rewmiAgentConsent.hidden = true;
  const dialog = document.getElementById("rewmiAgentDialog");
  document.getElementById("rewmiAgentQuestionText").textContent = pendingAgentQuestion;
  document.getElementById("rewmiAgentAnswer").textContent = "Préparation de la réponse…";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  try {
    const response = await fetch("/api/copilot/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Rewmi-Request": "1" },
      body: JSON.stringify({ consent: true, question: pendingAgentQuestion, language: "fr" }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Copilot est indisponible.");
    document.getElementById("rewmiAgentAnswer").textContent = result.answer;
  } catch (error) {
    const message = error.message || "Le service Copilot est indisponible pour le moment.";
    document.getElementById("rewmiAgentAnswer").textContent =
      message.includes("pas démarrer") || message.includes("Session was not created")
        ? "Copilot est installé, mais cette session n’est pas encore authentifiée. Connectez-vous à Copilot dans votre compte GitHub/Copilot sur cet ordinateur, puis actualisez Rewmi."
        : message;
  }
});
document.getElementById("closeRewmiAgent")?.addEventListener("click", () => {
  document.getElementById("rewmiAgentDialog")?.close();
});

document.getElementById("wizardLocate")?.addEventListener("click", () => {
  const status = document.getElementById("wizardStatus");
  if (!navigator.geolocation) {
    status.textContent = "La géolocalisation n'est pas disponible sur cet appareil.";
    return;
  }
  status.textContent = "Recherche de votre position…";
  navigator.geolocation.getCurrentPosition(
    () => { status.textContent = "Position obtenue. Confirmez le quartier ci-dessus."; },
    () => { status.textContent = "Position refusée ou indisponible. Vous pouvez saisir le lieu."; },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
  );
});

const attachmentTray = document.getElementById("attachmentTray");
document.getElementById("chatAttach")?.addEventListener("click", () => {
  if (!attachmentTray) return;
  attachmentTray.hidden = !attachmentTray.hidden;
});
document.querySelectorAll("[data-attach]").forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.attach;
    const status = document.getElementById("wizardStatus");
    if (kind === "camera") document.getElementById("mediaPhoto")?.click();
    if (kind === "gallery") document.getElementById("mediaGallery")?.click();
    if (kind === "document") document.getElementById("mediaDocument")?.click();
    if (kind === "audio") document.querySelector("#rewmiReportWizard [name='media_audio']")?.click();
    if (kind === "contact") {
      if (navigator.contacts?.select) {
        navigator.contacts.select(["name", "tel"], { multiple: true })
          .then((contacts) => {
            const chatInput = document.querySelector(".chat-input");
            const names = contacts.map((contact) => contact.name?.[0] || contact.tel?.[0]).filter(Boolean).join(", ");
            chatInput.textContent = `${chatInput.textContent}${chatInput.textContent ? "\n" : ""}${names ? `Contact : ${names}` : ""}`;
            status.textContent = names ? "Contact ajouté au message." : "Aucun contact sélectionné.";
            refreshComposerAction();
          })
          .catch(() => { status.textContent = "Sélection de contact annulée ou non autorisée."; });
      } else {
        status.textContent = "Sélection native des contacts non disponible sur ce navigateur.";
      }
    }
    if (kind === "poll") {
      const poll = document.getElementById("pollBuilder");
      poll.hidden = !poll.hidden;
    }
  });
});
document.getElementById("attachmentLocation")?.addEventListener("click", () => {
  const status = document.getElementById("wizardStatus");
  if (!navigator.geolocation) {
    status.textContent = "La géolocalisation n'est pas disponible sur cet appareil.";
    return;
  }
  status.textContent = "Recherche de votre position…";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const chatInput = document.querySelector(".chat-input");
      chatInput.textContent = `${chatInput.textContent}${chatInput.textContent ? "\n" : ""}📍 Position : ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
      status.textContent = "Position ajoutée au message.";
      refreshComposerAction();
    },
    () => { status.textContent = "Position refusée ou indisponible."; },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
  );
  if (attachmentTray) attachmentTray.hidden = true;
});
document.getElementById("addPollToMessage")?.addEventListener("click", () => {
  const form = document.getElementById("rewmiReportWizard");
  const question = form.elements.poll_question.value.trim();
  const optionOne = form.elements.poll_option_1.value.trim();
  const optionTwo = form.elements.poll_option_2.value.trim();
  if (!question || !optionOne || !optionTwo) {
    document.getElementById("wizardStatus").textContent = "Complétez la question et les deux options.";
    return;
  }
  const chatInput = document.querySelector(".chat-input");
  chatInput.textContent = `${chatInput.textContent}${chatInput.textContent ? "\n" : ""}Sondage : ${question}\n1. ${optionOne}\n2. ${optionTwo}`;
  document.getElementById("pollBuilder").hidden = true;
  document.getElementById("wizardStatus").textContent = "Sondage ajouté au message.";
  refreshComposerAction();
});
document.querySelectorAll("#rewmiReportWizard input[type='file']").forEach((input) => {
  input.addEventListener("change", () => {
    if (input.files?.[0]) document.getElementById("wizardStatus").textContent = `${input.files[0].name} ajouté.`;
  });
});

const citizenView = document.querySelector(".citizen-view");
const professionalView = document.querySelector(".professional-view");
document.querySelectorAll("[data-role]").forEach((roleButton) => {
  roleButton.addEventListener("click", () => {
    document.querySelectorAll("[data-role]").forEach((item) => item.classList.remove("active"));
    roleButton.classList.add("active");
    const professional = roleButton.dataset.role === "professional";
    if (citizenView) citizenView.hidden = professional;
    if (professionalView) professionalView.hidden = !professional;
    if (professional) loadOperations();
  });
});

async function loadOperations() {
  const board = document.getElementById("incidentBoard");
  if (!board) return;
  try {
    const response = await fetch("/api/operations/reports", { headers: { "X-Rewmi-Request": "1" } });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Impossible de charger les incidents.");
    const rows = board.querySelectorAll(".incident-row");
    rows.forEach((row) => row.remove());
    result.reports.slice(0, 8).forEach((report) => {
      const row = document.createElement("div");
      row.className = "incident-row" + (report.status === "pending" ? " urgent" : "");
      const label = report.status === "closed" ? "Résolu" : report.status === "published" ? "En traitement" : "À qualifier";
      const badge = document.createElement("span");
      badge.className = "incident-state " + (report.status === "pending" ? "" : "blue");
      badge.textContent = label;
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `${report.title} — ${report.city || report.region || "Sénégal"}`;
      const meta = document.createElement("small");
      meta.textContent = `Reçu le ${new Date(report.created_at).toLocaleString("fr-SN")} · ${report.category}`;
      copy.append(title, meta);
      const action = document.createElement("button");
      action.type = "button";
      action.textContent = report.status === "closed" ? "Rouvert" : "Prendre en charge";
      action.addEventListener("click", () => updateIncident(report.id, report.status === "pending" ? "published" : "closed"));
      row.append(badge, copy, action);
      board.append(row);
    });
  } catch (error) {
    const note = document.createElement("p");
    note.textContent = error.message;
    board.append(note);
  }
}

async function updateIncident(reportId, status) {
  try {
    const response = await fetch(`/api/operations/reports/${reportId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "X-Rewmi-Request": "1" },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error((await response.json()).error || "Mise à jour impossible.");
    loadOperations();
  } catch (error) {
    window.alert(error.message);
  }
}

loadApp();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/service-worker.js").catch(() => {}));
}

function updateRewmiClock() {
  const dateElement = document.getElementById("currentDate");
  const timeElement = document.getElementById("currentTime");
  if (!dateElement || !timeElement) return;
  const now = new Date();
  dateElement.textContent = new Intl.DateTimeFormat("fr-SN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(now);
  timeElement.textContent = new Intl.DateTimeFormat("fr-SN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
}
updateRewmiClock();
setInterval(updateRewmiClock, 30000);
