let vscode;
let settings;
function getSettings() {
    return vscode.getState() || {
        httpProxy: 'http://127.0.0.1:7890',
        httpsProxy: 'https://127.0.0.1:7890',
        mirrorURL: 'https://registry.npmmirror.com',
    }
}

function setSettings(settings) {
    vscode.setState(settings);
}

function onInputChange() {
    const httpProxy = document.getElementById('http-proxy');
    const httpsProxy = document.getElementById('https-proxy');
    const mirrorURL = document.getElementById('mirror-url');
    httpProxy.addEventListener('input', (e) => {
        settings.httpProxy = e.target.value; 
    });
    httpsProxy.addEventListener('input', (e) => {
        settings.httpsProxy = e.target.value;
    });
    mirrorURL.addEventListener('input', (e) => {
        settings.mirrorURL = e.target.value;
    })
}

function onButtonClick() {
    for(const button of document.getElementsByTagName('button')) {
        button.addEventListener('click', (e) => {
            const btnId = e.target.id;
            const arr = btnId.split('-');
            setToggle(arr[1], arr[0], arr[2] === 'view', arr[2] === 'enable')
            setSettings(settings)
        })
    }
}

function onMessage() {
    window.addEventListener("message", (event) => {
        const message = event.data;
        if (message.type === "toggleResult") {
            const { msg, type } = JSON.parse(message.content);
            const el = document.getElementById('toggle-result');
            el.innerText = msg;
            el.style.color = type === 'info' ? '#4aff79' : '#ff6767';
        }
    });
}

function setToggle(type1 = 'proxy', type2 = 'vscode', isView = false, isOpen = false) {
    const settings = getSettings();
    vscode.postMessage({ type: "toggle", content: JSON.stringify({ type1, type2, isView, isOpen, ...settings }) });
}

function init() {
    vscode = acquireVsCodeApi();
    settings = getSettings();
    document.getElementById('http-proxy').value = settings.httpProxy;
    document.getElementById('https-proxy').value = settings.httpsProxy;
    document.getElementById('mirror-url').value = settings.mirrorURL;
    onInputChange()
    onButtonClick()
    onMessage()
}

init()