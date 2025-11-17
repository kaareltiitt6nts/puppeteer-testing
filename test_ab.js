import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com/";
const target = "abtest";

await page.goto(`${url}${target}`);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

const elementHandle = await page.selector("h3");

const headerText = await elementHandle.evaluate((el) => el.textContent);

console.log(`header text is: ${headerText}`);

await browser.close();
