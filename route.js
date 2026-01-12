const express = require('express');
const { technicalWihtCep } = require('./src/controller/technicalWithCep');
const { updateAddressTechnical } = require('./src/controller/updateAddressTechnical');
const { deleteAddressTechnical } = require('./src/controller/deleteAddressTechnical');
const { technicalMostCall } = require('./src/controller/technicalMostCall');

const route = express.Router();

route.post('/technical/registered/cep' ,technicalWihtCep);
route.post('/technical/update/address', updateAddressTechnical);
route.delete('/technical/delete/address', deleteAddressTechnical);
route.get('/technical/most-call', technicalMostCall);


module.exports =  route;