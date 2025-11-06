const searchButton=document.querySelector('.searchButton');
const searchBox=document.querySelector('.searchbox');
const receipeContainer=document.querySelector('.recipe-container');

const recipeDetailContent=document.querySelector('.recipe-details-content');
const recipecloseBtn=document.querySelector('.recipe-close-btn');
const fetchRecipes=async (query)=>{
    receipeContainer.innerHTML="<h2>Fetching Recipes...</h2>";
    try{
    const data=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const response=await data.json();
    receipeContainer.innerHTML=""
    response.meals.forEach(meal => {
        const recipeDev=document.createElement('div');
        recipeDev.classList.add('recipe');
        recipeDev.innerHTML=`
        <img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strArea} Dish</p>
        <p>Category: ${meal.strCategory}</p>
        `
        const recipebutton=document.createElement(`button`);
        recipebutton.textContent="View Recipe"
        recipeDev.appendChild(recipebutton);

        recipebutton.addEventListener('click',()=>{
            openRecipePopup(meal);
        })


        receipeContainer.appendChild(recipeDev);
    });
    }
    catch(error){
        receipeContainer.innerHTML=`<h2>Error in fetching recipes...</h2>`
    }
    

    //console.log(response.meals[0]);
}
//function to fetch ingredients and measurements
const fetchIngrdients=(meal)=>{
   let ingredientsList="";
   for(let i=1;i<20;i++){
    const ingredient=meal[`strIngredient${i}`];
    if(ingredient){
        const measure=meal[`strMeasure${i}`];
        ingredientsList+=`<li>${measure} ${ingredient}</li>`
    }else{
        break;
    }
   }
   return ingredientsList;
}
const openRecipePopup= (meal) => {
   recipeDetailContent.innerHTML=`
   <h2 class="recipeName">${meal.strMeal}</h2>
   <h3 >Ingredients:</h3>
   <ul class="ingredientList">${fetchIngrdients(meal)}</ul>
   <div class="recipeInstructions">
     <h3>Instructions:</h3>
     <p >${meal.strInstructions}</p>
   </div>
   `
   recipeDetailContent.parentElement.style.display="block";
}
recipecloseBtn.addEventListener('click', ()=>{
    recipeDetailContent.parentElement.style.display="none";
})

searchButton.addEventListener('click',(e)=>{
    e.preventDefault();
    const searchInput=searchBox.value.trim();
    if(!searchInput){
        receipeContainer.innerHTML=`<h2>Type the meal in the search box...</h2>`
        return;
    }
    fetchRecipes(searchInput);
    //console.log("Button clicked");

});