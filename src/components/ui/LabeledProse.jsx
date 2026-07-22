import { Fragment, isValidElement, Children, cloneElement } from 'react'

/**
 * Habillage anti-pavé (feedback Maneesh v2) — SANS toucher au verbatim.
 * Un paragraphe qui COMMENCE par un <strong> (motif « Définition : … », « Symptômes : … »,
 * « Traitement : … », ou un sous-type « La tachycardie… : … ») est rendu en RANGÉE À PICTO :
 * filet or à gauche + icône SVG maison + le paragraphe intact. Le <svg> est absolu et
 * aria-hidden (aucun nœud texte) → le textContent reste identique (preuve GEO/verbatim).
 * On reste sur un <p> pour que l'espacement des accordéons/sections continue de s'appliquer.
 */

// ─── Pictos maison (or/bordeaux), viewBox 20×20, stroke rond. Zéro texte. ───
const ICONS = {
  // Définition → cercle info
  definition: (
    <>
      <circle cx="10" cy="10" r="7.4" />
      <path d="M10 9v4.4" />
      <path d="M10 6.4h.01" />
    </>
  ),
  // Symptômes → tracé ECG
  symptomes: <path d="M2 10.5h3l1.6-4.3 2.7 8.4 2-6 1.4 2.4H18" />,
  // Cause → loupe
  cause: (
    <>
      <circle cx="8.8" cy="8.8" r="5.3" />
      <path d="M16.5 16.5l-3.7-3.7" />
    </>
  ),
  // Traitement → croix médicale dans un cercle
  traitement: (
    <>
      <circle cx="10" cy="10" r="7.4" />
      <path d="M10 6.6v6.8M6.6 10h6.8" />
    </>
  ),
  // Générique (sous-types) → losange or
  generic: <path d="M10 3.8 16.2 10 10 16.2 3.8 10Z" />,
}

function DefIcon({ kind, className = '' }) {
  const gold = kind === 'generic'
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${gold ? 'text-or-patine' : 'text-bordeaux'} ${className}`}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[kind] || ICONS.generic}
    </svg>
  )
}

// Extrait (LECTURE SEULE) le texte d'un <strong> en tête de paragraphe, sinon null.
function leadStrongText(node) {
  if (!isValidElement(node) || node.type !== Fragment) return null
  const kids = Children.toArray(node.props.children)
  const first = kids[0]
  if (isValidElement(first) && first.type === 'strong') {
    return Children.toArray(first.props.children)
      .filter((c) => typeof c === 'string')
      .join('')
      .trim()
  }
  return null
}

function pickIcon(label) {
  const l = (label || '').toLowerCase()
  if (l.startsWith('déf') || l.startsWith('def')) return 'definition'
  if (l.startsWith('sympt')) return 'symptomes'
  if (l.startsWith('cause') || l.startsWith('origine')) return 'cause'
  if (l.startsWith('trait')) return 'traitement'
  return 'generic'
}

/** Vrai si le nœud est un paragraphe menant par un <strong> (→ rangée à picto). */
export function isLabeled(node) {
  return leadStrongText(node) != null
}

/**
 * Rend un paragraphe : rangée à picto si mené par un <strong>, sinon prose simple.
 * @param node   contenu du paragraphe (string ou fragment JSX) — jamais modifié
 * @param pCls   classes de corps (Inter éditorial) appliquées au <p>
 * @param className  espacement fourni par le parent (mt-x)
 */
export default function LabeledProse({ node, pCls = '', className = '' }) {
  const label = leadStrongText(node)
  if (label == null) return <p className={`${pCls} ${className}`}>{node}</p>
  const kind = pickIcon(label)
  return (
    <p className={`relative border-l-2 border-or/30 pl-9 ${pCls} ${className}`}>
      <DefIcon kind={kind} className="absolute left-3 top-[0.28em]" />
      {node}
    </p>
  )
}

/**
 * Décore, dans un arbre JSX déjà écrit (bodies d'accordéon FA/Ablation), chaque <p>
 * de PREMIER NIVEAU mené par un <strong> → rangée à picto (même rendu que LabeledProse).
 * On clone le <p> (mêmes enfants, dans le même ordre) en préfixant le <svg> absolu :
 * le textContent est INCHANGÉ (verbatim/GEO). Les nœuds non-<p> (composants, prose libre)
 * sont laissés tels quels → sûr sur les bodies « Simple » (qui sont des composants).
 */
export function decorateParagraphs(body) {
  const decorate = (child) => {
    if (!isValidElement(child) || child.type !== 'p') return child
    const kids = Children.toArray(child.props.children)
    const first = kids[0]
    if (!(isValidElement(first) && first.type === 'strong')) return child
    const label = Children.toArray(first.props.children)
      .filter((c) => typeof c === 'string')
      .join('')
      .trim()
    const kind = pickIcon(label)
    return cloneElement(
      child,
      { className: `relative border-l-2 border-or/30 pl-9 ${child.props.className || ''}`.trim() },
      <DefIcon key="__picto" kind={kind} className="absolute left-3 top-[0.28em]" />,
      ...kids,
    )
  }
  if (isValidElement(body) && body.type === 'p') return decorate(body)
  if (isValidElement(body) && body.type === Fragment) {
    return <>{Children.map(body.props.children, decorate)}</>
  }
  return Children.map(body, decorate)
}
