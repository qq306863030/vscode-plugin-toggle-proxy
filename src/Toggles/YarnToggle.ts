import BaseToggle from "./BaseToggle";

export default class YarnToggle extends BaseToggle {
    async openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        const res = await this.execShell(`yarn config set proxy ${httpProxy} && yarn config set https-proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy(): Promise<void> {
        const res = await this.execShell('yarn config delete proxy && yarn config delete https-proxy');
        this.sendToggleResult(res);
    }
    async viewProxy(): Promise<void> {
        const res = await this.execShell('yarn config get proxy')
		this.sendToggleResult(res, true)
    }
    async openMirror(mirrorURL: string): Promise<void> {
        const res = await this.execShell(`yarn config set registry ${mirrorURL}`)
		this.sendToggleResult(res)
    }
    async closeMirror(): Promise<void> {
        const res = await this.execShell('yarn config set registry https://registry.yarnpkg.com')
		this.sendToggleResult(res)
    }
    async viewMirror(): Promise<void> {
        const res = await this.execShell('yarn config get registry')
		this.sendToggleResult(res, true)
    }
}