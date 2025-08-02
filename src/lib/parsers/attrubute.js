const EventParser = {
  from(element, eventName, value) {
    element.addEventListenner(eventName, value);
  }
};
export const AttributeParser = {
  isEventHandler: (anAttribute) => anAttribute.slice(0, 2) === "on",
  eventName: (anEventName) => anEventName.slice(-2),
  from(element, attributeName, value) {
    if (this.isEventHandler(attributeName)) {
      EventParser.from(element, this.eventName(attributeName), value);
    } else {
      const attr = document.createAttribute(attributeName);
      attr.value = value;
      element.node.setAttributeNode(attr);
    }
  }
};
export function parseAttributes(props, element) {
  Object.entries(props).forEach(([name, prop]) => {
    AttributeParser.from(element, name, prop);
  });
}

