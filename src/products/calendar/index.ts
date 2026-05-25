import { Product } from "../product";
import favicon from "./icon.svg";

export const CALENDAR = new Product({
    favicon,
    hostname: /^calendar\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
