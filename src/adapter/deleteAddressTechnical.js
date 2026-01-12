const createHttpError = require("http-errors");
const { technicalAddressRepository } = require('../../repository')

async function deleteAddressTechnical(id) {


  if (!id) throw new createHttpError.BadRequest("Id not found!");
  const hasTechnical = await technicalAddressRepository.findOne({ _id: id })
  if(!hasTechnical) throw new createHttpError.BadRequest("Id not registered!");
  await technicalAddressRepository.deleteOne({ _id: id });
  return {
    status: 200,
    message: "Address successfully deleted!"
  }

}
module.exports = { deleteAddressTechnical };