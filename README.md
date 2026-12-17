# Treino Seguro

Simulador para treinar o reconhecimento de golpes digitais (WhatsApp, SMS, ligação, visita, e-mail e Pix), com uma área do mentor para acompanhar os resultados.

## Como rodar

Você só precisa do [Node.js](https://nodejs.org) 18 ou mais novo. Não há nada para instalar:

```bash
npm start
```

Esse comando sobe o front e o back juntos:

- Treino: http://localhost:3000
- Área do mentor: http://localhost:3000/#mentor

Para usar outra porta: `PORT=3001 npm start`

## Estrutura

| Arquivo | O que é |
| --- | --- |
| `server.js` | Back: entrega o front e a API |
| `public/` | Front: `index.html`, `style.css` e `app.js` |
| `data/sessoes.json` | Treinos salvos (criado sozinho, fora do Git) |

As situações do treino ficam na lista `CENARIOS`, no começo de `public/app.js`.

## API

| Método | Rota | O que faz |
| --- | --- | --- |
| `GET` | `/api/sessoes` | Lista os treinos |
| `PUT` | `/api/sessoes/:sid` | Cria ou atualiza um treino |
| `PATCH` | `/api/sessoes/:sid` | Salva as observações do mentor |

O servidor só aceita conexões do próprio computador. A área do mentor não tem senha.
