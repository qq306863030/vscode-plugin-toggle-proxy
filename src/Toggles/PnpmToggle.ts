import BaseToggle from "./BaseToggle";

export default class PnpmToggle extends BaseToggle {
    async openProxy(httpProxy: string, httpsProxy: string): Promise<void> {
        const res = await this.execShell(`pnpm config set proxy ${httpProxy} && pnpm config set https-proxy ${httpsProxy}`);
        this.sendToggleResult(res);
    }
    async closeProxy(): Promise<void> {
        const res = await this.execShell('pnpm config delete proxy && pnpm config delete https-proxy');
        this.sendToggleResult(res);
    }
    async viewProxy(): Promise<void> {
        const res = await this.execShell('pnpm config get proxy')
		this.sendToggleResult(res, true)
    }
    async openMirror(mirrorURL: string): Promise<void> {
        const res = await this.execShell(`pnpm config set registry ${mirrorURL}`)
		this.sendToggleResult(res)
    }
    async closeMirror(): Promise<void> {
        const res = await this.execShell('pnpm config set registry https://registry.npmjs.org')
		this.sendToggleResult(res)
    }
    async viewMirror(): Promise<void> {
        const res = await this.execShell('pnpm config get registry')
		this.sendToggleResult(res, true)
    }
}