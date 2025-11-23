const express = require('express');

// Function to handle module selection
function selectModule(moduleName) {
  // Logic to handle module selection
  console.log(`Module selected: ${moduleName}`);
}

// Event listener for DOMContentLoaded to ensure the DOM is fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', () => {
  // Example of selecting a module on page load
  const initialModule = 'grammar'; // Change this to the desired initial module
  selectModule(initialModule);

  // Add event listeners for module selection buttons
  const moduleButtons = document.querySelectorAll('.module-button');
  moduleButtons.forEach(button => {
    button.addEventListener('click', () => {
      const moduleName = button.getAttribute('data-module');
      selectModule(moduleName);
    });
  });
});