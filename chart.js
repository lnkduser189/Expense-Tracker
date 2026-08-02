const transactions =
JSON.parse(localStorage.getItem("transactions")) || [];



const ctx =
document.getElementById("myChart");



if(ctx){


const labels =
transactions.map(t=>t.text);



const data =
transactions.map(t=>t.amount);



new Chart(ctx,{

type:"line",


data:{


labels:labels,


datasets:[{

label:"Expense Flow",

data:data,

tension:0.3

}]


}



});


}