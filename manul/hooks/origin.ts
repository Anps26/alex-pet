// "Why are you so annoying?", "who taught you that?": he has a ready answer, so the model is not asked. Pure functions.
import type { Bahasa } from './bahasa'

const TRAIT = String.raw`tengil|nyebelin|ngeselin|rese|reseh|sarkas\w*|sassy|julid|jutek|narsis|narsistik|songong|sombong|belagu|nyolot|bacot|judgy|judes|annoying|sarcastic|savage|toxic|usil|jail|jahil|lebay`
const TRAIT_EN = String.raw`annoying|irritating|sassy|sarcastic|snarky|rude|cocky|smug|mean|cheeky|arrogant|vain|narcissistic|full of yourself|judgy|judgmental|judgemental|bratty|a brat|such a brat|dramatic|petty|savage`
const YOU = String.raw`(?:lu|lo|loe|elu|elo|kamu|alex|lex)`
const MUCH = String.raw`(?: (?:banget|bgt|amat|sih|deh|ya|dah|kayak|kek|gini|gitu|terus|mulu|ke gua|ke gue|ke gw|sama gua|sama gue))*`
const WHY = String.raw`(?:kenapa|knp|napa|ngapa|kok|mengapa)`
const ID = [
  new RegExp(String.raw`\b${WHY}(?: sih)? ${YOU}(?: (?:tuh|itu|kok|sih|jadi|bisa|makin|selalu|suka|orangnya))* (?:${TRAIT})\b`),
  new RegExp(String.raw`^${YOU} ${WHY}(?: (?:sih|jadi|bisa|makin))* (?:${TRAIT})\b`),
  new RegExp(String.raw`\b${WHY}(?: sih)?(?: (?:jadi|bisa))? (?:${TRAIT})${MUCH} ${YOU}\b`),
  new RegExp(String.raw`^${WHY}(?: sih)?(?: (?:jadi|bisa))? (?:${TRAIT})${MUCH}$`), // his name was already taken off the front
  new RegExp(String.raw`^${WHY}(?: sih)? ${YOU}(?: jadi)?(?: (?:kayak|kek))? (?:gini|begini)${MUCH}$`),
  new RegExp(String.raw`\b(?:siapa|sapa)(?: sih)? (?:yang |yg )?(?:ngajarin|ngajar|ngedidik|didik) ${YOU}(?:${MUCH}| (?:jadi |biar )?(?:${TRAIT})${MUCH})$`),
  new RegExp(String.raw`^(?:${YOU} )?(?:diajarin|belajar)(?: (?:${TRAIT}))?(?: (?:sama|ama|dari))? (?:siapa|sapa|mana)(?: sih)?(?: ${YOU})?(?: sih)?$`),
]
const EN = [
  new RegExp(String.raw`\bwhy(?: the hell)?(?: are| r|'re)? (?:you|u|ya)(?: (?:always|being|getting|such|so|this|that|all|really|just|like))* (?:${TRAIT_EN})\b`),
  /^(?:but |so )?why(?: are| r|'re) (?:you|u) (?:like this|like that|this way|the way you are)$/,
  new RegExp(String.raw`\bwho (?:taught|raised|trained) (?:you|u)(?: (?:that|this|to be|to act|be|so|like this|like that|manners|(?:${TRAIT_EN})))*$`),
  new RegExp(String.raw`\bwho made (?:you|u)(?: so| this| such)* (?:${TRAIT_EN}|like this|like that|this way)$`),
  new RegExp(String.raw`\bwhere did (?:you|u) (?:get|learn)(?: (?:that|this|your|the|all|to be|so))* (?:attitude|sass|personality|sarcasm|character|${TRAIT_EN})\b`),
]
// Said by somebody who is hurt or means it: no canned joke, the model answers with care.
const SERIOUS = /\b(?:serius|sedih|nangis|sakit hati|tersinggung|capek|cape|stres\w*|depresi|serious\w*|sad|hurt|hurts|crying|cry|upset|depressed|tired|not funny|ga lucu|gak lucu)\b/

// The language he was asked in, or null when it is another question.
export function asksOrigin(text: string): Bahasa | null {
  const t = text.toLowerCase().replace(/\u2019/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (!t || t.split(' ').length > 12 || SERIOUS.test(t)) return null
  return ID.some(r => r.test(t)) ? 'id' : EN.some(r => r.test(t)) ? 'en' : null
}

export const ORIGIN: Record<Bahasa, readonly string[]> = {
  id: [
    '*angkat bahu* ya gua dibikin sama andhika, dan dia ngewarisin semua sifat dan karakternya ke gua. so u can call me mini him i suppose',
    '*nyengir* salahin andhika. dia yang bikin gua, sifatnya nurun semua. gua cuma versi mini yang lebih ganteng',
    '*kibas rambut* ini warisan. andhika yang bikin gua, satu paket sama mulutnya. mini him lah istilahnya',
    '*lirik* protesnya ke andhika. gua dibikin dari sifat dia semua, tinggal ditambah bulu sama ekor',
    '*nopang dagu* bukan diajarin, diturunin. andhika bikin gua mirip dia. mini andhika, tapi kerjanya tidur',
    '*jilat paw* andhika yang bikin, karakternya dia copy paste ke gua. tapi kalo dipikir, yang asli lebih parah',
  ],
  en: [
    '*shrugs* andhika made me and handed down his whole personality. so you can call me mini him, i suppose',
    '*grins* blame andhika. he built me and i inherited everything. i\'m the mini version, just prettier',
    '*strikes pose* it\'s hereditary. andhika made me, attitude included. mini him, with better fur',
    '*side-eye* complaints go to andhika. i\'m all his traits plus a tail',
    '*rests chin* nobody taught me, i inherited it. andhika made me just like him. mini him, but i nap for a living',
    '*licks paw* andhika made me and copy-pasted his character. but what if the original is worse?',
  ],
}
// Never the same answer twice in a row.
export function originAnswer(language: Bahasa, last: string | null, random: () => number): string {
  const left = ORIGIN[language].filter(s => s !== last)
  return left[Math.min(left.length - 1, Math.floor(random() * left.length))]!
}
