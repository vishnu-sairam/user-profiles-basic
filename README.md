# User Profiles Application

A clean and responsive user profiles application built with React. This application displays user information in a clean, card-based layout with avatars generated using the DiceBear API.

## Features

- Responsive design that works on all devices
- Clean and modern UI with smooth animations
- User profiles with detailed information including:
  - Avatar images
  - Contact information
  - Address details
  - Company information
- Loading and error states

## Technologies Used

- React 18
- Create React App
- CSS3 (Flexbox and Grid)
- DiceBear API for avatar generation
- JSONPlaceholder API for sample user data

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher) or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/user-profiles-basic.git
   cd user-profiles-basic
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production to the `build` folder
- `npm run eject` - Ejects from Create React App (use with caution)

## Deployment

This application is deployed on Vercel and can be accessed at:
[![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)](https://user-profiles-basic-three.vercel.app/)

🔗 **Live Demo:** https://user-profiles-basic-three.vercel.app/

### Deploying to Vercel

1. Push your code to a GitHub, GitLab, or Bitbucket repository

2. Sign up or log in to [Vercel](https://vercel.com)

3. Click "New Project" and import your repository

4. Configure your project:
   - Framework Preset: Create React App
   - Root Directory: (leave as default)
   - Build Command: `npm run build` or `yarn build`
   - Output Directory: `build`
   - Install Command: `npm install` or `yarn`

5. Click "Deploy"

Vercel will automatically deploy your application and provide you with a public URL. It will also set up automatic deployments when you push changes to your repository.

## Environment Variables

This project doesn't require any environment variables as it uses public APIs. However, if you need to add any sensitive information in the future, create a `.env` file in the root directory and add your variables there.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
