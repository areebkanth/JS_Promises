//Are used to handle async operations in JS

//E-commerce website

const cart = ["shoes", "pants", "kurta"];

createOrder(cart, function (orderId) {
  proceedToPayment(orderId);
});

//Here we are passing a function and blindly trusting


//We will catch the promise in this variable called promise
const promise = createOrder(cart);
//This create order APi will return promise this promise is nothing but an empty object  and the program will go on executing suppose there are many lines 

// {data:undefined }
//This promise object  will fill in the data automatically after how much ever is the async time this is the promise 

//This was the problem we had seen  we have given the control to some other
//We can solve this using promises


//Once this object is filled with data 


promise.then(fucntion(orderId)){
    proceedToPayment(orderId)
}

//But here we are attaching that ,we will have control of our program with us 
//As soon as data is filled then we will call promise will give us guaranteee that as soon as data is there 
//it will call this function definitely 100% guarentee given by JS 
//its beautiful to have that guarentee 


