
var params = new URLSearchParams(window.location.search);
var type = params.get("type");
var allRecipes = [];

async function getRecipes(){
    var response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${type}`)
    var finalData = await response.json();
    allRecipes = finalData.data.recipes;
    displayRecipes();
    console.log(allRecipes);
    
}
getRecipes();

function displayRecipes() {
    var cartona = ``;
    for(var i=0; i<allRecipes.length; i++){
        cartona += `<div class="col-md-2 py-2">
                <div class="recipe">
                    <h2 class="h6">${allRecipes[i].title.split(" ").slice(0,2).join(' ')}</h2>
                    <img class="w-100" src="${allRecipes[i].image_url}" alt="">
                </div>
            </div>`
    }
    var data = document.getElementById('rowData');
    if (data) {
        data.innerHTML = cartona;
    }
}

$(document).ready(function () {
    $('.slickSlider').slick({
        slidesToShow: 3,
        autoplay: true,
        dots: true,
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    });
});