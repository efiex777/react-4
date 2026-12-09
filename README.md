# Gerenciador de Tarefas

Projeto feito em React com Vite para praticar lifting state up e useEffect.

## Como rodar

```
npm install
npm run dev
```

## O que o projeto tem

- **App (pai):** guarda a lista de tarefas e passa os dados para os filhos.
- **Formulario (filho 1):** recebe a função de adicionar tarefa por props.
- **Lista (filho 2):** recebe o array de tarefas por props e mostra na tela.
- **useEffect 1:** atualiza o título da aba do navegador (ex: "3 tarefas pendentes").
- **useEffect 2:** usa setInterval para contar o tempo na página, com limpeza do timer no return (cleanup).

## Reflexão

**O que acontece se omitirmos o array de dependências do useEffect?**

O efeito roda a cada renderização do componente. Se ele alterar um estado, isso causa uma nova renderização e o efeito roda de novo, podendo gerar um loop infinito. Com `[]` o efeito roda só uma vez, e com `[tarefas]` roda apenas quando `tarefas` muda.

**Como funciona o fluxo de dados no lifting state up?**

O estado fica no componente pai. Os dados descem do pai para os filhos por props. Quando um filho precisa alterar algo, ele chama uma função que o pai passou por props, e o evento sobe até o pai, que atualiza o estado e re-renderiza os filhos. Resumindo: dados para baixo, eventos para cima.