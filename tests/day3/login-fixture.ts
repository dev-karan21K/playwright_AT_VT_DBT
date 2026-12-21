import {test as base, Page, expect} from '@playwright/test';

// create type of the fixture
type loggedUser = {loggedInUser:Page}

export const test = base.extend <loggedUser> ({
    loggedInUser: async({page}, use) => {
        // login steps
        console.log('login successful');
        await use(page)
    }
})

export {expect}

