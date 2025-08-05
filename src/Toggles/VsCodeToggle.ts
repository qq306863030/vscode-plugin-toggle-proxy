import BaseToggle from "./BaseToggle";
import * as vscode from 'vscode';

export default class WinProxyToggle extends BaseToggle {
    async openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        vscode.workspace.getConfiguration('http').update('proxy', httpProxy, vscode.ConfigurationTarget.Global);
        this.sendToggleResult();
    }
    async closeProxy(): Promise<void> {
        vscode.workspace.getConfiguration('http').update('proxy', '', vscode.ConfigurationTarget.Global);
        this.sendToggleResult();
    }
    async viewProxy(): Promise<void> {
        // @ts-ignore
        const httpProxy = vscode.workspace.getConfiguration('http').get<string>('proxy');
		this.sendToggleResult({
            stdout: `http_proxy: ${httpProxy}`
        }, true)
    }
    async openMirror(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async closeMirror(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async viewMirror(): Promise<void> {
        throw new Error("Method not implemented.");
    }
}