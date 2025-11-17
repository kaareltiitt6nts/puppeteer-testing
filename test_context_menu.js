import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/context_menu";
const fullUrl = `${url}${target}`;

await page.goto(fullUrl);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

page.on("dialog", async (dialog) => {
  console.log(dialog.message());
  console.log("test successful");
});

const hotSpot = await page.$("#hot-spot");

await hotSpot.click({ button: "right" });

await browser.close();
