"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const VsCodeToggle_1 = __importDefault(require("./Toggles/VsCodeToggle"));
const GitProxyToggle_1 = __importDefault(require("./Toggles/GitProxyToggle"));
const NpmToggle_1 = __importDefault(require("./Toggles/NpmToggle"));
const YarnToggle_1 = __importDefault(require("./Toggles/YarnToggle"));
const PnpmToggle_1 = __importDefault(require("./Toggles/PnpmToggle"));
const QuickToggle_1 = __importDefault(require("./Toggles/QuickToggle"));
class ParseToggle {
    webview;
    togglerMap = new Map();
    constructor(webview) {
        this.webview = webview;
    }
    parseToggleData(data) {
        const { type1, type2, isView, isOpen, httpProxy, httpsProxy, mirrorURL } = JSON.parse(data.content);
        const toggler = this.getToggler(type2);
        if (type1 === 'proxy') {
            if (isView) {
                toggler.viewProxy();
            }
            else {
                if (isOpen) {
                    toggler.openProxy(httpProxy, httpsProxy);
                }
                else {
                    toggler.closeProxy();
                }
            }
        }
        else if (type1 === 'mirror') {
            if (isView) {
                toggler.viewMirror();
            }
            else {
                if (isOpen) {
                    toggler.openMirror(mirrorURL);
                }
                else {
                    toggler.closeMirror();
                }
            }
        }
        else if (type1 === 'quickset') {
            if (isOpen) {
                toggler.open(httpProxy, httpsProxy);
            }
            else {
                toggler.close(mirrorURL);
            }
        }
    }
    getToggler(type) {
        let toggler = this.togglerMap.get(type);
        if (!toggler) {
            toggler = this.createToggler(type);
            this.togglerMap.set(type, toggler);
        }
        return toggler;
    }
    createToggler(type) {
        switch (type) {
            case "vscode":
                return new VsCodeToggle_1.default(this.webview);
            case "git":
                return new GitProxyToggle_1.default(this.webview);
            case "npm":
                return new NpmToggle_1.default(this.webview);
            case "yarn":
                return new YarnToggle_1.default(this.webview);
            case "pnpm":
                return new PnpmToggle_1.default(this.webview);
            case "quickset":
                return new QuickToggle_1.default(this.webview);
            default:
                return null;
        }
    }
}
exports.default = ParseToggle;
//# sourceMappingURL=ParseToggle.js.map