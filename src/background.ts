import { Messages } from "./message";

chrome.runtime.onMessage.addListener((message, _, sendResponse) => {
    if (message.action === Messages.SetRedirect) {
        chrome.declarativeNetRequest.updateDynamicRules(message.update);

        return true;
    }
});
