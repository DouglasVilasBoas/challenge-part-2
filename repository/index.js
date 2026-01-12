const factory = require('./factory.js');
const config = require('../config/index.js')

const db = require('../database')

const serviceCallRepository = factory({ db, collectionName: config.mongo.serviceCallCollection });
const technicalAddressRepository = factory({ db, collectionName: config.mongo.technicalAddressCollection });

module.exports = {  serviceCallRepository, technicalAddressRepository };