let express = require("express");
let app = express.Router();
// const middleware = require('../config/middleware_config');
// const applicationMiddleware = require('../middlewares/application');
const walletController = require("../controller/controller");

app.get("/",walletController.dashboard);
app.post("/deposit", walletController.deposit);
app.post("/transfer", walletController.transfer);
app.get("/profile",walletController.getProfile);
app.put("/updateProfile", walletController.updateProfile);
app.get("/getCurrencies",walletController.getCurrencies);
app.post("/exchange", walletController.exchange);
app.get("/transactions", walletController.getTransactions);
app.post("/addAccount", walletController.addAccount);
app.put("/removeAccount", walletController.removeAccount);
app.post("/reverseTransaction", walletController.reverseTransaction);
module.exports = app;
