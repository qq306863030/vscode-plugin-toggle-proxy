"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProxyToggleView = void 0;
const vscode = __importStar(require("vscode"));
const ParseToggle_1 = __importDefault(require("./ParseToggle"));
const fs_1 = __importDefault(require("fs"));
class ProxyToggleView {
    constructor(context) {
        const webView = new ProxyToggleViewProvider(context);
        vscode.window.registerWebviewViewProvider("proxy-toggle-view", webView, {});
    }
}
exports.ProxyToggleView = ProxyToggleView;
class ProxyToggleViewProvider {
    _context;
    _extensionUri;
    constructor(_context) {
        this._context = _context;
        this._extensionUri = _context.extensionUri;
    }
    resolveWebviewView(webviewView, context, token) {
        webviewView.webview.options = {
            enableScripts: true,
        };
        const script1 = webviewView.webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "assets", "index.js"));
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview, {
            script1,
        });
        const parseToggle = new ParseToggle_1.default(webviewView.webview);
        webviewView.webview.onDidReceiveMessage(async (data) => {
            //接受webview发送给extension的信息
            if (data.type === "toggle") {
                parseToggle.parseToggleData(data);
            }
        });
    }
    _getHtmlForWebview(webview, opt) {
        // this._context.extensionPath
        const html = fs_1.default.readFileSync(vscode.Uri.joinPath(this._extensionUri, "assets", "index.html").fsPath, 'utf-8');
        return html.replace("{{script1}}", opt.script1);
    }
}
//# sourceMappingURL=WebTestView.js.map