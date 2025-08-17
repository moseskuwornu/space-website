# Space Exploration Website

Welcome to the Space Exploration Website! This project is designed to provide an engaging and informative experience about everything in space, featuring various levels of content tailored for different audiences.

## Project Structure

The project is organized as follows:

```
space-website
├── public
│   └── index.html          # Main HTML file serving as the entry point
├── src
│   ├── assets              # Directory for static assets (images, fonts, etc.)
│   ├── components          # Reusable components for the website
│   │   ├── Button.tsx      # Customizable button component
│   │   ├── ScreenLegendary.tsx  # Content for the legendary level
│   │   ├── ScreenMythic.tsx     # Content for the mythic level
│   │   ├── ScreenExpert.tsx      # Content for the expert level
│   │   ├── ScreenGrandMaster.tsx # Content for the grand master level
│   │   └── Navbar.tsx      # Navigation bar component
│   ├── screens             # Different screens for the website
│   │   ├── Home.tsx        # Landing page
│   │   ├── Legendary.tsx   # Legendary screen
│   │   ├── Mythic.tsx      # Mythic screen
│   │   ├── Expert.tsx      # Expert screen
│   │   └── GrandMaster.tsx  # Grand master screen
│   ├── styles              # CSS styles for the website
│   │   ├── main.css        # Main styles
│   │   └── theme.css       # Theme-specific styles
│   ├── App.tsx             # Main application component
│   └── index.tsx           # Entry point for the React application
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
```

## Features

- **Multiple Levels**: Explore content tailored for different levels of expertise: Legendary, Mythic, Expert, and Grand Master.
- **Responsive Design**: The website is designed to be responsive and user-friendly across various devices.
- **Interactive Components**: Utilize buttons and navigation to enhance user interaction and experience.
- **Thematic Styles**: Customizable themes to provide a unique look and feel.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd space-website
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```
5. Open your browser and visit `http://localhost:3000` to view the website.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.