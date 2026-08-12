// Class is a collection of properties (Variable) and methods (Function)
// ClassName should be similar to the filename (Employess.ts). Class name should be Employee and it should always starts with Capital letter
// Whenever you create a variables in class, we do not need to mention let/const keyword
// Access Modifier -  It is permission to access a variable and method
// public - default - can be accessible everywhere
// private - Can only be accessible inside the same class
// readonly - Cannot be modified
// static - Doesn't belongs to the class. It cannot be accessible by an object of a class. You access static varibake or mwthod by using the ClassName. 
//  constructor - special method - used to initialize the properties of the class. It should be created with a keyword as "constructor" only.
//  "this" keyword - It is a reference variable that referes the current class object.

import {expect, Locator, Page } from "@playwright/test";

export class Adminlogin{
readonly page : Page
readonly userNameInput : Locator
readonly passWordInput : Locator
readonly LoginButton : Locator
readonly welComeMenu : Locator
readonly LogOutButton : Locator
constructor(page:Page){
    this.page=page
    this.userNameInput = page.locator('input#txtUsername')
    this.passWordInput= page.locator('input#txtPassword')
    this.LoginButton = page.getByRole('button', { name: 'LOGIN', exact: true })
    this.welComeMenu = page.getByRole('link', { name: 'Welcome Suresh' })
    this.LogOutButton=page.getByRole('link', { name: 'Logout' })

}
async HRMLOUNCH(url:string)
{
     this.page.goto(url)
}

async HRMLOGIN(user:string,password:string)
{
await this.userNameInput.clear()
await this.userNameInput.fill(user)
await this.passWordInput.clear()
await this.passWordInput.fill(password)
await this.LoginButton.click()
await this.page.waitForTimeout(3000)
await expect(this.page).toHaveURL(/dashboard/)
}
async Hrmlogout()
{
await this.welComeMenu.click()
await this.page.waitForTimeout(3000)
await this.LogOutButton.click()

}

}

