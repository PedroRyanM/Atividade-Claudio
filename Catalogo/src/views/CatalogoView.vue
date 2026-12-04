<template>
  <div class="app">
    <header>
      <h1>Catálogo de Produtos</h1>
      <span class="carrinho">🛒 Itens no carrinho: {{ totalCarrinho }}</span>
      <div class="conta">
        <span>{{ usuario }}</span>
        <button type="button" @click="sair">Sair</button>
      </div>
    </header>

    <main>
      <input
        v-model="busca"
        type="text"
        placeholder="Buscar produto..."
        class="busca"
      />

      <div v-if="produtosFiltrados.length === 0" class="vazio">
        Nenhum produto encontrado.
      </div>

      <div class="grid">
        <ProductCard
          v-for="produto in produtosFiltrados"
          :key="produto.id"
          :nome="produto.nome"
          :preco="produto.preco"
          :imagem="produto.imagem"
          @adicionar="totalCarrinho++"
        />
      </div>
    </main>
  </div>
</template>

<script>
import { usuarioAtual, encerrarSessao } from '../sessao.js'
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'CatalogoView',
  components: { ProductCard },
  data() {
    return {
      usuario: usuarioAtual(),
      busca: '',
      totalCarrinho: 0,
      produtos: [
        { id: 1, nome: 'Tênis Esportivo', preco: 199.90, imagem: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop' },
        { id: 2, nome: 'Mochila Urbana', preco: 149.90, imagem: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=300&fit=crop' },
        { id: 3, nome: 'Camiseta Básica', preco: 59.90, imagem: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=300&fit=crop' },
        { id: 4, nome: 'Óculos de Sol', preco: 89.90, imagem: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop' },
        { id: 5, nome: 'Relógio Clássico', preco: 299.90, imagem: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop' },
        { id: 6, nome: 'Boné Casual', preco: 49.90, imagem: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=400&h=300&fit=crop' }
      ]
    }
  },
  methods: {
    sair() {
      encerrarSessao()
      this.$router.replace({ name: 'login' })
    }
  },
  computed: {
    produtosFiltrados() {
      return this.produtos.filter(p =>
        p.nome.toLowerCase().includes(this.busca.toLowerCase())
      )
    }
  }
}
</script>

<style scoped>
.app {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
}

header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: var(--cor-primaria);
  color: var(--cor-superficie);
  padding: 16px 24px;
  border-radius: 10px;
  margin-bottom: 24px;
}

header h1 {
  font-size: 1.5rem;
}

.carrinho {
  font-size: 1rem;
  background: var(--cor-destaque-suave);
  color: var(--cor-destaque);
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: bold;
}

.busca {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--cor-borda);
  background: var(--cor-superficie);
  color: var(--cor-texto);
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 24px;
  outline: none;
  transition: border 0.2s;
}

.busca:focus {
  border-color: var(--cor-primaria);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.vazio {
  text-align: center;
  color: var(--cor-texto-suave);
  padding: 40px;
  font-size: 1.1rem;
}
.conta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.conta button {
  padding: 6px 12px;
  border: 1px solid currentColor;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
</style>
