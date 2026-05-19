import { test } from "@playwright/test";

test(`Assignment 1 - Create Lead `, async ({ page }) => {
  await page.goto("https://login.salesforce.com/"); //Login to https://login.salesforce.com
  await page.locator("[type=email]").fill("dilipkumar.rajendran@testleaf.com");
  await page.locator("[type=password]").fill("TestLeaf@2025");
  await page.locator("[type=submit]").click();
  const appLauncher = await page.getByTitle("App Launcher", { exact: true }); //Click on toggle menu button from the left corner
  appLauncher.isVisible();
  await page.waitForLoadState("domcontentloaded");
  await appLauncher.click();
  //   console.log("App Launcher is clicked");

  page.on("dialog", async (dialog) => {
    console.log(dialog.message()); // Optional: capture the alert text
  });
  const salesButton = await page.getByText("Sales", { exact: true }).first(); // Click view All and click Sales from App Launcher
  salesButton.isVisible();
  salesButton.isEnabled();
  await page.waitForLoadState("domcontentloaded");
  await salesButton.click();
  console.log("Sales app is clicked");

  const leadsButton = await page.getByRole("link", { name: "Leads" }); // Click on Leads tab
  await leadsButton.click();
  //   console.log("Leads tab is opened");
  page.on("dialog", async (dialog) => {
    console.log(dialog.message()); // Optional: capture the alert text
  });
  const newLead = await page.getByText("New", { exact: true }); // Click on Leads
  await newLead.click();
  //   console.log("New Lead form is opened");
  const modal = await page.getByRole("dialog", { name: "New Lead" }); // Click on New button
  await modal.isVisible();
  await modal.isEnabled();
  //   console.log("Modal is opened");
  const salutationDropdown = await page.getByRole("combobox", {
    name: "Salutation",
  }); // Select Salutation dropdown
  await salutationDropdown.selectOption("Mr.");
  await page.getByRole("textbox", { name: "*Last Name" }).fill("LASTNAME"); // Enter the Last Name
  await page.getByRole("textbox", { name: "*Company" }).fill("TESTLEAF"); // Enter the Company Name
  await page.locator('[name="SaveEdit"]').click(); // Click on Save button
});
