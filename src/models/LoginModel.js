const validator = require('validator')
const bcryptjs = require('bcryptjs')
const { RegisterModel } = require('./RegisterModel')


class Login {
  constructor(body) {
    this.body = body
    this.errors = []
    this.user = null
  }

  async login() {
    this.valida()
    if (this.errors.length > 0) return
    await this.userExists()
    if (this.errors.length > 0) return
    const senhaValida = await bcryptjs.compare(this.body.password, this.user.password)

    if (!senhaValida) {
      this.errors.push('Senha invalida.') 
      this.user = null
      return
    }

    if (this.errors.length > 0) return
  }

 async userExists() {
    const user = await RegisterModel.findOne({ email: this.body.email })
    if (user) {
      this.user = user
    } else {
      this.errors.push('Usuário não existe.')
      return
    }
  }

  valida() {
    this.clenUp()

    // Verificação
    // O email precisa ser valido
    if (!validator.isEmail(this.body.email)) this.errors.push('E-mail inválido.')

    // A senha precisa ser valida
    if (this.body.password.length < 6 || this.body.password.length > 50) {
      this.errors.push('A senha precisa ter entre 6 e 50 caracteres.')
    }

  }

  clenUp() {
    for (let key in this.body) {
      if (typeof this.body[key] !== 'string') {
        this.body[key] = ''
      }
    }

    this.body = {
      email: this.body.email,
      password: this.body.password
    }
  }
}

module.exports = Login
