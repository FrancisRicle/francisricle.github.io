import { ElementParser, parsePropsElement } from "./parsers";

export function jsx(aStringOrComponent, {children, ...props}){
  return jsxs(aStringOrComponent, {children:children ?[children]: [], ...props});
}
export function jsxs(aStringOrComponent, props){
  const element = ElementParser.from(aStringOrComponent, props);
  parsePropsElement(props, element);
  return element;
}

