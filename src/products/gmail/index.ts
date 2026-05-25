import { Product } from "../product";
import favicon from "./icon.svg";
import largeLogo from "./large-logo.png";

export const GMAIL = new Product({
    favicon,
    hostname: /^((.*\.)?gmail\.com)|(mail\.google\.com)$/,
    transform: () => {
        //todo: update logos, .etc
    }
}).redirect(
    1,
    /^https:\/\/ssl.gstatic.com\/ui\/v1\/icons\/mail\/rfr\/logo_gmail_lockup_dark_\d+x_r\d+\.png$/,
    largeLogo,
    {
        selector: "[href='#inbox'] img",
        css: {
            "height": "auto"
        }
    },
);
