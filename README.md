# COMEDIAN 😂

App de piadas em React Native (Expo) — *rir é o melhor remédio*.

## Sobre

O COMEDIAN reúne piadas em português separadas em 30 categorias — de trocadilhos e piadas de nerd a tiozão, futebol e programadores. Você escolhe uma categoria, lê uma piada por vez num cartão grande, favorita as melhores, compartilha com os amigos e acompanha o que já leu no histórico. Conteúdo pesado tem aviso, e as piadas adultas ficam desligadas até você ativar "Linguagem imprópria".

| Boas-vindas | Categorias | Piada |
|:---:|:---:|:---:|
| <img src="docs/screenshots/inicio.png" width="240" alt="Tela de boas-vindas"> | <img src="docs/screenshots/categorias.png" width="240" alt="Lista de categorias"> | <img src="docs/screenshots/piada.png" width="240" alt="Leitor de piadas"> |
| **Favoritas** | **Histórico** | **Configurações** |
| <img src="docs/screenshots/favoritas.png" width="240" alt="Piadas favoritas"> | <img src="docs/screenshots/historico.png" width="240" alt="Histórico de leitura"> | <img src="docs/screenshots/configuracoes.png" width="240" alt="Configurações"> |

### Categorias
😈 Trocadilhos · 💀 Humor negro · 👱‍♀️ Piadas de loiras · ⚡ Piadas curtas · 🤓 Piadas de nerd · ❤️ Piadas de casal · 🎲 Aleatórias · 🤦 Piadas ruins · 👨‍👩‍👧 Família · 👨‍👧 Piadas de pai · 🏫 Escola · 💼 Trabalho · 💻 Programadores · 🎮 Gamers · 🤖 Inteligência Artificial · 🐶 Animais · 🍻 Bar e boteco · ⚽ Futebol · 🩺 Médicos · 👮 Polícia · 🚗 Trânsito · 💰 Dinheiro · 🍔 Comida · 🧒 Infantis · 🧓 Tiozão · 🎤 Stand-up · 📱 Internet · 🧠 Inteligentes · 🔞 Adultas · 🔥 Em alta

## Telas
- **Boas-vindas** — logo, "Começar a rir", "Entrar" e login social (visual).
- **Categorias** — 30 categorias com busca; Adultas só aparecem com "Linguagem imprópria" ligada; Humor negro mostra aviso.
- **Piada** — cartão com a piada, compartilhar, favoritar, embaralhar, "Próxima piada" e progresso `n / 20`.
- **Favoritas** — filtros Todas / Curtidas / Recentes.
- **Histórico** — filtros Todas / Lidas / Recentes, com botão de limpar.
- **Configurações** — estilo favorito, quantidade por vez, modo noturno, linguagem imprópria, piada do dia e horário.

Favoritas, histórico e configurações ficam salvos no aparelho (AsyncStorage).

## Rodar
```bash
npm install
npx expo start
```
Abra no Expo Go (Android/iOS) ou pressione `w` para web.

## Estrutura
```
App.js                 navegação (stack + abas)
src/data/jokes.json    categorias e piadas
src/data/index.js      sessões, contagem, "Em alta"
src/context/           estado global + persistência
src/screens/           telas
src/components/ui.js   cabeçalho, chips, itens de lista, logo
```

> A "Piada do dia" só guarda a preferência; notificações reais precisam de `expo-notifications`.

## Prévia web e imagens
`preview/` tem uma versão web navegável do app (usada no artifact). Depois de mudar `src/data/jokes.json` ou `preview/template.html`:
```bash
python3 preview/build.py
```
Cada tela abre direto pelo endereço: `#inicio`, `#categorias`, `#piada`, `#favoritas`, `#historico`, `#configuracoes` — é assim que as imagens de `docs/screenshots/` foram geradas.
