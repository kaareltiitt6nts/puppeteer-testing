import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/disappearing_elements";
const fullUrl = `${url}${target}`;

await page.goto(fullUrl);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

const navbar = await page.$("ul");
const elements = await navbar.$$("li");

console.log(`navbar elementide kogus: ${elements.length}`);

await page.reload();

const newNavbar = await page.$("ul");
const newElements = await newNavbar.$$("li");

console.log(`uus navbari elementide kogus: ${newElements.length}`);

await await browser.close();
