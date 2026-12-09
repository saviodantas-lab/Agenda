const { Register } = require('../models/RegisterModel')

exports.index = (req, res) => {
  res.render('register')
}

exports.register = async (req, res) => {
  try {
    const register = new Register(req.body)
    await register.registerUser()

    if (register.errors.length > 0) {
      req.flash('errors', register.errors)
      req.session.save(function () {
        return res.redirect('register')
      })
      return
    }
    req.flash('success', 'Seu usuário foi criado com sucesso.')
    req.session.save(function () {
      return res.redirect('register')
    })
  } catch (e) {
    console.log(e)
    return res.render('404')
  }

}


