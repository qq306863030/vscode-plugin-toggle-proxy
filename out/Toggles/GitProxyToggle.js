"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseToggle_1 = __importDefault(require("./BaseToggle"));
const os_1 = __importDefault(require("os"));
class GitProxyToggle extends BaseToggle_1.default {
    isWindows;
    constructor(webview) {
        super(webview);
        this.isWindows = os_1.default.platform() === 'win32';
    }
    async openProxy(httpProxy, httpsProxy) {
        const res = await this.execShell(`git config --global http.proxy ${httpProxy} && git config --global https.proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy() {
        const res = await this.execShell('git config --global --unset http.proxy && git config --global --unset https.proxy');
        this.sendToggleResult(res);
    }
    async viewProxy() {
        let res;
        if (this.isWindows) {
            res = await this.execShell('git config --global -l | findstr proxy');
        }
        else {
            res = await this.execShell('git config --global -l | grep proxy');
        }
        this.sendToggleResult(res, true);
    }
    async openMirror() {
        throw new Error("Method not implemented.");
    }
    async closeMirror() {
        throw new Error("Method not implemented.");
    }
    async viewMirror() {
        throw new Error("Method not implemented.");
    }
}
exports.default = GitProxyToggle;
//# sourceMappingURL=GitProxyToggle.js.map