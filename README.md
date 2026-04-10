# JoiÓtica – Landing Page

Landing page institucional da **JoiÓtica**, loja de joalheria e ótica localizada em Ituiutaba-MG. Desenvolvida com HTML, CSS e JavaScript puros, sem frameworks ou dependências externas.

---

## Estrutura de arquivos

```
Landin page/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── logo-joiotica.png
    ├── logo-joiotica-png.png
    └── images/
        └── marcas/
            ├── essilor.png
            ├── hoya.png
            ├── haytek.png
            └── uber-lentes.png
```

---

## HTML — `index.html`

O arquivo HTML é dividido em seções semânticas, cada uma com uma responsabilidade clara:

### Seções

| Seção | ID / Classe | Descrição |
|---|---|---|
| Navegação | `<nav>` | Barra fixa com logo, links e botão hambúrguer |
| Menu mobile | `#mobileMenu` | Menu lateral deslizante para dispositivos móveis |
| Hero | `.hero` | Tela inicial com título, descrição e botão de contato |
| Lentes | `#lentes` | Apresentação das fábricas de lentes parceiras |
| Catálogo | `#catalogo` | Botões de categoria e painéis de marcas |
| Diferenciais | `#diferenciais` | Cards com os pontos fortes da loja |
| CTA | `#contato` | Chamada para ação via WhatsApp |
| Rodapé | `<footer>` | Links, contato e créditos |

### Catálogo — painéis de marcas

O catálogo funciona com quatro botões de categoria que, ao serem clicados, exibem um painel com as marcas correspondentes:

- `#painel-solar` — Óculos Solar (9 marcas)
- `#painel-grau` — Óculos de Grau (13 marcas)
- `#painel-relogios` — Relógios (2 marcas)
- `#painel-joias` — Joias em Ouro 18k

A visibilidade dos painéis é controlada pela classe `.open`, adicionada e removida via JavaScript.

---

## CSS — `css/style.css`

### Variáveis globais

Definidas em `:root`, facilitam a manutenção das cores do projeto:

```css
--azul:        #11315e   /* cor principal */
--lilas:       #9692c5   /* destaque / hover */
--branco:      #ffffff
--cinza-claro: #f5f5f7   /* fundo dos cards */
--cinza-texto: #444
--sombra:      0 4px 32px rgba(17,49,94,0.13)
```

### Organização

O CSS segue uma estrutura top-down acompanhando a ordem do HTML:

1. Reset e variáveis
2. Navegação e menu mobile
3. Hero
4. Seção genérica (`.section`, `.section-title`, etc.)
5. Lentes (`#lentes`) — com seletor específico `#lentes .marca-card` para não conflitar com os cards do catálogo
6. Catálogo — botões de categoria, painéis e cards de marcas (`.marcas-painel .marca-card`)
7. Diferenciais
8. CTA
9. Footer
10. Media queries

> **Atenção:** `.marca-card` existe em dois contextos diferentes — seção lentes e painéis do catálogo. Por isso os estilos são escopados com `#lentes .marca-card` e `.marcas-painel .marca-card` para evitar conflitos.

### Responsividade

O layout é mobile-first em comportamento, com três breakpoints:

| Breakpoint | Alvo |
|---|---|
| `max-width: 900px` | Tablet — ativa hambúrguer, empilha colunas |
| `max-width: 600px` | Mobile — ajusta fontes, padding e grids |
| `max-width: 390px` | Mobile pequeno — refinamentos adicionais |

Recursos específicos para mobile:
- `-webkit-tap-highlight-color: transparent` — remove o realce azul no toque (iOS/Android)
- `env(safe-area-inset-bottom)` — respeita a barra home do iPhone
- `100dvh` no menu mobile — evita bug de altura no Safari
- `-webkit-backdrop-filter` — blur funciona no Safari

---

## JavaScript — `js/main.js`

O arquivo contém três funções responsáveis pela interatividade da página.

### `toggleMenu()`

Abre e fecha o menu mobile lateral. Alterna a classe `.open` nos elementos `#mobileMenu`, `#mobileOverlay` e `.nav-hamburger`. Quando o menu está aberto, bloqueia o scroll da página com `document.body.style.overflow = 'hidden'`.

```js
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.querySelector('.nav-hamburger');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
  btn.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}
```

### `toggleCategoria(id)`

Gerencia a abertura dos painéis de marcas no catálogo. Recebe o `id` da categoria (`'solar'`, `'grau'`, `'relogios'` ou `'joias'`).

- Se o painel clicado já está aberto, chama `fecharPainel()` e encerra
- Se outro painel estava aberto, fecha-o primeiro
- Adiciona `.active` no botão da categoria selecionada
- Adiciona `.open` no painel correspondente
- Rola a página suavemente até o painel após 50ms

```js
function toggleCategoria(id) {
  // fecha o painel anterior se houver
  // abre o novo painel e marca o botão como ativo
  // rola até o painel com scroll suave
}
```

### `fecharPainel(id)`

Remove a classe `.open` do painel indicado, remove `.active` de todos os botões de categoria e reseta a variável `aberto` para `null`.

---

## Contato

- **WhatsApp:** (34) 3261-1188
- **Instagram:** [@joioticaituiutaba](https://www.instagram.com/joioticaituiutaba)
