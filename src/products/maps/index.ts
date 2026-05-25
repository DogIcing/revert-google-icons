import { Product } from "../product";
import favicon from "./icon.svg";

export const MAPS = new Product({
    favicon: favicon,
    hostname: /^maps\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
