# Alex

Alexander Maximus von Schwartz the 3rd, a pet manul for your terminal. Bahasa Indonesia di bawah.

## Claude Code version

    git clone https://github.com/Anps26/alex-pet.git
    cp -R alex-pet/manul ~/.claude/skills/manul

Start a new session and type `/manul` to call him. Details: [manul/README.md](manul/README.md).

If you have a Claude Code `/buddy`, Alex picks up its name and hangs out with it; if you don't, he plays by himself. Wrong guess? `/manul buddy <name>`, `/manul buddy off` or `/manul buddy auto`.

Longer chats: `/lex <message>` (or `/alex`) gets a full reply and remembers the conversation. `/lex` on its own turns chat mode on: everything you type goes to Alex, not Claude, until you type `bye` or `/lex` again.

## Standalone version (no Claude Code, no AI)

Needs Node.js 18+.

    cd alex-pet/mandiri
    node alex.js

Details: [mandiri/README.md](mandiri/README.md).

## Bahasa Indonesia

- Versi Claude Code: salin folder `manul` ke `~/.claude/skills/manul`, buka sesi baru, lalu ketik `/manul` untuk memanggilnya. Lihat [manul/README.id.md](manul/README.id.md).
- Versi mandiri: `cd mandiri` lalu `node alex.js`.

## Update

    cd alex-pet && git pull

Versi Claude Code: hapus `~/.claude/skills/manul`, salin ulang folder `manul`, lalu `/reload-plugins`.

Alex checks the version number on GitHub when he starts (nothing is sent) and tells you when a new one is out. / Alex ngecek nomor versi di GitHub waktu dibuka (tidak mengirim apa pun) dan memberi tahu kalau ada yang baru.

## License

MIT, see [LICENSE](LICENSE).
