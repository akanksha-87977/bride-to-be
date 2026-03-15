# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

# 💍 Bride To Be - AI-Powered Bridal Outfit Discovery Platform

## 🎯 Problem Statement
Indian brides face overwhelming confusion while planning their wedding outfits across multiple functions. Traditional shopping involves visiting 20+ boutiques without clarity, leading to decision fatigue and budget overruns.

## 💡 Solution
**Bride To Be** is an AI-powered platform that helps brides:
- ✨ Virtually try outfits before store visits
- 🎯 Get personalized recommendations based on body type, budget, and preferences
- 📋 Plan complete looks for all wedding functions
- 🏪 Connect with verified boutiques for offline purchase
- 👨‍👩‍👧 Get family approval through shared looks

## 🚀 Key Features

### 1. AI Bridal Try Studio
- Upload photo and virtually try lehengas, sarees, anarkalis
- AI-powered color and style matching based on skin tone and body type
- Realistic preview with styling insights

### 2. Smart Recommendations
- Interactive quiz for personalized suggestions
- Function-specific outfit curation
- Budget-aware filtering
- Regional style preferences

### 3. Complete Look Planner
- Organize outfits for engagement, haldi, mehendi, sangeet, wedding, reception
- Budget tracker across all functions
- Lock finalized looks
- Complete accessory planning (jewelry, footwear, dupatta draping)

### 4. Boutique Discovery
- Verified boutique listings with ratings
- Location-based search
- Appointment booking system
- Direct communication with designers

### 5. Family Approval System
- Share looks on WhatsApp/Facebook
- Real-time comments and reactions
- Very Indian UX - includes mom's approval! 😄

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router v6** - Navigation
- **Framer Motion** - Smooth animations
- **React Icons** - Beautiful icon set

### Styling
- **Custom CSS** - Elegant, feminine design system
- **Google Fonts** - Playfair Display + Poppins
- **Responsive Design** - Mobile-first approach

### Data Management
- **localStorage** - Client-side persistence
- **Context API Ready** - Scalable state management

### Future Integrations (Production)
- **Firebase** - Authentication & Database
- **TensorFlow.js** - AI virtual try-on
- **Google Maps API** - Boutique location services
- **Razorpay** - Appointment booking payments

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/bride-to-be.git

# Navigate to project directory
cd bride-to-be

# Install dependencies
npm install

# Start development server
npm start