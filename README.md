# Ritmo — versão 0.2 (front-end + API)

Ritmo é um organizador pessoal com memória de atividades e progressão gamificada.

## O que entrou nesta versão
- Front-end responsivo para celular e desktop, com identidade roxa e amarela.
- Memória cronológica de tarefas criadas, atualizadas, pausadas, concluídas e removidas.
- Área para pesquisar e exportar a memória em JSON.
- Painel de nível, XP total e barra de progresso.
- Cada tarefa concluída ou hábito marcado como feito concede **1 ponto**.
- A cada 20 pontos, sobe um nível. A progressão é ilimitada: nível = `floor(XP / 20) + 1`.
- Pontos conquistados não são retirados quando uma tarefa é reaberta ou removida.
- Persistência local automática e sincronização com a API quando o app é servido pelo backend.
- Backend Node.js sem dependências externas, com API JSON e arquivo de dados persistente.

## Rodar o app com backend
Requer Node.js 18 ou superior.

```bash
npm start
```

Abra `http://localhost:3000`. O backend cria `data/ritmo-data.json` automaticamente.

## Testar no celular na mesma rede Wi-Fi
1. Inicie o servidor no computador com `npm start`.
2. Descubra o IP local do computador (ex.: `192.168.0.15`).
3. No celular, abra `http://192.168.0.15:3000`.
4. Computador e celular precisam estar na mesma rede e o firewall deve permitir a conexão.

## API
- `GET /api/health` — verifica se a API está ativa.
- `GET /api/data` — lê o estado salvo.
- `PUT /api/data` — grava tarefas, hábitos, agenda, memória, perfil e XP.

## Importante antes de publicar na internet
Este backend é uma base funcional de uso pessoal/local. Ainda **não** é uma implantação pública segura: não possui login, autenticação, isolamento entre usuários, recuperação de senha, banco gerenciado, HTTPS configurado nem integrações OAuth. Não exponha a API publicamente com dados pessoais antes de implementar essas proteções. Para produção, recomendo autenticação por usuário e PostgreSQL gerenciado.

As integrações com Gmail, Google Calendar e outros serviços ainda não estão conectadas. Isso exige credenciais OAuth e configuração individual dos provedores.
