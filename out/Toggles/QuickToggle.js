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
const BaseToggle_1 = __importDefault(require("./BaseToggle"));
const vscode = __importStar(require("vscode"));
class QuickToggle extends BaseToggle_1.default {
    openProxy(httpProxy, httpsProxy) {
        throw new Error("Method not implemented.");
    }
    closeProxy() {
        throw new Error("Method not implemented.");
    }
    viewProxy() {
        throw new Error("Method not implemented.");
    }
    openMirror(mirrorURL) {
        throw new Error("Method not implemented.");
    }
    closeMirror() {
        throw new Error("Method not implemented.");
    }
    viewMirror() {
        throw new Error("Method not implemented.");
    }
    async open(httpProxy, httpsProxy) {
        vscode.workspace.getConfiguration('http').update('proxy', httpProxy, vscode.ConfigurationTarget.Global);
        const cmdList = [
            `git config --global http.proxy ${httpProxy} && git config --global https.proxy ${httpsProxy}`,
            `npm config set proxy ${httpProxy} && npm config set https-proxy ${httpsProxy}`,
            `yarn config set proxy ${httpProxy} && yarn config set https-proxy ${httpsProxy}`,
            `pnpm config set proxy ${httpProxy} && pnpm config set https-proxy ${httpsProxy}`,
            `npm config set registry https://registry.npmjs.org`,
            `yarn config set registry https://registry.yarnpkg.com`,
            `pnpm config set registry https://registry.npmjs.org`
        ];
        const res = await this.execShells(cmdList);
        this.sendToggleResult(res);
    }
    async close(mirrorURL) {
        vscode.workspace.getConfiguration('http').update('proxy', '', vscode.ConfigurationTarget.Global);
        const cmdList = [
            `git config --global --unset http.proxy && git config --global --unset https.proxy`,
            `npm config delete proxy && npm config delete https-proxy`,
            `yarn config delete proxy && yarn config delete https-proxy`,
            `pnpm config delete proxy && pnpm config delete https-proxy`,
            `npm config set registry ${mirrorURL}`,
            `yarn config set registry ${mirrorURL}`,
            `pnpm config set registry ${mirrorURL}`
        ];
        const res = await this.execShells(cmdList);
        this.sendToggleResult(res);
    }
}
exports.default = QuickToggle;
//# sourceMappingURL=QuickToggle.js.map