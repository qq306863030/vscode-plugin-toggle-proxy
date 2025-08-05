import * as vscode from 'vscode';

import { ProxyToggleView } from './WebTestView';

export function activate(context: vscode.ExtensionContext) {
	new ProxyToggleView(context);
}