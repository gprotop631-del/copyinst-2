// Тестовый скрипт — открывает Instagram через Edge и пробует залить ролик
const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');
const path = require('path');

// Тестовое видео — короткое из Downloads
const TEST_VIDEO = 'C:\\Users\\gprot\\Downloads\\72SIS9JA_shorts.mp4';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  // Kill all Edge processes before launching
  try {
    execSync('taskkill /F /IM msedge.exe /T', { stdio: 'ignore' });
    console.log('Killed existing Edge processes');
  } catch (e) {
    console.log('No Edge processes running');
  }

  await sleep(3000);

  const executablePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const userDataDir = 'C:\\Users\\gprot\\AppData\\Local\\Microsoft\\Edge\\User Data';

  const maxRetries = 3;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Launching Edge (attempt ${attempt}/${maxRetries})...`);

      const browser = await puppeteer.launch({
        executablePath,
        headless: false,
        defaultViewport: null,
        userDataDir,
        args: [
          '--no-first-run',
          '--no-default-browser-check',
          '--profile-directory=Default'
        ],
        ignoreDefaultArgs: ['--enable-automation'],
        ignoreHTTPSErrors: true
      });

      const pages = await browser.pages();
      const page = pages.length > 0 ? pages[0] : await browser.newPage();

      await page.evaluateOnNewDocument(() => {
        Object.defineProperty(navigator, 'webdriver', { get: () => false });
        window.navigator.chrome = { runtime: {} };
        Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3, 4, 5] });
        Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] });
      });

      console.log('Edge launched successfully');

      // 1. Открываем Instagram
      console.log('Opening Instagram...');
      await page.goto('https://www.instagram.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });
      await sleep(3000);
      console.log('Instagram loaded');

      // 2. Нажимаем на "+" (создать)
      console.log('Looking for Create (+) button...');
      
      // Кнопка "+" — это SVG иконка в хедере, ищём по aria-label
      const createBtn = await page.$('[aria-label="New post"]');
      if (!createBtn) {
        // Альтернативные селекторы
        const altBtn = await page.$('[aria-label="Создать"]') 
          || await page.$('svg[aria-label="New post"]')
          || await page.$('[data-testid="new-post-button"]');
        if (!altBtn) {
          console.log('Create button not found by selector, trying coordinate click...');
          // Кнопка "+" обычно в правом верхнем углу хедера
          await page.mouse.click(1200, 40);
        } else {
          await altBtn.click();
        }
      } else {
        await createBtn.click();
      }
      
      await sleep(2000);
      console.log('Clicked Create button');

      // 3. Выбираем "Reel" если появилось меню
      const reelOption = await page.$('[aria-label="Reel"]') || await page.$('text/Reel');
      if (reelOption) {
        console.log('Found Reel option, clicking...');
        await reelOption.click();
        await sleep(2000);
      }

      // 4. Загружаем видео через file input
      console.log('Uploading video file...');
      
      // Ждём появления file input или диалога выбора файла
      const fileInput = await page.waitForSelector('input[type="file"]', { timeout: 10000 }).catch(() => null);
      
      if (fileInput) {
        await fileInput.uploadFile(TEST_VIDEO);
        console.log('Video file uploaded via input');
      } else {
        // Если нет видимого input — ищем скрытый
        console.log('No visible file input, looking for hidden one...');
        const hiddenInput = await page.$('input[accept*="video"]');
        if (hiddenInput) {
          await hiddenInput.uploadFile(TEST_VIDEO);
          console.log('Video uploaded via hidden input');
        } else {
          console.log('ERROR: Could not find file input for upload');
          console.log('Browser stays open for manual inspection. Press Ctrl+C to close.');
          await new Promise(() => {});
          return;
        }
      }

      // Ждём обработку видео
      console.log('Waiting for video to process...');
      await sleep(5000);

      // 5. Нажимаем "Далее" (Next) первый раз
      console.log('Looking for Next button (1st time)...');
      const nextBtn1 = await page.$('[aria-label="Next"]') 
        || await page.$('text/Далее')
        || await page.$('text/Next')
        || await page.$('button:has(div):has-text("Next")')
        || await page.$('button:has(div):has-text("Далее")');
      
      if (nextBtn1) {
        await nextBtn1.click();
        console.log('Clicked Next (1st)');
      } else {
        console.log('Next button not found by selector, trying coordinate...');
        // Кнопка Далее обычно справа вверху
        await page.mouse.click(1200, 80);
        console.log('Clicked coordinate for Next (1st)');
      }
      
      await sleep(3000);

      // 6. Нажимаем "Далее" (Next) второй раз
      console.log('Looking for Next button (2nd time)...');
      const nextBtn2 = await page.$('[aria-label="Next"]') 
        || await page.$('text/Далее')
        || await page.$('text/Next');
      
      if (nextBtn2) {
        await nextBtn2.click();
        console.log('Clicked Next (2nd)');
      } else {
        await page.mouse.click(1200, 80);
        console.log('Clicked coordinate for Next (2nd)');
      }
      
      await sleep(3000);

      // 7. Останавливаемся на экране описания
      console.log('========================================');
      console.log('STOPPED at description/caption screen');
      console.log('Check the browser — you should see the caption input field');
      console.log('Press Ctrl+C to close the browser when done');
      console.log('========================================');

      await new Promise(() => {});

    } catch (launchError) {
      console.error(`Attempt ${attempt} failed:`, launchError.message);
      if (attempt < maxRetries) {
        const waitTime = attempt * 3000;
        console.log(`Retrying in ${waitTime / 1000}s...`);
        await sleep(waitTime);
      } else {
        console.error('All attempts failed.');
        process.exit(1);
      }
    }
  }
}

main();
