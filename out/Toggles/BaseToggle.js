"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const shelljs_1 = __importDefault(require("shelljs"));
const iconv_lite_1 = __importDefault(require("iconv-lite"));
class BaseToggle {
    webview;
    constructor(webview) {
        this.webview = webview;
    }
    _getToggleResult(obj = null, isView = false) {
        let msg = '';
        let type = ''; // err | info
        if (!obj) {
            msg = isView ? 'null' : '设置完成！';
            type = 'info';
            return { msg, type };
        }
        if (obj.stdout) {
            msg = iconv_lite_1.default.decode(Buffer.from(obj.stdout, 'binary'), 'GBK');
            type = 'info';
        }
        else if (obj.stderr) {
            msg = iconv_lite_1.default.decode(Buffer.from(obj.stderr, 'binary'), 'GBK');
            type = 'err';
        }
        else {
            msg = isView ? 'null' : '设置完成！';
            type = 'info';
        }
        return { msg, type };
    }
    sendToggleResult(obj = null, isView = false) {
        let res = '';
        let resType = 'info';
        if (obj instanceof Array) {
            obj.forEach(item => {
                const { msg } = this._getToggleResult(item, isView);
                res += msg + '\n';
            });
        }
        else {
            const { msg, type } = this._getToggleResult(obj, isView);
            resType = type;
            if (type === 'err') {
                res = msg.replace(/[\n\r]+/g, '');
            }
            else {
                res = msg;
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
    execShell(cmd) {
        return new Promise((resolve, reject) => {
            this.webview.postMessage({
                type: "toggleResult",
                content: JSON.stringify({
                    msg: '正在执行命令中...',
                    type: 'info'
                }),
            });
            shelljs_1.default.exec(cmd, { async: true, encoding: 'binary' }, (code, stdout, stderr) => {
                resolve({ code, stdout, stderr });
            });
        });
    }
    async execShells(cmdList) {
        this.webview.postMessage({
            type: "toggleResult",
            content: JSON.stringify({
                msg: '正在设置中...',
                type: 'info'
            }),
        });
        const result = [];
        for (const cmd of cmdList) {
            const res = await this.execShell(cmd);
            result.push(res);
        }
        return result;
    }
}
exports.default = BaseToggle;
//# sourceMappingURL=BaseToggle.js.map