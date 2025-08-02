import "./index.css";
import { render } from "./lib";
const Component = props => (<div class="content">
  <h1>{props.title}</h1>
  <p>{props.desc}</p>
</div>)
render(document.querySelector("#root"),
  <Component title="Vanilla Rspack" desc="Start building amazing things with Rspack."/>
);