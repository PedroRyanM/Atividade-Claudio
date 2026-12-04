const chaveUsuario = 'catalogo.usuario'

export function usuarioAtual() {
  return sessionStorage.getItem(chaveUsuario)
}

export function iniciarSessao(email, senha) {
  if (email !== 'admin@teste.com' || senha !== '123456') return false

  sessionStorage.setItem(chaveUsuario, 'Administrador')
  return true
}

export function encerrarSessao() {
  sessionStorage.removeItem(chaveUsuario)
}
