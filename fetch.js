//api given by browset to make external calls

//this fetch function will return us the promise
//State of a promise => in what state promise initially it will be in pending state
//after that it will be in fullfillled statement
const GITHUB_API = "https://api.github.com/users/akshaymarch7";

const user = fetch(GITHUB_API);
console.log(user);

/*
Promise {<pending>}
[[Prototype]]
: 
Promise
[[PromiseState]]
: 
"fulfilled"
[[PromiseResult]]
: 
Response

*/
//Why this in consistency ?
//Promise its in fullfilled
//Why this pending and fulffiled
//its only in chrome browser when console log
//is execture its in pending state fetch returns
//promise it waits for some time its in pending that time
//after some time data will come its in fullfilled state now

//What if we have some callback attached to this promise object

user.then(function (data) {
  console.log(data);
});

//there can be only three states :
//fullfilled
//rejected
//pending

//Promise data is immutable
