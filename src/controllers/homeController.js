const Contato = require('../models/ContatoModel')

exports.index = async (req, res) => {
  const contato = new Contato()
  const contatos = await contato.buscaContato()
  res.render('index', { contatos })
}



