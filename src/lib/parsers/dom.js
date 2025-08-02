/**
 * @typedef {object} DomParser
 * @property {Node} parent
 * @property {Node} node
 * @type DomParser
 */
export const DomParser = {
  parent: null,
  node: null,
  isElement: (anything) => typeof anything === "object" && DomParser.isPrototypeOf(anything),
  from(anything) {
    if (this.isElement(anything)) return anything.toNode();
    return document.createTextNode(anything);
  },
  toNode() {
    return this.node;
  }
};
