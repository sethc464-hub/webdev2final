// Fetch JSON
let num1, num2;
let data = {};

fetch("java.json")
  .then(response => response.json())
  .then(json => {
    data = json;

    // Generate numbers
    num1 = Math.floor(Math.random() * 21);
    num2 = Math.floor(Math.random() * 21);

    const n1 = document.getElementById("number1");
    const n2 = document.getElementById("number2");
    const result = document.getElementById("result");
    const form = document.getElementById("CAPTCHA");

    if (n1 && n2) {
      n1.textContent = num1;
      n2.textContent = num2;
    }
    
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const input = document.getElementById("inputAnswer");
        const userAnswer = parseInt(input.value);

        if (userAnswer === num1 + num2) {
          result.textContent = "Correct! Redirecting...";
          setTimeout(function () {
            window.location.href = "index.html";
          }, 2000);
        } else {
          result.textContent = "Wrong, try again.";
          setTimeout(() => {
            location.reload();
          }, 1000);
        }
      });
    }

    // ALERT SETUP
    const alertBox = document.getElementById("alert-box");
    const message = document.getElementById("message");
    const accept = document.getElementById("accept");
    const deny = document.getElementById("deny");

    if (alertBox && message && accept && deny) {
      message.textContent = data["alert-message"];
      accept.textContent = data["accept"];
      deny.textContent = data["deny"];

      deny.onclick = () => {
        alert("Ok. I'll try again later.");
        alertBox.style.display = "none";
      };

      accept.onclick = () => {
        alert("Ok. Thanks for your information.");
        alertBox.style.display = "none";
      };

      alertBox.style.display = "block";
    }

    // Text Content
    if (document.getElementById("Home"))
      document.getElementById("Home").textContent = data["Home"];

    if (document.getElementById("home-content"))
      document.getElementById("home-content").textContent = data["index-content"];

    if (document.getElementById("Character_title"))
      document.getElementById("Character_title").textContent = data["Character_title"];

    if (document.getElementById("Character_info"))
      document.getElementById("Character_info").textContent = data["Character_info"];

    if (document.getElementById("stages_head"))
      document.getElementById("stages_head").textContent = data["stages_head"];

    if (document.getElementById("stages_text1"))
      document.getElementById("stages_text1").textContent = data["stages_text1"];

    if (document.getElementById("stages_text2"))
      document.getElementById("stages_text2").textContent = data["stages_text2"];

    if (document.getElementById("stages_text3"))
      document.getElementById("stages_text3").textContent = data["stages_text3"];

    if (document.getElementById("item_head"))
      document.getElementById("item_head").textContent = data["item_head"];

    if (document.getElementById("item_content"))
      document.getElementById("item_content").textContent = data["item_content"];

    if (document.getElementById("matches_head"))
      document.getElementById("matches_head").textContent = data["matches_head"];

    if (document.getElementById("matches_content"))
      document.getElementById("matches_content").textContent = data["matches_content"];

    if (document.getElementById("vid1"))
      document.getElementById("vid1").textContent = data["vid1"];

    if (document.getElementById("vid2"))
      document.getElementById("vid2").textContent = data["vid2"];

    if (document.getElementById("comment_head"))
      document.getElementById("comment_head").textContent = data["comment_head"];

    if (document.getElementById("comment_content"))
      document.getElementById("comment_content").textContent = data["comment_content"];

    if (document.getElementById("comment_star"))
      document.getElementById("comment_star").textContent = data["comment_star"];

    if (document.getElementById("comment_want"))
      document.getElementById("comment_want").textContent = data["comment_want"];

    if (document.getElementById("comment_want_text"))
      document.getElementById("comment_want_text").textContent = data["comment_want_text"];

    if (document.getElementById("comment_drop"))
      document.getElementById("comment_drop").textContent = data["comment_drop"];

    if (document.getElementById("comment_combos"))
      document.getElementById("comment_combos").textContent = data["comment_combos"];

    // Character images
    const roster = document.getElementById("roster");

    if (roster && data.characters_list) {

      const characters = data.characters_list;

      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");
      const lightboxCap = document.getElementById("lightbox-cap");
      const closeButton = document.getElementById("close");
      const prevButton = document.getElementById("prev");
      const nextButton = document.getElementById("next");

      let current = 0;

      for (let i = 0; i < characters.length; i++) {
        const char = characters[i];

        const cards = document.createElement("div");
        cards.className = "cards";

        const card = document.createElement("figure");
        card.className = "card";

        card.innerHTML =
          "<img src='roster/" + char.photo + "' alt='" + char.name + "'>" +
          "<h3>" + char.name + "</h3>";

        card.addEventListener("click", function () {
          current = i;
          showImage();
          lightbox.style.display = "flex";
        });

        cards.appendChild(card);
        roster.appendChild(cards);
      }

      function showImage() {
        lightboxImg.src = "roster/" + characters[current].photo;
        lightboxCap.textContent = characters[current].name;
      }

      closeButton.onclick = () => {
        lightbox.style.display = "none";
      };

      prevButton.onclick = () => {
        current = (current - 1 + characters.length) % characters.length;
        showImage();
      };

      nextButton.onclick = () => {
        current = (current + 1) % characters.length;
        showImage();
      };
    }

  });