import * as vscode from "vscode";
import ParseToggle from "./ParseToggle";
import fs from "fs";

export class ProxyToggleView {
  constructor(context: vscode.ExtensionContext) {
    const webView = new ProxyToggleViewProvider(context);
    vscode.window.registerWebviewViewProvider("proxy-toggle-view", webView, {});
  }
}
class ProxyToggleViewProvider implements vscode.WebviewViewProvider {
  _context: vscode.ExtensionContext;
  _extensionUri: vscode.Uri;
  constructor(_context: vscode.ExtensionContext) {
    this._context = _context;
    this._extensionUri = _context.extensionUri;
  }
  resolveWebviewView(
    webviewView: vscode.WebviewView,
    context: vscode.WebviewViewResolveContext,
    token: vscode.CancellationToken
  ): Thenable<void> | void {
    webviewView.webview.options = {
      enableScripts: true,
    };
    const script1 = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, "assets", "index.js")
    );
    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview, {
      script1,
    });
    const parseToggle = new ParseToggle(webviewView.webview)
    webviewView.webview.onDidReceiveMessage(async (data) => {
      //接受webview发送给extension的信息
      if (data.type === "toggle") {
        parseToggle.parseToggleData(data)
      }
    });
  }
  private _getHtmlForWebview(webview: vscode.Webview, opt: any) {
	// this._context.extensionPath
	const html = fs.readFileSync(vscode.Uri.joinPath(this._extensionUri, "assets", "index.html").fsPath, 'utf-8');
    return html.replace("{{script1}}", opt.script1);
  }
}
