const ServerSideSecurity = require('../middleware/ServerSideSecurity.cjs');
const { AddNewBike, RemoveBike } = require('../controller/AdminOpsController.cjs');
const express = require('express');
const AdminOpsRouter = express.Router();
AdminOpsRouter.post('/admin/add-bike', ServerSideSecurity, AddNewBike);
AdminOpsRouter.delete('/admin/remove-bike', ServerSideSecurity, RemoveBike);
module.exports = AdminOpsRouter;