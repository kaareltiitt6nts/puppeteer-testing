import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/checkboxes";
const fullUrl = `${url}${target}`;

await page.goto(fullUrl);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

const checkboxes = await page.$$(`input[type="checkbox"]`);

const firstState = await checkboxes[0].evaluate((el) => el.checked);
const secondState = await checkboxes[1].evaluate((el) => el.checked);

console.log(
  `first checkbox state is: ${firstState} | second checkbox state is: ${secondState}`
);

await checkboxes[0].click();
await checkboxes[1].click();

const checkboxesNew = await page.$$(`input[type="checkbox"]`);

const newFirstState = await checkboxesNew[0].evaluate((el) => el.checked);
const newSecondState = await checkboxesNew[1].evaluate((el) => el.checked);

console.log(
  `first checkbox state is: ${newFirstState} | second checkbox state is: ${newSecondState}`
);

if (firstState != newFirstState && secondState != newSecondState) {
  console.log("test successful");
} else {
  console.log("test failed");
}

await browser.close();
