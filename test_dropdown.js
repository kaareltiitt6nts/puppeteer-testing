import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/dropdown";
const fullUrl = `${url}${target}`;

await page.goto(fullUrl);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

const dropdown = await page.$("#dropdown");

await dropdown.select("#dropdown", "2");

const selectedValue = await page.$eval("#dropdown option:checked", (el) =>
  el.textContent.trim()
);

console.log(`dropdown value set to ${selectedValue}`);

await browser.close();
