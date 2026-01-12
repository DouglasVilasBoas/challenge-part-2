const { serviceCallRepository, technicalAddressRepository } = require("../../repository");
const { getTechnical } = require("../../service/technicalService");

async function technicalMostCall() {

  const calls = await serviceCallRepository.findMany({});

  const callsNumber = calls.reduce((acc, call) => {

    acc[call.technicalId] = (acc[call.technicalId] || 0) + 1;
    return acc;

  }, {})

  const mostCallTechnicalId = Object.entries(callsNumber).sort((a, b) => b[1] - a[1])[0][0];

  const technicalData = await getTechnical(mostCallTechnicalId);

  const technicalAddress = await technicalAddressRepository.findOne({ _id: mostCallTechnicalId });

  delete technicalAddress._id;

  const filteredCallsByTechnicalId = calls.filter(call => call.technicalId === mostCallTechnicalId)

  const signatureIdList = filteredCallsByTechnicalId.map(call => call.signatureId);

  const completeTechnicalData = {
    id: mostCallTechnicalId,
    name: technicalData.name,
    email: technicalData.email,
    documentNumber: technicalData.document_number,
    status: technicalData.status,
    phone: {
      ddd: technicalData.phone_ddd,
      number: technicalData.phone_number,
    },
    address: technicalAddress,
    signatureList: signatureIdList,

  }

  return completeTechnicalData;

}
module.exports = { technicalMostCall };