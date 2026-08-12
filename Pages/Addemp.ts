import { expect, Locator, Page } from "@playwright/test";

export class Addemp{
readonly page : Page
readonly clickPIM: Locator
readonly clickAdd:Locator
readonly FirstName : Locator
readonly MiddleName : Locator
readonly lastName : Locator
readonly EmployeeId:Locator
readonly clicksave :Locator
readonly displaypersonalId:Locator
constructor(page:Page){
this.page=page
this.clickPIM = page.getByRole('link', { name: 'PIM' })
this.clickAdd = page.getByRole('button', { name: 'Add' })
this.FirstName = page.locator('input#firstName')
this.MiddleName = page.locator('input#middleName')
this.lastName = page.locator('input#lastName')
this.EmployeeId = page.locator('input#employeeId')
this.clicksave = page.getByRole('button', { name: 'Save' })
this.displaypersonalId = page.locator('input#personal_txtEmployeeId')
}
async Add_emp(Fname:string,Mname:string,Lname:string)
{
await this.clickPIM.click()
await this.page.waitForTimeout(2000)
await this.clickAdd.click()
await this.page.waitForTimeout(2000)
await this.FirstName.fill(Fname)
await this.MiddleName.fill(Mname)
await this.lastName.fill(Lname)
const expectedid = await this.EmployeeId.inputValue()
await this.clicksave.click()
await this.page.waitForTimeout(2000)
const actualid = await this.displaypersonalId.inputValue()
await expect(actualid).toBe(expectedid)
return(actualid)
}


}