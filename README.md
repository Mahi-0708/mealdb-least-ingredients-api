# MealDB Least Ingredients API

This project provides a simple Express API that searches for meals using [TheMealDB](https://www.themealdb.com/) and identifies the recipe with the fewest ingredients.

## Features

- **Automated Search**: Iterates through all alphanumeric characters to fetch meals from TheMealDB.
- **Ingredient Analysis**: Counts the number of non-empty ingredients for each meal found.
- **Result Reporting**: Identifies the meal with the minimum ingredient count and returns details including name, category, area, and total ingredient count.

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Mahi-0708/mealdb-least-ingredients-api.git
   cd mealdb-least-ingredients-api
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Usage

1. **Start the server**:
   ```bash
   npm start
   ```
   *(Note: Ensure you have a "start" script in your `package.json`, or run `node server.js`)*

2. **Access the API**:
   The API is available at:
   `GET http://localhost:3000/least-ingredients`

## Project Structure

- `server.js`: The main entry point containing the Express server and core logic.
- `package.json`: Project metadata and dependencies.

## API Response Example

```json
{
  "name": "Example Meal",
  "category": "Side",
  "area": "British",
  "ingredientCount": 3,
  "startingLetter": "e"
}
```

## Technologies Used

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [TheMealDB API](https://www.themealdb.com/api.php)
