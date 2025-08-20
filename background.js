// Background service worker for handling tab creation
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'openDorks') {
    openMultipleDorks(message.domain, message.selectedDorks, message.delay)
      .then(() => sendResponse({ success: true }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep message channel open for async response
  }
});

// Background service worker for handling tab creation
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'openDorks') {
    openMultipleDorks(message.domain, message.selectedDorks, message.delay)
      .then(() => sendResponse({ success: true }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep message channel open for async response
  }
});

async function openMultipleDorks(domain, selectedDorks, delay) {
  console.log(`Opening ${selectedDorks.length} dorks for domain: ${domain}`);
  
  try {
    // Open first tab immediately and make it active
    if (selectedDorks.length > 0) {
      const firstUrl = generateDorkUrl(selectedDorks[0], domain);
      console.log(`Opening first tab: ${selectedDorks[0].name}`);
      await createTabWithRetry(firstUrl, true);
    }
    
    // Open remaining tabs with randomized delay to appear more human
    for (let i = 1; i < selectedDorks.length; i++) {
      // Add randomization to delay (±50% variation)
      const randomizedDelay = delay + (Math.random() - 0.5) * delay;
      const finalDelay = Math.max(1500, randomizedDelay); // Minimum 1.5 seconds
      
      await sleep(finalDelay);
      
      const url = generateDorkUrl(selectedDorks[i], domain);
      console.log(`Opening tab ${i + 1}: ${selectedDorks[i].name}`);
      await createTabWithRetry(url, false);
    }
    
    console.log(`Successfully opened ${selectedDorks.length} tabs`);
  } catch (error) {
    console.error('Error opening tabs:', error);
    throw error;
  }
}

// Retry logic for tab creation
async function createTabWithRetry(url, active = false, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const tab = await chrome.tabs.create({ url: url, active: active });
      console.log(`Tab created successfully on attempt ${attempt}`);
      return tab;
    } catch (error) {
      console.warn(`Tab creation attempt ${attempt} failed:`, error.message);
      
      if (attempt < maxRetries) {
        // Wait longer between retries, with exponential backoff
        const retryDelay = 1000 * Math.pow(2, attempt); // 2s, 4s, 8s...
        console.log(`Retrying in ${retryDelay}ms...`);
        await sleep(retryDelay);
      } else {
        // Last attempt failed, throw the error
        throw new Error(`Failed to create tab after ${maxRetries} attempts: ${error.message}`);
      }
    }
  }
}

// Check if tabs can be manipulated
async function canManipulateTabs() {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs && tabs.length > 0;
  } catch (error) {
    return false;
  }
}

function generateDorkUrl(dork, domain) {
  // Recreate the URL generation logic from popup.js
  const baseUrl = "https://www.google.com/search?q=";
  
  switch (dork.id) {
    case 1:
      return `${baseUrl}site:${domain}+ext:doc+|+ext:docx+|+ext:odt+|+ext:rtf+|+ext:sxw+|+ext:psw+|+ext:ppt+|+ext:pptx+|+ext:pps+|+ext:csv`;
    case 2:
      return `${baseUrl}site:${domain}+intitle:index.of`;
    case 3:
      return `${baseUrl}site:${domain}+ext:xml+|+ext:conf+|+ext:cnf+|+ext:reg+|+ext:inf+|+ext:rdp+|+ext:cfg+|+ext:txt+|+ext:ora+|+ext:ini+|+ext:env`;
    case 4:
      return `${baseUrl}site:${domain}+ext:sql+|+ext:dbf+|+ext:mdb`;
    case 5:
      return `${baseUrl}site:${domain}+ext:log`;
    case 6:
      return `${baseUrl}site:${domain}+ext:bkf+|+ext:bkp+|+ext:bak+|+ext:old+|+ext:backup`;
    case 7:
      return `${baseUrl}site:${domain}+inurl:login+|+inurl:signin+|+intitle:Login+|+intitle:"sign+in"+|+inurl:auth`;
    case 8:
      return `${baseUrl}site:${domain}+intext:"sql+syntax+near"+|+intext:"syntax+error+has+occurred"+|+intext:"incorrect+syntax+near"+|+intext:"unexpected+end+of+SQL+command"+|+intext:"Warning:+mysql_connect()"+|+intext:"Warning:+mysql_query()"+|+intext:"Warning:+pg_connect()"`;
    case 9:
      return `${baseUrl}site:${domain}+"PHP+Parse+error"+|+"PHP+Warning"+|+"PHP+Error"`;
    case 10:
      return `${baseUrl}site:${domain}+ext:php+intitle:phpinfo+"published+by+the+PHP+Group"`;
    case 11:
      return `${baseUrl}site:pastebin.com+|+site:paste2.org+|+site:pastehtml.com+|+site:slexy.org+|+site:snipplr.com+|+site:snipt.net+|+site:textsnip.com+|+site:bitpaste.app+|+site:justpaste.it+|+site:heypasteit.com+|+site:hastebin.com+|+site:dpaste.org+|+site:dpaste.com+|+site:codepad.org+|+site:jsitor.com+|+site:codepen.io+|+site:jsfiddle.net+|+site:dotnetfiddle.net+|+site:phpfiddle.org+|+site:ide.geeksforgeeks.org+|+site:repl.it+|+site:ideone.com+|+site:paste.debian.net+|+site:paste.org+|+site:paste.org.ru+|+site:codebeautify.org+|+site:codeshare.io+|+site:trello.com+"${domain}"`;
    case 12:
      return `${baseUrl}site:github.com+|+site:gitlab.com+"${domain}"`;
    case 13:
      return `${baseUrl}site:stackoverflow.com+"${domain}"`;
    case 14:
      return `${baseUrl}site:${domain}+inurl:signup+|+inurl:register+|+intitle:Signup`;
    case 15:
      return `${baseUrl}site:*.${domain}`;
    case 16:
      return `${baseUrl}site:*.*.${domain}`;
    case 17:
      return `https://web.archive.org/web/*/${domain}/*`;
    case 18:
      return `${baseUrl}site:${domain}+filetype:env+"DB_PASSWORD"`;
    case 19:
      return `${baseUrl}site:${domain}+inurl:admin+|+inurl:administrator+|+intitle:admin+|+intitle:administrator`;
    case 20:
      return `${baseUrl}site:${domain}+intitle:"Index of /"+|+intitle:"Directory Listing"`;
    default:
      return `${baseUrl}site:${domain}`;
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}