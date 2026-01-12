const createHttpError = require("http-errors");
const { viacep } = require("../../service/viacep");
const { getTechnical } = require("../../service/technicalService");
const { technicalAddressRepository } = require("../../repository");

async function technicalWihtCep(idTechnical, cep, numberHouse, complement) {

  if (!idTechnical) throw new createHttpError.BadRequest("Id not Found!");
  if (!cep) throw new createHttpError.BadRequest("Cep not Found!");
  if (!numberHouse) throw new createHttpError.BadRequest("House number is required!")


  const technical = await getTechnical(idTechnical);
  const hasTechnicalAddress = await technicalAddressRepository.findOne({ _id: idTechnical });
  if (hasTechnicalAddress) throw new createHttpError.Conflict("Tecnical already registered!")
  const idCep = await viacep(cep);

  const cepToTechnical = {
    _id: technical.id,
    zipcode: idCep.cep,
    street: idCep.logradouro,
    complement: complement,
    number: numberHouse,
    neighborhood: idCep.bairro,
    city: idCep.localidade,
    state: idCep.estado
  }

  await technicalAddressRepository.insertOne(cepToTechnical)

  return {
    status: 201,
    message: "Address successfully registered!"
  }

}

module.exports = { technicalWihtCep };