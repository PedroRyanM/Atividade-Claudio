<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { iniciarSessao } from '../sessao.js'

const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')

function entrar() {
  erro.value = ''

  if (!iniciarSessao(email.value.trim(), senha.value)) {
    erro.value = 'E-mail ou senha inválidos.'
    return
  }

  router.replace({ name: 'catalogo' })
}
</script>

<template>
  <main class="login">
    <form @submit.prevent="entrar">
      <h1>Entrar no catálogo</h1>

      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="username" required />

      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="current-password" required />

      <p v-if="erro" class="erro" role="alert">{{ erro }}</p>
      <button type="submit">Entrar</button>
    </form>
  </main>
</template>

<style scoped>
.login {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 24px;
}

form {
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 400px;
  padding: 24px;
  border: 1px solid var(--cor-borda);
  border-radius: 10px;
  background: var(--cor-superficie);
}

h1 {
  margin-bottom: 8px;
  font-size: 1.5rem;
}

input,
button {
  padding: 12px;
  border-radius: 6px;
  font: inherit;
}

input {
  width: 100%;
  border: 1px solid var(--cor-borda);
}

button {
  border: 0;
  background: var(--cor-primaria);
  color: var(--cor-superficie);
  cursor: pointer;
}

.erro {
  color: var(--cor-destaque);
}
</style>
