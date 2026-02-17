const express = require("express");

const app = express();
const PORT = 3000;

// Helper function to count valid ingredients
function countIngredients(meal) {
  let count = 0;

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];

    if (ingredient && ingredient.trim() !== "") {
      count++;
    }
  }

  return count;
}

// Main logic function
async function findLeastIngredientMeal() {
  let minCount = Infinity;
  let minMeal = null;
  let minLetter = "";

  for (let i = 97; i <= 122; i++) {
    const letter = String.fromCharCode(i);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
      );

      const data = await response.json();

      if (!data.meals) continue;

      for (const meal of data.meals) {
        const ingredientCount = countIngredients(meal);

        if (ingredientCount < minCount) {
          minCount = ingredientCount;
          minMeal = meal;
          minLetter = letter;
        }
      }

    } catch (error) {
      console.error(`Error fetching letter ${letter}:`, error.message);
    }
  }

  return {
    name: minMeal?.strMeal,
    category: minMeal?.strCategory,
    area: minMeal?.strArea,
    ingredientCount: minCount,
    startingLetter: minLetter,
  };
}

// API Endpoint
app.get("/least-ingredients", async (req, res) => {
  try {
    const result = await findLeastIngredientMeal();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
