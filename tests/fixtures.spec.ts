//@ts-check
import { test } from './../src/fixtures';

test.describe("fixturess' practice", () => {

    test("A new fixture", async ({page, ecommerce}) => {                
        await ecommerce.addProductToTheCart();
        await ecommerce.verifyProductAddedToTheCart();
    });
});