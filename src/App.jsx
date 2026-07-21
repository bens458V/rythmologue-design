import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import StickyBookingBar from './components/layout/StickyBookingBar'
import FloatingCall from './components/layout/FloatingCall'

import Home from './pages/Home'
import About from './pages/About'
import FibrillationAtriale from './pages/FibrillationAtriale'
import Ablation from './pages/Ablation'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Hub from './pages/Hub'
import Simple from './pages/Simple'
import { treatmentVideos } from './data/content'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <Navbar />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dr-sana-amraoui" element={<About />} />

          {/* Arythmies */}
          <Route
            path="/arythmies"
            element={
              <Hub
                path="/arythmies"
                crumbs={[{ label: 'Arythmies' }]}
                eyebrow="Arythmies"
                title="Les troubles du rythme cardiaque"
                answer="L’arythmie est une perturbation du système de conduction électrique du cœur. Plus de 50 % des épisodes sont asymptomatiques, d’où l’importance du dépistage."
                items={[
                  { href: '/arythmies/fibrillation-atriale', label: 'Fibrillation atriale', desc: 'L’arythmie la plus fréquente au monde.' },
                  { href: '/arythmies/palpitations', label: 'Palpitations & généralités', desc: 'Comprendre ce que ressent votre cœur.' },
                  { href: '/arythmies/types-tachycardie', label: 'Tachycardies & types', desc: 'Les différents troubles du rythme.' },
                  { href: '/arythmies/holter-implantable', label: 'Holter implantable', desc: 'Détecter l’arythmie invisible.' },
                ]}
              />
            }
          />
          <Route path="/arythmies/fibrillation-atriale" element={<FibrillationAtriale />} />
          <Route
            path="/arythmies/palpitations"
            element={
              <Simple
                path="/arythmies/palpitations" crumbs={[{ label: 'Arythmies', href: '/arythmies' }, { label: 'Palpitations' }]}
                eyebrow="Arythmies · Généralités" title="Palpitations & généralités de l’arythmie"
                answer="L’arythmie est une perturbation du système électrique du cœur : le rythme peut être trop lent, trop rapide ou irrégulier. Plus de 50 % des épisodes sont asymptomatiques."
                blocks={[
                  { h: 'Symptômes', p: 'Lorsqu’ils sont présents : palpitations, malaises, fatigue inexpliquée, essoufflement. Plus de la moitié des arythmies peuvent être silencieuses (asymptomatiques), ce qui justifie le dépistage en présence de facteurs favorisants.' },
                  { h: 'Diagnostic', p: 'Le diagnostic d’un trouble du rythme cardiaque repose sur un ensemble d’examens complémentaires, notamment l’électrocardiogramme, le Holter ECG (enregistrement prolongé sur 24 à 72 heures, voire plus), ou encore l’échocardiographie, permettant d’identifier précisément le type d’arythmie et son origine. À partir de ces éléments, la rythmologue établit le diagnostic, évalue les risques associés — notamment le risque thrombo-embolique et le retentissement sur la fonction cardiaque — et définit une stratégie de prise en charge adaptée à chaque patient : règles hygiéno-diététiques, traitement médicamenteux, ou intervention mini-invasive de type ablation.' },
                  { p: 'Certaines montres connectées permettent aujourd’hui un enregistrement ECG à une dérivation dès l’apparition des symptômes, facilitant ainsi la détection d’épisodes parfois brefs ou intermittents, difficiles à capter lors d’une consultation classique. Ces outils, bien qu’ils ne remplacent pas un bilan cardiologique complet, constituent une aide précieuse au dépistage et au suivi des patients.' },
                  { h: 'Quels sont les traitements médicamenteux pouvant être mis en place dans la prise en charge des troubles du rythme cardiaque ?', p: 'Plusieurs classes de médicaments peuvent être proposées, seules ou en association, selon le type de trouble du rythme et le profil du patient :' },
                  { p: <><strong>Les traitements anticoagulants</strong> fluidifient le sang et préviennent la formation de caillots, en particulier au niveau de l’oreillette gauche en cas de fibrillation atriale. Ils réduisent ainsi significativement le risque d’AVC ischémique, principale complication redoutée de cette arythmie. Le choix de la molécule et de la posologie est adapté à chaque patient en fonction de son risque thrombo-embolique et de son risque hémorragique.</> },
                  { p: <><strong>Les traitements anti-arythmiques</strong> agissent en modifiant les propriétés électriques du cœur, afin de ralentir, régulariser ou prévenir la survenue de l’arythmie. Ils permettent souvent un bon contrôle des symptômes dans un premier temps, mais leur efficacité peut s’atténuer avec le temps, et certains d’entre eux nécessitent une surveillance cardiologique régulière en raison de leurs effets sur le rythme et la fonction cardiaque. Lorsque le traitement médicamenteux ne suffit plus à contrôler l’arythmie, une prise en charge interventionnelle peut alors être envisagée.</> },
                ]}
              />
            }
          />
          <Route
            path="/arythmies/types-tachycardie"
            element={<Simple path="/arythmies/types-tachycardie" crumbs={[{ label: 'Arythmies', href: '/arythmies' }, { label: 'Tachycardies & types' }]}
              eyebrow="Arythmies · Types" title="Les différents types d’arythmie"
              answer="Les arythmies se classent selon leur origine (atriale ou ventriculaire) et leur mécanisme. Identifier le type exact conditionne le traitement."
              blocks={[
                { h: '1. Bradycardie', p: <><strong>Définition :</strong> La bradycardie correspond à un ralentissement du rythme cardiaque, en dessous de 60 battements par minute chez l’adulte.</> },
                { p: <>Elle peut être <strong>physiologique</strong>, notamment chez le sportif entraîné dont le cœur, plus efficace, bat naturellement plus lentement au repos, sans qu’il s’agisse d’une anomalie. Elle peut également être <strong>pathologique</strong>, lorsqu’elle traduit un dysfonctionnement du système électrique cardiaque, comme une maladie du nœud sinusal ou un trouble de la conduction auriculo-ventriculaire (bloc auriculo-ventriculaire).</> },
                { p: <><strong>Symptômes :</strong> Fatigue, essoufflement à l’effort, sensations de vertiges ou d’étourdissements, voire malaises et pertes de connaissance (syncopes) dans les formes les plus marquées. La bradycardie physiologique du sportif est, elle, le plus souvent totalement asymptomatique.</> },
                { p: <><strong>Cause :</strong> Vieillissement du tissu cardiaque, certains médicaments (bêtabloquants, anti-arythmiques), atteintes du nœud sinusal ou du système de conduction, pathologies cardiaques sous-jacentes.</> },
                { p: <><strong>Traitement :</strong> Lorsqu’elle est physiologique, aucun traitement n’est nécessaire. En cas de bradycardie pathologique symptomatique (fatigue, malaises, pertes de connaissance), la pose d’un stimulateur cardiaque (pacemaker) peut être proposée.</> },
                { h: '2. Tachycardie', p: <><strong>Définition :</strong> La tachycardie désigne une accélération du rythme cardiaque au-delà de 100 battements par minute.</> },
                { p: <>Elle peut être <strong>réactionnelle</strong>, en réponse à un effort, une émotion, une fièvre ou une prise d’excitants, et disparaît alors avec la cause déclenchante. Elle peut aussi être <strong>pathologique</strong>, liée à un trouble électrique du cœur nécessitant une prise en charge spécifique. Plusieurs formes de tachycardies pathologiques existent :</> },
                { p: <><strong>La tachycardie sinusale inappropriée</strong> : accélération inadaptée du rythme cardiaque au niveau du nœud sinusal, sans cause déclenchante identifiable.</> },
                { p: <><strong>Les tachycardies supraventriculaires</strong>, telles que la maladie de Bouveret (réentrée intra-nodale) ou les tachycardies avec voie accessoire (syndrome de Wolff-Parkinson-White).</> },
                { p: <><strong>La fibrillation atriale</strong>, l’arythmie la plus fréquente dans le monde, qui débute dans l’oreillette gauche et provoque un rythme cardiaque irrégulier.</> },
                { p: <><strong>Le flutter commun</strong>, un circuit électrique rapide présent dans l’oreillette droite.</> },
                { p: <><strong>La tachycardie atriale</strong>, un foyer électrique rapide pouvant se situer dans l’oreillette droite ou gauche.</> },
                { p: <><strong>Symptômes :</strong> Palpitations (perception des battements cardiaques), sensation de cœur qui s’accélère ou qui « s’emballe », essoufflement, oppression thoracique, vertiges, voire malaises selon la fréquence cardiaque atteinte et sa tolérance.</> },
                { p: <><strong>Cause :</strong> Anomalie du circuit électrique cardiaque (voie accessoire, réentrée), dilatation ou fibrose des oreillettes, facteurs de risque cardiovasculaires, hyperthyroïdie, consommation d’alcool ou de caféine.</> },
                { p: <><strong>Traitement :</strong> Selon le type et la sévérité, traitement médicamenteux (anti-arythmiques, bêtabloquants), manœuvres vagales, ou ablation par cathéter, qui permet aujourd’hui de traiter durablement la majorité de ces arythmies.</> },
                { h: '3. Syndrome de Wolff-Parkinson-White', p: <><strong>Définition :</strong> Le syndrome de Wolff-Parkinson-White est un trouble du rythme lié à la présence d’une voie accessoire, le faisceau de Kent, c’est-à-dire une connexion électrique supplémentaire entre les oreillettes et les ventricules, en dehors du système de conduction normal. Le diagnostic repose sur l’électrocardiogramme, qui peut mettre en évidence des signes caractéristiques de la présence d’une voie accessoire. Ce bilan doit faire l’objet d’une évaluation approfondie, avec la planification d’une éventuelle exploration électrophysiologique endocavitaire, réalisée par une rythmologue, afin d’évaluer la dangerosité de cette voie accessoire et de guider la prise en charge.</> },
                { p: <><strong>Symptômes :</strong> Palpitations à début et fin brusques, parfois accompagnées de vertiges, d’essoufflement ou d’une sensation d’oppression thoracique. Certains patients porteurs d’une voie accessoire restent totalement asymptomatiques, la découverte étant alors fortuite sur un électrocardiogramme.</> },
                { p: <><strong>Cause :</strong> Ce faisceau musculaire surnuméraire résulte d’une anomalie congénitale du développement du tissu de conduction cardiaque, présente dès la naissance, et peut être à l’origine de palpitations, parfois à début et fin brusques.</> },
                { p: <><strong>Traitement :</strong> L’ablation par cathéter de la voie accessoire constitue le traitement de référence, avec un taux de succès élevé dans la grande majorité des cas.</> },
                { h: '4. La maladie de Bouveret', p: <><strong>Définition :</strong> Tachycardie supraventriculaire paroxystique liée à un phénomène de réentrée au niveau du nœud auriculo-ventriculaire, se manifestant par des palpitations à début et fin brusques.</> },
                { p: <><strong>Symptômes :</strong> Palpitations à début et fin brusques, pouvant durer de quelques secondes à plusieurs heures, parfois accompagnées d’une sensation de battements dans le cou, de vertiges, d’essoufflement ou d’anxiété. Ces crises peuvent se répéter dans le temps. A noter que la fréquence cardiaque peut dépasser 180 battements par minute.</> },
                { p: <><strong>Cause :</strong> Présence de deux voies de conduction distinctes au sein du nœud auriculo-ventriculaire, permettant la formation d’un circuit électrique en boucle.</> },
                { p: <><strong>Traitement :</strong> Manœuvres vagales pour interrompre la crise, traitement médicamenteux ponctuel, et ablation par cathéter en cas de récidives, permettant une guérison définitive.</> },
                { h: '5. La Fibrillation Atriale', p: <><strong>Définition :</strong> Trouble du rythme le plus fréquent, caractérisé par une activité électrique anarchique des oreillettes, débutant le plus souvent dans l’oreillette gauche, entraînant un rythme cardiaque irrégulier.</> },
                { p: <><strong>Symptômes :</strong> Palpitations irrégulières, fatigue, essoufflement, oppression thoracique, vertiges. Elle peut également être totalement silencieuse : un patient sur trois atteint de fibrillation atriale ne ressent aucun symptôme.</> },
                { p: <><strong>Cause :</strong> Âge, hypertension artérielle, dilatation de l’oreillette gauche, apnée du sommeil, hyperthyroïdie, consommation excessive d’alcool, ou absence de cause identifiable.</> },
                { p: <><strong>Traitement :</strong> Anticoagulants pour prévenir le risque d’AVC, traitement médicamenteux pour ralentir ou réguler le rythme, et ablation par cathéter (isolation des veines pulmonaires), notamment par électroporation, pour les formes symptomatiques ou résistantes au traitement médical.</> },
                { h: '6. Tachycardie ventriculaire', p: <><strong>Définition :</strong> Arythmie prenant naissance dans les ventricules, potentiellement grave en raison du risque de dégénérescence vers une fibrillation ventriculaire.</> },
                { p: <><strong>Symptômes :</strong> Palpitations rapides et souvent mal tolérées, vertiges, oppression thoracique, essoufflement, voire malaise ou perte de connaissance en raison du retentissement sur la fonction cardiaque. Elle peut, dans certains cas, évoluer vers une fibrillation ventriculaire.</> },
                { p: <><strong>Cause :</strong> Le plus souvent liée à une cicatrice cardiaque (infarctus ancien, cardiomyopathie), plus rarement à une anomalie génétique chez le sujet au cœur sain.</> },
                { p: <><strong>Traitement :</strong> Traitement médicamenteux, ablation par cathéter, et implantation d’un défibrillateur automatique chez les patients à risque de récidive ou de mort subite.</> },
                { h: '7. Fibrillation ventriculaire', p: <><strong>Définition :</strong> Arythmie ventriculaire majeure et potentiellement fatale, caractérisée par une activité électrique totalement anarchique des ventricules, entraînant un arrêt cardiaque immédiat.</> },
                { p: <><strong>Symptômes :</strong> Perte de connaissance immédiate et arrêt cardiaque, sans signes précurseurs dans la majorité des cas. Il s’agit d’une urgence vitale nécessitant une prise en charge immédiate.</> },
                { p: <><strong>Cause :</strong> Séquelle d’infarctus du myocarde, cardiomyopathie sévère, ou pathologie génétique rythmique (canalopathie).</> },
                { p: <><strong>Traitement :</strong> Il s’agit d’une urgence vitale nécessitant une défibrillation immédiate. Chez les patients à risque identifiés, l’implantation d’un défibrillateur automatique permet de prévenir la mort subite.</> },
              ]} />}
          />
          <Route
            path="/arythmies/holter-implantable"
            element={<Simple path="/arythmies/holter-implantable" crumbs={[{ label: 'Arythmies', href: '/arythmies' }, { label: 'Holter implantable' }]}
              eyebrow="Arythmies · Diagnostic" title="Le Holter Implantable"
              answer="Le Holter implantable, ou moniteur cardiaque implantable (MCI), est un dispositif électronique miniaturisé, sous-cutané, permettant un enregistrement électrocardiographique continu et prolongé, pouvant s’étendre jusqu’à 3 à 4 ans."
              blocks={[
                { h: 'Qu’est-ce qu’un Holter Implantable ?', p: 'Le Holter implantable, ou moniteur cardiaque implantable (MCI), est un dispositif électronique miniaturisé, sous-cutané, permettant un enregistrement électrocardiographique continu et prolongé, pouvant s’étendre jusqu’à 3 à 4 ans. Contrairement au Holter externe classique, limité à quelques jours d’enregistrement, cette technologie permet de documenter des événements rythmiques rares, brefs ou imprévisibles, qui échapperaient autrement à toute investigation conventionnelle.' },
                { p: 'Le dispositif analyse en continu le rythme cardiaque selon des algorithmes de détection automatique (bradycardie, tachycardie, pause, fibrillation atriale), et permet également un enregistrement déclenché manuellement par le patient lors de la survenue de symptômes. Les données sont transmises à distance par télésurveillance, permettant un suivi rythmologique réactif sans nécessiter de consultation systématique.' },
                { h: 'Quelles sont les indications pour la pose de Holter ?', p: 'Les indications du Holter implantable sont aujourd’hui bien codifiées et s’inscrivent dans plusieurs situations cliniques :' },
                { p: <><strong>Syncopes inexpliquées récidivantes</strong>, après un bilan initial (ECG, échocardiographie, épreuve d’effort) non contributif, afin d’établir une corrélation entre les symptômes et un éventuel trouble du rythme ou de la conduction sous-jacent.</> },
                { p: <><strong>Palpitations non documentées</strong>, en particulier lorsque leur caractère paroxystique et peu fréquent n’a pas permis d’obtenir un enregistrement diagnostique par les moyens de surveillance conventionnels.</> },
                { p: <><strong>Recherche étiologique d’un AVC cryptogénique</strong>, afin de dépister une fibrillation atriale infraclinique, dont la mise en évidence conditionne l’introduction d’un traitement anticoagulant en prévention secondaire.</> },
                { p: <><strong>Suivi rythmique post-ablation de fibrillation atriale</strong>, permettant une évaluation objective et continue du succès de la procédure, au-delà des simples enregistrements ponctuels.</> },
                { p: <><strong>Suspicion de trouble conductif intermittent</strong> (bloc auriculo-ventriculaire paroxystique, dysfonction sinusale), notamment chez les patients à symptomatologie évocatrice mais non documentée.</> },
                { p: <><strong>Cardiopathies à risque rythmique élevé</strong>, où une surveillance rythmique prolongée est justifiée en complément de la prise en charge globale.</> },
                { h: 'Comment se déroule l’intervention ?', p: 'L’implantation du Holter est un geste mini-invasif, réalisé en ambulatoire, sous anesthésie locale, ne nécessitant ni hospitalisation ni salle d’intervention lourde. Après désinfection et anesthésie locale de la région pré-thoracique gauche, une courte incision cutanée de quelques millimètres est réalisée, permettant l’insertion du boîtier en position sous-cutanée, généralement en regard du 4ème ou 5ème espace intercostal gauche.' },
                { p: <>L’intervention dure habituellement moins de 10 minutes, sans nécessité de fluoroscopie ni de sondes endocavitaires, contrairement à l’implantation d’un pacemaker ou d’un défibrillateur. Une fois le dispositif positionné, un contrôle de la qualité du signal électrocardiographique est réalisé avant fermeture cutanée, le plus souvent par simple point de rapprochement ou colle chirurgicale. Le patient peut regagner son domicile le jour même, avec une reprise rapide des activités habituelles. Pour visualiser concrètement le déroulement de cette procédure, <a href="https://www.youtube.com/watch?v=c28UM-JdyQc&t=30s" target="_blank" rel="noopener">vous pouvez consulter cette vidéo</a> réalisée par la Dr Amraoui.</> },
                { h: 'Suivi des patients porteurs d’un Holter Implantable', p: 'Le suivi d’un patient porteur d’un Holter implantable repose sur une combinaison de consultations de contrôle programmées et d’une télésurveillance cardiologique continue, véritable pilier de la surveillance rythmique moderne.' },
                { p: <>Les <strong>consultations de suivi</strong>, généralement planifiées à intervalles réguliers, permettent une vérification clinique du dispositif, une analyse approfondie des événements enregistrés, et une réévaluation de la stratégie thérapeutique en fonction des données rythmiques colligées depuis la précédente consultation.</> },
                { p: <>La <strong>télécardiologie à distance</strong> constitue néanmoins l’apport majeur de cette technologie : le dispositif transmet automatiquement et quotidiennement les données électrocardiographiques enregistrées vers une plateforme sécurisée, analysée par l’équipe rythmologique, sans que le patient n’ait à se déplacer. Cette surveillance à distance permet une détection précoce et réactive des événements significatifs, qu’il s’agisse d’un épisode de fibrillation atriale infraclinique, d’une pause sinusale, ou d’un trouble conductif paroxystique, autorisant ainsi une adaptation thérapeutique rapide, en dehors même de tout symptôme rapporté par le patient. Ce mode de suivi représente aujourd’hui un changement de paradigme dans la prise en charge rythmologique, en assurant une surveillance proactive et continue, bien au-delà de ce que permettrait un suivi clinique conventionnel.</> },
              ]} />}
          />

          {/* Traitements */}
          <Route
            path="/traitements"
            element={
              <Hub
                path="/traitements" crumbs={[{ label: 'Traitements' }]}
                videos={treatmentVideos}
                eyebrow="Traitements" title="Traiter durablement les arythmies"
                answer="De l’ablation par cathéter, traitement de référence, aux dispositifs implantables, chaque arythmie appelle une stratégie adaptée."
                items={[
                  { href: '/traitements/ablation-catheter', label: 'Ablation par cathéter', desc: 'Radiofréquence, cryoablation, électroporation.' },
                  { href: '/traitements/pacemaker', label: 'Pacemaker', desc: 'Stimulateur cardiaque.' },
                  { href: '/traitements/defibrillateur', label: 'Défibrillateur (DAI)', desc: 'Défibrillateur automatique implantable.' },
                ]}
              />
            }
          />
          <Route path="/traitements/ablation-catheter" element={<Ablation />} />
          <Route
            path="/traitements/pacemaker"
            element={<Simple path="/traitements/pacemaker" crumbs={[{ label: 'Traitements', href: '/traitements' }, { label: 'Pacemaker' }]}
              eyebrow="Traitements · Stimulation" title="Le pacemaker (stimulateur cardiaque)"
              answer="Le pacemaker est un petit dispositif implanté qui surveille le rythme et stimule le cœur lorsqu’il bat trop lentement."
              blocks={[
                { h: 'Qu’est-ce qu’un pacemaker ?', p: 'Le pacemaker, ou stimulateur cardiaque, est un dispositif médical implantable destiné à pallier un défaut de l’activité électrique spontanée du cœur, qu’il s’agisse d’un défaut de genèse de l’impulsion (dysfonction sinusale) ou d’un défaut de sa transmission (trouble conductif auriculo-ventriculaire). Il est constitué d’un boîtier électronique miniaturisé, contenant une pile et un circuit de stimulation, relié à une ou plusieurs sondes endocavitaires positionnées dans les cavités cardiaques, ou, pour les technologies les plus récentes, d’une capsule sans sonde directement implantée dans le ventricule droit. Le dispositif surveille en permanence le rythme cardiaque et délivre une impulsion électrique calibrée dès lors qu’une pause, une bradycardie excessive, ou un trouble de la conduction est détecté, assurant ainsi une fréquence cardiaque adaptée aux besoins physiologiques du patient.' },
                { h: 'Épidémiologie de l’implantation de pacemaker en France et en Europe', p: 'L’implantation de pacemaker constitue l’un des gestes de rythmologie interventionnelle les plus fréquemment réalisés à l’échelle mondiale. En France, on dénombre chaque année entre 60 000 et 70 000 nouvelles implantations, et environ 700 000 patients vivent aujourd’hui porteurs d’un stimulateur cardiaque. La France figure, avec l’Italie, le Portugal et la Suède, parmi les pays européens présentant les taux d’implantation les plus élevés, dépassant 1 000 implantations par million d’habitants et par an, selon les données de la Société Européenne de Cardiologie. Cette prévalence, en constante augmentation, s’explique notamment par le vieillissement de la population et l’amélioration du dépistage des troubles conductifs.' },
                { h: 'Quand proposer l’implantation d’un pacemaker ?', p: 'L’indication d’implantation d’un pacemaker repose sur la mise en évidence d’un trouble du rythme ou de la conduction cardiaque symptomatique ou à risque évolutif, parmi lesquels deux entités dominent la pratique clinique :' },
                { p: <><strong>La dysfonction sinusale</strong> correspond à une altération de la capacité du nœud sinusal à générer une activité électrique adaptée aux besoins de l’organisme, se traduisant par une bradycardie inappropriée, des pauses sinusales, ou une incompétence chronotrope à l’effort. Elle se manifeste cliniquement par une fatigue, des lipothymies, des syncopes, ou une intolérance à l’effort, et justifie l’implantation d’un stimulateur dès lors qu’une corrélation symptôme-rythme est établie.</> },
                { p: <><strong>Le bloc auriculo-ventriculaire complet (BAV III)</strong> correspond à une interruption totale de la conduction électrique entre les oreillettes et les ventricules, aboutissant à une dissociation auriculo-ventriculaire et à un rythme d’échappement ventriculaire lent et peu fiable. Il s’agit d’une indication formelle et souvent urgente d’implantation, en raison du risque de syncope, voire de mort subite par asystolie, indépendamment de la présence de symptômes.</> },
                { p: 'D’autres situations, telles que le bloc bifasciculaire symptomatique, la fibrillation atriale avec réponse ventriculaire lente symptomatique, ou certaines cardiomyopathies nécessitant une resynchronisation, peuvent également justifier une implantation, après évaluation rythmologique spécialisée.' },
                { h: 'L’implantation d’un pacemaker : la technique', p: 'L’implantation d’un pacemaker est réalisée au sein d’un plateau technique dédié à la rythmologie interventionnelle, dans des conditions d’asepsie chirurgicale strictes, sous contrôle scopique. Le geste est habituellement effectué sous simple analgésie locale associée à une sédation légère, voire sous anesthésie locale seule pour les procédures les plus simples, une anesthésie générale pouvant être proposée dans certains cas particuliers selon le terrain du patient.' },
                { p: 'La procédure consiste, après ponction veineuse (le plus souvent sous-clavière ou axillaire), à positionner une ou plusieurs sondes de stimulation dans les cavités cardiaques concernées (oreillette et/ou ventricule droit), sous contrôle radioscopique, puis à connecter ces sondes au boîtier du stimulateur, implanté en position sous-cutanée ou sous-musculaire en région pectorale. Pour les dispositifs sans sonde, une capsule miniaturisée est directement délivrée et fixée dans le ventricule droit par voie veineuse fémorale, sans sonde ni boîtier pectoral, réduisant ainsi le risque de complications liées aux sondes et à la loge du boîtier.' },
                { p: 'Il existe aujourd’hui cinq principales marques de pacemakers utilisées en pratique clinique courante, chacune proposant des gammes de dispositifs aux technologies avancées (algorithmes de préservation de la conduction physiologique, compatibilité IRM, télésuivi intégré), le choix du modèle étant adapté au profil et aux besoins spécifiques de chaque patient.' },
                { h: 'Le télésuivi médical par le rythmologue', p: 'Le suivi d’un patient porteur d’un pacemaker repose aujourd’hui sur une surveillance combinée, associant consultations de contrôle programmées et télésuivi médical à distance, désormais recommandé en pratique courante. Le boîtier transmet automatiquement et régulièrement les données de fonctionnement du dispositif (état de la pile, seuils de stimulation, impédances des sondes) ainsi que les événements rythmiques détectés (épisodes de fibrillation atriale, arythmies ventriculaires, anomalies de détection) vers une plateforme sécurisée, analysée par l’équipe rythmologique.' },
                { p: 'Ce mode de surveillance permet une détection précoce des dysfonctionnements du dispositif ou des événements rythmiques significatifs, en dehors même de toute consultation programmée, autorisant une réactivité clinique optimale et une adaptation thérapeutique rapide. Le télésuivi constitue ainsi un pilier essentiel du suivi moderne des patients porteurs de dispositifs cardiaques implantables, en alliant sécurité, confort, et continuité des soins.' },
                { h: 'Vie quotidienne et habitudes de vie avec un pacemaker', p: 'L’implantation d’un pacemaker n’entraîne, dans la grande majorité des cas, que peu de restrictions durables sur la vie quotidienne du patient, une fois la période de cicatrisation initiale passée.' },
                { p: <><strong>Activité physique et sport</strong> : La reprise d’une activité physique est encouragée, et la majorité des sports peuvent être pratiqués sans restriction après la période de cicatrisation (habituellement 4 à 6 semaines), à l’exception des sports de contact ou à risque de traumatisme direct sur la loge du boîtier (arts martiaux, rugby, sports de combat), pour lesquels des précautions particulières, voire une contre-indication relative, peuvent être discutées au cas par cas.</> },
                { p: <><strong>Douche et hygiène</strong> : La douche est possible dès que la cicatrice est correctement refermée, généralement après quelques jours, en évitant toute friction ou immersion prolongée du site d’implantation durant les premières semaines. Les bains et la baignade peuvent être repris après cicatrisation complète.</> },
                { p: <><strong>Conduite automobile</strong> : La reprise de la conduite est le plus souvent autorisée après une courte période de repos post-implantation (habituellement quelques jours à une semaine), sous réserve de l’absence de syncope ou de symptôme rythmique préalable, la réglementation pouvant varier selon le contexte clinique (conducteurs professionnels notamment) et devant être validée avec le médecin.</> },
                { p: <><strong>Marche et activités du quotidien</strong> : La marche est encouragée précocement après l’implantation, et l’ensemble des activités de la vie courante peuvent être reprises rapidement, en évitant simplement les mouvements brusques ou les efforts importants du membre supérieur homolatéral au boîtier durant les premières semaines, afin de limiter le risque de déplacement de sonde.</> },
                { p: <><strong>Voyages</strong> : Les voyages, y compris en avion, sont parfaitement possibles chez un patient porteur de pacemaker. Il est recommandé de conserver sur soi la carte du dispositif implanté, celle-ci permettant notamment de faciliter le passage aux portiques de sécurité aéroportuaires, dont le franchissement ne présente par ailleurs aucun danger pour le bon fonctionnement du dispositif.</> },
                { p: <><strong>Imagerie par résonance magnétique (IRM)</strong> : La grande majorité des pacemakers implantés aujourd’hui sont dits « IRM-compatibles » (conditionnels), permettant la réalisation d’examens d’IRM sous réserve du respect de certaines conditions techniques (paramétrage préalable du dispositif, type d’antenne, région explorée). Cette compatibilité doit néanmoins toujours être vérifiée au préalable par l’équipe rythmologique, qui adapte si besoin les réglages du stimulateur avant et après l’examen.</> },
              ]} />}
          />
          <Route
            path="/traitements/defibrillateur"
            element={<Simple path="/traitements/defibrillateur" crumbs={[{ label: 'Traitements', href: '/traitements' }, { label: 'Défibrillateur' }]}
              eyebrow="Traitements · Défibrillation" title="Le défibrillateur automatique implantable (DAI)"
              answer="Le DAI surveille le rythme en permanence et délivre un choc électrique pour interrompre une arythmie ventriculaire potentiellement mortelle."
              blocks={[
                { h: 'Qu’est-ce qu’un défibrillateur automatique implantable ?', p: 'Le défibrillateur automatique implantable (DAI) est un dispositif médical implantable destiné à détecter et traiter en temps réel les arythmies ventriculaires graves, potentiellement létales, telles que la tachycardie ventriculaire (TV) ou la fibrillation ventriculaire (FV). Contrairement au pacemaker, dont la fonction première est de pallier une bradycardie, le DAI a pour vocation principale de prévenir la mort subite d’origine rythmique, par la délivrance d’un choc électrique interne défibrillant, ou par une stimulation anti-tachycardique (stimulation rapide dite « overdrive ») permettant, dans de nombreux cas, d’interrompre une tachycardie ventriculaire sans recourir au choc.' },
                { p: 'Le dispositif est constitué d’un boîtier électronique implanté en région pectorale, relié à une ou plusieurs sondes endocavitaires positionnées dans les cavités cardiaques, capables à la fois de détecter l’activité électrique cardiaque battement par battement et de délivrer, si nécessaire, une thérapie électrique adaptée à l’arythmie détectée. Certains dispositifs intègrent également une fonction de stimulation anti-bradycardique, voire de resynchronisation cardiaque chez les patients insuffisants cardiaques présentant un trouble de conduction associé.' },
                { h: 'Prévention primaire et prévention secondaire', p: 'L’indication d’implantation d’un DAI répond à deux logiques cliniques distinctes, fondamentales à distinguer :' },
                { p: <><strong>La prévention secondaire</strong> concerne les patients ayant déjà présenté un épisode documenté de mort subite récupérée, de fibrillation ventriculaire, ou de tachycardie ventriculaire soutenue mal tolérée, en l’absence de cause aiguë et réversible identifiée. Chez ces patients, le risque de récidive est élevé, et l’implantation d’un DAI constitue une indication formelle, visant à prévenir un nouvel événement potentiellement fatal.</> },
                { p: <><strong>La prévention primaire</strong> concerne, à l’inverse, des patients n’ayant jamais présenté d’arythmie ventriculaire documentée, mais identifiés comme étant à haut risque de mort subite du fait d’une cardiopathie sous-jacente sévère, en particulier une dysfonction systolique ventriculaire gauche importante (fraction d’éjection généralement inférieure ou égale à 35 %), qu’elle soit d’origine ischémique ou non ischémique, après optimisation du traitement médical de l’insuffisance cardiaque. Certaines cardiopathies génétiques ou rythmiques primitives (cardiomyopathie hypertrophique, syndrome du QT long, syndrome de Brugada, dysplasie arythmogène du ventricule droit) peuvent également justifier une implantation en prévention primaire, en fonction du niveau de risque individuel évalué.</> },
                { h: 'Épidémiologie', p: 'En France, on estime aujourd’hui à environ 80 000 le nombre de patients porteurs d’un défibrillateur automatique implantable, un chiffre en augmentation constante, porté notamment par l’élargissement des indications de prévention primaire chez les patients insuffisants cardiaques et par le vieillissement de la population. Le DAI représente, avec le pacemaker, l’un des deux principaux dispositifs cardiaques électroniques implantables utilisés en rythmologie interventionnelle.' },
                { h: 'L’implantation du DAI : la technique', p: 'L’implantation d’un DAI est réalisée au sein d’un plateau technique dédié à la rythmologie interventionnelle, dans des conditions d’asepsie chirurgicale strictes, sous contrôle scopique, par un rythmologue interventionnel. Le geste est le plus souvent effectué sous analgésie locale associée à une sédation, une anesthésie générale pouvant être proposée selon le terrain du patient ou la complexité de la procédure.' },
                { p: 'La technique d’implantation est proche de celle du pacemaker : après ponction veineuse (le plus souvent sous-clavière ou axillaire), une ou plusieurs sondes sont positionnées dans les cavités cardiaques, notamment une sonde de défibrillation ventriculaire droite, spécifiquement conçue pour délivrer le choc électrique interne en cas de besoin. Le boîtier est ensuite implanté en position sous-cutanée ou sous-musculaire en région pectorale, puis connecté aux sondes. Un test de fonctionnement du dispositif est réalisé en fin de procédure afin de vérifier la fiabilité de la détection et, selon les cas, de la thérapie de choc.' },
                { p: 'Il existe également des dispositifs de défibrillateur sous-cutané, ne nécessitant aucune sonde intracardiaque, la sonde étant positionnée en position extra-thoracique sous-cutanée, particulièrement intéressants chez certains patients jeunes ou présentant un risque infectieux ou vasculaire particulier, bien que ne permettant pas de stimulation anti-bradycardique ni anti-tachycardique.' },
                { h: 'Le télésuivi médical par le rythmologue', p: 'Le suivi d’un patient porteur d’un DAI repose, comme pour le pacemaker, sur une surveillance combinée associant consultations de contrôle programmées et télésuivi médical à distance, aujourd’hui recommandé en pratique courante et particulièrement indispensable compte tenu des enjeux vitaux associés à ce dispositif. Le boîtier transmet quotidiennement les données de fonctionnement (état de la pile, intégrité des sondes) ainsi que l’ensemble des événements rythmiques détectés, qu’il s’agisse d’épisodes de tachycardie ou de fibrillation ventriculaire, de thérapies délivrées (stimulation anti-tachycardique ou chocs), ou d’épisodes de fibrillation atriale associée.' },
                { p: 'Cette surveillance à distance permet une réactivité clinique immédiate en cas d’événement significatif, notamment en cas de choc délivré, événement nécessitant systématiquement une analyse rythmologique rapide afin d’en déterminer la cause et d’adapter, si besoin, la prise en charge thérapeutique ou la programmation du dispositif.' },
                { h: 'Vie quotidienne et habitudes de vie avec un DAI', p: 'Les recommandations de vie quotidienne sont globalement similaires à celles du pacemaker, avec quelques spécificités liées à la fonction de défibrillation.' },
                { p: <><strong>Activité physique et sport</strong> : Une activité physique régulière est encouragée après cicatrisation, les sports de contact ou à risque de traumatisme thoracique direct étant néanmoins déconseillés en raison du risque d’endommagement du boîtier ou des sondes. Les activités à risque en cas de perte de connaissance soudaine (plongée sous-marine, sports en hauteur ou en eaux profondes) doivent faire l’objet d’une évaluation individuelle avec le rythmologue.</> },
                { p: <><strong>Douche et hygiène</strong> : Identiques aux recommandations du pacemaker, avec reprise possible dès cicatrisation correcte du site d’implantation.</> },
                { p: <><strong>Conduite automobile</strong> : La reprise de la conduite est encadrée par une réglementation spécifique, généralement plus restrictive qu’après implantation d’un simple pacemaker, notamment en cas d’implantation en prévention secondaire ou après délivrance d’un choc, la durée de suspension de conduite devant être validée avec le médecin.</> },
                { p: <><strong>Voyages</strong> : Les voyages restent possibles, avec les mêmes précautions que pour le pacemaker concernant le passage des portiques de sécurité et le port de la carte du dispositif.</> },
                { p: <><strong>Imagerie par résonance magnétique (IRM)</strong> : La plupart des DAI récents sont également IRM-compatibles sous conditions, la vérification et l’adaptation des paramètres du dispositif par l’équipe rythmologique restant systématiquement nécessaires avant tout examen.</> },
              ]} />}
          />

          <Route
            path="/cardio-check-up"
            element={<Simple path="/cardio-check-up" crumbs={[{ label: 'Cardio Check-Up' }]}
              photo="Centre Cardio Check-Up · espace d’accueil" photoSrc="/cardio-checkup.png"
              eyebrow="Prévention" title="Cardio Check-Up : la prévention cardiovasculaire repensée"
              answer="Fondé et dirigé par le Dr Amraoui, Cardio Check-Up est un centre dédié au bilan cardiovasculaire personnalisé et à la prévention proactive."
              blocks={[
                { h: 'Une médecine proactive', p: 'Plutôt que d’attendre la maladie, Cardio Check-Up propose des bilans personnalisés pour dépister tôt les risques cardiovasculaires, y compris les arythmies silencieuses.' },
                { h: 'L’empreinte d’une double formation', p: 'L’approche reflète la double expertise du Dr Amraoui : la rythmologie de pointe et l’économie de la santé (LSE), au service d’une prévention efficiente et accessible.' },
                { list: ['Bilan cardiovasculaire personnalisé', 'Dépistage des troubles du rythme', 'Conseils hygiéno-diététiques et suivi'] },
              ]} />}
          />

          <Route
            path="/prevention"
            element={<Simple path="/prevention" crumbs={[{ label: 'Prévention' }]}
              eyebrow="Prévention" title="Prévention en rythmologie"
              answer="Au-delà de la prise en charge curative des arythmies déjà constituées, la prévention rythmologique occupe une place croissante dans la stratégie thérapeutique globale, en particulier pour la fibrillation atriale, dont l’incidence est directement corrélée à l’exposition cumulée aux facteurs de risque cardiovasculaires et métaboliques."
              blocks={[
                { h: 'Le contrôle des facteurs de risque : une stratégie de prévention primordiale', p: <>Le contrôle de l’<strong>hypertension artérielle</strong>, principal facteur de risque modifiable de fibrillation atriale, repose sur une prise en charge tensionnelle optimale, associant règles hygiéno-diététiques et traitement médicamenteux adapté. La correction du <strong>surpoids et de l’obésité</strong> a démontré un bénéfice significatif sur la réduction du fardeau arythmique, notamment par la diminution du remodelage atrial associé à l’obésité viscérale. Le dépistage et le traitement du <strong>syndrome d’apnées du sommeil</strong>, fréquemment sous-diagnostiqué, constituent également un axe majeur, cette pathologie favorisant directement la survenue et la récidive de fibrillation atriale par le biais de l’hypoxie intermittente et des variations de pression intrathoracique.</> },
                { p: <>La réduction de la <strong>consommation d’alcool</strong>, y compris à des niveaux modérés, ainsi que le sevrage tabagique, sont associés à une diminution significative du risque arythmique. Le contrôle glycémique chez les patients diabétiques, la prise en charge des dyslipidémies, et le traitement des dysthyroïdies complètent cette approche globale des comorbidités.</> },
                { p: <>Le <strong>stress chronique</strong> et les troubles anxieux occupent une place de plus en plus reconnue dans la genèse et l’entretien des arythmies, notamment par le biais d’une dysrégulation du système nerveux autonome, favorisant l’hyperexcitabilité atriale et ventriculaire. La gestion du stress, par des approches de relaxation, d’activité physique adaptée, ou de prise en charge psychologique lorsque nécessaire, s’inscrit ainsi pleinement dans une stratégie de prévention rythmologique globale, au même titre que le contrôle des facteurs de risque cardiométaboliques classiques. Une activité physique régulière, modérée et adaptée, présente par ailleurs un effet protecteur démontré, contrairement à la pratique sportive intensive et prolongée qui, à l’inverse, peut favoriser un remodelage atrial arythmogène chez certains profils de patients.</> },
                { h: 'L’intelligence artificielle au service de la prédiction rythmique', p: 'L’essor de l’intelligence artificielle constitue aujourd’hui une véritable révolution dans l’approche prédictive des troubles du rythme cardiaque, ouvrant la voie à une rythmologie de plus en plus préventive et personnalisée.' },
                { p: <>L’analyse de l’<strong>électrocardiogramme par des algorithmes d’apprentissage profond</strong> permet désormais d’identifier, sur un tracé réalisé en rythme sinusal, des signatures électriques infracliniques prédictives d’un risque futur de fibrillation atriale, alors même qu’aucune arythmie n’est encore documentée. Ces algorithmes, entraînés sur de vastes bases de données, sont capables de détecter des variations subtiles de la morphologie de l’onde P, de la variabilité du rythme cardiaque, ou d’autres biomarqueurs électriques invisibles à l’œil du clinicien, permettant d’anticiper la survenue d’une arythmie parfois plusieurs années avant son expression clinique.</> },
                { p: <>De la même manière, l’analyse par intelligence artificielle des enregistrements prolongés issus du <strong>Holter rythmique ou du Holter implantable</strong> permet une stratification du risque arythmique nettement plus fine que l’analyse conventionnelle, en intégrant des paramètres de variabilité sinusale, de charge en extrasystolie, ou de fragmentation du signal électrique, autant d’éléments prédictifs de la survenue future d’arythmies complexes, y compris ventriculaires.</> },
                { p: 'Ces avancées ouvrent la perspective d’un dépistage ciblé et personnalisé, orienté non plus seulement vers les patients symptomatiques ou à risque clinique classique, mais vers l’identification précoce de profils à risque infraclinique, permettant d’initier une surveillance rapprochée, voire une prise en charge préventive, avant même l’apparition de la première arythmie documentée. L’intégration de ces outils d’intelligence artificielle à la pratique rythmologique quotidienne s’inscrit ainsi dans une dynamique de médecine prédictive et de précision, à laquelle la Dr Amraoui, pionnière dans l’utilisation de l’intelligence artificielle en santé cardiovasculaire, attache une attention toute particulière.' },
              ]} />}
          />

          <Route
            path="/montres-connectees-telesuivi"
            element={<Simple path="/montres-connectees-telesuivi" variant="irregular" crumbs={[{ label: 'Montres connectées' }]}
              photo="Montre connectée affichant un ECG" photoSrc="/montres-ecg.png"
              eyebrow="Cardiologie connectée" title="Montres connectées et télésuivi en rythmologie"
              answer="Les montres connectées se sont imposées ces dernières années comme un véritable outil de dépistage et de suivi rythmologique, grâce à l’intégration de capteurs de fréquence cardiaque en temps réel (photopléthysmographie) et, pour les modèles les plus avancés, à la possibilité de réaliser un électrocardiogramme à une dérivation directement depuis le poignet."
              blocks={[
                { h: 'Utilité des montres connectées en rythmologie', p: 'Les montres connectées se sont imposées ces dernières années comme un véritable outil de dépistage et de suivi rythmologique, grâce à l’intégration de capteurs de fréquence cardiaque en temps réel (photopléthysmographie) et, pour les modèles les plus avancés, à la possibilité de réaliser un électrocardiogramme à une dérivation directement depuis le poignet. Cette technologie permet un diagnostic précoce et rapide des troubles du rythme cardiaque, en particulier lorsqu’ils sont paroxystiques et donc difficiles à documenter par les moyens de surveillance conventionnels, autorisant ainsi la mise en place d’une prise en charge thérapeutique adaptée sans délai.' },
                { h: 'L’essor des montres connectées comme dispositif de surveillance rythmique', p: 'Avant l’avènement de ces technologies, le suivi de la fréquence cardiaque restait cantonné au contexte sportif, à visée essentiellement performative. Aujourd’hui, on observe une démocratisation massive de l’utilisation des montres connectées comme véritable dispositif médical de surveillance en rythmologie, la spécialité dédiée à l’étude et à la prise en charge des troubles du rythme cardiaque. Certains modèles bénéficient désormais d’une reconnaissance en tant que dispositif médical, avec des algorithmes de détection d’irrégularité rythmique validés cliniquement, renforçant leur intérêt en pratique courante.' },
                { h: 'En pratique : deux populations de patients concernées', p: <><strong>Chez les patients asymptomatiques.</strong> Cette approche est particulièrement pertinente chez les patients à risque de fibrillation atriale infraclinique, arythmie dont la prévalence est élevée, pouvant atteindre un adulte sur quatre à partir de 40 ans, et qui expose à un risque accru d’AVC ischémique et d’insuffisance cardiaque. Les algorithmes de détection d’irrégularité du rythme cardiaque intégrés à la montre permettent d’alerter le patient et de l’inciter à réaliser un électrocardiogramme depuis son dispositif. Le diagnostic précoce d’une fibrillation atriale ainsi obtenu permet la mise en place rapide d’un traitement adapté, notamment anticoagulant, limitant significativement le risque de complications associées à cette arythmie, en particulier chez les patients porteurs de facteurs de risque cardiovasculaires ou d’antécédents évocateurs.</> },
                { p: <><strong>Chez les patients symptomatiques.</strong> Cette technologie trouve également tout son intérêt chez les patients présentant des accès de palpitations itératifs, dont le caractère bref et imprévisible rend le diagnostic difficile par les outils de monitoring conventionnels. En documentant l’épisode symptomatique par un électrocardiogramme réalisé directement depuis la montre connectée au moment même de la crise, il devient possible d’objectiver précisément la nature de l’arythmie et de proposer une prise en charge thérapeutique ciblée et adaptée.</> },
                { h: 'Cas clinique', p: 'À titre d’illustration, un patient présentant des accès itératifs de palpitations a pu, grâce à sa montre connectée, enregistrer un électrocardiogramme lors d’un de ses épisodes symptomatiques survenus à domicile. Ce tracé a objectivé une tachycardie supraventriculaire très rapide, à 190 battements par minute, permettant d’orienter le diagnostic vers une maladie de Bouveret (réentrée intra-nodale). Ce diagnostic, établi grâce à la documentation électrocardiographique fournie par le patient lui-même, a permis la mise en place d’un traitement curatif par ablation, intervention mini-invasive ayant permis la guérison définitive de cette arythmie.' },
                { p: 'Ce cas clinique illustre parfaitement l’apport diagnostique de ces outils connectés, qui, en permettant au patient d’être acteur de la documentation de ses symptômes, transforment la prise en charge rythmologique moderne.' },
              ]} />}
          />

          <Route path="/faq" element={<Faq />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Article />} />

          <Route
            path="/mentions-legales"
            element={<Simple path="/mentions-legales" crumbs={[{ label: 'Mentions légales' }]}
              eyebrow="Légal" title="Mentions légales" cta={false}
              answer="Informations légales relatives au site du Dr Sana Amraoui."
              blocks={[{ p: 'Éditrice : Dr Sana Amraoui, rythmologue. Contenu informatif ne se substituant pas à une consultation médicale. Hébergement et coordonnées complètes à préciser.' }]} />}
          />
          <Route
            path="/politique-confidentialite"
            element={<Simple path="/politique-confidentialite" crumbs={[{ label: 'Confidentialité · RGPD' }]}
              eyebrow="Légal · RGPD" title="Politique de confidentialité" cta={false}
              answer="Vos données de santé sont traitées conformément au RGPD."
              blocks={[{ p: 'Les données transmises via le formulaire sont utilisées uniquement pour traiter votre demande. Aucun cookie de suivi publicitaire. Analytics respectueux de la vie privée (sans consentement requis). Vous disposez d’un droit d’accès, de rectification et d’effacement.' }]} />}
          />

          <Route
            path="*"
            element={<Simple path="/404" crumbs={[{ label: 'Page introuvable' }]}
              eyebrow="Erreur 404" title="Cette page a perdu le rythme" cta={false}
              answer="La page que vous cherchez n’existe pas ou a été déplacée."
              blocks={[{ p: 'Revenez à l’accueil, ou prenez directement rendez-vous.' }]} />}
          />
        </Routes>
      </main>
      <Footer />
      <FloatingCall />
      <StickyBookingBar />
    </>
  )
}
