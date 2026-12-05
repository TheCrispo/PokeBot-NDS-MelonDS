document.body.classList.add("dark-mode");
halfmoon.toggleDarkMode = function() {};

let doneOfflineWarning = false;

class Header extends HTMLElement {
    constructor() {
    super();
    }
  
    connectedCallback() {
        this.innerHTML = `
            <nav class="navbar">
                <div class="navbar-brand text-nowrap">
                    <img src="assets/pokemon-icon/201-27.png" class="icon" id="icon">
                    PokéBot NDS
                </div>
                <span class="navbar-text text-monospace font-size-12">v1.1-beta</span>
                <ul class="navbar-nav d-flex d-md-flex">
                    <li class="nav-item nav-link px-10">
                        <a href="dashboard.html">
                            <button type="button" class="btn position-relative px-10">
                                <i class="fa fa-user-circle"></i>
                                <span data-i18n-en="Dashboard">状态面板</span>
                                <span id="dashboard-badge" class="badge badge-primary translate-middle text-bg-primary px-5">
                                    0
                                </span>
                            </button>
                        </a>
                    </li>
                    <li class="nav-item nav-link px-10">
                        <a href="config.html">
                            <button type="button" class="btn position-relative px-10">
                                <i class="fa fa-gear"></i>
                                <span data-i18n-en="Config">设置</span>
                            </button>
                        </a>
                    </li>
                    <li class="nav-item nav-link px-10">
                        <div class="nav-dropdown">
                            <button type="button" id="github-toggle" class="btn px-10"
                                    data-bs-toggle="dropdown" aria-expanded="false" aria-controls="github-links">
                                <i class="fa-brands fa-github" aria-hidden="true"></i>
                                GitHub
                                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                            </button>
                            <div id="github-links" class="dropdown-menu" aria-labelledby="github-toggle">
                                <a class="dropdown-item" href="https://github.com/wairudogisu/PokeBot-NDS-MelonDS-zh-Hans"
                                   target="_blank" rel="noopener noreferrer">
                                    <span data-i18n-en="Chinese fork">简体中文分支</span> · wairudogisu
                                </a>
                                <a class="dropdown-item" href="https://github.com/TheCrispo/PokeBot-NDS-MelonDS"
                                   target="_blank" rel="noopener noreferrer">
                                    <span data-i18n-en="melonDS fork">melonDS 分支</span> · TheCrispo
                                </a>
                                <a class="dropdown-item" href="https://github.com/wyanido/pokebot-nds"
                                   target="_blank" rel="noopener noreferrer">
                                    <span data-i18n-en="Original project">原始项目</span> · wyanido
                                </a>
                            </div>
                        </div>
                    </li>
                    <li class="nav-item nav-link px-10">
                        <div class="nav-dropdown">
                            <button type="button" id="ui-language" class="btn px-10"
                                    data-bs-toggle="dropdown" aria-expanded="false" aria-controls="language-options">
                                <i class="fa-solid fa-globe" aria-hidden="true"></i>
                                <span data-i18n-en="English">简体中文</span>
                                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                            </button>
                            <div id="language-options" class="dropdown-menu" role="group" aria-label="Language / 界面语言">
                                <button type="button" class="dropdown-item" lang="zh-Hans" value="zh-Hans">
                                    简体中文 <i class="fa-solid fa-check" aria-hidden="true"></i>
                                </button>
                                <button type="button" class="dropdown-item" lang="en" value="en">
                                    English <i class="fa-solid fa-check" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                    </li>
                </ul>
                <div style="position: absolute; right: 15px; display: flex;">
                    <div class="text-center mx-5">
                        <i class="fa fa-stopwatch mr-10" style="margin-top: 3px"></i><span id="elapsed-time" class="badge text-bg-secondary">0s</span>
                    </div>
                    <div class="text-center mx-5">
                        <i class="fa fa-tachometer mr-10" style="margin-top: 3px"></i><span id="encounter-rate" class="badge text-bg-secondary">0/h</span>
                    </div>
                </div>
            </nav>
            `;
        for (const option of this.querySelectorAll('#language-options button')) {
            option.addEventListener('click', () => {
                uiLanguage.set(option.value);
                this.querySelector('#ui-language').focus();
            });
        }
        uiLanguage.apply(this);
    }
}

customElements.define('header-component', Header);

function socketServerCommunicate(method, url, callback) {
    const http = new XMLHttpRequest();

    http.open(method, url);
    http.responseType = 'json';

    http.onload = function (e) {
        if (http.status === 200) {
            doneOfflineWarning = false;

            const response = http.response;
            callback(null, response);
        } else {
            callback(method + uiLanguage.text(' 请求失败，HTTP 状态码 ', ' request failed. Status: ') + http.status, null);
        }
    };
    http.onerror = function () {
        if (!doneOfflineWarning) {
            halfmoon.initStickyAlert({
                content: uiLanguage.text(
                    '请先启动 Node.js 后端，再通过 http://localhost:3000/dashboard.html 打开面板。',
                    'Start the Node.js backend and open http://localhost:3000/dashboard.html.'
                ),
                title: uiLanguage.text('无法连接面板服务', "Couldn't reach API endpoint"),
                alertType: 'alert-danger',
                timeShown: 15000
            })

            doneOfflineWarning = true;
        }
    }

    http.send();
}

function socketServerGet(endpoint, callback) {
    const method = 'GET'
    const url = `http://localhost:3000/api/${encodeURIComponent(endpoint)}`
    
    socketServerCommunicate(method, url, callback)   
}

function socketServerSend(endpoint, data, callback) {
    const method = 'POST'
    const url = `http://localhost:3000/api/${encodeURIComponent(endpoint)}?data=${JSON.stringify(data)}`
    
    socketServerCommunicate(method, url, callback)
}

function randomisePageIcon() {
    const randomRange = (min, max) => min + Math.floor(Math.random() * (max - min));

    // Make the API request and handle the response in a callback
    socketServerGet('clients', function (error, clients) {
        if (error) {
            console.error(error);
            return;
        }

        if (Array.isArray(clients) && clients.length > 0) {
            let icon = 0;
            
            switch (clients[0].version) {
                case 'D':
                case 'P':
                case 'PL':
                    icon = randomRange(387, 493);
                    break;
                case 'HG':
                case 'SS':
                    icon = randomRange(152, 251);
                    break;
                case 'B':
                case 'W':
                case 'B2':
                case 'W2':
                    icon = randomRange(494, 649);
                    break;
            }
            
            const iconURL = 'assets/pokemon-icon/' + icon.toString().padStart(3, '0') + '.png';
            document.getElementById('icon').src = iconURL;
        } else {
            console.error('No clients connected.');
        }
    });
}

const dashboardBadge = $('#dashboard-badge');

function setBadgeClientCount(clientCount) {
    if (clientCount == 0) {
        dashboardBadge.text('0')
        dashboardBadge.hide()
        return
    }

    const value = clientCount.toString()

    if (dashboardBadge.text() != value) {
        dashboardBadge.text(value)
        dashboardBadge.show()
    }
}

const encounterRate = $('#encounter-rate');

function updateEncounterRate() {
    socketServerGet('encounter_rate', function (error, rate) {
        if (error) {
            console.error(error);
            return;
        }

        encounterRate.text(`${rate}/h`)
    })
}

let elapsedStart;
let elapsedInterval;
const elapsedTime = $('#elapsed-time');

function updateElapsedTime() {
    const elapsed = Math.floor((Date.now() - elapsedStart) / 1000);
    const s = elapsed;
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    const time = `${h}h ${m % 60}m ${s % 60}s`;

    elapsedTime.text(time)
}

function updateStatBadges() {
    updateEncounterRate()
    updateElapsedTime()
}

randomisePageIcon();
