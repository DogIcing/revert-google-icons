import { Product } from "../product";
import favicon from "./icon.svg";

export const DRIVE = new Product({
    favicon,
    hostname: /^drive\.google\.com$/,
    transform: () => {
        //todo: update logos, .etc
    }
});
