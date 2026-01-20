import restaurantImg from './restaurant.jpg';

export const content = document.querySelector("#content");

// 1. Define the render function
export function renderHome() {
    content.replaceChildren();
    
    // Apply Styles
    content.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${restaurantImg})`;
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.minHeight = "100vh";

    // Create and Append Elements
    const home = document.createElement("h1");
    home.textContent = 'Good food. Bold Flavours. Great Vibes!';
    home.style.textAlign = "center";
    home.style.color = 'white';
    content.appendChild(home);

    const homeDescription = document.createElement("p");
    homeDescription.textContent = "from our kitchen to your soul-discover a fresh take on the dishes you love.";
    homeDescription.style.color = "white";
    homeDescription.style.textAlign = "center";
    homeDescription.style.fontSize = '32px';
    content.appendChild(homeDescription);

    const open = document.createElement("p");
    open.textContent = "We are open Mon - Sun, 6am-10pm";
    open.style.color = 'white';
    open.style.textAlign = 'center';
    content.append(open);
}

// 2. RUN IMMEDIATELY when the page loads
renderHome();

// 3. RUN ON BUTTON CLICK
export const btn1 = document.querySelector("#btn1");
btn1.addEventListener("click", renderHome);
