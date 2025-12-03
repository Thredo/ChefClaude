# ChefClaude 
AI powered recipe generator (Scrimba Project)

ChefClaude is a React app built with the goal of practicing component structure, props, state management, API integration, and AI workflows by generating recipes from a list of user provided ingredients.

The app sends the ingredients to a Hugging Face model, receives a Markdown formatted recipe, and renders it in the UI.

---

## Features

- Add ingredients dynamically
- View your current ingredient list as you build it
- Generate a recipe using an AI model from Hugging Face (`Qwen/Qwen2.5-7B-Instruct`)
- Recipes returned in Markdown and rendered via `react-markdown`
- Loading and accessibility support (`aria-live="polite"`)

---

## Tech Stack

- **React (Vite)**
- **Hugging Face Inference API** (`@huggingface/inference`)
- **react-markdown** for Markdown rendering
- **CSS** for styling

---

## Getting Started

### 1.Clone the repo

    git clone https://github.com/<your-username>/chefclaude.git
    cd chefclaude


### 2.Install dependencies
    npm install

### 3.Add your environment variables
Create a .env file in the project root (.env.example as a guide) and
inside .env, add your Hugging Face token:

### 4.Run the development server
    npm run dev

## Possible Future Improvements

- Add unit/integration tests

- Ingredient removal button

- Choose between multiple AI models

- Styling upgrades and animations