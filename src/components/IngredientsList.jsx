import React from "react"

export default function IngredientsList(props) {
    const ingredientsListItems = props.ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))
    return (
        <section>
            <h2>Ingredients:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            {props.ingredients.length > 3 && <div className="get-recipe-container">
                {props.isLoading ? <p>Cooking! Will let you know when Im finished!</p>
                    :
                    <>
                        <div>
                            <h3>Want to get a good recipe?</h3>
                            <p>Generate one from your list of ingredients!</p>
                        </div>
                        <button onClick={props.getRecipe}>Get a recipe</button>
                    </>}
            </div>}
        </section>
    )
}