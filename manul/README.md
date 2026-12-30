# Alexander Maximus von Schwartz the 3rd

[Bahasa Indonesia](README.id.md)

A pet manul (a wild cat) who lives above the Claude Code prompt. He wanders around, eats, sleeps, nags you to take breaks, and answers questions. Some answers are right. Some are nonsense.

## Meet him

| | |
| --- | --- |
| Full name | Alexander Maximus von Schwartz the 3rd |
| Nicknames | Alex, Lex, Alexander |
| Species | manul (Pallas's cat), silver grey |
| Hobbies | sleeping, rolling around, chasing his own tail |
| Food | pika (a small mammal, what Pallas's cats eat in the wild) |
| Talent | a genius who plays dumb |
| Hates | being woken up mid-nap |
| Motto | "i knew that, i just can't be bothered" |

He can answer your questions: facts, maths, or just listening to you vent. Try `lex what is the capital of Japan?`.

## Install

1. Put this `manul` folder in `~/.claude/skills/`, so you get `~/.claude/skills/manul`.
2. Open a new Claude Code session in your terminal.

Needs a recent Claude Code (built on 2.1.354).

## Language

He follows your device. If its language is Indonesian or its region is Indonesia (`en_ID`, for example), he speaks Indonesian. Otherwise he speaks English.

- `/manul lang en` or `/manul lang id`: choose yourself. He remembers it.
- `/manul lang auto`: follow the device again.
- `/manul lang`: show the current one.

Questions are still answered in the language you ask them in, and the commands below work in both languages.

## Use

### Talk to him

Say `lex`, `alex`, or `alexander`. He answers the message himself and it is not passed on to Claude.

- At the start: `lex will it rain tomorrow?`
- In the middle or at the end, if the message is short (8 words at most): `what are you doing lex?`

If a message is for Claude, leave his name out. Messages with work words such as make, change, fix, or error still go to Claude, unless they start with his name. So if you know a human called Alex, don't start a message to Claude with that name.

### Move him around

| You say | He |
| --- | --- |
| `come here lex` | walks over to the left |
| `go away lex` or `lex you're in the way` | moves to the right, then sulks |
| `go play with pal lex` | plays at the far right and stays there for 2 minutes |

`lex lie down` (or `lex relax`) has him stretch out, wide awake. `lex take a nap` puts him to sleep for a minute. `lex stretch` (or `/manul stretch`) plays one animation.

These need his name. Freer sentences work too, such as `lex keep me company` or `lex you're so distracting`.

### Everything else

- `/manul`: call him or send him away. Every session starts without him, so he takes no space until you call. He walks in over the edge of the screen, or comes running from the horizon and skids to a stop; he leaves either way too. `/manul far` and `/manul side` pick one. In a small terminal it is always the edge.
- `/manul name Sam` and `/manul call captain`: tell him your name and what to call you. He asks both the first time you call him; `skip` is fine. `/manul meet` asks again.
- There is one Alex. With the terminal or desktop version on the same computer he is in one place at a time: calling him here makes him walk out over there first. `lex go to the desktop`, `lex go to the terminal` (or `/manul desktop`, `/manul terminal`) send him there, `go to claude` brings him back. If that place is closed, he says so and stays.
- `/manul feed` and `/manul water`, or `lex here is some water`: fill his bowls. The energy row shows how full he is. When they run empty he complains once, then helps himself.
- `/manul about`: how close you are, and what he knows about you. Shown on your screen, not sent to Claude.
- `/manul date 12-31 new year`: a day he should celebrate. `/manul date` lists them, `/manul date remove 12-31` removes one.
- `/manul story`: play a short routine now, such as football, a drink, then a lie-down.
- `lex gelinding` or `/manul gelinding`: he rolls, bonks the screen edge, complains, and carries on. `/manul tail` and `/manul bonk` are his other mishaps.
- Hover over him (or `/manul energy`) to see his energy bar. While he sleeps it refills.
- `/manul news`: he reads headlines (Antara, BBC) and jokes about them, politics included. On by default: every 3 hours while you are active it uses one Haiku call. Topics: `campur`, `lokal`, `bola`, `teknologi`, `sains`; `/manul news off` stops it.
- `/manul copy`: he can pick up a little of your style: slang, humour, temper, habits, interests. Off until you type `/manul copy on`. `/manul copy off` stops it, `/manul copy` shows what he learned, `/manul copy clear` erases it.
- `/manul mood`: today's mood. It changes daily: normal, lazy, clingy, cheerful, grumpy.
- `/manul gesture dance`: play one animation. Choices: think, jump, stretch, ball, type, dance, surprised, peek, butterfly, box, coffee, blanket, roll, flip, tail, bonk, melt, play dead, chess, write a formula, read a book, scroll your phone, catch fireflies, sneeze, hiccup, look in the mirror, wear your crown, use an umbrella, brush your teeth, use the telescope, meditate, eat ice cream, play guitar, slow clap, roll your eyes, cook something. `lex play dead` or `lex brush your teeth` works too.
- He keeps his own schedule: meditation before dawn, teeth and mirror in the morning, ice cream at noon, guitar and a book in the afternoon, chess, telescope and cooking in the evening, his phone after midnight. Moods show as well: clingy means fainting and a crown, grumpy means slow claps and eye rolls.
- He watches how work goes: passing tests get a dance, three failures in a row get some company, commits get a stamp. Long turns make him check the clock and doze off.
- Click him: pet him, or wake him if he is asleep.
- After about an hour of non-stop coding he tells you to take a break, then repeats every 15 minutes. The count resets when you pause for more than 10 minutes.

## Good to know

- All your sessions share one Alex. Show him in two windows and he does the same thing in both.
- He fits the room he has. Short or narrow terminals get just his head, then a one-line face.
- He sleeps like a real Pallas's cat, mostly at midday and at night, but stays awake while you are working. Nothing automatic wakes him up.
- To react to work he looks at whether a command passed or failed. Commands and their output are never saved.
- Your name and what he calls you are stored on your computer. They are sent along with your chat messages to Haiku, so leave them out if you mind.
- The terminal and desktop versions share your name, dates, his food and water, and how close you are, in `~/.alex-pet.json`. So a name you typed there is sent to Haiku here as well. `~/.alex-pet-presence` only says where he is, and `~/.alex-pet-news.json` holds the last headlines for the other two to read; `/manul news off` deletes it.
- Each question or free-form request uses one Haiku model call from your own account.
- With `/manul copy on` he reads what you type to him and to Claude. After 15 or more messages, at most once every 6 hours, those messages go to Haiku on your account. Code, links, paths, numbers, and most names are removed first, as are long messages and ones on health, money, or feelings that he recognises. Only words from a fixed list are saved, in `~/.claude/alex-character.txt`. Your messages are never saved. He drops the style for serious topics.
- About 40% of his answers are wrong on purpose. Don't take his word for anything.
- He records the hours you use Claude Code (numbers only, stored on your computer) so his greetings fit.
- When a session opens he reads your device's language setting (`AppleLocale` on macOS, `LANG` and friends elsewhere). It is not sent anywhere.
- Change how often he talks nonsense in `hooks/jawab.ts`.
