let balance = 0
let income = 0
let expense = 0

// LOAD DATA
window.onload = function(){

balance = parseFloat(localStorage.getItem("balance")) || 0
income = parseFloat(localStorage.getItem("income")) || 0
expense = parseFloat(localStorage.getItem("expense")) || 0

updateValues()

}

// SHOW SECTION
function showSection(id){
let sections = document.querySelectorAll(".section")
sections.forEach(section=>section.classList.add("hidden"))
document.getElementById(id).classList.remove("hidden")
}

// ADD MONEY
function addMoney(){

let deposit = parseFloat(document.getElementById("depositAmount").value)

if(isNaN(deposit) || deposit<=0){
alert("Enter valid amount")
return
}

balance += deposit
income += deposit

addHistory("Added Money", deposit, "income")

updateValues()

document.getElementById("depositAmount").value=""

}

// ADD TRANSACTION
function addTransaction(){

let text = document.getElementById("text").value
let amount = parseFloat(document.getElementById("amount").value)
let type = document.getElementById("type").value

if(text==="" || isNaN(amount) || amount<=0){
alert("Enter valid data")
return
}

if(type==="income"){
balance += amount
income += amount
addHistory(text, amount, "income")
}
else{

if(amount > balance){
alert("Not enough balance ❌")
return
}

balance -= amount
expense += amount
addHistory(text, amount, "expense")
}

updateValues()

document.getElementById("text").value=""
document.getElementById("amount").value=""

}

// ADD HISTORY (with colors)
function addHistory(text, amount, type){

let li = document.createElement("li")

li.classList.add(type === "income" ? "income-item" : "expense-item")

li.innerHTML = `
${text} ${type==="income"?"+":"-"}₹${amount}
<button onclick="deleteTransaction(this, ${amount}, '${type}')">❌</button>
`

document.getElementById("list").appendChild(li)

}

// DELETE
function deleteTransaction(btn, amount, type){

if(type==="income"){
balance -= amount
income -= amount
}else{
balance += amount
expense -= amount
}

btn.parentElement.remove()

updateValues()

}

// RESET
function resetAll(){

balance = 0
income = 0
expense = 0

document.getElementById("list").innerHTML = ""

updateValues()

}

// UPDATE + SAVE
function updateValues(){

document.getElementById("balance").innerText = "₹"+balance
document.getElementById("income").innerText = "₹"+income
document.getElementById("expense").innerText = "₹"+expense

document.getElementById("reportIncome").innerText = income
document.getElementById("reportExpense").innerText = expense

localStorage.setItem("balance", balance)
localStorage.setItem("income", income)
localStorage.setItem("expense", expense)

}