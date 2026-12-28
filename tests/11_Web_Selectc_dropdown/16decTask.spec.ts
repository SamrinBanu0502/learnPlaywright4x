import { expect, test, type Page } from '@playwright/test';

type Employee = {
  firstName: string;
  middleName: string;
  lastName: string;
  employeeId: string;
};

function generateRandomName(length = 6): string {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let name = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * letters.length);
    name += letters[randomIndex];
  }
  return name.charAt(0).toUpperCase() + name.slice(1);
}

async function addEmployee(page: Page): Promise<Employee> {
  await page.getByRole('link', { name: 'PIM', exact: true }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  const firstName = generateRandomName();
  const middleName = generateRandomName();
  const lastName = generateRandomName();

  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Middle Name' }).fill(middleName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);

  const employeeIdInput = page
    .locator('.oxd-input-group')
    .filter({ hasText: 'Employee Id' })
    .locator('input');
  await expect(employeeIdInput).not.toHaveValue('');
  const employeeId = await employeeIdInput.inputValue();

  await page.getByRole('button', { name: 'Save', exact: true }).click();
 await expect(page.locator('.oxd-toast'))
  .toContainText('Successfully Saved');
  return { firstName, middleName, lastName, employeeId };
}

async function search(page: Page, employee: Employee): Promise<void> {
  await page.getByRole('link', { name: 'Employee List' }).click();

  const tableBody = page.locator('.oxd-table-body');
  const rows = tableBody.locator('.oxd-table-row');
  const nextButton = page.locator(
    'button.oxd-pagination-page-item--previous-next:has(i.bi-chevron-right)'
  );

  await expect(rows.first()).toBeVisible();

  while (true) {
    const matchingRows = rows
      .filter({ hasText: employee.employeeId })
      .filter({ hasText: employee.firstName })
      .filter({ hasText: employee.lastName });
    const rowCount = await matchingRows.count();

    if (rowCount === 1) {
      console.log(`Found employee ${employee.employeeId}`);
      return;
    }

    if (rowCount > 1) {
      throw new Error(`Multiple rows matched employee ${employee.employeeId}`);
    }

    if (await nextButton.count() === 0 || !(await nextButton.isEnabled())) {
      throw new Error(`Employee ${employee.employeeId} was not found`);
    }

    const rowsBefore = await tableBody.innerText();
    await nextButton.click();
    await expect(tableBody).not.toHaveText(rowsBefore);
    await expect(rows.first()).toBeVisible();
  }
}

test('add employee', async ({ page }) => {
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('admin123');
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  const addedEmployee = await addEmployee(page);
  await search(page, addedEmployee);
});


