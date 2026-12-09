import { useState, useEffect } from 'react'
import Formulario from './Formulario'
import Lista from './Lista'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [segundos, setSegundos] = useState(0)

  function adicionarTarefa(texto) {
    const novaTarefa = { id: Date.now(), texto: texto }
    setTarefas([...tarefas, novaTarefa])
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  useEffect(() => {
    document.title = `${tarefas.length} tarefas pendentes`
  }, [tarefas])

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1)
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Gerenciador de Tarefas</h1>
      <p>Tempo na página: {segundos} segundos</p>

      <Formulario onAdicionar={adicionarTarefa} />
      <Lista tarefas={tarefas} onRemover={removerTarefa} />
    </div>
  )
}

export default App