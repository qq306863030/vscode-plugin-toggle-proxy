import BaseToggle from "./BaseToggle";

export default class NpmToggle extends BaseToggle {
    async openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        const res = await this.execShell(`npm config set proxy ${httpProxy} && npm config set https-proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy(): Promise<void> {
        const res = await this.execShell('npm config delete proxy && npm config delete https-proxy');
        this.sendToggleResult(res);
    }
    async viewProxy(): Promise<void> {
        const res = await this.execShell('npm config get proxy')
		this.sendToggleResult(res, true)
    }
    async openMirror(mirrorURL: string): Promise<void> {
        const res = await this.execShell(`npm config set registry ${mirrorURL}`)
		this.sendToggleResult(res)
    }
    async closeMirror(): Promise<void> {
        const res = await this.execShell('npm config set registry https://registry.npmjs.org')
		this.sendToggleResult(res)
    }
    async viewMirror(): Promise<void> {
        const res = await this.execShell('npm config get registry')
		this.sendToggleResult(res, true)
    }
}