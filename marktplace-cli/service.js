import { products } from "./index.js";

export function addProduct(title, price, Description, category) {
  let createObject = {
    id: products.length + 1,
    title: title,
    price: price,
    Description: Description,
    category,
    category,
  };
  products.push(createObject);
  console.log("Added successfully!");
  console.log(products);
}

export function removeProduct(id) {
  const result = products.filter((product) =>product.id !== id);
  return result;
}

export function editPrice(id, price) {
  const found = products.find((element) => element.id === id);
  found.price = price;
  console.log(products);
}

export function showByPriceOrder() {
  const sorted = products.sort((price1, price2) => price2.price - price1.price);
  return sorted;
}

export function showProductDetails(id) {
  const found = products.find((element) => element.id === id);

  console.log("--- Product Details ---");

  for (let key of Object.keys(found)) {
    console.table(`${key} : ${found[key]}\n`);
  }
}

export function filterCategory(category1)
{
    const sorted = products.filter((item)=>item.category.toLowerCase()===category1)
    console.log(sorted);
    
}

export function sumAllPrice()
{
    return products.reduce((sum,product)=> sum + product.price, 0)

}




