import './style.css'

interface Conta { nome: string; saldo: number }
const API_BASE_URL = 'http://localhost:8080'
const app = document.querySelector<HTMLDivElement>('#app')!
const messageDiv = document.createElement('div')
messageDiv.id = 'message'
app.appendChild(messageDiv)

function exibirMensagem(texto: string, tipo: 'sucesso' | 'erro' = 'sucesso') {
  messageDiv.textContent = texto
  messageDiv.className = `message ${tipo}`
  setTimeout(() => { messageDiv.textContent = ''; messageDiv.className = 'message' }, 3000)
}

function limparCampos(ids: string[]) {
  ids.forEach(id => {
    const el = document.querySelector<HTMLInputElement>(`#${id}`)
    if (el) el.value = ''
  })
}

async function carregarContas() {
  try {
    const response = await fetch(`${API_BASE_URL}/contas`)
    if (!response.ok) throw new Error(`Erro ${response.status}`)
    const contas: Conta[] = await response.json()

    app.innerHTML = `
  <h1>WorkCashBank</h1>

  <section class="card">
    <h2>Criar Conta</h2>
    <div class="form-row">
      <input id="nome" placeholder="Nome da conta" />
      <input id="saldo" type="number" placeholder="Saldo inicial" />
    </div>
    <button id="criar" class="btn-primary">Criar</button>
  </section>

  <section class="card">
    <h2>Depositar</h2>
    <div class="form-row">
      <input id="contaDeposit" placeholder="Conta" />
      <input id="valorDeposit" type="number" placeholder="Valor" />
    </div>
    <button id="depositar" class="btn-success">Depositar</button>
  </section>

  <section class="card">
    <h2>Sacar</h2>
    <div class="form-row">
      <input id="contaSacar" placeholder="Conta" />
      <input id="valorSacar" type="number" placeholder="Valor" />
    </div>
    <button id="sacar" class="btn-warning">Sacar</button>
  </section>

  <section class="card">
    <h2>Transferir</h2>
    <div class="transfer-row">
      <input id="contaOrigem" placeholder="Conta de origem" />
      <input id="contaDestino" placeholder="Conta de destino" />
      <input id="valorTransferir" type="number" placeholder="Valor" />
      <button id="transferir" class="btn-info">Transferir</button>
    </div>
  </section>

  <section class="card">
    <h2>Contas</h2>
    <ul>${contas.map(c => `<li>${c.nome} - R$ ${c.saldo.toFixed(2)}</li>`).join('')}</ul>
  </section>
`

app.prepend(messageDiv)

adicionarEventListeners()

    adicionarEventListeners()
  } catch (error) {
    console.error(error)
    exibirMensagem('Falha ao carregar contas.', 'erro')
  }
}

function adicionarEventListeners() {
  // Helper para botão com loading
  async function withLoading(btn: HTMLButtonElement, action: () => Promise<void>) {
    btn.disabled = true
    const originalText = btn.textContent
    btn.textContent = '⏳ Processando...'
    try { await action() } finally { btn.disabled = false; btn.textContent = originalText }
  }

  document.querySelector('#criar')?.addEventListener('click', () => {
    const btn = document.querySelector<HTMLButtonElement>('#criar')!
    withLoading(btn, async () => {
      const nome = (document.querySelector('#nome') as HTMLInputElement).value.trim()
      const saldo = Number((document.querySelector('#saldo') as HTMLInputElement).value)
      if (!nome || isNaN(saldo) || saldo < 0) return exibirMensagem('Preencha corretamente.', 'erro')
      await fetch(`${API_BASE_URL}/contas`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ nome, saldo }) })
      exibirMensagem(`Conta "${nome}" criada!`, 'sucesso')
      limparCampos(['nome','saldo'])
      await carregarContas()
    })
  })

  document.querySelector('#depositar')?.addEventListener('click', () => {
    const btn = document.querySelector<HTMLButtonElement>('#depositar')!
    const nome = (document.querySelector('#contaDeposit') as HTMLInputElement).value.trim()
    withLoading(btn, async () => {
      const valor = Number((document.querySelector('#valorDeposit') as HTMLInputElement).value)
      if (!nome || isNaN(valor) || valor <= 0) return exibirMensagem('Preencha corretamente.', 'erro')
      await fetch(`${API_BASE_URL}/contas/depositar`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ nome, valor }) })
      exibirMensagem(`Depósito de R$ ${valor.toFixed(2)} para "${nome}"!`, 'sucesso')
      limparCampos(['contaDeposit','valorDeposit'])
      await carregarContas()
    })
  })

  document.querySelector('#sacar')?.addEventListener('click', () => {
    const btn = document.querySelector<HTMLButtonElement>('#sacar')!
    withLoading(btn, async () => {
      const nome = (document.querySelector('#contaSacar') as HTMLInputElement).value.trim()
      const valor = Number((document.querySelector('#valorSacar') as HTMLInputElement).value)
      if (!nome || isNaN(valor) || valor <= 0) return exibirMensagem('Preencha corretamente.', 'erro')
      await fetch(`${API_BASE_URL}/contas/sacar`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ nome, valor }) })
      exibirMensagem(`Saque de R$ ${valor.toFixed(2)} de "${nome}"!`, 'sucesso')
      limparCampos(['contaSacar','valorSacar'])
      await carregarContas()
    })
  })

  document.querySelector('#transferir')?.addEventListener('click', () => {
    const btn = document.querySelector<HTMLButtonElement>('#transferir')!
    withLoading(btn, async () => {
      const origem = (document.querySelector('#contaOrigem') as HTMLInputElement).value.trim()
      const destino = (document.querySelector('#contaDestino') as HTMLInputElement).value.trim()
      const valor = Number((document.querySelector('#valorTransferir') as HTMLInputElement).value)
      if (!origem || !destino || isNaN(valor) || valor <= 0) return exibirMensagem('Preencha corretamente.', 'erro')
      await fetch(`${API_BASE_URL}/contas/transferir`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ origem, destino, valor }) })
      exibirMensagem(`Transferência de R$ ${valor.toFixed(2)} de "${origem}" para "${destino}"!`, 'sucesso')
      limparCampos(['contaOrigem','contaDestino','valorTransferir'])
      await carregarContas()
    })
  })
}

carregarContas()