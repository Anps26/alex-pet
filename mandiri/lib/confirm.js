"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saysSerious = exports.saysYes = exports.saysHarmless = exports.saysJoke = void 0;
// "Ini beneran atau becanda?" : how the answer is read. Only reading here, the state is in jawaban.ts.
const kata_1 = require("./kata");
const clean = (text) => (0, kata_1.dasar)(text).replace(/[^a-z0-9? ]+/g, ' ').replace(/\s+/g, ' ').trim();
const both = (text) => [clean(text), (0, kata_1.katakan)(text).join(' ')];
const NOT_A_JOKE = /\b(?:ga|gak|engga|enggak|nggak|bukan|not|no|never|aint|isnt|kapan|siapa yang|who is) (?:(?:lagi|a|even|gua|kok) )?(?:becanda\w*|bercanda\w*|canda\w*|jok\w+|kidding|main main|playing)\b/;
const JOKE = /\b(?:becanda\w*|bercanda\w*|canda|candaan|joking|kidding|jk|main main|boong|bohong|playing around|messing with you)\b/;
const ONLY_JOKE = /^(?:(?:haha|lol|wkwk|sorry|maaf|just|only|cuma|its|it is|it was|that was|this is|was|a|nah|no|relax|santai|bos|boss|lex|alex) )*(?:joke|jokes)(?: (?:lol|haha|wkwk|kok|doang|aja|bos|boss|lex|alex|sorry|man|bro))*$/; // not "tell me a joke"
const STORY = /\b(?:film|movie|game|lagu|lirik|lyrics?|song|novel|drakor|drama|serial|meme|mimpi|dream|quote|series|show)\b/;
const HARMLESS = /^(?:(?:ga|engga|no|nah|tenang|santai|relax|gua|i am|im|kita|we are|semua|everyone is|all|kok|udah|bos|boss|lex|alex|its|it is) )*(?:aman|fine|safe|ga (?:papa|apa apa|kenapa kenapa)|gapapa|baik baik aja|ok|okay|good)(?: (?:kok|bos|boss|lex|alex|aja|semua|now|thanks|makasih|sih))*$/;
const YES = /^(?:(?:eh|ih|iya|ya|yes|yeah|yep|yup|bos|boss|lex|alex|emang|sumpah|please|tolong) )*(?:iya|ya|yes|yeah|yep|yup|beneran|bener|betul|serius\w*|sungguhan|real|its real|it is real|this is real|for real|i mean it|sadly|sayangnya)\b/;
const OWN = '(?:gua|gue|gw|gwe|aku|saya|i am|im|i m|ini|this is|its|it is|beneran|sumpah|dead|bener)';
// Said by themselves, at any time: "ih gua serius", "im serious", "gua ga becanda".
const EXPLICIT = new RegExp(`^(?:(?:ih|eh|ah|oh|tapi|but|lah|woi|bro|dude|man|no|ga|engga|bos|boss|lex|alex|tolong|please|really|so|actually|tau|kok|dong|beneran|sumpah) )*(?:${OWN} )+(?:(?:lagi|tuh|emang|really|being|dead|so|actually|beneran|for) )*(?:serius\\w*|serious|beneran|for real|real)(?: (?:ini|nih|tau|loh|lah|bos|boss|lex|alex|dong|sih|now|here|man|bro|banget|ya|soal (?:ini|itu|yang tadi)|about (?:this|it|that)|kali ini))*$`);
const BARE = /^(?:(?:ih|eh|bos|boss|lex|alex|ini) )*(?:serius\w*|beneran|sungguhan|for real|seriously|i mean it|sumpah)(?: (?:ini|nih|loh|lah|bos|boss|lex|alex|dong|tau|sih|kok))*$/;
const saysJoke = (text) => both(text).some(t => t.split(' ').length <= 9 && (JOKE.test(t) || ONLY_JOKE.test(t)) && !/\b(?:ayo|yuk|mau|pengen|diajak|bikin|temenin|ajak|let us|want)\b/.test(t)) && !both(text).some(t => NOT_A_JOKE.test(t));
exports.saysJoke = saysJoke;
const saysHarmless = (text) => (0, exports.saysJoke)(text) || both(text).some(t => HARMLESS.test(t) || (t.split(' ').length <= 7 && STORY.test(t) && !/\b(?:bukan|not|ga)\b/.test(t)));
exports.saysHarmless = saysHarmless;
const saysYes = (text) => !/\?/.test(text) && !(0, exports.saysJoke)(text) && both(text).some(t => YES.test(t) || NOT_A_JOKE.test(t));
exports.saysYes = saysYes;
// 'always' = clear by itself; 'after' = only about something heavy just before ("beneran" is often "really?").
const saysSerious = (text) => /\?/.test(text) || (0, exports.saysJoke)(text) ? null : both(text).some(t => EXPLICIT.test(t) || (NOT_A_JOKE.test(t) && t.split(' ').length <= 6 && !/\b(?:dia|he|she|lu|you)\b/.test(t))) ? 'always' : both(text).some(t => BARE.test(t)) ? 'after' : null;
exports.saysSerious = saysSerious;
