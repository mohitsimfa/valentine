const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

noBtn.addEventListener("mouseover", () => {
    noBtn.style.left = Math.random() * 200 + "px";
    noBtn.style.top = Math.random() * 120 + "px";
});

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            min-height: 100vh;
            padding: 40px 15px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            background: linear-gradient(to right, #ff758c, #ff7eb3);
            font-family: Arial, sans-serif;
            text-align: center;
        ">
            <h1 style="
                color: white;
                font-size: 40px;
                margin-bottom: 25px;
            ">
                I love you ❤️
            </h1>

            <img src="image1.jfif"
                 style="max-width: 90%; width: 220px; border-radius: 20px; margin-bottom: 20px;">

            <img src="image2.jfif"
                 style="max-width: 90%; width: 220px; border-radius: 20px;">
        </div>
    `;
});