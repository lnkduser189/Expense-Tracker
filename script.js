const balance = document.getElementById("balance");

const money_plus = document.getElementById("money-plus");

const money_minus = document.getElementById("money-minus");


const list = document.getElementById("list");

const form = document.getElementById("form");

const text = document.getElementById("text");

const amount = document.getElementById("amount");


const debitList = document.getElementById("debitList");

const creditList = document.getElementById("creditList");



let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];




// Add Transaction

function addTransaction(e){

e.preventDefault();


if(!text.value || !amount.value){

alert("Please enter details");

return;

}


const transaction={

id:Date.now(),

text:text.value,

amount:Number(amount.value)

};



transactions.push(transaction);


updateLocalStorage();


init();


text.value="";

amount.value="";


}





// Display Transactions

function addTransactionDOM(transaction){


if(!list)
return;



const item=document.createElement("li");



item.innerHTML=

`
${transaction.text}

<span>
₹${transaction.amount}
</span>


<button onclick="removeTransaction(${transaction.id})">
❌
</button>

`;



list.appendChild(item);


}




// Update Balance


function updateValues(){


const amounts=
transactions.map(t=>t.amount);



const total=
amounts.reduce((a,b)=>a+b,0);



const income=
amounts.filter(a=>a>0)
.reduce((a,b)=>a+b,0);



const expense=
amounts.filter(a=>a<0)
.reduce((a,b)=>a+b,0);



if(balance)
balance.innerText="₹"+total;



if(money_plus)
money_plus.innerText="₹"+income;



if(money_minus)
money_minus.innerText="₹"+Math.abs(expense);



}





function removeTransaction(id){


transactions=
transactions.filter(t=>t.id!==id);


updateLocalStorage();


init();

}




function updateLocalStorage(){


localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);


}




function init(){


if(list){

list.innerHTML="";

transactions.forEach(addTransactionDOM);

}


updateValues();

loadCreditPage();

loadDebitPage();

loadBalancePage();


}




function loadCreditPage(){


if(!creditList)
return;


creditList.innerHTML="";


transactions
.filter(t=>t.amount>0)
.forEach(t=>{

let li=document.createElement("li");

li.innerText=
`${t.text} + ₹${t.amount}`;


creditList.appendChild(li);


});


}




function loadDebitPage(){


if(!debitList)
return;


debitList.innerHTML="";


transactions
.filter(t=>t.amount<0)
.forEach(t=>{


let li=document.createElement("li");


li.innerText=
`${t.text} - ₹${Math.abs(t.amount)}`;


debitList.appendChild(li);


});


}




function loadBalancePage(){


const incomeEl=document.getElementById("income");

const expenseEl=document.getElementById("expense");



if(!incomeEl)
return;



let amounts=
transactions.map(t=>t.amount);



let income=
amounts.filter(a=>a>0)
.reduce((a,b)=>a+b,0);



let expense=
amounts.filter(a=>a<0)
.reduce((a,b)=>a+b,0);



incomeEl.innerText=
"Income: ₹"+income;


expenseEl.innerText=
"Expense: ₹"+Math.abs(expense);



}




init();



if(form){

form.addEventListener(
"submit",
addTransaction
);

}