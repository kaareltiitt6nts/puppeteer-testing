import puppeteer from "puppeteer";

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/add_remove_elements/";

const clickCount = 4;
const removeCount = 2;
const shouldRemain = clickCount - removeCount;

await page.goto(`${url}${target}`);
console.log(`opened URL: ${url}${target}`);

const button = await page.locator("button");

for (let i = 0; i < clickCount; i++) {
  await button.click();
  console.log(`clicked button ${i + 1} times`);
}

let elements = await page.$$(".added-manually");

console.log(`number of added elements: ${elements.length}`);

for (let i = 0; i < removeCount; i++) {
  await elements[0].click();
  elements = await page.$$(".added-manually");
  console.log(`number of elements remaining: ${elements.length}`);
}

console.log(
  `elements remaining: ${elements.length} | success? ${
    shouldRemain === elements.length
  }`
);

await browser.close();
