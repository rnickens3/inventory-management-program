/*
Assignment provided by FreeCodeCamp.org

Completed: January 20th, 2026
Program Description: Adds, updates, and removes products from inventory.

User Stories:
1. You should declare an empty array named inventory that will store product objects having a key name with the value of a lowercase string, and a key quantity with the value of an integer.
2. You should create a function named findProductIndex that takes the product name as its argument and returns the index of the corresponding product object inside the inventory array. The function should always use the lowercase form of the product name to perform the search. If the product is not found, the function should return -1.
3. You should create a function named addProduct that takes a product object as its argument.
4. If the product is already present in the inventory, the addProduct function should update its quantity value by adding the quantity passed in to the function to the current quantity and log to the console the product name followed by a space and quantity updated.
5. If the product is not present in the inventory, the addProduct function should push the product to the inventory array and log the product name to the console, followed by a space and added to inventory.
6. You should create a function named removeProduct that takes the product name and quantity as its arguments.
7. The removeProduct function should subtract the passed quantity from the corresponding product object inside the inventory and log the string Remaining <product-name> pieces: <product-quantity> to the console, where <product-name> should be replaced by the product name, and <product-quantity> should be replaced by the product quantity.
8. If the quantity after the subtraction is zero, removeProduct should remove the product object from the inventory. If the quantity in the inventory is not enough to perform the subtraction, the removeProduct function should log the string Not enough <product-name> available, remaining pieces: <product-quantity> to the console.
9. If the product to remove is not present in the inventory, the removeProduct function should log <product-name> not found to the console.

Retrospective: I learned a new way to organize long functions. I think my functions are now way easier to read and commment. Before, I was jamming all my statements together and it was getting very difficult to 
understand what was going on.
*/

let inventory = [];

function findProductIndex(productName) {
//Checks if product exists and provides index
  for (let i = 0; i < inventory.length; i++) 
  if (productName.toLowerCase() === inventory[i].name.toLowerCase()) {
    return i;
  } 
  return -1;
} 

function addProduct(productObject) {
  productObject.name = productObject.name.toLowerCase();
  let index = findProductIndex(productObject.name);

//Adds quantity to inventory if product already exists
  if (index !== -1) {
    inventory[index].quantity += productObject.quantity;
    console.log(`${productObject.name} quantity updated`);
  } 

//Adds product to inventory if it does not exist
  else {
    inventory.push(productObject);
    console.log(`${productObject.name} added to inventory`);
  }
}

function removeProduct(productName, productQuantity) {
  let index = findProductIndex(productName);
  productName = productName.toLowerCase();

//Checks if product is in inventory
  if (index === -1) {
    console.log(`${productName} not found`);
    return;
  }

//Checks if there's enough in inventory
  if (inventory[index].quantity < productQuantity) {
      console.log(`Not enough ${productName} available, remaining pieces: ${inventory[index].quantity}`);
      return;
  }

//Subtracts quantity
inventory[index].quantity = inventory[index].quantity - productQuantity;
console.log(`Remaining ${productName} pieces: ${inventory[index].quantity}`)

//Removes product if quantity is 0 or less
  if (inventory[index].quantity <= 0) {
      inventory.splice(index, 1);
    }
  } 
