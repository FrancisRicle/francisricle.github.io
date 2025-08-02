import { DomParser } from "./dom";

/**
 * @template Children
 * @param {Children[]} rec
 * @param {Children | Children[]} value
 * @returns Children[]
 */
function flat(rec, value) {
  if (Array.isArray(value)) {
    return rec.concat(value);
  }
  return rec.concat([value]);
}
/**
 *
 * @param {Element | string} children
 * @param {Element} element
 */
export function parseChildren(children, element) {
  children.reduce(flat, []).forEach(child => {
    const childNode = DomParser.from(child);;
    element.node.appendChild(childNode);
  });
}
