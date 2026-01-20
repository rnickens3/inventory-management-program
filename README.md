# Inventory Management Program
Adds, updates, and removes products from an inventory list.
Assignment provided by FreeCodeCamp.org

## Tools & Languages Used
* JavaScript

## Features
* findProductIndex to grabs the index number of an item. This wil return false if product does not exist in inventory.
* addProduct adds an item to a list if it does not exist, or increases the quantity of a pre-existing item.
* removeProduct will remove a select quantity from the inventory. If the inventory is depleted, it will remove the item from the inventory.

## Examples
```
JavaScript

addProduct({name: "FLOUR", quantity: 5})
//flour quantity updated

removeProduct("FLOUR", 5)
// Remaining flour pieces: 15 IF inveontory = [{name: "flour", quantity: 20}, {name: "rice", quantity: 5}]

```

## How to Run
1. Clone the repository
2. Run the script using Node.js or import the function into any JS file
