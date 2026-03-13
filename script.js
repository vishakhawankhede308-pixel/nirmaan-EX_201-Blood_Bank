const API="http://localhost:3000"

/* DONOR REGISTER */

if(document.getElementById("donorForm")){

document.getElementById("donorForm").addEventListener("submit",async(e)=>{

e.preventDefault()

const donor={
name:document.getElementById("name").value,
blood:document.getElementById("blood").value,
phone:document.getElementById("phone").value,
city:document.getElementById("city").value
}

await fetch(API+"/add-donor",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(donor)
})

alert("Donor Registered")

})

}

/* BLOOD REQUEST */

if(document.getElementById("requestForm")){

document.getElementById("requestForm").addEventListener("submit",async(e)=>{

e.preventDefault()

const req={
name:document.getElementById("rname").value,
blood:document.getElementById("rblood").value,
phone:document.getElementById("rphone").value,
hospital:document.getElementById("hospital").value
}

await fetch(API+"/request-blood",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(req)
})

alert("Request Submitted")

})

}

/* SEARCH DONOR */

async function searchDonor(){

const blood=document.getElementById("searchBlood").value

const res=await fetch(API+"/search/"+blood)

const donors=await res.json()

const table=document.getElementById("result")

table.innerHTML=""

donors.forEach(d=>{

table.innerHTML+=`

<tr>
<td>${d.name}</td>
<td>${d.city}</td>
<td>${d.phone}</td>
</tr>

`

})

}

/* LEADERBOARD */

if(document.getElementById("board")){

async function loadBoard(){

const res=await fetch(API+"/leaderboard")

const donors=await res.json()

const board=document.getElementById("board")

donors.forEach((d,i)=>{

board.innerHTML+=`

<tr>
<td>${i+1}</td>
<td>${d.name}</td>
<td>${d.blood}</td>
<td>${d.points}</td>
<td>${d.level}</td>
</tr>

`

})

}

loadBoard()

}

/* DASHBOARD */

if(document.getElementById("donors")){

async function loadStats(){

const res=await fetch(API+"/stats")

const data=await res.json()

document.getElementById("donors").innerText=data.donors
document.getElementById("requests").innerText=data.requests

}

loadStats()

}

async function donate(id){

await fetch("http://localhost:3000/donate/"+id,{
method:"PUT"
})

alert("Donation Added +100 Points")

location.reload()

}