import { useState, useEffect } from 'react'

export default function App() {
  const [livros, setLivros] = useState([])
  const [formularioAberto, setFormularioAberto] = useState(false)
  const [filtro, setFiltro] = useState('todos')
  const [novoLivro, setNovoLivro] = useState({
    titulo: '',
    autor: '',
    genero: '',
    dataPaginasAgosto: '',
    valor: '',
    status: 'disponivel'
  })

  // Carregar livros do localStorage
  useEffect(() => {
    const livrosSalvos = localStorage.getItem('meusBivros')
    if (livrosSalvos) {
      try {
        setLivros(JSON.parse(livrosSalvos))
      } catch (e) {
        console.error('Erro ao carregar livros:', e)
      }
    }
  }, [])

  // Salvar livros no localStorage
  useEffect(() => {
    localStorage.setItem('meusBivros', JSON.stringify(livros))
  }, [livros])

  const adicionarLivro = () => {
    if (!novoLivro.titulo.trim() || !novoLivro.autor.trim()) {
      alert('Por favor, preenchaa título e autor')
      return
    }

    const livro = {
      id: Date.now(),
      ...novoLivro,
      dataAdicionado: new Date().toLocaleDateString('pt-BR'),
      emprestimosRegistro: []
    }

    setLivros([livro, ...livros])
    setNovoLivro({
      titulo: '',
      autor: '',
      genero: '',
      dataPaginasAgosto: '',
      valor: '',
      status: 'disponivel'
    })
    setFormularioAberto(false)
  }

  const removerLivro = (id) => {
    if (confirm('Tem certeza que deseja remover este livro?')) {
      setLivros(livros.filter(livro => livro.id !== id))
    }
  }

  const marcarComoEmprestado = (id) => {
    const amigo = prompt('Para qual amigo você emprestou este livro?')
    if (amigo) {
      const pagoPago = prompt('Valor cobrado (deixe em branco se gratuito):')
      const valorCobrado = pagoPago ? parseFloat(pagoPago) : 0
      
      setLivros(livros.map(livro =>
        livro.id === id
          ? {
              ...livro,
              status: 'emprestado',
              emprestadoPara: amigo,
              dataEmprestimo: new Date().toLocaleDateString('pt-BR'),
              valorCobrado: valorCobrado,
              pagoPago: false
            }
          : livro
      ))
    }
  }

  const devolverLivro = (id) => {
    const livroParaDevolver = livros.find(l => l.id === id)
    
    if (livroParaDevolver && livroParaDevolver.valorCobrado > 0 && !livroParaDevolver.pagoPago) {
      const foiPago = prompt(`O valor de R$ ${livroParaDevolver.valorCobrado.toFixed(2)} foi pago? (sim/não)`)
      if (foiPago && foiPago.toLowerCase() === 'sim') {
        setLivros(livros.map(livro =>
          livro.id === id
            ? {
                ...livro,
                status: 'disponivel',
                emprestadoPara: null,
                dataEmprestimo: null,
                pagoPago: true
              }
            : livro
        ))
      } else if (foiPago && foiPago.toLowerCase() === 'não') {
        alert(`Pendência: R$ ${livroParaDevolver.valorCobrado.toFixed(2)} a receber de ${livroParaDevolver.emprestadoPara}`)
      }
    } else {
      setLivros(livros.map(livro =>
        livro.id === id
          ? {
              ...livro,
              status: 'disponivel',
              emprestadoPara: null,
              dataEmprestimo: null
            }
          : livro
      ))
    }
  }

  const marcarComoPago = (id) => {
    setLivros(livros.map(livro =>
      livro.id === id
        ? { ...livro, pagoPago: true }
        : livro
    ))
  }

  const livrosFiltrados = filtro === 'todos'
    ? livros
    : livros.filter(livro => livro.status === filtro)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📚</span>
              <h1 className="text-3xl font-bold text-gray-800">Minha Biblioteca</h1>
            </div>
            <button
              onClick={() => setFormularioAberto(!formularioAberto)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition"
            >
              <span>➕</span>
              Adicionar Livro
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Formulário */}
        {formularioAberto && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-l-4 border-indigo-600">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              ✏️ Novo Livro
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  placeholder="Digite o título do livro"
                  value={novoLivro.titulo}
                  onChange={(e) => setNovoLivro({ ...novoLivro, titulo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Autor *
                </label>
                <input
                  type="text"
                  placeholder="Digite o nome do autor"
                  value={novoLivro.autor}
                  onChange={(e) => setNovoLivro({ ...novoLivro, autor: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gênero
                </label>
                <input
                  type="text"
                  placeholder="Ex: Ficção, Romance, Terror"
                  value={novoLivro.genero}
                  onChange={(e) => setNovoLivro({ ...novoLivro, genero: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Páginas / Data de Leitura
                </label>
                <input
                  type="text"
                  placeholder="Ex: 320 pgs ou 25/12/2024"
                  value={novoLivro.dataPaginasAgosto}
                  onChange={(e) => setNovoLivro({ ...novoLivro, dataPaginasAgosto: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor de Cobrança (R$)
                </label>
                <input
                  type="number"
                  placeholder="Ex: 5.00 ou deixe em branco para gratuito"
                  value={novoLivro.valor}
                  onChange={(e) => setNovoLivro({ ...novoLivro, valor: e.target.value })}
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={adicionarLivro}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                ✅ Salvar Livro
              </button>
              <button
                onClick={() => setFormularioAberto(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-semibold transition"
              >
                ❌ Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Filtros */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() => setFiltro('todos')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filtro === 'todos'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            📚 Todos ({livros.length})
          </button>
          <button
            onClick={() => setFiltro('disponivel')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filtro === 'disponivel'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            ✅ Disponível ({livros.filter(l => l.status === 'disponivel').length})
          </button>
          <button
            onClick={() => setFiltro('emprestado')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filtro === 'emprestado'
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            📤 Emprestado ({livros.filter(l => l.status === 'emprestado').length})
          </button>
        </div>

        {/* Lista de Livros */}
        {livrosFiltrados.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-5xl text-gray-300 mb-4">📖</div>
            <p className="text-gray-500 text-lg">Nenhum livro nesta categoria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {livrosFiltrados.map(livro => (
              <div
                key={livro.id}
                className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition border-t-4 ${
                  livro.status === 'emprestado' ? 'border-amber-500' : 'border-green-500'
                }`}
              >
                <div className={`p-6 ${livro.status === 'emprestado' ? 'bg-amber-50' : 'bg-green-50'}`}>
                  {/* Status Badge */}
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        livro.status === 'emprestado'
                          ? 'bg-amber-200 text-amber-800'
                          : 'bg-green-200 text-green-800'
                      }`}
                    >
                      {livro.status === 'emprestado' ? '📤 Emprestado' : '✅ Disponível'}
                    </span>
                    <span className="text-xs text-gray-500">ID: {livro.id}</span>
                  </div>

                  {/* Conteúdo */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{livro.titulo}</h3>
                  <p className="text-gray-600 mb-1">
                    <span className="font-semibold">✍️ {livro.autor}</span>
                  </p>

                  {livro.genero && (
                    <p className="text-gray-600 mb-1">
                      🏷️ {livro.genero}
                    </p>
                  )}

                  {livro.dataPaginasAgosto && (
                    <p className="text-gray-600 mb-1">
                      📖 {livro.dataPaginasAgosto}
                    </p>
                  )}

                  <p className="text-xs text-gray-500 mt-2">
                    📅 Adicionado: {livro.dataAdicionado}
                  </p>

                  {/* Informação de Empréstimo */}
                  {livro.status === 'emprestado' && livro.emprestadoPara && (
                    <div className="mt-4 p-3 bg-amber-100 rounded-lg border border-amber-300">
                      <p className="text-sm text-amber-800">
                        👤 <strong>Emprestado para:</strong> {livro.emprestadoPara}
                      </p>
                      <p className="text-xs text-amber-700 mt-1">
                        🕐 Em: {livro.dataEmprestimo}
                      </p>
                      {livro.valorCobrado > 0 && (
                        <div className="mt-2 p-2 bg-amber-200 rounded border border-amber-400">
                          <p className="text-sm font-bold text-amber-900">
                            💰 Valor: R$ {livro.valorCobrado.toFixed(2)}
                          </p>
                          <p className={`text-xs mt-1 font-semibold ${livro.pagoPago ? 'text-green-700' : 'text-red-700'}`}>
                            {livro.pagoPago ? '✅ Pago' : '❌ Pendente'}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Botões de Ação */}
                  <div className="flex gap-2 mt-6">
                    {livro.status === 'disponivel' ? (
                      <button
                        onClick={() => marcarComoEmprestado(livro.id)}
                        className="flex-1 bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        📤 Emprestar
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => devolverLivro(livro.id)}
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                        >
                          ↩️ Devolvido
                        </button>
                        {livro.valorCobrado > 0 && !livro.pagoPago && (
                          <button
                            onClick={() => marcarComoPago(livro.id)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                          >
                            💳 Pago
                          </button>
                        )}
                      </>
                    )}
                    <button
                      onClick={() => removerLivro(livro.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      🗑️ Remover
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>
            ❤️ Feito com amor para acompanhar sua biblioteca pessoal
          </p>
        </div>
      </div>
    </div>
  )
}
