console.log('=== Instagram Copy Bot Check ===\n');

const fs = require('fs');
const path = require('path');

function checkFile(filePath, required = false) {
  const exists = fs.existsSync(filePath);
  console.log(`${exists ? '✓' : '✗'} ${filePath}`);
  
  if (!exists && required) {
    console.log(`  ERROR: Required file missing!`);
    return false;
  }
  return true;
}

function checkEnv() {
  console.log('\n=== Checking environment ===');
  
  if (!fs.existsSync('.env')) {
    console.log('⚠ .env file not found, using .env.example as reference');
    
    if (fs.existsSync('.env.example')) {
      const example = fs.readFileSync('.env.example', 'utf8');
      const hasToken = example.includes('TELEGRAM_BOT_TOKEN');
      
      if (hasToken) {
        console.log('✓ .env.example found with Telegram token placeholder');
        console.log('  You need to create .env from .env.example and add your token');
      }
    }
  } else {
    const envContent = fs.readFileSync('.env', 'utf8');
    const hasToken = envContent.includes('TELEGRAM_BOT_TOKEN=') && 
                    !envContent.includes('TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here');
    
    console.log(`${hasToken ? '✓' : '⚠'} Telegram token configured`);
    
    if (!hasToken) {
      console.log('  WARNING: Telegram token not configured or using placeholder');
    }
  }
}

function checkPackage() {
  console.log('\n=== Checking package.json ===');
  
  if (!fs.existsSync('package.json')) {
    console.log('✗ package.json not found');
    return false;
  }
  
  console.log('✓ package.json exists');
  
  try {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    console.log(`  Name: ${pkg.name}`);
    console.log(`  Version: ${pkg.version}`);
    
    if (pkg.dependencies) {
      console.log(`  Dependencies: ${Object.keys(pkg.dependencies).length}`);
    }
    
    return true;
  } catch (e) {
    console.log('✗ Error reading package.json:', e.message);
    return false;
  }
}

function checkNode() {
  console.log('\n=== Checking Node.js ===');
  
  console.log(`Node.js version: ${process.version}`);
  console.log(`Platform: ${process.platform}`);
  
  const minVersion = 16;
  const currentVersion = parseInt(process.version.replace('v', '').split('.')[0]);
  
  if (currentVersion >= minVersion) {
    console.log(`✓ Node.js ${currentVersion} >= ${minVersion}`);
  } else {
    console.log(`⚠ Node.js ${currentVersion} < ${minVersion} (recommended: ${minVersion}+)`);
  }
}

function checkChrome() {
  console.log('\n=== Checking Chrome ===');
  
  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe'
  ];
  
  let chromeFound = false;
  for (const chromePath of chromePaths) {
    if (fs.existsSync(chromePath)) {
      console.log(`✓ Chrome found: ${chromePath}`);
      chromeFound = true;
      break;
    }
  }
  
  if (!chromeFound) {
    console.log('⚠ Chrome not found in default locations');
  }
}

console.log('=== File Structure ===');
checkFile('package.json', true);
checkFile('src/index.js', true);
checkFile('src/bot/bot.js', true);
checkFile('src/instagram/service.js', true);
checkFile('.env.example', true);

checkEnv();
checkPackage();
checkNode();
checkChrome();

console.log('\n=== Summary ===');
console.log('1. Clone repository or extract files');
console.log('2. Run: npm install');
console.log('3. Create .env from .env.example and add Telegram token');
console.log('4. Run: npm run dev');
console.log('5. Test with /start command in Telegram');
console.log('\nFor detailed instructions see INSTALL.md');