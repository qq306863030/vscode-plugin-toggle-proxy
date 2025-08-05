"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseToggle_1 = __importDefault(require("./BaseToggle"));
class PnpmToggle extends BaseToggle_1.default {
    async openProxy(httpProxy, httpsProxy) {
        const res = await this.execShell(`pnpm config set proxy ${httpProxy} && pnpm config set https-proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy() {
        const res = await this.execShell('pnpm config delete proxy && pnpm config delete https-proxy');
        this.sendToggleResult(res);
    }
    async viewProxy() {
        const res = await this.execShell('pnpm config get proxy');
        this.sendToggleResult(res, true);
    }
    async openMirror(mirrorURL) {
        const res = await this.execShell(`pnpm config set registry ${mirrorURL}`);
        this.sendToggleResult(res);
    }
    async closeMirror() {
        const res = await this.execShell('pnpm config set registry https://registry.npmjs.org');
        this.sendToggleResult(res);
    }
    async viewMirror() {
        const res = await this.execShell('pnpm config get registry');
        this.sendToggleResult(res, true);
    }
}
exports.default = PnpmToggle;
//# sourceMappingURL=PnpmToggle.js.map