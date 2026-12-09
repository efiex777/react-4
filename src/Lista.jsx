function Lista({ tarefas, onRemover }) {
  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li key={tarefa.id}>
          {tarefa.texto}{' '}
          <button onClick={() => onRemover(tarefa.id)}>Remover</button>
        </li>
      ))}
    </ul>
  )
}

export default Lista