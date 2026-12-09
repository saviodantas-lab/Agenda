const Contato = require('../models/ContatoModel')

exports.contato = (req, res) => {
  res.render('contato', { contato: {} })
}

exports.registerContato = async (req, res) => {
  try {
    const contato = new Contato(req.body)
    await contato.register()

    if (contato.errors.length > 0) {
      req.flash('errors', contato.errors)
      req.session.save(() => res.redirect('/contato'))
      return
    }

    req.flash('success', 'Contato registrado com sucesso.')
    req.session.save(() => res.redirect(`/contato/${contato.contato._id}`))
    return
  } catch (e) {
    console.log(e)
    return res.render('404')
  }

}

exports.editContato = async (req, res) => {
  if (!req.params.id) return res.render('404')

  const contatoModel = new Contato({})
  const contato = await contatoModel.buscaPorId(req.params.id)
  if (!contato) return res.render('404')

  res.render('contato', { contato })
}

exports.edit = async (req, res) => {
  try {
    if (!req.params.id) return res.render('404')
    const contato = new Contato(req.body)
    await contato.edit(req.params.id)

    if (contato.errors.length > 0) {
      req.flash('errors', contato.errors)
      req.session.save(() => res.redirect('/contato'))
      return
    }

    req.flash('success', 'Contato editado com sucesso.')
    req.session.save(() => res.redirect(`/contato/${contato.contato._id}`))
    return
  } catch (e) {
    console.log(e)
    res.render('404')
  }
}

exports.delete = async (req, res) => {
  try {
    if (!req.params.id) return res.render('404')

    const contato = new Contato({})
    contato.contato = await contato.delete(req.params.id)

    if (!contato.contato) return res.render('404')

    req.flash('success', 'Contato apagado com sucesso.')
    req.session.save(() => res.redirect('/'))
  } catch (e) {
    console.log(e)
    return res.render('404')
  }
}
