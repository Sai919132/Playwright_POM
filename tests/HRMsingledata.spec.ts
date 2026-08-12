import { test } from "@playwright/test";
import { Adminlogin } from "../Pages/Adminlogin";
import { Addemp } from "../Pages/Addemp";
import * as dotenv from 'dotenv'
dotenv.config()
test.describe('HRM EMP Management',async()=>{
let login : Adminlogin
let Employe : Addemp
test.beforeEach(async({page})=>{
login = new Adminlogin(page)
Employe = new Addemp(page)
await login.HRMLOUNCH(process.env.BASE_URL!)
await login.HRMLOGIN(process.env.BASE_USER!,process.env.BASE_PASS!)

})
test('add employee name',async({page})=>{
await Employe.Add_emp('sai','kumar','madineni')

})
test.afterEach(async()=>{
login.Hrmlogout

})

})