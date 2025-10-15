# Coding Standards Test Project

This project is designed to test our in-house AI platform for coding standards enforcement. It includes JavaScript, TypeScript, and React code with embedded violations for the following rules:

- Props and Data Validation in React
- Avoid Inline Styles in Components
- Avoid Excessive Conditional Rendering

## Project Structure

- `src/js/` - Legacy JavaScript files and React components with PropTypes
- `src/ts/` - TypeScript utilities and API client
- `src/components/` - React components written in TypeScript and JavaScript
- `src/index.tsx` - React entry point

## Scripts

- `npm start` - Runs the development server
- `npm run build` - Builds the production app
- `npm run lint` - Runs ESLint for code quality and style
- `npm test` - Runs tests using Jest

## Notes

- Some parts of the code intentionally violate coding standards for testing purposes.
- Use this project to verify if the AI platform correctly identifies these issues.
- Do not use this project as a template for production code.

## Setup

1. Install dependencies:
