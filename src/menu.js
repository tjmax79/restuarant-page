
 
 export const menu = document. createElement('div')


const border1 = document.createElement("div");
border1.style.cssText = "border:2px solid black; border-radius:5px; margin-bottom:10px;text-align:center;background-color:#FFE135"
menu.appendChild(border1)

const menuList1 = document.createElement("h3")
menuList1.textContent = "Apetizers(Small Bites)"
border1.append(menuList1)

const menuList1Item = document.createElement("p");
menuList1Item.textContent = 'Peach-Hebano Chicken Tenders:Crispy tenders tossed in a complex "swicy" glaze .\n\nBlistered Cabbage"Steaks": Charred cabbage herts with kimchi-infused butter and toasted sesame.\n\n Miso-Glazed Salmon Bites: Skewered salmon with a rich,fermented umani finish.'
menuList1Item.style.whiteSpace = "pre-line"
border1.append(menuList1Item)

const mainCourse = document.createElement("div")
mainCourse.style.cssText = "border:2px solid black;border-radius:5px;text-align:center;margin-bottom:10px;background-color: #D4F1F9"
menu.append(mainCourse)

const mainCourseHeading = document.createElement("h3")
mainCourseHeading.textContent = "Main Courses(Hearty & Intentional)"
mainCourse.append(mainCourseHeading)

const mainCourseitems = document.createElement('p');
mainCourseitems.textContent = 'Caribbean Curry Bowl: a fiber-rich blend of turmeric-spiced chickpeas,sweet potatoes, and jerk chicken.\n\n Truffle-Infused Smashed Burger:Double-patty wagyu beef with a crispy caramelized crust and truffle-garlic aioli.\n\n Elevated Mushroom Ramen:Craft instant-style noodles with a 24-hour porcini broth,tea-smoked eggs, and seasonal greens'
mainCourseitems.style.whiteSpace = "pre-line";

mainCourse.append(mainCourseitems)



const desserts = document.createElement('div')
desserts.style.cssText = 'border:2px solid black;border-radius:3px; text-align:center;background-color: #F0F0F0'
menu.append(desserts)

const dessert = document.createElement("h3")
dessert.textContent = 'Desserts';
desserts.append(dessert)

const dessertContent = document.createElement("p");
dessertContent.textContent = "Banana-Tiramisu Fusion:THe classic espresso-forward dessert updated with caramelized bananas and salted caramel ladyFingers.\n\n Hibiscus & Honey Tart:A floral-infused tart with locally sourced honey and gluten-free almond crust"

dessertContent.style.whiteSpace = "pre-line"

desserts.append(dessertContent)


 export const button = document.querySelector("#btn2")
button.addEventListener("click", ()=>{
    const content = document.querySelector("#content");
    content.textContent =""
    content.appendChild(menu)
    
})

