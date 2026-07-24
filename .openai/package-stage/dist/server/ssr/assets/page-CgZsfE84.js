import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
//#endregion
//#region node_modules/lucide-react/dist/esm/defaultAttributes.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/context.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LucideContext = (0, import_react.createContext)({});
var useLucideContext = () => (0, import_react.useContext)(LucideContext);
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
	const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext() ?? {};
	const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
	return (0, import_react.createElement)("svg", {
		ref,
		...defaultAttributes,
		width: size ?? contextSize ?? defaultAttributes.width,
		height: size ?? contextSize ?? defaultAttributes.height,
		stroke: color ?? contextColor,
		strokeWidth: calculatedStrokeWidth,
		className: mergeClasses("lucide", contextClass, className),
		...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
		...rest
	}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
});
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.mjs
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Braces = createLucideIcon("braces", [["path", {
	d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",
	key: "ezmyqa"
}], ["path", {
	d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
	key: "e1hn23"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CodeXml = createLucideIcon("code-xml", [
	["path", {
		d: "m18 16 4-4-4-4",
		key: "1inbqp"
	}],
	["path", {
		d: "m6 8-4 4 4 4",
		key: "15zrgr"
	}],
	["path", {
		d: "m14.5 4-5 16",
		key: "e7oirm"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GitBranch = createLucideIcon("git-branch", [
	["path", {
		d: "M15 6a9 9 0 0 0-9 9V3",
		key: "1cii5b"
	}],
	["circle", {
		cx: "18",
		cy: "6",
		r: "3",
		key: "1h7g24"
	}],
	["circle", {
		cx: "6",
		cy: "18",
		r: "3",
		key: "fqmcym"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Earth = createLucideIcon("earth", [
	["path", {
		d: "M21.54 15H17a2 2 0 0 0-2 2v4.54",
		key: "1djwo0"
	}],
	["path", {
		d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
		key: "1tzkfa"
	}],
	["path", {
		d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
		key: "14pb5j"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Aperture = createLucideIcon("aperture", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m14.31 8 5.74 9.94",
		key: "1y6ab4"
	}],
	["path", {
		d: "M9.69 8h11.48",
		key: "1wxppr"
	}],
	["path", {
		d: "m7.38 12 5.74-9.94",
		key: "1grp0k"
	}],
	["path", {
		d: "M9.69 16 3.95 6.06",
		key: "libnyf"
	}],
	["path", {
		d: "M14.31 16H2.83",
		key: "x5fava"
	}],
	["path", {
		d: "m16.62 12-5.74 9.94",
		key: "1vwawt"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Network = createLucideIcon("network", [
	["rect", {
		x: "16",
		y: "16",
		width: "6",
		height: "6",
		rx: "1",
		key: "4q2zg0"
	}],
	["rect", {
		x: "2",
		y: "16",
		width: "6",
		height: "6",
		rx: "1",
		key: "8cvhb9"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "6",
		rx: "1",
		key: "1egb70"
	}],
	["path", {
		d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",
		key: "1jsf9p"
	}],
	["path", {
		d: "M12 12V8",
		key: "2874zd"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageCircle = createLucideIcon("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MonitorSmartphone = createLucideIcon("monitor-smartphone", [
	["path", {
		d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8",
		key: "10dyio"
	}],
	["path", {
		d: "M10 19v-3.96 3.15",
		key: "1irgej"
	}],
	["path", {
		d: "M7 19h5",
		key: "qswx4l"
	}],
	["rect", {
		width: "6",
		height: "10",
		x: "16",
		y: "12",
		rx: "2",
		key: "1egngj"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Rocket = createLucideIcon("rocket", [
	["path", {
		d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
		key: "qeys4"
	}],
	["path", {
		d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
		key: "u4xsad"
	}],
	["path", {
		d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
		key: "676m9"
	}],
	["path", {
		d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",
		key: "92ym6u"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Server = createLucideIcon("server", [
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "2",
		rx: "2",
		ry: "2",
		key: "ngkwjq"
	}],
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "14",
		rx: "2",
		ry: "2",
		key: "iecqi9"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "6",
		y2: "6",
		key: "16zg32"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "18",
		y2: "18",
		key: "nzw8ys"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Terminal = createLucideIcon("terminal", [["path", {
	d: "M12 19h8",
	key: "baeox8"
}], ["path", {
	d: "m4 17 6-6-6-6",
	key: "1yngyt"
}]]);
/**
* @license lucide-react v1.26.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
//#endregion
//#region app/page.tsx
var import_jsx_runtime = require_jsx_runtime();
var LINKS = {
	github: "https://github.com/deckwlliams",
	linkedin: "https://www.linkedin.com/in/placeholder-derick",
	instagram: "https://www.instagram.com/placeholder-derick",
	email: "mailto:derick.placeholder@email.com",
	whatsapp: "https://wa.me/5500000000000?text=Ol%C3%A1%2C%20Derick!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
	resume: "#curriculo-placeholder"
};
var skillGroups = [
	{
		title: "Front-End",
		icon: MonitorSmartphone,
		items: [
			["HTML5", "Experiência prática"],
			["CSS3", "Experiência prática"],
			["Tailwind CSS", "Intermediário"],
			["JavaScript", "Intermediário"],
			["React", "Estudando"],
			["UI/UX", "Experiência prática"]
		]
	},
	{
		title: "Backend",
		icon: Server,
		items: [
			["Java", "Intermediário"],
			["Spring Boot", "Experiência prática"],
			["API REST", "Experiência prática"],
			["JPA & Hibernate", "Experiência prática"],
			["MySQL", "Intermediário"],
			["H2 Database", "Experiência prática"]
		]
	},
	{
		title: "Mobile",
		icon: Smartphone,
		items: [
			["Swift", "Estudando"],
			["SwiftUI", "Estudando"],
			["Flutter", "Estudando"],
			["Dart", "Estudando"],
			["Android", "Experiência prática"]
		]
	},
	{
		title: "Ferramentas",
		icon: Terminal,
		items: [
			["Git", "Experiência prática"],
			["GitHub", "Experiência prática"],
			["Figma", "Intermediário"],
			["VS Code", "Experiência prática"],
			["IntelliJ IDEA", "Experiência prática"],
			["Android Studio", "Experiência prática"]
		]
	}
];
var projects = [
	{
		id: "fintech",
		number: "01",
		category: "Front-End • Finanças",
		title: "Fintech Dashboard",
		description: "Dashboard financeiro responsivo para visualizar saldo, entradas, saídas e movimentações com clareza.",
		long: "Uma interface financeira completa, desenhada para transformar dados complexos em decisões simples. A experiência se adapta do desktop ao celular, preservando hierarquia, contexto e velocidade.",
		challenge: "Organizar indicadores, gráficos e transações sem sobrecarregar a interface em telas pequenas.",
		solution: "Arquitetura visual modular, navegação adaptável e gráficos interativos com foco em leitura rápida.",
		learning: "Design de dashboards, visualização de dados, responsividade avançada e componentes reutilizáveis.",
		tags: [
			"HTML5",
			"Tailwind",
			"JavaScript",
			"Chart.js"
		],
		github: "https://github.com/deckwlliams/ProjetoFintech",
		demo: "https://example.com/demo-fintech",
		icon: Database,
		tone: "blue"
	},
	{
		id: "spring",
		number: "02",
		category: "Full Stack • Backend",
		title: "Sistema de Gerenciamento Web",
		description: "Aplicação com cadastro, autenticação, API REST e persistência de dados em MySQL.",
		long: "Sistema Full Stack que conecta uma interface web objetiva a uma base backend sólida em Java, cobrindo o fluxo completo de usuários e dados.",
		challenge: "Garantir uma comunicação segura e consistente entre interface, autenticação, API e banco de dados.",
		solution: "Camadas bem definidas, operações CRUD, persistência com JPA/Hibernate e proteção de rotas.",
		learning: "Arquitetura em camadas, autenticação, modelagem de dados e integração Front-End/Backend.",
		tags: [
			"Java",
			"Spring Boot",
			"MySQL",
			"API REST"
		],
		github: "https://github.com/deckwlliams/MiniProjeto",
		demo: "https://example.com/detalhes-sistema",
		icon: Server,
		tone: "violet"
	},
	{
		id: "java",
		number: "03",
		category: "Lógica • Backend",
		title: "Estudos e Desafios em Java",
		description: "Exercícios de lógica, orientação a objetos, collections, streams e tratamento de exceções.",
		long: "Repositório vivo que documenta a evolução em Java por meio de desafios progressivos, conceitos fundamentais e boas práticas.",
		challenge: "Consolidar fundamentos de programação e aplicá-los em problemas com diferentes níveis de complexidade.",
		solution: "Trilha prática organizada por tópicos, com exercícios, refatorações e soluções documentadas.",
		learning: "POO, collections, streams, exceções, algoritmos e raciocínio para resolução de problemas.",
		tags: [
			"Java",
			"POO",
			"Collections",
			"Streams"
		],
		github: "https://github.com/deckwlliams/Estudos-de-Java",
		demo: "https://example.com/estudos-java",
		icon: Braces,
		tone: "cyan"
	}
];
var timeline = [
	["Ensino Técnico em Tecnologia da Informação", "Formação técnica com projetos em desenvolvimento Web, Mobile, banco de dados e integração de sistemas."],
	["Desenvolvimento iOS", "Estudos de Swift, SwiftUI, MapKit, MVVM, navegação, formulários e criação de aplicativos."],
	["Desenvolvimento Backend", "Estudos e projetos utilizando Java, Spring Boot, APIs REST, JPA, Hibernate e MySQL."],
	["Desenvolvimento Front-End", "Criação de interfaces responsivas utilizando HTML, CSS, JavaScript, Tailwind CSS e React."],
	["Aprendizado contínuo", "Cursos, projetos pessoais, desafios de programação e evolução constante em Engenharia de Software."]
];
function IconLink({ href, label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		className: "icon-link",
		href,
		target: "_blank",
		rel: "noreferrer",
		"aria-label": label,
		children
	});
}
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [activeProject, setActiveProject] = (0, import_react.useState)(null);
	const [formState, setFormState] = (0, import_react.useState)("idle");
	const [errors, setErrors] = (0, import_react.useState)({});
	const dialogRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			setScrolled(window.scrollY > 24);
			const height = document.documentElement.scrollHeight - window.innerHeight;
			document.documentElement.style.setProperty("--progress", `${height ? window.scrollY / height * 100 : 0}%`);
		};
		onScroll();
		addEventListener("scroll", onScroll, { passive: true });
		const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
			if (entry.isIntersecting) entry.target.classList.add("visible");
		}), { threshold: .12 });
		document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
		return () => {
			removeEventListener("scroll", onScroll);
			reveal.disconnect();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activeProject) return;
		document.body.classList.add("modal-open");
		dialogRef.current?.focus();
		const close = (e) => e.key === "Escape" && setActiveProject(null);
		addEventListener("keydown", close);
		return () => {
			document.body.classList.remove("modal-open");
			removeEventListener("keydown", close);
		};
	}, [activeProject]);
	const submitForm = (e) => {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const next = {};
		[
			"nome",
			"email",
			"assunto",
			"mensagem"
		].forEach((field) => {
			if (!String(data.get(field) || "").trim()) next[field] = "Preencha este campo.";
		});
		if (data.get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email")))) next.email = "Informe um e-mail válido.";
		setErrors(next);
		if (Object.keys(next).length) return;
		setFormState("loading");
		setTimeout(() => {
			setFormState("success");
			e.currentTarget.reset();
		}, 900);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "scroll-progress",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "skip-link",
			href: "#conteudo",
			children: "Pular para o conteúdo"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: `navbar ${scrolled ? "scrolled" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "nav-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#inicio",
						className: "brand",
						"aria-label": "Derick Williams — início",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DW" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: `nav-links ${menuOpen ? "open" : ""}`,
						"aria-label": "Navegação principal",
						children: [[
							"Início",
							"Sobre",
							"Habilidades",
							"Projetos",
							"Experiência",
							"Contato"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `#${item.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}`,
							onClick: () => setMenuOpen(false),
							children: item
						}, item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "button small mobile-cta",
							href: "#contato",
							onClick: () => setMenuOpen(false),
							children: "Falar comigo"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "button small nav-cta",
						href: "#contato",
						children: ["Falar comigo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "menu-button",
						onClick: () => setMenuOpen(!menuOpen),
						"aria-expanded": menuOpen,
						"aria-controls": "mobile-menu",
						"aria-label": menuOpen ? "Fechar menu" : "Abrir menu",
						children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "conteudo",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero",
					id: "inicio",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-orb orb-one" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-orb orb-two" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container hero-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-copy reveal",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "eyebrow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot" }), " Olá, eu sou"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
										"Derick",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Williams" })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "role",
										children: [
											"Desenvolvedor Full Stack ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
											" Web • Mobile • Backend"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "hero-text",
										children: ["Crio aplicações Web, Mobile e Backend com interfaces modernas, código organizado e foco em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "performance." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hero-actions",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											className: "button primary",
											href: "#projetos",
											children: ["Ver meus projetos ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "button ghost",
											href: "#contato",
											children: "Entrar em contato"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "social-row",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Encontre-me" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "line" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
												href: LINKS.github,
												label: "GitHub",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 19 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
												href: LINKS.linkedin,
												label: "LinkedIn",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 19 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
												href: LINKS.whatsapp,
												label: "WhatsApp",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 19 })
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-visual reveal",
								"aria-label": "Ilustração abstrata de desenvolvimento full stack",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "portrait-shell",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "portrait-grid" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "code-window",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "window-top",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "portfolio.tsx" })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "const" }),
												" developer = ",
												"{",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"\xA0 name: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "\"Derick\"" }),
												",",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"\xA0 focus: [",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "\"web\"" }),
												", ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "\"mobile\"" }),
												"],",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"\xA0 mindset: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "\"always evolving\"" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"}"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "floating-chip chip-a",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { size: 17 }), " Front-End"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "floating-chip chip-b",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { size: 17 }), " Backend"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "floating-chip chip-c",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 17 }), " Mobile"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "monogram",
											children: "DW"
										})
									]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#sobre",
							className: "scroll-cue",
							"aria-label": "Rolar para Sobre mim",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SCROLL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "sobre",
					className: "section",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container about-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading reveal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "kicker",
								children: "01 — SOBRE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Tecnologia com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "propósito." })] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "about-copy reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "lead",
									children: "Sou Derick Williams, desenvolvedor apaixonado por tecnologia e pela criação de soluções digitais."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tenho experiência com desenvolvimento Web, Mobile e Backend, trabalhando com Java, Spring Boot, JavaScript, Tailwind CSS, Swift, Flutter, Python e bancos de dados." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Busco evoluir por meio de projetos práticos, cursos e novos desafios — criando aplicações modernas, acessíveis e capazes de resolver problemas reais." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: LINKS.resume,
									className: "text-link",
									children: ["Baixar currículo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container mini-grid reveal",
						children: [
							[Earth, "Desenvolvimento Web"],
							[Smartphone, "Desenvolvimento Mobile"],
							[Server, "Backend e APIs"],
							[Rocket, "Aprendizado contínuo"]
						].map(([Icon, text], i) => {
							const C = Icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "mini-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", i + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(C, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: String(text) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							}, String(text));
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "habilidades",
					className: "section soft-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading center reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker",
									children: "02 — STACK"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Tecnologias e ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "habilidades." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ferramentas que uso para transformar ideias em produtos digitais." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "skills-grid",
							children: skillGroups.map(({ title, icon: Icon, items }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "skill-group reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: items.map(([name, level]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "skill-row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "skill-icon",
											children: name.slice(0, 2).toUpperCase()
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: level })
									]
								}, name)) })]
							}, title))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "projetos",
					className: "section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "section-heading split reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker",
									children: "03 — PORTFÓLIO"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Projetos em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "destaque." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alguns projetos que representam minha evolução no desenvolvimento de software." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "projects-grid",
								children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: `project-card reveal ${project.tone}`,
									tabIndex: 0,
									role: "button",
									onClick: () => setActiveProject(project),
									onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && setActiveProject(project),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "project-cover",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "project-number",
												children: project.number
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(project.icon, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mock-lines",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "project-body",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: project.category }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: project.title }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.description }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "tag-row",
												children: project.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag }, tag))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "project-actions",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: (e) => {
														e.stopPropagation();
														setActiveProject(project);
													},
													children: ["Ver projeto ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 16 })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: project.github,
													target: "_blank",
													rel: "noreferrer",
													onClick: (e) => e.stopPropagation(),
													"aria-label": `GitHub do projeto ${project.title}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 18 })
												})]
											})
										]
									})]
								}, project.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "other-projects reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: ["Outros projetos ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Em construção & evolução" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
									"Landing Pages",
									"Aplicações Mobile",
									"API de produtos",
									"Conversor de moedas",
									"Lista de tarefas",
									"Interfaces responsivas"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contato",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 18 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })
									]
								}, item)) })]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "experiencia",
					className: "section soft-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container experience-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker",
									children: "04 — JORNADA"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Experiência &",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "formação." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uma trajetória construída com curiosidade, prática e evolução constante." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "timeline",
							children: timeline.map(([title, text], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "timeline-item reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "timeline-index",
									children: ["0", i + 1]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })] })]
							}, title))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "servicos",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "section-heading center reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker",
									children: "05 — SERVIÇOS"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Como posso ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ajudar." })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "services-grid",
								children: [
									[
										Earth,
										"Landing Pages",
										"Páginas modernas, rápidas e focadas em conversão."
									],
									[
										MonitorSmartphone,
										"Sites Institucionais",
										"Sites profissionais para fortalecer sua presença digital."
									],
									[
										Database,
										"Sistemas Web",
										"Soluções com Front-End, Backend e banco de dados."
									],
									[
										Smartphone,
										"Interfaces Responsivas",
										"Experiências adaptadas para qualquer dispositivo."
									]
								].map(([Icon, title, text]) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "service-card reveal",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: String(title) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: String(text) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: LINKS.whatsapp,
												target: "_blank",
												rel: "noreferrer",
												children: ["Solicitar orçamento ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
											})
										]
									}, String(title));
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "differentials reveal",
								children: [
									"Design moderno",
									"Responsividade",
									"Experiência mobile",
									"Código organizado",
									"Performance",
									"Comunicação clara",
									"Desenvolvimento personalizado",
									"Foco no usuário"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
									" ",
									item
								] }, item))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "stats-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container stats-grid reveal",
						children: [
							["10+", "projetos desenvolvidos"],
							["15+", "tecnologias estudadas"],
							["500+", "horas de prática"],
							["∞", "evolução constante"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] }, label))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "contato",
					className: "section contact-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container contact-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-copy reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "kicker",
									children: "06 — CONTATO"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Vamos criar algo",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "incrível juntos?" })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Estou disponível para oportunidades, projetos, parcerias e novos desafios. Entre em contato para conversarmos." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "contact-links",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: LINKS.whatsapp,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "WhatsApp" }), "Iniciar conversa"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: LINKS.email,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "E-mail" }), "derick.placeholder@email.com"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "social-row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
											href: LINKS.linkedin,
											label: "LinkedIn",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
											href: LINKS.github,
											label: "GitHub",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, {})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLink, {
											href: LINKS.instagram,
											label: "Instagram",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Aperture, {})
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "contact-form reveal",
							onSubmit: submitForm,
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field-pair",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
										"Nome",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "nome",
											placeholder: "Como posso chamar você?",
											"aria-invalid": !!errors.nome
										}),
										errors.nome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: errors.nome })
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
										"E-mail",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "email",
											type: "email",
											placeholder: "seu@email.com",
											"aria-invalid": !!errors.email
										}),
										errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: errors.email })
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
									"Assunto",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										name: "assunto",
										placeholder: "Sobre o que vamos conversar?",
										"aria-invalid": !!errors.assunto
									}),
									errors.assunto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: errors.assunto })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
									"Mensagem",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										name: "mensagem",
										rows: 5,
										placeholder: "Conte um pouco sobre sua ideia ou oportunidade...",
										"aria-invalid": !!errors.mensagem
									}),
									errors.mensagem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: errors.mensagem })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "button primary submit-button",
									disabled: formState === "loading",
									children: [
										formState === "loading" ? "Enviando..." : "Enviar mensagem",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 17 })
									]
								}),
								formState === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "success-message",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " Mensagem validada! Formulário pronto para integrar ao seu serviço de e-mail."]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "form-note",
									children: "Formulário demonstrativo — configure Formspree ou EmailJS antes da publicação final."
								})
							]
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container footer-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#inicio",
						className: "brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DW" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Derick Williams" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Desenvolvedor Full Stack" })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Navegação" }), [
					"Início",
					"Sobre",
					"Projetos",
					"Contato"
				].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}`,
					children: x
				}, x))] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Social" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: LINKS.github,
						children: "GitHub"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: LINKS.linkedin,
						children: "LinkedIn"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: LINKS.instagram,
						children: "Instagram"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "back-top",
					href: "#inicio",
					"aria-label": "Voltar ao topo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container footer-bottom",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Derick Williams. Todos os direitos reservados." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Desenvolvido com dedicação, código e criatividade. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 })] })]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			className: "whatsapp-float",
			href: LINKS.whatsapp,
			target: "_blank",
			rel: "noreferrer",
			"aria-label": "Conversar pelo WhatsApp",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vamos conversar?" })]
		}),
		activeProject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-backdrop",
			onMouseDown: (e) => e.target === e.currentTarget && setActiveProject(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "project-modal",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "modal-title",
				tabIndex: -1,
				ref: dialogRef,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "modal-close",
						onClick: () => setActiveProject(null),
						"aria-label": "Fechar detalhes do projeto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `modal-cover ${activeProject.tone}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(activeProject.icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeProject.number })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: activeProject.category }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "modal-title",
								children: activeProject.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "modal-lead",
								children: activeProject.long
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-details",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "O desafio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: activeProject.challenge })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A solução" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: activeProject.solution })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Principais aprendizados" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: activeProject.learning })] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "tag-row",
								children: activeProject.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag }, tag))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button primary",
									href: activeProject.github,
									target: "_blank",
									rel: "noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 17 }), " Ver no GitHub"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button ghost",
									href: activeProject.demo,
									target: "_blank",
									rel: "noreferrer",
									children: ["Ver demonstração ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 17 })]
								})]
							})
						]
					})
				]
			})
		})
	] });
}
//#endregion
export { Home as default };
