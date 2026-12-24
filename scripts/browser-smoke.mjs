// Optional local UI smoke test. Install Playwright separately (see README).
// Test data stays in a guest session; no real account or private report is used.
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const base=process.env.APP_URL||'http://127.0.0.1:3000';
try{
 await page.goto(base,{waitUntil:'networkidle'});
 await page.getByRole('heading',{name:'Welcome back.'}).waitFor();
 await page.getByRole('button',{name:'Explore public dashboard'}).click();
 await page.getByRole('heading',{name:'Hyderabad, Telangana'}).waitFor();
 await page.getByRole('heading',{name:'Seven-day weather forecast'}).waitFor();
 await page.getByRole('button',{name:'Climate outlook',exact:false}).first().click();
 await page.getByRole('heading',{name:'Two 30-day periods'}).waitFor();
 await page.getByRole('button',{name:'Air quality',exact:false}).first().click();
 await page.getByRole('heading',{name:'Air quality intelligence'}).waitFor();
 await page.getByRole('button',{name:'Water intelligence',exact:false}).first().click();
 await page.getByText('Malakpet',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Use official baseline in scenario'}).click();
 await page.getByRole('button',{name:'Calculate scenario'}).click();
 await page.getByRole('columnheader',{name:'Annual balance'}).waitFor();
 await page.getByRole('button',{name:'SignalWeave',exact:false}).first().click();
 await page.getByLabel('Title',{exact:true}).fill('Water shortage test report');
 await page.getByLabel('Source or source URL').fill('QA source');
 await page.getByLabel('Report description').fill('Synthetic guest test evidence, not a real report.');
 await page.getByRole('button',{name:'Add signal'}).click();
 await page.getByText('Water shortage test report',{exact:true}).first().waitFor();
 page.on('dialog',d=>d.accept());
 await page.getByRole('button',{name:'Remove report'}).click();
 await page.getByText('Water shortage test report',{exact:true}).first().waitFor({state:'hidden'});
 await page.getByRole('button',{name:'Back to login'}).click();
 await page.getByRole('button',{name:'Forgot password?'}).click();
 await page.getByRole('heading',{name:'Reset your password.'}).waitFor();
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await mobile.goto(base,{waitUntil:'networkidle'});
 const check=()=>mobile.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
 if(!await check())throw Error('Mobile login overflow');
 await mobile.getByRole('button',{name:'Explore public dashboard'}).click();
 await mobile.getByRole('heading',{name:'Hyderabad, Telangana'}).waitFor();
 if(!await check())throw Error('Mobile dashboard overflow');
 if(errors.length)throw Error('Page errors: '+errors.join('; '));
 console.log('Desktop and mobile UI smoke checks passed.');
}finally{await browser.close();}
