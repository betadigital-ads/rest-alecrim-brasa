> **Projeto fictício de portfólio.** «Alecrim & Brasa — Bistro e Café» não existe: nome, morada, telefone, email, avaliações e redes sociais são inventados para demonstração. O formulário de contacto está em modo demo (não envia nada).

# Objetivo
Landing page de menu digital do restaurante fictício **Alecrim & Brasa — Bistro e Café** (Rua das Brasas 12, 1100-000 Lisboa · +351 210 000 000 · geral@alecrimebrasa.pt). Os clientes abrem-na no telemóvel, através do QR code na mesa ou do Google, para ver o menu e reservar pelo WhatsApp.

- O briefing completo está em `docs/referencias/PROMPT.txt`.
- O estilo é noir e dourado:
  - Cores: `#0F0F0F` / `#1E1E1E` / `#C9A96E` / `#F5F0E6` / `#8C8C8C`.
  - Tipografia: Cormorant Garamond com Manrope.
- Também tem de ter: versão PT/EN, design mobile first, cumprimento de WCAG AA e SEO local.

## Estado atual
**A página está construída e verificada.** Funciona; é uma demonstração com dados fictícios.

Verificações feitas:
- **Layout:** screenshots via CDP a 375, 768 e 1280 px, em PT e EN. Não há overflow horizontal e as imagens carregam todas.
- **Interação:** o scrollspy dos chips e o fade de entrada funcionam.
- **Menu:** os 44 pratos e preços foram comparados linha a linha com o menu impresso. Os 46 preços estão todos no formato `12,00 €`.
- **Código:** o JSON-LD é válido, não há IDs duplicados nem âncoras sem alvo, e o JS não tem erros de sintaxe.

**Marcadores por preencher.** Aparecem na página como `[…]` com contorno dourado tracejado.

| Marcador | Notas |
|---|---|
| `[DOMÍNIO]` | Usado no `og:url`, no `og:image` e no JSON-LD. Sem ele a pré-visualização no WhatsApp não funciona. |
| `[HORÁRIO]` × 7 dias | Depois de preenchido, juntar também `openingHoursSpecification` ao JSON-LD (está lá comentado). |
| ~~`[AVALIAÇÃO 1/2/3]` + `[Nome]`~~ | Preenchidas com avaliações fictícias (demo). |
| ~~`[URL INSTAGRAM]`, `[URL FACEBOOK]`~~ | Não há redes sociais: os ícones do rodapé apontam para `#`. |
| `[CARTA DE BEBIDAS E VINHOS — por preencher]` | A carta de bebidas ainda não existe na página. |
| `[FOTO DO ESPAÇO]` | Foto da sala, para a secção Sobre nós. |
| `[PREÇO]` do Prato do dia | Muda-se no objeto `PRATO_DO_DIA`, no início de `js/app.js`. |

**Por confirmar com o restaurante:**
- **Ícones de alergénios.** Só estão marcados os ingredientes que constam do nome de cada prato. Há um comentário `VALIDAR COM O RESTAURANTE` no código.
- **Texto mantido como está impresso:** «gelado crave», «Bombèta». Também omiti o «(2-3 minutos)» do Mijoté de pato, porque não está claro o que significa.
- **Foto da Delícia de chocolate.** Associei-lhe `delicia de bolacha com tres chocolates.jpg`, mas pode ser antes a foto do Bolo Alecrim & Brasa.
- **Prato do dia.** Usa as Navalhas à Bulhão Pato como exemplo: há foto, mas o prato não está no menu impresso.

## Ficheiros
- `index.html`: a página completa, com o CSS embutido. O JS está em `js/head.js` (língua + GA4 com consentimento, síncrono no `<head>`) e `js/app.js` (resto da página, incluindo o `PRATO_DO_DIA`).
- `img/`: 16 imagens otimizadas (~524 KB no total).
  - `bife-800.webp`, `bife-1408.webp` e `bife-2048.webp`: hero, servidos em `srcset` (gerados a partir do original em docs/fotos-videos, com nitidez e contraste reforçados).
  - `bife-4x3.webp` e `bitoque-4x3.webp`: cartões das recomendações da casa.
  - Miniaturas de 172×224: `chocos`, `cogumelos`, `bacalhau`, `queijo`, `ovos`, `risoto-negro`, `delicia`, `bitoque-mini`, `navalha`.
  - `logo.webp` e `logo-192.png` (favicon).
  - `og-image.jpg` (1200×630).
- `docs/`: briefing, paleta, referência visual e fotos dos pratos. (Os ficheiros de logótipo, menu impresso e QR do restaurante original foram retirados.)
- **Fora do projeto (scratchpad temporário, pode desaparecer):** `C:\Users\cedri\AppData\Local\Temp\claude\248d948ff7282838\4b24b02d-9444-4e21-af89-fc4051b54360\scratchpad`
  - `build.mjs`: gerador do `index.html`. Contém os dados do menu, a partir dos quais produz o HTML e o JSON-LD.
  - `shot.mjs`: capturas de ecrã via Chrome DevTools Protocol.

## O que mudou
- **Criados:** o `index.html` e a pasta `img/`, com imagens convertidas dos originais com ffmpeg.
- **Decisões tomadas contigo:**
  - Os dados em falta ficam como marcadores visíveis, sem nada inventado.
  - As fotos HD vão só para o hero e para as recomendações. As miniaturas aparecem pequenas, ao lado de cada prato.
  - As categorias seguem o menu real: Petiscos, Entradas, Carne, Peixe e marisco, Vegetariano, Tábua e acompanhamentos, Sobremesas, Bebidas e vinhos.
  - O logótipo PNG é usado tal como está.
- **Correções ao texto do menu impresso:**
  - Gralhas: Choço → Choco, Vilega → Vitela, alhoòlho → alho, Miijoté → Mijoté, Deserts → Desserts.
  - Traduções inglesas: «Fried squid» → «Fried cuttlefish»; o inglês do Bitoque foi reescrito; «Vegan» → «Vegetarian», porque um dos pratos leva ovos.
- **`aggregateRating` omitido do JSON-LD de propósito.** As avaliações são fictícias (demonstração) e não podem ser marcadas como dados estruturados. A nota de 4,8 continua visível no hero.
- **Ajustes depois da revisão visual:**
  - O sublinhado do selo de avaliações estava esticado a toda a largura e passou a acompanhar só o texto.
  - Os botões de contacto ficaram em largura total no mobile, para o texto não partir.
  - O menu ganhou um link para a legenda de alergénios.
  - O título do hero tem uma largura maior no desktop.

## Camada de animação (22/11/2026)
Conceito: **"a brasa e o fio de ouro"**. Tudo em CSS/JS puro, sem bibliotecas, no bloco CSS "Movimento" do `index.html` e em `js/app.js`.
- **Abertura do hero** (≈3 s): a foto "acende" (zoom e brilho), brasas douradas sobem da grelha (`<canvas class="embers">`, que pausa fora do ecrã e com o separador escondido), um anel de ouro desenha-se à volta do logótipo e passa-lhe um reflexo, a frase sobe palavra a palavra, o 4,8 e as 320 avaliações contam, e por fim entram os botões e a barra mobile.
- **Scroll:** parallax no hero, ornamentos que se desenham, títulos que sobem por máscara, pratos em cascata com a linha de baixo a desenhar-se, fotos das recomendações e do Prato do dia a abrir como cortina, estrelas a acender uma a uma, fio de progresso dourado sob os chips.
- **Interação:** pílula dourada que desliza entre categorias, pílula PT/EN deslizante com troca suave do texto, brilho no hover dos botões dourados, botões que afundam ao toque, luz a orbitar a moldura do Prato do dia, e 3 pulsos no botão WhatsApp ao fim de 4 s.
- **Segurança:** os estados escondidos só existem com a classe `.motion`, que o script do `<head>` adiciona apenas sem `prefers-reduced-motion`. Há uma rede de segurança que força a classe `.go` aos 3 s, para o hero aparecer mesmo que o JS falhe.
- **Verificado** a 375 px e a 1280 px: 0 erros JS, sem overflow horizontal, os 44 pratos e todos os blocos ficam visíveis depois do scroll.
- **Corrigido:** a categoria ativa nos chips não se desligava ao voltar às Recomendações, nem logo abaixo do fim do menu.
- **Atenção:** os números do selo de avaliações estão agora em `<span data-count>`. Se a nota ou o total mudarem, atualizar o `data-count` e o texto.
- **Atenção:** o `build.mjs` antigo **não** tem esta camada. Se for usado para regenerar a página, as animações perdem-se.

## Tentativas falhadas
- **Screenshots com `chrome --headless --window-size=375,…`:** no Windows, o Chrome impõe uma largura mínima de janela. A página foi renderizada mais larga e depois cortada, o que fazia parecer que havia overflow sem haver. **Solução:** usar o CDP com `Emulation.setDeviceMetricsOverride` (em `shot.mjs`).
- **Captura de página inteira:** com um viewport do tamanho da página, o hero (`100svh`) ficava gigante. **Solução:** fixar o `min-height` do hero em px antes de capturar.
- **Blocos `.reveal` invisíveis nas capturas:** o `scroll-behavior: smooth` anulava os `scrollTo` do script de teste, por isso o IntersectionObserver nunca disparava. Não era um bug da página. **Solução:** usar `scrollTo({behavior:'instant'})` no teste.
- **Miniaturas em 4:3 grande:** com 172×224 px ficam desfocadas, por isso a ideia foi abandonada. O Prato do dia usa um formato retrato pequeno.

## Próximo passo
1. **Receber do restaurante:**
   - Horário.
   - ~~3 avaliações.~~ Fictícias (demo), já na página.
   - ~~URLs do Instagram e do Facebook.~~ Não existem: os ícones apontam para `#`.
   - Carta de bebidas e vinhos.
   - Foto do espaço.
   - Preço do Prato do dia.
   - Validação dos alergénios.
   - Domínio onde a página vai ficar alojada.
2. **Substituir todos os marcadores.** Para os encontrar: `grep -n "\[" index.html js/*.js` (o `[GA4-ID]` está em `js/head.js`). Juntar `openingHoursSpecification` ao JSON-LD.
3. **(Opcional)** Copiar `build.mjs` para o projeto, se o menu for mudar com frequência. Atenção: o gerador sobrescreve edições manuais ao `index.html`.
4. **Publicar e testar em produção:**
   - Pré-visualização no WhatsApp, através do Open Graph.
   - Google Rich Results Test, para os dados estruturados.
   - PageSpeed em mobile.
   - O QR code impresso a apontar para o domínio final.

## Correções (22/11/2026, tarde)
- **Logótipo só com texto:** `img/logo-texto.webp` (640×293) e `img/logo-texto.png` (822×376), brancos com fundo transparente, extraídos do PNG do logótipo. Sem fundo preto, sem anel prateado e sem ornamentos. Já não são usados no HTML: o nome no hero, na secção Sobre, no rodapé e no topo da página de privacidade é agora texto (componente `.wm`), com "Alecrim & Brasa" em Cormorant Garamond 600, o "&" em itálico dourado e "Bistro e Café" em Manrope espaçado. O reflexo de luz passa pelas letras com `background-clip: text` (só com `.motion`). O `logo.webp` circular continua no JSON-LD e o `logo-192.png` no favicon.
- **Transição hero → chips:** a foto dissolve-se no fundo (`.hero::after`, gradiente com um brilho quente ao centro). O fio de ouro com losango foi retirado a pedido.

## Revisão de design + dados de demonstração (22/11/2026, noite)
Todos os dados de avaliação são fictícios: nota 4,8, 320 avaliações, horário e avaliações de exemplo. Sem Instagram nem Facebook.
- **Hero:** nova frase «A essência da cozinha portuguesa, servida com paixão.» / «The essence of Portuguese cooking, served with passion.». O total é 320 (`data-count`).
- **Horário preenchido:** seg. 19:30–22:30; ter. a sáb. 12:30–15:00 e 19:30–22:30; dom. encerrado. Juntei também `openingHoursSpecification` ao JSON-LD. O dia de hoje fica a dourado (via JS).
- **Avaliações:** 6 avaliações fictícias (demo) de 5★, na língua original (PT/EN), com «Nome + inicial» e o mês. A nota grande fica ao lado de uma citação grande com passador (setas + swipe, sem rotação automática). Continua sem schema `Review`.
- **Marcadores escondidos em vez de visíveis:**
  - Bebidas: a secção e o chip têm o atributo `hidden`. Basta tirá-lo quando houver carta.
  - Preço do Prato do dia: não aparece enquanto `preco` estiver a `null`.
  - Redes sociais: WhatsApp, Instagram e Facebook no rodapé, só com ícones (`ul.social`, `aria-label` em cada link); Instagram e Facebook apontam para `#` (projeto fictício, sem perfis).
  - Foto do espaço: no lugar dela fica o painel `.about-mark`, com o logo e uma frase. Há um comentário com a forma de o trocar pela foto.
- **Voltar ao topo:** `.to-top`, um botão redondo com um anel dourado que mostra o progresso de leitura (`--p` está agora no `:root`). Aparece depois do hero e fica acima da barra mobile.
- **Lightbox:** as miniaturas do menu passaram a `<button class="thumb-b">` e abrem um `<dialog class="lb">` com a foto, o nome e o preço. **Limitação:** as fotos originais dos pratos só têm 172×224, por isso o lightbox mostra-as no máximo com ~300 px de largura. Com fotos HD do restaurante, ficaria bem maior.
- **Menu:** pontilhado entre o nome e o preço (`.dish-h::after`) e o número de pratos ao lado do título de cada categoria (`.cat-n`, estático: atualizar se o menu mudar).
- **Mapa** em tons escuros, com um filtro CSS no iframe. Por RGPD, o iframe só é criado quando o visitante clica em "Mostrar mapa" (`js/app.js`).
- Verificado a 375 px e a 1280 px: 0 erros JS, sem overflow, passador, lightbox e botão de topo a funcionar.

## Ajustes visuais (22/11/2026, sessão seguinte)
Tudo feito no CSS do `index.html`. **Ainda não verificado com screenshots:** convém fazer uma passagem a 375 px e a 1280 px.

**Hero**
- **Bloco mais à esquerda:** `.hero-c` ganhou `position: relative; left: clamp(-48px, -3vw, 0px)`. No desktop recua até 48 px; no telemóvel praticamente não mexe.
- **Véu escuro novo** (`.hero::before`):
  - Telemóvel: gradiente vertical uniforme, de 55% a 72%.
  - A partir de 900 px: escurece só atrás do texto (esquerda e fundo) e clareia para a direita, para o bife ter cor. Antes era um preto uniforme a 68%.
- **Ritmo:** espaço logótipo → frase passou a `clamp(24px, 3.2vw, 40px)`. Avaliação a 20 px da frase e botões a 24 px. A frase tem `text-shadow` suave.
- **Selo de avaliações:**
  - Novo texto: «**4,8 ★** em 320 avaliações» / «4.8 ★ from 320 reviews». Deixou de ter o «·». O selo liga à secção `#avaliacoes` (as avaliações são fictícias; já não há link para o Google nem botão «Ver todas as avaliações»).
  - Saiu a linha dourada por baixo; fica um sublinhado (`<u>`) só no texto do link.
  - Os `<span data-count>` continuam lá e a contagem funciona.

**Botões (dourado real)**
- `.btn-gold` e `.btn-line` têm agora um gradiente metálico dourado, texto `#1A1408`, brilho interior e sombra dourada.
- Animações:
  - `goldFlow`: o reflexo desliza devagar, sem parar.
  - `sheenLoop`: um feixe de luz passa no `::after` a cada ~5,5 s, desencontrado por `nth-child`.
  - Hover: o botão sobe 2 px (`transform`), brilha mais, o reflexo acelera e passa um feixe no `::before`.
  - Clique: `scale .97`.
- **Exceção, a pedido:** o «Reservar» do hero (`.hero-cta .btn-line`) mantém o estilo original (transparente com contorno claro; no hover fica com texto e contorno dourados, sem feixes). Os outros `.btn-line` (avaliações e contactos) estão dourados.
- No hero, a animação `rise` de entrada e o `goldFlow` estão combinados numa só declaração `animation`. A antiga regra `.motion .hero-cta .btn-gold::after { animation: sheen … }` foi retirada.
- **Atenção:** o hover usa `transform` e não `translate`, porque o `rise` (com `fill: both`) prende o `translate`.

**Menu**
- **Cartões das Recomendações da casa a flutuar:** `@keyframes floatSoft` (4 px, 7 s). O segundo cartão vai desencontrado (`animation-delay: -3.5s`).
- **Nome dos pratos maior:** `.dish-n` passou de 1.3125rem para 1.4375rem (21 → 23 px).

Tudo isto se desliga com `prefers-reduced-motion`, pelo bloco global que já existia.

**Estado «aberto agora» no hero (feito):** `<p class="status">` entre a frase e a nota das avaliações. O script calcula a hora de Lisboa (`Intl`, `Europe/Lisbon`) a partir de um horário em JS que espelha o `<dl class="hours">` e atualiza a cada minuto. Estados: «Aberto agora · fecha às X» (ponto verde a pulsar), «Fecha em breve» (≤30 min, ponto dourado), «Fechado · abre hoje/amanhã/<dia> às X» (ponto vermelho). Sem JS fica escondido. **Se o horário mudar, atualizar também o array `week` no script e o JSON-LD.**

**Contactos sem dourado:** o telefone e o «Reservar por WhatsApp» da secção Localização (`.actions .btn-line`) passaram a usar o mesmo contorno claro do «Reservar» do hero. Só o «Como chegar» continua dourado.

Verificado com capturas a 375 e 1280 px (PT e EN): sem scroll horizontal e o estado cabe numa linha mesmo no texto mais longo.

## Reserva, menu e estado (22/11/2026, fim da noite)
Três pedidos do cliente, feitos no `index.html`. **Ainda não verificado no browser:** só foi confirmado que o JS não tem erros de sintaxe. Falta uma passagem a 375 px e a 1280 px.

**1. Janela de reserva** (`<dialog class="book" id="book">`, antes do script principal; CSS no bloco «Reserva (janela)»; JS no fim do último `<script>`)
- Abre com os botões que têm a classe `js-book`: o «Reservar» do hero, o «Reservar por WhatsApp» dos contactos e o botão WhatsApp da barra fixa em mobile. Só o link do rodapé continua a abrir o WhatsApp diretamente.
- Campos: nome, telefone (validado, 9–20 caracteres), número de pessoas (1–12), data (de hoje até 3 meses à frente) e hora.
- As horas vêm do horário: segunda só jantar; terça a sábado almoço 12:30–15:00 e jantar 19:30–22:30; domingo mostra «encerrado». São de 15 em 15 min e a última é 1 h antes de fechar. Para hoje, só aparecem horas com pelo menos 30 min de antecedência.
- Ao enviar, abre `wa.me/351210000000` com os cinco dados, em PT ou EN conforme o idioma, e fecha a janela. Fecha também com ×, Esc ou um clique fora. A página não faz scroll enquanto a janela está aberta.
- Sem suporte para `<dialog>`, os botões mantêm o link antigo do WhatsApp.
- Decisões tomadas sem confirmar com o cliente: máximo de 12 pessoas (com a nota «grupos maiores, ligar»), intervalos de 15 min, última reserva 1 h antes de fechar e limite de 3 meses.
- **Se o horário mudar, há agora três sítios a atualizar:** o array `week` do estado, o array `week` da reserva e o JSON-LD.

**2. Menu sem pontilhado:** o `.dish-h::after` ficou só como espaçador, sem `border-bottom`. Os preços continuam alinhados à direita. Isto anula o pontilhado da secção «Revisão de design».

**3. Estado «aberto/fechado» no topo:** o `<p class="status">` passou para dentro de `.wrap.top`, à esquerda do PT/EN. Mudanças no CSS:
- `.top` ganhou `gap: 12px`;
- `.top .status` tem `margin-top: 0`;
- abaixo de 420 px fica mais pequeno;
- a regra `.status + .rating` foi retirada.

O script do estado não mudou. Isto substitui a posição descrita em «Estado aberto agora no hero».

- **Cópia de segurança** do `index.html` anterior: `C:\Users\cedri\AppData\Local\Temp\claude\248d948ff7282838\e7ea7824-e539-44ab-8bed-70992f00bbfc\scratchpad\index.backup.html` (scratchpad temporário, pode desaparecer). O script que aplicou a reserva, `booking.py`, está na mesma pasta.
- **Por testar:**
  - o estado e o PT/EN lado a lado a 360–375 px;
  - na janela de reserva: um domingo, uma segunda, enviar com campos vazios, e um envio completo com a mensagem a sair certa no WhatsApp;
  - trocar para EN com a janela aberta.

## Google Analytics 4 (22/11/2026)
Serve para medir as visitas, a origem dos visitantes e as interações, com **Consent Mode v2** e um banner de cookies (RGPD).

**Preencher:** `var GA_ID = '[GA4-ID]';` em `js/head.js`. Enquanto o valor tiver `[`, não se carrega nada, não se envia nada e o banner fica escondido.

**Como funciona**
- O consentimento começa todo negado. Os `ad_*` ficam sempre negados, porque o site não faz publicidade.
- O `gtag.js` só é pedido à Google **depois** de o visitante clicar em «Aceitar» (modo *básico*). Sem consentimento não há nenhum pedido à Google e o `dsTrack` não faz nada.
- Se o visitante recusar depois de ter aceitado, o envio pára logo nessa visita (`ga-disable-<ID>`) e os cookies `_ga`/`_ga_*` são apagados.
- A escolha fica guardada em `localStorage['ds-consent']` (`granted`/`denied`).
- **Banner** (`.consent`, antes da `.bar`): em PT/EN, com «Recusar» e «Aceitar» com o mesmo peso visual. No telemóvel fica por cima da barra fixa; no desktop é um cartão no canto inferior esquerdo. Enquanto está aberto, esconde o `.to-top`.
- O link «Preferências de cookies», no fim do rodapé, volta a abrir o banner.
- **Eventos:** um único listener de clique no `<head>` trata-os todos, exceto o `generate_lead`, que está no submit da reserva. Noutro script, usar `dsTrack('nome', {…})`.

| Evento | Parâmetros |
|---|---|
| `booking_open` | `local` |
| `generate_lead` (envio da reserva) | `method`, `party_size`, `booking_weekday`, `booking_days_ahead`, `meal`. **Nunca leva o nome nem o telefone.** |
| `whatsapp_click`, `phone_click`, `directions_click`, `reviews_click` | `local`: `hero`, `barra`, `rodape` ou o id da secção, por exemplo `localizacao` |
| `menu_category` | `category`, que é o id da categoria |
| `dish_photo` | `dish`, o nome em PT |
| `language_change` | `language` |
| `back_to_top` | — |
| `map_open` (clique em «Mostrar mapa») | — |

**Verificado** num Chrome headless (CDP), a 375 px e a 1280 px:
- Com o marcador: 0 pedidos ao Google e 0 erros.
- Com um ID de teste:
  - o banner aparece sem tapar a barra e sem scroll horizontal;
  - Aceitar e Recusar atualizam o consentimento e a escolha mantém-se depois de recarregar;
  - os eventos saem (o `map_open` foi juntado depois deste teste e verificado à parte) com os parâmetros certos;
  - os dados pessoais não chegam ao `dataLayer`.

**Depois de criar a propriedade GA4**
1. Admin → Eventos: marcar `generate_lead`, `whatsapp_click` e `phone_click` como **eventos-chave**.
2. Admin → Definições personalizadas: criar as dimensões `local`, `category`, `dish` e `meal`, e a métrica `party_size`.
3. Testar em DebugView e em Tempo real.

**Origem dos visitantes: usar UTM nos links que controlamos**
- Sem UTM, quem lê o QR code conta como «Direto» e não se distingue de quem escreve o endereço.
- **QR das mesas:** `https://[DOMÍNIO]/?utm_source=qr&utm_medium=mesa&utm_campaign=menu`
- **Site no perfil do Google:** `https://[DOMÍNIO]/?utm_source=google&utm_medium=organic&utm_campaign=perfil`
- Instagram ou Facebook, se viessem a existir: `?utm_source=instagram&utm_medium=social`.

**Política de privacidade:** existe em `privacidade.html` (texto de demonstração, com o email fictício geral@alecrimebrasa.pt).

## Checklist final (22/11/2026)
Executado o `docs/referencias/Prompt_Checklist final.txt`. Alojamento escolhido: **Vercel**. Domínio: **ainda não existe**, por isso o marcador `[DOMÍNIO]` continua em `index.html`, `robots.txt` e `sitemap.xml`.
Testes automáticos via CDP contra um servidor local que aplica os cabeçalhos do `vercel.json`. Cópia de segurança do `index.html` anterior em `C:\Users\cedri\AppData\Local\Temp\claude\248d948ff7282838\541ac4d5-d81d-41bb-9b69-6dfde2256a79\scratchpad\index.backup.html` (temporário), junto com os scripts `serve.mjs`, `qa.mjs` e `probe.mjs`.

**Fase 1: Revisão e qualidade**
- ✔ Os 46 preços do JSON-LD foram comparados com o menu impresso e batem todos. Os 44 pratos do HTML coincidem com o JSON-LD, e as contagens `.cat-n` estão certas.
- ✔ Não há IDs duplicados nem âncoras sem alvo. Todos os `target=_blank` têm `noopener` e todas as imagens têm `alt`.
- ✔ O lightbox abre as 8 miniaturas.
- ✔ **Bug corrigido na reserva:** o `pattern` do telefone era inválido no Chrome atual (que usa a flag `v` das expressões regulares). Era ignorado e um telefone «12» era aceite. Passou a `[0-9+ \(\)\-]{9,20}`, e o JS exige agora também pelo menos 9 dígitos.
- ✔ Reserva testada:
  - campos vazios: mensagem de erro, nada é enviado;
  - domingo: «encerrado»;
  - segunda: só jantar, 19:30–21:30;
  - quarta: almoço e jantar;
  - trocar para EN com a janela aberta mantém os dados;
  - a mensagem do WhatsApp sai completa;
  - Esc e clique fora fecham a janela.
- O botão de envio passou a «Enviar pelo WhatsApp» / «Send via WhatsApp», porque partia em 2 linhas a 375 px.
- ⚠ Continuam por validar com o restaurante: os alergénios e o Prato do dia (ver acima).

**Fase 2: Responsividade.** Testado a 360, 375, 414, 768, 1024 e 1280 px, em PT e EN: sem scroll horizontal e 0 erros JS.
- ✔ **Corrigido:** o estado «Fechado · abre amanhã às 19:30» partia em 2 linhas a 360–375 px. Abaixo de 420 px:
  - a letra ficou com 12 px e o texto deixou de quebrar;
  - o «às»/«at» esconde-se (`.st-at`);
  - os botões PT/EN ficaram com 40 px, que continua acima do mínimo de 24 px da WCAG 2.2.
- Nota: as fotos das recomendações só carregam quando a «cortina» abre (o `clip-path` atrasa o lazy loading). Num scroll muito rápido podem aparecer com algum atraso. Não é um erro.

**Fase 3: Performance e segurança**
- ✔ Todas as imagens estão em WebP/PNG com menos de 100 KB e com `loading="lazy"`, exceto o hero, que tem `fetchpriority="high"`.
- ✔ **Fontes alojadas no próprio site**, na pasta `fonts/`: 3 WOFF2 variáveis com 86 KB no total e licença OFL em `fonts/LICENSE.txt`. Dois efeitos:
  - deixou de haver CSS bloqueante da Google; FCP de 3,5 → 1,5 s e LCP de 3,5 → 2,7 s no Lighthouse mobile;
  - o IP do visitante deixa de ser enviado à Google (RGPD).
- ✔ O logótipo do hero passou a usar `srcset` (`img/logo-texto-480.webp`).
- Lighthouse mobile, servidor local sem compressão: Performance 89, Acessibilidade 100, Boas práticas 100, SEO 85. O SEO só perde pontos no `canonical` e no `robots.txt`, por causa do `[DOMÍNIO]`. A Vercel comprime em Brotli, o que poupa ~116 KB no HTML.
- ✔ **`vercel.json`** com:
  - HSTS (com preload), `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy e COOP;
  - CSP limitada a `'self'` mais o GA4 (`googletagmanager`/`google-analytics`) e o iframe do Maps (`frame-src www.google.com`). Sem `'unsafe-inline'` nos scripts (o JS está em `js/`); só o `style-src` mantém `'unsafe-inline'` por causa do CSS embutido. **Não voltar a pôr `<script>` inline nem `onclick=`**: a CSP bloqueia-os;
  - cache de 7 dias para `img/` e `fonts/` (sem `immutable`); `js/` revalida sempre. Ao trocar uma foto, convém mudar-lhe o nome;
  - HSTS só com `max-age=31536000`. Quando houver domínio e todos os subdomínios tiverem HTTPS, pode passar a `max-age=63072000; includeSubDomains`;
  - `.vercelignore` em modo allowlist: só vão para a Vercel `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `vercel.json`, `img/`, `fonts/` e `js/`.
  - Testada localmente: 0 violações.
  - **Se juntarem outro serviço externo** (Instagram embed, outro mapa…), é preciso acrescentá-lo à CSP.
- ✔ O HTTPS fica a cargo da Vercel, que emite o certificado automaticamente ao ligar o domínio.
- ✔ Dependências: não há npm. Os únicos serviços externos são o gtag (só com GA_ID **e depois de o visitante aceitar os cookies**) e o iframe do Google Maps (só depois de clicar em "Mostrar mapa").
- ✔ O formulário não tem backend (abre o WhatsApp). A validação está no cliente e o texto vai em `encodeURIComponent`.

**Fase 4: SEO**
- ✔ Título, description, Open Graph (mais `og:image:type`) e JSON-LD `Restaurant` (mais `priceRange: "€€"`).
- ✔ Favicons: `img/favicon-32.png`, `img/logo-192.png` e `img/logo-180.png` (apple-touch), gerados a partir do logótipo original.
- ✔ Criados `sitemap.xml` e `robots.txt`, e um `.vercelignore` para não publicar `docs/` nem os `.md`.
- ✔ Criado `llms.txt` na raiz (resumo do restaurante e menu para agentes de IA; é uma das verificações da «Navegação com agência» do Lighthouse). É gerado a partir do JSON-LD.
- Sem `hreflang`, porque o PT e o EN estão no mesmo URL. Sem `geo` no JSON-LD, porque faltam as coordenadas exatas: podem tirar-se do Google Maps e juntar-se.

### Guia de publicação (passos do dono)
1. **Domínio:** comprar o domínio e substituir o marcador em todos os ficheiros: `grep -rn "\[DOMÍNIO\]" --include=*.html --include=*.txt --include=*.xml .` Depois, repor o `<link rel="canonical">` no `<head>` do `index.html` e descomentar a linha `Sitemap:` no `robots.txt` (foram retirados enquanto não há domínio, para o SEO do Lighthouse dar 100).
2. **Vercel:**
   - New Project, importar a pasta (sem framework, sem build);
   - Settings → Domains, juntar o domínio e configurar o DNS indicado. O HTTPS é automático.
3. **Testar em produção:**
   - PageSpeed Insights (mobile);
   - Rich Results Test (Restaurant);
   - securityheaders.com (deve dar A);
   - colar o link no WhatsApp para ver a pré-visualização.
4. **Google Search Console:**
   - juntar uma propriedade do tipo «Domínio» e verificar por registo TXT no DNS da Vercel;
   - Sitemaps → submeter `sitemap.xml`;
   - Inspeção de URL → Pedir indexação.
5. **Google Business Profile:**
   - Editar perfil → Website: `https://[DOMÍNIO]/?utm_source=google&utm_medium=organic&utm_campaign=perfil`;
   - Menu → link do menu: `https://[DOMÍNIO]/#menu`;
   - Reservas: o link do WhatsApp.
6. **QR code das mesas:** `https://[DOMÍNIO]/?utm_source=qr&utm_medium=mesa&utm_campaign=menu`.
7. **GA4 (opcional):** preencher o `GA_ID`, conforme a secção «Google Analytics 4».

### Ficheiros desta sessão
- **Alterado:** `index.html`
  - `<head>`: as fontes locais substituem o Google Fonts; favicons 32/192/180; `og:image:type`; `priceRange` no JSON-LD.
  - CSS: `@font-face` no topo do `<style>`; o estado em ecrãs ≤420 px; o campo do formulário com Manrope 400 (a 500 não é carregada).
  - Hero: o logótipo tem `srcset`.
  - Reserva: `pattern` do telefone, verificação de 9 dígitos e texto do botão.
  - Script do estado: `<span class="st-at">` à volta do «às»/«at».
- **Criados:**
  - `vercel.json`, `robots.txt`, `sitemap.xml` e `.vercelignore` (allowlist: só publica o site; `docs/`, `tools/` e os `.md` ficam de fora);
  - `fonts/`, com `cormorant-garamond.woff2`, `cormorant-garamond-italic.woff2`, `manrope.woff2` e `LICENSE.txt`;
  - `img/favicon-32.png`, `img/logo-180.png` e `img/logo-texto-480.webp`.
- **Scripts de teste em `tools/`:** não são publicados. Precisam de Node e do Chrome em `C:/Program Files/Google/Chrome/Application/chrome.exe`.
  - `serve.mjs <pasta do projeto> 8765`: servidor local que aplica os cabeçalhos do `vercel.json`, incluindo a CSP.
  - `qa.mjs <pasta de saída absoluta>`: com o servidor a correr, faz capturas nas 6 larguras em PT e EN e verifica overflow, imagens, âncoras, IDs, preços HTML × JSON-LD, lightbox, todo o fluxo da reserva, cabeçalhos e erros da consola. Escreve `report.json` e as PNG.
  - `probe.mjs <largura> <altura> <ficheiro.js> [captura.png]`: avalia uma expressão JS na página, para testes pontuais.
  - Lighthouse: `CHROME_PATH="…chrome.exe" npx -y lighthouse@12.3.0 http://127.0.0.1:8765/ --form-factor=mobile`.

### Dicas para os testes
- Se o `qa.mjs` falhar com `tabs is undefined`, ficou um Chrome headless preso à porta ou ao perfil. Mudar a porta (`9346`) e o nome do perfil (`prof4`) no script.
- A pasta de saída tem de ser um caminho **absoluto**: com um caminho relativo, o Chrome não arranca com o perfil.
- O teste das imagens marca como «não carregadas» as fotos das recomendações, por causa do `clip-path`, que adia o lazy loading durante o scroll rápido. Confirmado com o `probe.mjs`: carregam quando o utilizador para nelas.
- O Lighthouse local aponta a falta de compressão de texto. Não se aplica em produção, porque a Vercel usa Brotli.

### Ficou por fazer (opcional, baixo impacto)
- Minificar o CSS e o JS embutidos: poupa ~13 KB antes da compressão. Não vale a pena enquanto a página for editada à mão.
- Lighthouse: DOM com 1429 elementos (os ícones SVG de cada prato) e TBT de ~330 ms, que vem sobretudo das animações e do canvas das brasas. Se o PageSpeed em produção ficar abaixo de 90, a primeira coisa a experimentar é desligar as brasas no telemóvel.
- `geo` (coordenadas) no JSON-LD, quando forem confirmadas no Google Maps.
- **Se o horário mudar:** há quatro sítios a atualizar: o array `week` do estado, o `week` da reserva, o `<dl class="hours">` e o `openingHoursSpecification` do JSON-LD. Quando o menu ou o horário mudarem, atualizar também o `lastmod` do `sitemap.xml` e o `llms.txt` (menu, preços e horário).
