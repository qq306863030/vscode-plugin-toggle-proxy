import * as vscode from "vscode";
import BaseToggle from "./Toggles/BaseToggle";
import VsCodeToggle from "./Toggles/VsCodeToggle";
import GitProxyToggle from "./Toggles/GitProxyToggle";
import NpmToggle from "./Toggles/NpmToggle";
import YarnToggle from "./Toggles/YarnToggle";
import PnpmToggle from "./Toggles/PnpmToggle";
import QuickToggle from "./Toggles/QuickToggle";

export default class ParseToggle {
  webview: vscode.Webview;
  togglerMap: Map<string, BaseToggle> = new Map();
  constructor(webview: vscode.Webview) {
    this.webview = webview;
  }
  parseToggleData(data: any) {
    const { type1, type2, isView, isOpen, httpProxy, httpsProxy, mirrorURL } = JSON.parse(data.content);
    const toggler = this.getToggler(type2);
    if (type1 === 'proxy') {
        if (isView) {
            toggler.viewProxy();
        } else {
            if (isOpen) {
                toggler.openProxy(httpProxy, httpsProxy);
            } else {
                toggler.closeProxy();
            }
        }
    } else if (type1 === 'mirror') {
        if (isView) {
            toggler.viewMirror();
        } else {
            if (isOpen) {
                toggler.openMirror(mirrorURL)
            } else {
                toggler.closeMirror();
            }
        }
    } else if (type1 === 'quickset') {
      if (isOpen) {
        (toggler as QuickToggle).open(httpProxy, httpsProxy)
      } else {
        (toggler as QuickToggle).close(mirrorURL);
      }
    }
  }

  getToggler(type: string): BaseToggle {
    let toggler = this.togglerMap.get(type);

    if (!toggler) {
      toggler = this.createToggler(type) as BaseToggle;
      this.togglerMap.set(type, toggler);
    }
    return toggler;
  }

  createToggler(type: string): BaseToggle | null {
    switch (type) {
      case "vscode":
        return new VsCodeToggle(this.webview);
      case "git":
        return new GitProxyToggle(this.webview);
      case "npm":
        return new NpmToggle(this.webview);
      case "yarn":
        return new YarnToggle(this.webview);
      case "pnpm":
        return new PnpmToggle(this.webview);
      case "quickset":
        return new QuickToggle(this.webview);
      default:
        return null;
    }
  }
}
