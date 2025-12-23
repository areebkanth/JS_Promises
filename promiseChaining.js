const cart = ["shoes", "pants", "kurta"];

// Callback style
createOrder(cart, function (orderId) {
  proceedToPayment(orderId, function (paymentInfo) {
    showOrderSummary(paymentInfo, function () {
      updateWalletBalance();
    });
  });
});

// Promise style
//Placeholder which will be filled later
//Container for a future value
//MDN:
//A promise is an object representing eventual
//completion or failure of an asynchronous operation

//Chaining --> code would have become lean
//whenever you are attaching lot of then
//you have to make sure you return when you are chaining
//as you have to pass it will not grow horizontally
const promise = createOrder(cart);

promise
  .then(function (orderId) {
    return proceedToPayment(orderId);
  })
  .then(function (paymentInfo) {
    return showOrderSummary(paymentInfo);
  })
  .then(function (paymentInfo) {
    return updateWalletBalance(paymentInfo);
  });

//We can also have arrow functions

createOrder(cart)
  .then((orderId) => proceedToPayment(orderId))
  .then((paymentInfo) => showOrderSummary(paymentInfo))
  .then((paymentInfo) => updateWalletBalance(paymentInfo));
