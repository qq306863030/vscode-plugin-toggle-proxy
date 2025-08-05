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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseToggle_1 = __importDefault(require("./BaseToggle"));
const vscode = __importStar(require("vscode"));
class WinProxyToggle extends BaseToggle_1.default {
    async openProxy(httpProxy, httpsProxy) {
        vscode.workspace.getConfiguration('http').update('proxy', httpProxy, vscode.ConfigurationTarget.Global);
        this.sendToggleResult();
    }
    async closeProxy() {
        vscode.workspace.getConfiguration('http').update('proxy', '', vscode.ConfigurationTarget.Global);
        this.sendToggleResult();
    }
    async viewProxy() {
        // @ts-ignore
        const httpProxy = vscode.workspace.getConfiguration('http').get('proxy');
        this.sendToggleResult({
            stdout: `http_proxy: ${httpProxy}`
        }, true);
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
exports.default = WinProxyToggle;
//# sourceMappingURL=WinProxyToggle.js.map