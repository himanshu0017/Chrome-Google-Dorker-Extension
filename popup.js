// Google Dorks definitions
const googleDorks = [
  {
    id: 1,
    name: "Publicly exposed documents",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:doc+|+ext:docx+|+ext:odt+|+ext:rtf+|+ext:sxw+|+ext:psw+|+ext:ppt+|+ext:pptx+|+ext:pps+|+ext:csv`
  },
  {
    id: 2,
    name: "Directory listing vulnerabilities",
    url: domain => `https://www.google.com/search?q=site:${domain}+intitle:index.of`
  },
  {
    id: 3,
    name: "Configuration files exposed",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:xml+|+ext:conf+|+ext:cnf+|+ext:reg+|+ext:inf+|+ext:rdp+|+ext:cfg+|+ext:txt+|+ext:ora+|+ext:ini+|+ext:env`
  },
  {
    id: 4,
    name: "Database files exposed",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:sql+|+ext:dbf+|+ext:mdb`
  },
  {
    id: 5,
    name: "Log files exposed",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:log`
  },
  {
    id: 6,
    name: "Backup and old files",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:bkf+|+ext:bkp+|+ext:bak+|+ext:old+|+ext:backup`
  },
  {
    id: 7,
    name: "Login pages",
    url: domain => `https://www.google.com/search?q=site:${domain}+inurl:login+|+inurl:signin+|+intitle:Login+|+intitle:"sign+in"+|+inurl:auth`
  },
  {
    id: 8,
    name: "SQL errors",
    url: domain => `https://www.google.com/search?q=site:${domain}+intext:"sql+syntax+near"+|+intext:"syntax+error+has+occurred"+|+intext:"incorrect+syntax+near"+|+intext:"unexpected+end+of+SQL+command"+|+intext:"Warning:+mysql_connect()"+|+intext:"Warning:+mysql_query()"+|+intext:"Warning:+pg_connect()"`
  },
  {
    id: 9,
    name: "PHP errors / warnings",
    url: domain => `https://www.google.com/search?q=site:${domain}+"PHP+Parse+error"+|+"PHP+Warning"+|+"PHP+Error"`
  },
  {
    id: 10,
    name: "phpinfo()",
    url: domain => `https://www.google.com/search?q=site:${domain}+ext:php+intitle:phpinfo+"published+by+the+PHP+Group"`
  },
  {
    id: 11,
    name: "Search pastebin.com / pasting sites",
    url: domain => `https://www.google.com/search?q=site:pastebin.com+|+site:paste2.org+|+site:pastehtml.com+|+site:slexy.org+|+site:snipplr.com+|+site:snipt.net+|+site:textsnip.com+|+site:bitpaste.app+|+site:justpaste.it+|+site:heypasteit.com+|+site:hastebin.com+|+site:dpaste.org+|+site:dpaste.com+|+site:codepad.org+|+site:jsitor.com+|+site:codepen.io+|+site:jsfiddle.net+|+site:dotnetfiddle.net+|+site:phpfiddle.org+|+site:ide.geeksforgeeks.org+|+site:repl.it+|+site:ideone.com+|+site:paste.debian.net+|+site:paste.org+|+site:paste.org.ru+|+site:codebeautify.org+|+site:codeshare.io+|+site:trello.com+"${domain}"`
  },
  {
    id: 12,
    name: "Search github.com and gitlab.com",
    url: domain => `https://www.google.com/search?q=site:github.com+|+site:gitlab.com+"${domain}"`
  },
  {
    id: 13,
    name: "Search stackoverflow.com",
    url: domain => `https://www.google.com/search?q=site:stackoverflow.com+"${domain}"`
  },
  {
    id: 14,
    name: "Signup pages",
    url: domain => `https://www.google.com/search?q=site:${domain}+inurl:signup+|+inurl:register+|+intitle:Signup`
  },
  {
    id: 15,
    name: "Find Subdomains",
    url: domain => `https://www.google.com/search?q=site:*.${domain}`
  },
  {
    id: 16,
    name: "Find Sub-Subdomains",
    url: domain => `https://www.google.com/search?q=site:*.*.${domain}`
  },
  {
    id: 17,
    name: "Search in Wayback Machine",
    url: domain => `https://web.archive.org/web/*/${domain}/*`
  },
  {
    id: 18,
    name: "Find exposed .env files",
    url: domain => `https://www.google.com/search?q=site:${domain}+filetype:env+"DB_PASSWORD"`
  },
  {
    id: 19,
    name: "Admin panels",
    url: domain => `https://www.google.com/search?q=site:${domain}+inurl:admin+|+inurl:administrator+|+intitle:admin+|+intitle:administrator`
  },
  {
    id: 20,
    name: "Sensitive directories",
    url: domain => `https://www.google.com/search?q=site:${domain}+intitle:"Index of /"+|+intitle:"Directory Listing"`
  }
];

// DOM elements
const domainInput = document.getElementById('domain');
const dorksList = document.getElementById('dorksList');
const executeBtn = document.getElementById('executeBtn');
const clearBtn = document.getElementById('clearBtn');
const selectAllBtn = document.getElementById('selectAll');
const delayInput = document.getElementById('delay');

// Initialize the extension
document.addEventListener('DOMContentLoaded', () => {
  populateDorksList();
  setupEventListeners();
  loadSavedSettings();
});

// Populate the dorks list with checkboxes
function populateDorksList() {
  dorksList.innerHTML = '';
  googleDorks.forEach(dork => {
    const checkboxItem = document.createElement('div');
    checkboxItem.className = 'checkbox-item';
    checkboxItem.innerHTML = `
      <input type="checkbox" id="dork-${dork.id}" value="${dork.id}" checked>
      <label for="dork-${dork.id}">${dork.name}</label>
    `;
    dorksList.appendChild(checkboxItem);
  });
}

// Setup event listeners
function setupEventListeners() {
  executeBtn.addEventListener('click', executeDorks);
  clearBtn.addEventListener('click', clearAll);
  selectAllBtn.addEventListener('click', toggleSelectAll);
  domainInput.addEventListener('input', saveDomain);
  delayInput.addEventListener('input', saveDelay);
  
  // Enter key support
  domainInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      executeDorks();
    }
  });
}

// Execute selected dorks
async function executeDorks() {
  const domain = domainInput.value.trim();
  
  if (!domain) {
    alert('Please enter a domain name');
    return;
  }
  
  // Validate domain format
  if (!isValidDomain(domain)) {
    alert('Please enter a valid domain name (e.g., example.com)');
    return;
  }
  
  const selectedDorks = getSelectedDorks();
  
  if (selectedDorks.length === 0) {
    alert('Please select at least one dork to execute');
    return;
  }
  
  const delay = Math.max(2000, parseFloat(delayInput.value) * 1000); // Minimum 2 seconds
  
  executeBtn.disabled = true;
  executeBtn.textContent = `Launching ${selectedDorks.length} dorks...`;
  
  try {
    console.log(`Sending message to background script: ${selectedDorks.length} dorks`);
    
    // Add a small delay before starting to ensure popup is stable
    await sleep(500);
    
    // Send message to background script to handle tab creation
    const response = await chrome.runtime.sendMessage({
      action: 'openDorks',
      domain: domain,
      selectedDorks: selectedDorks,
      delay: delay
    });
    
    if (response && response.success) {
      console.log('All dorks launched successfully');
      executeBtn.textContent = 'Success! Closing...';
      // Close popup after a short delay
      setTimeout(() => {
        window.close();
      }, 1500);
    } else {
      throw new Error(response?.error || 'Failed to launch dorks');
    }
    
  } catch (error) {
    console.error('Error executing dorks:', error);
    
    // Provide specific error messages
    let errorMessage = 'Error launching dorks: ';
    if (error.message.includes('Tabs cannot be edited')) {
      errorMessage += 'Chrome is busy with tabs. Please wait a moment and try again.';
    } else if (error.message.includes('Extension context invalidated')) {
      errorMessage += 'Extension needs to be reloaded. Please refresh the extension.';
    } else {
      errorMessage += error.message;
    }
    
    alert(errorMessage);
  } finally {
    executeBtn.disabled = false;
    executeBtn.textContent = 'Launch Dorks';
  }
}

// Helper sleep function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Get selected dorks
function getSelectedDorks() {
  const checkboxes = dorksList.querySelectorAll('input[type="checkbox"]:checked');
  const selectedDorks = Array.from(checkboxes).map(checkbox => {
    const dorkId = parseInt(checkbox.value);
    return googleDorks.find(dork => dork.id === dorkId);
  }).filter(dork => dork !== undefined);
  
  console.log(`Selected ${selectedDorks.length} dorks:`, selectedDorks.map(d => d.name));
  return selectedDorks;
}

// Clear all selections
function clearAll() {
  domainInput.value = '';
  const checkboxes = dorksList.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(checkbox => checkbox.checked = false);
  localStorage.removeItem('savedDomain');
}

// Toggle select all
function toggleSelectAll() {
  const checkboxes = dorksList.querySelectorAll('input[type="checkbox"]');
  const allChecked = Array.from(checkboxes).every(checkbox => checkbox.checked);
  
  checkboxes.forEach(checkbox => {
    checkbox.checked = !allChecked;
  });
  
  selectAllBtn.textContent = allChecked ? 'Select All' : 'Deselect All';
}

// Validate domain format
function isValidDomain(domain) {
  // Remove protocol if present
  domain = domain.replace(/^https?:\/\//, '');
  
  // Basic domain validation
  const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return domainRegex.test(domain) && domain.includes('.');
}

// Sleep utility function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Save domain to localStorage
function saveDomain() {
  localStorage.setItem('savedDomain', domainInput.value);
}

// Save delay to localStorage
function saveDelay() {
  localStorage.setItem('savedDelay', delayInput.value);
}

// Load saved settings
function loadSavedSettings() {
  const savedDomain = localStorage.getItem('savedDomain');
  const savedDelay = localStorage.getItem('savedDelay');
  
  if (savedDomain) {
    domainInput.value = savedDomain;
  }
  
  if (savedDelay) {
    delayInput.value = savedDelay;
  }
}

// Update select all button text based on current state
function updateSelectAllButton() {
  const checkboxes = dorksList.querySelectorAll('input[type="checkbox"]');
  const checkedBoxes = dorksList.querySelectorAll('input[type="checkbox"]:checked');
  
  if (checkedBoxes.length === 0) {
    selectAllBtn.textContent = 'Select All';
  } else if (checkedBoxes.length === checkboxes.length) {
    selectAllBtn.textContent = 'Deselect All';
  } else {
    selectAllBtn.textContent = 'Select All';
  }
}

// Listen for checkbox changes to update select all button
dorksList.addEventListener('change', updateSelectAllButton);