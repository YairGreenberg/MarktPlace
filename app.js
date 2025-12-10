import { addProduct,editPrice,showByPriceOrder ,sumAllPrice,
    removeProduct ,showProductDetails,filterCategory} from "./marktplace-cli/service.js";
import readlineSync from "readline-sync";


console.log("==== Marketplace Manager ====");

function menu(){
        console.log(`1. Add a new product for sale
                    2. Edit the price of an existing product
                    3.Show all products (sorted from expensive to cheap)
                    4. Show full product details (by ID)
                    5. Delete product (sold/not relevant)
                    6. Filter by category
                    7. sum all price!
                    0. Exit `);
        
}

let bool = true;
while(true){
    menu();
    let input = readlineSync.questionInt("please enter a  number: \n");
    switch(input){
        case 1:
            let input7 = readlineSync.question("What Enter a title:\n")
            let input8 = readlineSync.questionInt("Enter price:\n")
            let input9 = readlineSync.question("Enter description:\n")
            let input0 = readlineSync.question("Enter category\n")

            addProduct(input7,input8,input9,input0)
            break;
        case 2:
            let input5 = readlineSync.questionInt("Insert an object for which you would like to update the price.: \n");
            let input6 = readlineSync.questionInt("Update the price: \n");
            editPrice(input5,input6);
            break;
        case 3:
            let sorted = showByPriceOrder()
            console.log(sorted);
            break;
        case 4:
            let input4 = readlineSync.questionInt("Enter the number of an object you want to see! \n");
            showProductDetails(input4)
            break;
        case 5:
            let input3 = readlineSync.questionInt("Enter the id you want to delete.: \n");
            console.log(removeProduct(input3));
            break;
        case 6:
            let input2 = readlineSync.question("What category do you want?")
            filterCategory(input2.toLowerCase())
            break;
        case 7:
            console.log(sumAllPrice());
            break;
        case 0:
            bool=false;
            break;
            
            
        
            


    }

}