# EngChat Project

EngChat is a web application designed to assist users in learning the Bangla language through various interactive modules. The application provides resources for grammar, conversation, and vocabulary, making it a comprehensive tool for language learners.

## Project Structure

The project is organized as follows:

```
engchat
├── public
│   ├── index.html          # Main entry point for the application
│   ├── grammar.html        # Displays grammar-related content
│   ├── conversation.html    # Presents conversation-related content
│   ├── vocabulary.html      # Contains vocabulary-related content
│   ├── css
│   │   └── style.css       # Styles for the application
│   └── js
│       ├── main.js         # Main functionality for the application
│       ├── grammar.js      # Functionality for grammar module
│       ├── conversation.js  # Functionality for conversation module
│       └── vocabulary.js    # Functionality for vocabulary module
├── server.js               # Main server file for Express application
├── .env                     # Environment variables and configuration
├── .gitignore               # Files and directories to ignore in Git
├── package.json             # npm configuration file
└── README.md                # Documentation for the project
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd engchat
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables.

## Usage

To start the application, run the following command:

```
node server.js
```

The application will be accessible at `http://localhost:4000`.

## Features

- **Grammar Module**: Interactive lessons and exercises to improve grammar skills.
- **Conversation Module**: Practice everyday conversations in Bangla.
- **Vocabulary Module**: Expand your vocabulary with various exercises.

## Troubleshooting

If you encounter a "Cannot GET /grammar.html" error, ensure that the routing in your server.js file is correctly set up to serve static files from the `public` directory.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.