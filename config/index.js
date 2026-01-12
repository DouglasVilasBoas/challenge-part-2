require('dotenv').config({ quiet: true });

module.exports = Object.freeze({
  app: Object.freeze({
    port: process.env.PORT,
  }),
  mongo: Object.freeze({
    uri: process.env.MONGO_URI,
    db: process.env.MONGO_DB,
    serviceCallCollection: process.env.MONGO_COLLECTION_SERVICE_CALL,
    technicalAddressCollection: process.env.MONGO_COLLECTION_TECHNICAL_ADDRESS,
  }), 
  service: Object.freeze({
    technical: process.env.TECHNICAL_SERVICE,
    viacep: process.env.VIACEP_SERVICE,
  }),
});