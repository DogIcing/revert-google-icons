import { Product } from "../product";
import favicon from "./icon.svg";

export const ONE = new Product({
    favicon,
    hostname: /^one\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
