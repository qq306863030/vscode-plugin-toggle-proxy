"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseToggle_1 = __importDefault(require("./BaseToggle"));
class YarnToggle extends BaseToggle_1.default {
    async openProxy(httpProxy, httpsProxy) {
        const res = await this.execShell(`yarn config set proxy ${httpProxy} && yarn config set https-proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy() {
        const res = await this.execShell('yarn config delete proxy && yarn config delete https-proxy');
        this.sendToggleResult(res);
    }
    async viewProxy() {
        const res = await this.execShell('yarn config get proxy');
        this.sendToggleResult(res, true);
    }
    async openMirror(mirrorURL) {
        const res = await this.execShell(`yarn config set registry ${mirrorURL}`);
        this.sendToggleResult(res);
    }
    async closeMirror() {
        const res = await this.execShell('yarn config set registry https://registry.npmjs.org');
        this.sendToggleResult(res);
    }
    async viewMirror() {
        const res = await this.execShell('yarn config get registry');
        this.sendToggleResult(res, true);
    }
}
exports.default = YarnToggle;
//# sourceMappingURL=YarnToggle%20copy.js.map