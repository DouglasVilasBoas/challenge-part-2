const createHttpError = require('http-errors');
const  adapter  = require('../adapter/updateAddressTechnical');

async function updateAddressTechnical(req, res) {
  try {
    const { id, cep, numberHouse, complement } = req.body;
    const result = await adapter.updateAddressTechnical(id, cep, numberHouse, complement);
    return res.status(result.status).send(result);
  } catch (error) {
    if (createHttpError.isHttpError(error)) {
      return res.status(error.statusCode).send({
        status: error.statusCode,
        message: error.message
      })
    }
    return res.status(error.response?.data?.statusCode || 500)
      .send(error.response?.data ? error.response?.data : { error: error.message })
  }
}

module.exports = { updateAddressTechnical };