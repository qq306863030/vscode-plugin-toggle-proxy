import BaseToggle from "./BaseToggle";
import os from "os";

export default class GitProxyToggle extends BaseToggle {
    isWindows: boolean;
    constructor(webview: any) {
        super(webview);
        this.isWindows = os.platform() === 'win32'
    }
    async openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        const res = await this.execShell(`git config --global http.proxy ${httpProxy} && git config --global https.proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy(): Promise<void> {
        const res = await this.execShell('git config --global --unset http.proxy && git config --global --unset https.proxy');
        this.sendToggleResult(res);
    }
    async viewProxy(): Promise<void> {
        let res
        if (this.isWindows) {
            res = await this.execShell('git config --global -l | findstr proxy')
        } else {
            res = await this.execShell('git config --global -l | grep proxy')
        }
		this.sendToggleResult(res, true)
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