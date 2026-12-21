# Ritmo 0.3 — Fluxo e Continuidade

O Ritmo é um organizador pessoal pensado para reduzir o atrito entre planejar, começar, pausar e retomar atividades. A versão 0.3 reorganiza o fluxo de execução e preserva a memória do que ficou pela metade.

## O que há nesta versão

- Cadastro unificado: tarefa, hábito recorrente ou compromisso.
- Tarefas com estados: pendente, em andamento, aguardando retomada e concluída.
- Fluxo explícito: Iniciar → Pausar/Retomar → Concluir. Só concluir uma tarefa iniciada concede XP.
- Retomar reúne tarefas em andamento e pausadas, com contexto e data da última atualização.
- Exclusão de tarefa não concluída a envia para Retomar, evitando perda acidental de contexto.
- Hábitos com seleção de dias da semana, horário e registro independente por data.
- Agenda com data, horário e local.
- Modo Destravar: registrar uma primeira ação pequena antes de iniciar.
- Modo Foco com temporizador flexível de 5, 15, 25 minutos ou duração personalizada.
- Estacionamento de pensamentos para capturar ideias sem abandonar a atividade atual.
- Memória cronológica de início, pausa, retomada, contexto e conclusão.
- Gamificação: +1 XP por conclusão válida; 20 XP por nível; níveis ilimitados. XP nunca é retirado.
- Migração automática do formato anterior salvo em `localStorage` e no backend legado.
- Layout responsivo, suporte a redução de movimento e controles nativos acessíveis.

## O que ainda não está conectado

Esta versão não tem IA integrada, captura por voz, Gmail, Google Calendar, notificações push, login ou sincronização multiusuário. O Modo Destravar é guiado pelo usuário, e o temporizador funciona localmente. Essas funções foram planejadas para versões futuras, não devem ser anunciadas como já disponíveis.

## Executar localmente

Requer Node.js 18 ou superior.

```bash
npm start
```

Abra `http://localhost:3000`.

O backend cria `data/ritmo-data.json` automaticamente. Para testar no celular, use o IP local do computador na mesma rede Wi-Fi, por exemplo `http://192.168.0.15:3000`.

## Publicar no GitHub Pages

O GitHub Pages serve apenas os arquivos estáticos. O app continuará usando `localStorage` no navegador e não sincronizará dados entre dispositivos. Para publicar, envie os arquivos da raiz do projeto para o repositório e configure **Settings → Pages → Deploy from a branch → main → /(root)**.

`server.js` não roda no GitHub Pages. Para usar a API, hospede o backend Node em um serviço compatível e implemente autenticação antes de guardar dados pessoais.

## Segurança e privacidade

O backend incluído é uma base local de desenvolvimento. Ele não tem autenticação, autorização por usuário, isolamento de dados, recuperação de conta ou proteção adequada para exposição pública. Não o publique aberto na internet com dados pessoais. Faça backup periódico usando a exportação de dados do aplicativo.

## Estrutura

- `index.html` — estrutura da interface.
- `styles.css` — identidade visual e responsividade.
- `app.js` — estado, migração, atividades, memória, XP e interações.
- `server.js` — API local Node.js.
- `manifest.webmanifest` e `sw.js` — instalação/cache PWA.
- `icon.svg` — ícone do Ritmo.
