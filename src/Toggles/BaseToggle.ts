import shelljs from "shelljs";
import iconv from "iconv-lite";
export default abstract class BaseToggle {
    webview: any;
    constructor(webview: any) {
        this.webview = webview;
    }
	_getToggleResult(obj: any = null, isView: boolean = false) {
		let msg = ''
		let type = '' // err | info
		if (!obj) {
			msg = isView ? 'null' : '设置完成！'
			type = 'info'
			return { msg, type }
		}
		if (obj.stdout) {
			msg = iconv.decode(Buffer.from(obj.stdout, 'binary'), 'GBK');
			type = 'info'
		} else if (obj.stderr) {
			msg = iconv.decode(Buffer.from(obj.stderr, 'binary'), 'GBK');
			type = 'err'
		} else {
			msg = isView ? 'null' : '设置完成！'
			type = 'info'
		}
		return { msg, type }
	}
    sendToggleResult(obj: any = null, isView: boolean = false) {
		let res = ''
		let resType = 'info'
		if (obj instanceof Array) {
			obj.forEach(item => {
				const { msg } = this._getToggleResult(item, isView)
				res += msg + '\n'
			})
		} else {
			const { msg, type } = this._getToggleResult(obj, isView)
			resType = type
			if (type === 'err') {
				res = msg.replace(/[\n\r]+/g, '')
			} else {
				res = msg
			}
		}
		this.webview.postMessage({
			type: "toggleResult",
			content: JSON.stringify({
				msg: res,
				type: resType
			}),
		});
	}
    execShell(cmd: string) {
		return new Promise((resolve, reject) => {
			this.webview.postMessage({
				type: "toggleResult",
				content: JSON.stringify({
					msg: '正在执行命令中...',
					type: 'info'
				}),
			});
			shelljs.exec(cmd, { async: true, encoding: 'binary' }, (code: number, stdout: string, stderr: string) => {
				resolve({ code, stdout, stderr });
			});
		});
	}
    async execShells(cmdList: string[]) {
		this.webview.postMessage({
			type: "toggleResult",
			content: JSON.stringify({
				msg: '正在设置中...',
				type: 'info'
			}),
		});
		const result = []
		for(const cmd of cmdList) {
			const res = await this.execShell(cmd)
			result.push(res)
		}
		return result
	}
    abstract openProxy(httpProxy: string, httpsProxy: string): Promise<void>;
    abstract closeProxy(): Promise<void>;
    abstract viewProxy(): Promise<void>;
    abstract openMirror(mirrorURL: string): Promise<void>;
    abstract closeMirror(): Promise<void>;
    abstract viewMirror(): Promise<void>;
}