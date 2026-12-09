import { useState } from 'react'

function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    if (texto.trim() === '') return
    onAdicionar(texto)
    setTexto('')
  }

  return (
    <form onSubmit={enviar}>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite uma tarefa"
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default Formulario