import validator from 'validator'

export default class Register {
  constructor(formClass) {
    this.form = document.querySelector(formClass)
  }

  init() {
    this.events()
  }

  events() {
    if (!this.form) return
    this.form.addEventListener('submit', e => {
      e.preventDefault()
      this.validate(e)
    })
  }

  validate(e) {
    const el = e.target
    const emailInput = el.querySelector('input[name= "email"]')
    const passwordInput = el.querySelector('input[name= "password"]')
    let error = false

    const emailInvalido = document.querySelector('.email-Invalido')
    emailInvalido.classList.add('d-none')


    if (!validator.isEmail(emailInput.value)) {
      emailInvalido.classList.remove('d-none')
      error = true
    }

    const passwordInvalido = document.querySelector('.password-Invalido')
    passwordInvalido.classList.add('d-none')

    if (passwordInput.value.length < 6 || passwordInput.value.length > 50) {
      passwordInvalido.classList.remove('d-none')
      error = true
    }

    if (error === false) this.form.submit()
  }

}