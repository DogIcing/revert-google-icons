import { Product } from "../product";
import favicon from "./icon.svg";

export const PHOTOS = new Product({
    favicon,
    hostname: /^photos\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
