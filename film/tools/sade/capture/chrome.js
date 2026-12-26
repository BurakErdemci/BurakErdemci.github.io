const {chromium}=require(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core');
const fs=require('fs'),os=require('os');const base=os.homedir()+'/Library/Caches/ms-playwright/';
const d=fs.readdirSync(base).filter(x=>/^chromium-/.test(x)).sort().pop();
const exe=base+d+'/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
exports.launch=(o={})=>chromium.launch({executablePath:exe,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'],...o});
