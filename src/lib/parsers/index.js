import { parseAttributes } from "./attrubute";
import { parseChildren } from "./children";
import { DomParser } from "./dom";

export const ElementParser = {
  isString: (anything) => typeof anything === "string",
  isComponent: (anything) => typeof anything === "function",
  from(anything, props) {
    if (this.isString(anything)) return this.fromString(anything);
    if (this.isComponent(anything)) return this.fromComponent(anything, props);
  },
  fromString: (aString) => createElement(document.createElement(aString)),
  fromComponent: (aComponent, props) => aComponent(props)
};
const Element = {
  renderOn(node) {
    this.parent = node;
    node.appendChild(this.toNode());
  },
};
function createElement(aNode) {
  const element = createDomParser();
  Object.assign(element, Element);
  element.node = aNode;
  return element;
}
function createDomParser() {
  return Object.create(DomParser);
}
export function parsePropsElement(props, element) {
  const children = props.children;
  parseChildren(children, element);
  parseAttributes(props, element);
}

