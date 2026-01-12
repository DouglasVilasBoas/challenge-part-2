const createHttpError = require("http-errors");
const { technicalAddressRepository } = require("../../repository");
const { getTechnical } = require("../../service/technicalService");
const { viacep } = require("../../service/viacep");

async function updateAddressTechnical(id, cep, numberHouse, complement) {

  if (!id) throw new createHttpError.BadRequest("Id not Found!");
  if (!cep) throw new createHttpError.BadRequest("Cep not Found!");
  if (!numberHouse) throw new createHttpError.BadRequest("House number is required!")

  const technical = await getTechnical(id)
  const hasTechnicalAddress = await technicalAddressRepository.findOne({ _id: id });
  if (!hasTechnicalAddress) throw new createHttpError.BadRequest("Technical there aren't address registered!")
  const address = await  viacep(cep);
    
  const newCepToTechnical = {
    _id: technical.id,
    zipcode: address.cep,
    street: address.logradouro,
    complement: complement,
    number: numberHouse,
    neighborhood: address.bairro,
    city: address.localidade,
    state: address.estado
  }

  await technicalAddressRepository.updateOne({_id: id}, newCepToTechnical)

  return {
    status: 200,
    message: "Address successfully updated!"
  }

}

module.exports = { updateAddressTechnical };