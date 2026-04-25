// console.log("hello");

        let div = document.createElement("div");
        let img = document.createElement("img");
        let h1 = document.createElement("h1");
        let p = document.createElement("p");

        // Add class
        div.classList.add("box");

        // Image
        img.setAttribute("src", "rohit.jpg");
        img.setAttribute("alt", "Profile Image");

        // Text content
        h1.textContent = "Rohit Kumar";

        p.textContent =
         "Hello, I am Rohit Kumar, a passionate web developer currently learning JavaScript DOM manipulation. I enjoy building responsive and interactive web projects and continuously improving my frontend development skills.";
        
         // Append elements
        div.append(img);
        div.append(h1);
        div.append(p);

        // Add card to body
        document.body.append(div);

        // Remove old heading
        let h2 = document.querySelector("h2");
        h2.remove();
