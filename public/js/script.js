//it is a part of bootstrap validation etc

(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()



   document.addEventListener("DOMContentLoaded", () => {
   const taxSwitch = document.getElementById("switchCheckDefault");

   if(taxSwitch){
      taxSwitch.addEventListener("click", () => {
         let taxInfo = document.getElementsByClassName("tax-info")
         for(info of taxInfo){
            if(info.style.display != "inline"){
               info.style.display = "inline";
            }else{
               info.style.display = "none";
            }

         }
      });
   }
});

document.addEventListener("DOMContentLoaded", () => {

  const filters = document.querySelectorAll(".filter");
  const container = document.getElementById("listing-container");

  filters.forEach(filter => {
    filter.addEventListener("click", async (e) => {
      e.preventDefault();

      const category = filter.dataset.category;

      // Highlight active filter
      filters.forEach(f => f.classList.remove("active"));
      filter.classList.add("active");

      try {
        const res = await fetch(`/listings?category=${category}`, {
          headers: { "Accept": "application/json" }
        });

        const listings = await res.json();

        container.innerHTML = "";

        listings.forEach(listing => {
          container.innerHTML += `
            <div class="col">
              <a href="/listings/${listing._id}" class="listing-link">
                <div class="card listing-card">
                  <img src="${listing.image.url}"
                       class="card-img-top listing-img"
                       style="height: 20rem"/>
                  <div class="card-body">
                    <h5>${listing.title}</h5>
                    <p>₹ ${listing.price}</p>
                  </div>
                </div>
              </a>
            </div>
          `;
        });

      } catch (err) {
        console.log(err);
      }
    });
  });

});