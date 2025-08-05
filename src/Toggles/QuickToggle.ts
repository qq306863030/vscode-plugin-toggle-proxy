import BaseToggle from "./BaseToggle";
import * as vscode from 'vscode';

export default class QuickToggle extends BaseToggle {
    openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    closeProxy(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    viewProxy(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    openMirror(mirrorURL: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    closeMirror(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    viewMirror(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async open(httpProxy: string, httpsProxy: string) {
        vscode.workspace.getConfiguration('http').update('proxy', httpProxy, vscode.ConfigurationTarget.Global)
        const cmdList = [
            `git config --global http.proxy ${httpProxy} && git config --global https.proxy ${httpsProxy}`,
            `npm config set proxy ${httpProxy} && npm config set https-proxy ${httpsProxy}`,
            `yarn config set proxy ${httpProxy} && yarn config set https-proxy ${httpsProxy}`,
            `pnpm config set proxy ${httpProxy} && pnpm config set https-proxy ${httpsProxy}`,
            `npm config set registry https://registry.npmjs.org`,
            `yarn config set registry https://registry.yarnpkg.com`,
            `pnpm config set registry https://registry.npmjs.org`
        ]
        const res = await this.execShells(cmdList);
        this.sendToggleResult(res);
    }
    async close(mirrorURL: string) {
        vscode.workspace.getConfiguration('http').update('proxy', '', vscode.ConfigurationTarget.Global);
        const cmdList = [
            `git config --global --unset http.proxy && git config --global --unset https.proxy`,
            `npm config delete proxy && npm config delete https-proxy`,
            `yarn config delete proxy && yarn config delete https-proxy`,
            `pnpm config delete proxy && pnpm config delete https-proxy`,
            `npm config set registry ${mirrorURL}`,
            `yarn config set registry ${mirrorURL}`,
            `pnpm config set registry ${mirrorURL}`
        ]
        const res = await this.execShells(cmdList);
        this.sendToggleResult(res);
    }
}