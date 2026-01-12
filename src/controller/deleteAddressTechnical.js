const createHttpError = require('http-errors');
const adapter = require('../adapter/deleteAddressTechnical');

async function deleteAddressTechnical(req, res) {
  try {
    const result = await adapter.deleteAddressTechnical(req.body.id);
    return res.status(result.status).send(result.message);
  } catch (error) {
    if (createHttpError.isHttpError(error)) {
      return res.status(error.statusCode).send({
        status: error.statusCode,
        message: error.message
      });
    }
    return res.status(error.response?.data?.statusCode || 500)
      .send(error.response?.data ? error.response?.data : { error: error.message });
  }
}
module.exports = { deleteAddressTechnical }