const createHttpError = require('http-errors');
const adapter = require('../adapter/technicalMostCall');

async function technicalMostCall(req, res) {
  try {
    const result = await adapter.technicalMostCall()
    return res.status(200).send(result);
  } catch (error) {
    console.error(error);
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

module.exports = { technicalMostCall };