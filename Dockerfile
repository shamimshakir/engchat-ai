# Use official Node.js LTS image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including devDependencies for nodemon)
RUN npm install

# Copy application files
COPY . .

# Expose port
EXPOSE 4000

# Set environment to development for auto-reload
ENV NODE_ENV=development

# Start the application with nodemon
CMD ["npm", "run", "dev"]
