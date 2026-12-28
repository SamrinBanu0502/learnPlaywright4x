import { test, expect } from '@playwright/test'

test("cura website pw locator ", async({page}) =>
    {
  await  page.goto('https://katalon-demo-cura.herokuapp.com/');

  let makeAppointment_button = page.getByRole('link',{name:'Make Appointment'});
  let username_input= page.getByLabel('Username');
  let password_input =page.getByLabel('Password')
  let signin_button =page.getByRole('button',{name:'Login'});
   
  await makeAppointment_button.click()
  await username_input.fill("John Doe");
 await password_input.fill("ThisIsNotAPassword");
await signin_button.click();
await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
});




// page.getByRole('button',{name:'Make Appointment'}]
// page.getByRole('textbox',{name:'Username'}]
// page.getByRole('textbox',{name:'Password'}]
// page.getByRole('button',{name:'Login'}]