
fetch("https://dummyjson.com/products")
    .then((response) => response.json())
    .then((data) => {
        data.products.map((item) => {

            let keeper = document.createElement("div");
            keeper.classList.add("keeper");

            let saver = document.createElement("div");
            saver.classList.add("saver");






            let img1 = document.createElement("img");
            img1.src = item.thumbnail;

            let title = document.createElement("h1");
            title.textContent = item.title;

            let bio = document.createElement("h2");
            bio.textContent = item.category;

            let show = document.createElement("h4");
            show.textContent = item.rating;


            
            let saver1 = document.createElement("div")
            saver1.classList.add("saver1")

            let dis = document.createElement("h3");
            dis.textContent = item.discountPercentage;

            let price = document.createElement("h6");
            price.textContent = item.price;




            saver1.append(price);
            saver1.append(dis);


            saver.append(img1);
            saver.append(title);
            saver.append(bio);
            saver.append(show)
            saver.append(saver1)





            keeper.append(saver);
            document.body.append(keeper)

        })
    })