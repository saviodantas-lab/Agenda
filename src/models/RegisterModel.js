const mongoose = require('mongoose')
const validator = require('validator')
const bcryptjs = require('bcryptjs')

const RegisterSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
})

const RegisterModel = mongoose.model('Register', RegisterSchema)

class Register {
  constructor(body) {
    this.body = body
    this.errors = []
    this.user = null
  }

  async registerUser() {
    this.valida()
    if (this.errors.length > 0) return

    await this.userExists()

    if (this.errors.length > 0) return

    const salt = bcryptjs.genSaltSync()
    this.body.password = bcryptjs.hashSync(this.body.password, salt)

    this.user = await RegisterModel.create(this.body)

  }

  async userExists() {
    const user = await RegisterModel.findOne({ email: this.body.email })
    if (user) this.errors.push('Usuário ja existe.')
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

module.exports = { Register, RegisterModel}
