import { defineConfig } from "@rspack/cli";
import { rspack } from "@rspack/core";

// Target browsers, see: https://github.com/browserslist/browserslist
const targets = ["last 2 versions", "> 0.2%",  "not dead",  "Firefox ESR"];

export default defineConfig({
	entry: {
		main: "./src/index.js"
	},
	resolve:{
		extensions: [".jsx", ".js"]
	},
	module: {
		rules: [
			{
				test: /\.svg$/,
				type: "asset"
			},
			{
				test: /\.(js|jsx)$/,
				use: [
					{
						loader: "builtin:swc-loader",
						options: {
							jsc: {
								parser: {
									syntax: "ecmascript",
									jsx: true
								},
								transform: {
									react: {
										pragma: 'h',
										runtime: 'automatic',
										importSource: './lib',
										pragmaFrag: 'Fragment',
										throwIfNamespace: true,
										development: false,
									},
								}
							},
							env: { targets }
						}
					}
				]
			}
		]
	},
	plugins: [new rspack.HtmlRspackPlugin({ template: "./index.html" })],
	optimization: {
		minimizer: [
			new rspack.SwcJsMinimizerRspackPlugin(),
			new rspack.LightningCssMinimizerRspackPlugin({
				minimizerOptions: { targets }
			})
		]
	},
	experiments: {
		css: true
	}
});
