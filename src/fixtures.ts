import { test as base } from '@playwright/test'
import { Ecommerce } from '../src/pages/ecommerce';

type fixtures = {
    ecommerce: Ecommerce;
}

let ecom;
export const test = base.extend<fixtures>({

    ecommerce: async ({ page }, use) => {
        ecom = new Ecommerce(page);
        await ecom.goto();
        use(ecom);
    },
});