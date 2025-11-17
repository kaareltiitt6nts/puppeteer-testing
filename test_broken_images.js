import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();

const url = "https://the-internet.herokuapp.com";
const target = "/broken_images";
const fullUrl = `${url}${target}`;

await page.goto(fullUrl);
console.log(`opened URL: ${url}${target}`);

await page.setViewport({ width: 1080, height: 1024 });

let workingImages = 0;
let brokenImages = 0;
const imageUrls = await page.$$eval("img", (imgs) =>
  imgs.map((img) => img.src)
);

console.log(`images count: ${imageUrls.length}`);

for (let i = 0; i < imageUrls.length; i++) {
  const response = await page.goto(imageUrls[i]);
  const status = response.status() || 404;

  if (status == 200) {
    console.log(`working image! src: ${imageUrls[i]}`);
    workingImages++;
  } else {
    console.log(`broken image! src: ${imageUrls[i]}`);
    brokenImages++;
  }
}

console.log(
  `working images: ${workingImages} | broken images: ${brokenImages}`
);

await browser.close();
