import { Product } from "../product";
import favicon from "./icon.svg";

export const MEET = new Product({
    favicon,
    hostname: /^meet\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
