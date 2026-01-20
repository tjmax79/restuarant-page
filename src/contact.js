 export const contact = document.createElement("div");
contact.style.cssText = "margin:10px;padding:10px;border:5px solid black; height:500px;width:500px;border-radius:70px;margin:5px; text-align:center;margin:0 auto;background-color:#FFE135"

const heading = document.createElement('h1')
heading.textContent = "Contact us:"
contact.append(heading)

 const headOffice = document.createElement("h3");
 headOffice.textContent = 'Head office';
 contact.append(headOffice)

 const headOfficeAddress = document.createElement('p');
 headOfficeAddress.textContent = "1,Olatunji Ogidan street,Ikorodu, Lagos-state\n Telephone:08136663044"
 headOfficeAddress.style.whiteSpace = "pre-line";
 contact.append(headOfficeAddress)

 const branches = document.createElement("h3")
 branches.textContent = 'Branches'
 contact.append(branches)

 const abuja = document.createElement("p")
 abuja.textContent = "1,Issa Barook, Maitama,Abuja\n Telephone: 08022871134."
 abuja.style.whiteSpace= "pre-line"
 contact.append(abuja)

 const onitsha = document.createElement('p')
 onitsha.textContent = "5,Iweka road,Aba-torim road,Onitsha\n Telephone:07054600696."
 onitsha.style.whiteSpace = "per-line"
 contact.append(onitsha)

 const ibadan = document.createElement("p")
 ibadan.textContent = "319, Bahorun road, Oniganku,Ibadan\nTelephone:08032323040.";
 ibadan.style.whiteSpace = "pre-line";

 contact.append(ibadan)







export const btn3 = document.querySelector("#btn3")

btn3.addEventListener('click', ()=>{
    const content = document.querySelector("#content")
    content.replaceChildren()
    content.style.backgroundImage = "none";
    content.appendChild(contact)
})