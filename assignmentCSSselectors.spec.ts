import {test } from "@playwright/test"

test("Assignment CSS Selectors", async ({ page }) => {
    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.locator("#username").fill("democsr2");
    await page.locator("#password").fill("crmsfa");
    await page.locator(".decorativeSubmit").click();
    await page.locator("a:has-text('CRM/SFA')").click();
    await page.locator("a:has-text('Leads')").click();
    await page.locator("a:has-text('Create Lead')").click(); // Click Create Lead
    await page.locator("#createLeadForm_companyName").fill("TestLeaf");
    await page.locator("#createLeadForm_firstName").fill("John");
    await page.locator("#createLeadForm_lastName").fill("Doe");
    // Fill the Salutation 
    await page.locator("#createLeadForm_generalProfTitle").fill("Mr.");

    // Fill the Title   
    await page.locator("#createLeadForm_generalProfTitle").fill("Software Engineer");

    //  Fill the Annual Revenue   
    await page.locator("#createLeadForm_annualRevenue").fill("1000000");

    // Fill the Department
    await page.locator("#createLeadForm_departmentName").fill("Engineering");

    // Fill the Phone number   
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("8686202020");

    // Click Create Lead button
    await page.locator(".smallSubmit").click();

    //  Get the page title
    const pageTitle = await page.title();
    console.log("Page Title after creating lead: ", pageTitle);




})