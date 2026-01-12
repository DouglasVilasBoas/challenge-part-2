const axios = require('axios');
const config = require('../config');

async function viacep(cep) {

  const { data } = await axios.get(`${config.service.viacep}/ws/${cep}/json/`)

  return data
}

module.exports = { viacep }

// o retorno do axios,  sempre vai ser um objeto onde o campo "data" contein o retorno da API