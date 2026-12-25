// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, n = {
	cleanup: Symbol("cleanup"),
	currentView: Symbol("currentView"),
	cursorTagStart: Symbol("cursorTagStart"),
	computedKeys: Symbol("computedKeys"),
	destroy: Symbol("destroy"),
	rendererEventListeners: Symbol("rendererEventListeners"),
	getChildren: Symbol("getChildren"),
	holder: Symbol("holder"),
	id: Symbol("id"),
	identifier: Symbol("identifier"),
	index: Symbol("index"),
	init: Symbol("init"),
	inputEvents: Symbol("inputEvents"),
	internalEvent: Symbol("internalEvent"),
	intervals: Symbol("intervals"),
	debounces: Symbol("debounces"),
	isProxy: Symbol("isProxy"),
	launched: Symbol("launched"),
	level: Symbol("level"),
	lifecycle: Symbol("lifecycle"),
	methodKeys: Symbol("methodKeys"),
	originalState: Symbol("originalState"),
	parent: Symbol("parent"),
	propKeys: Symbol("propKeys"),
	raw: Symbol("raw"),
	ready: Symbol("ready"),
	renderer: Symbol("renderer"),
	rootParent: Symbol("rootParent"),
	routes: Symbol("routes"),
	routerHooks: Symbol("routerHooks"),
	settings: Symbol("settings"),
	state: Symbol("state"),
	stateKeys: Symbol("stateKeys"),
	textnode: Symbol("textnode"),
	timeouts: Symbol("timeouts"),
	type: Symbol("type"),
	watchers: Symbol("watchers"),
	watchKeys: Symbol("watchKeys"),
	wrapper: Symbol("wrapper"),
	children: Symbol.for("children"),
	components: Symbol.for("components"),
	config: Symbol.for("config"),
	isSlot: Symbol.for("isSlot"),
	isSprite: Symbol.for("isSprite"),
	props: Symbol.for("props"),
	slots: Symbol.for("slots"),
	componentType: Symbol.for("componentType"),
	isComponent: Symbol.for("isComponent"),
	effects: Symbol.for("effects"),
	removeEffects: Symbol.for("removeEffects"),
	tagContent: Symbol.for("tagContent"),
	invalidateSelectCache: Symbol.for("invalidateSelectCache")
}, r = {
	[n.settings]: {},
	onRuntimeSettingChange: null,
	get(e, t = null) {
		return e in this[n.settings] ? this[n.settings][e] : t;
	},
	set(e, t) {
		typeof e == "object" ? Object.keys(e).forEach((t) => {
			this.set(t, e[t]);
		}) : (this[n.settings][e] = t, typeof this.onRuntimeSettingChange == "function" && this.onRuntimeSettingChange(e, t));
	}
}, i = () => {}, a = (e) => String(e).padStart(2, "0"), o = () => {
	let e = /* @__PURE__ */ new Date();
	return a(e.getHours()) + ":" + a(e.getMinutes()) + ":" + a(e.getSeconds());
}, s = (e) => {
	let t = r.get("debugLevel"), n = {};
	return Object.defineProperty(n, "info", { get() {
		return (t >= 1 || Array.isArray(t) && t.indexOf("info") > -1) && console.info.bind(console, `%c ⚡️ ${e} %c ${o()}`, "background-color: #0284c7; color: white; padding: 3px 6px 3px 1px; border-radius: 3px", "color: ##94a3b8;") || i;
	} }), Object.defineProperty(n, "warn", { get() {
		return (t >= 1 || Array.isArray(t) && t.indexOf("warn") > -1) && console.warn.bind(console, `%c ⚡️ ${e} %c ${o()}`, "background-color: #fbbf24; color: white; padding: 3px 6px 3px 1px; border-radius: 3px", "color: ##94a3b8;") || i;
	} }), Object.defineProperty(n, "error", { get() {
		return (t >= 1 || Array.isArray(t) && t.indexOf("error") > -1) && console.error.bind(console, `%c ⚡️ ${e} %c ${o()}`, "background-color: #dc2626; color: white; padding: 3px 6px 3px 1px; border-radius: 3px", "color: ##94a3b8;") || i;
	} }), Object.defineProperty(n, "debug", { get() {
		return (t >= 2 || Array.isArray(t) && t.indexOf("debug") > -1) && console.debug.bind(console, `%c ⚡️ ${e} %c (${(/* @__PURE__ */ new Date()).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		})})`, "background-color: #e2e8f0; color: #334155; padding: 3px 6px 3px 1px; border-radius: 3px", "color: ##94a3b8;") || i;
	} }), n;
}, c, l = () => {
	c = s("Blits");
}, u = {
	aliceblue: "0xf0f8ffff",
	antiquewhite: "0xfaebd7ff",
	aqua: "0xffffff00",
	aquamarine: "0x7fffd4ff",
	azure: "0xf0ffffff",
	beige: "0xf5f5dcff",
	bisque: "0xffe4c4ff",
	black: "0x000000ff",
	blanchedalmond: "0xffebcdff",
	blue: "0x0000ffff",
	blueviolet: "0x8a2be2ff",
	brown: "0xa52a2aff",
	burlywood: "0xdeb887ff",
	cadetblue: "0x5f9ea0ff",
	chartreuse: "0x7fff00ff",
	chocolate: "0xd2691eff",
	coral: "0xff7f50ff",
	cornflowerblue: "0x6495edff",
	cornsilk: "0xfff8dcff",
	crimson: "0xdc143cff",
	cyan: "0x00ffffff",
	darkblue: "0x00008bff",
	darkcyan: "0x008b8bff",
	darkgoldenrod: "0xb8860bff",
	darkgray: "0xa9a9a9ff",
	darkgreen: "0x006400ff",
	darkgrey: "0xa9a9a9ff",
	darkkhaki: "0xbdb76bff",
	darkmagenta: "0x8b008bff",
	darkolivegreen: "0x556b2fff",
	darkorange: "0xff8c00ff",
	darkorchid: "0x9932ccff",
	darkred: "0x8b0000ff",
	darksalmon: "0xe9967aff",
	darkseagreen: "0x8fbc8fff",
	darkslateblue: "0x483d8bff",
	darkslategray: "0x2f4f4fff",
	darkslategrey: "0x2f4f4fff",
	darkturquoise: "0x00ced1ff",
	darkviolet: "0x9400d3ff",
	deeppink: "0xff1493ff",
	deepskyblue: "0x00bfffff",
	dimgray: "0x696969ff",
	dimgrey: "0x696969ff",
	dodgerblue: "0x1e90ffff",
	firebrick: "0xb22222ff",
	floralwhite: "0xfffaf0ff",
	forestgreen: "0x228b22ff",
	fuchsia: "0xff00ffff",
	gainsboro: "0xdcdcdcff",
	ghostwhite: "0xf8f8ffff",
	gold: "0xffd700ff",
	goldenrod: "0xdaa520ff",
	gray: "0x808080ff",
	green: "0x008000ff",
	greenyellow: "0xadff2fff",
	grey: "0x808080ff",
	honeydew: "0xf0fff0ff",
	hotpink: "0xff69b4ff",
	indianred: "0xcd5c5cff",
	indigo: "0x4b0082ff",
	ivory: "0xfffff0ff",
	khaki: "0xf0e68cff",
	lavender: "0xe6e6faff",
	lavenderblush: "0xfff0f5ff",
	lawngreen: "0x7cfc00ff",
	lemonchiffon: "0xfffacdff",
	lightblue: "0xadd8e6ff",
	lightcoral: "0xf08080ff",
	lightcyan: "0xe0ffffff",
	lightgoldenrodyellow: "0xfafad2ff",
	lightgray: "0xd3d3d3ff",
	lightgreen: "0x90ee90ff",
	lightgrey: "0xd3d3d3ff",
	lightpink: "0xffb6c1ff",
	lightsalmon: "0xffa07aff",
	lightseagreen: "0x20b2aaff",
	lightskyblue: "0x87cefaff",
	lightslategray: "0x778899ff",
	lightslategrey: "0x778899ff",
	lightsteelblue: "0xb0c4deff",
	lightyellow: "0xffffe0ff",
	lime: "0x00ff00ff",
	limegreen: "0x32cd32ff",
	linen: "0xfaf0e6ff",
	magenta: "0xff00ffff",
	maroon: "0x800000ff",
	mediumaquamarine: "0x66cdaaff",
	mediumblue: "0x0000cdff",
	mediumorchid: "0xba55d3ff",
	mediumpurple: "0x9370dbff",
	mediumseagreen: "0x3cb371ff",
	mediumslateblue: "0x7b68eeff",
	mediumspringgreen: "0x00fa9aff",
	mediumturquoise: "0x48d1ccff",
	mediumvioletred: "0xc71585ff",
	midnightblue: "0x191970ff",
	mintcream: "0xf5fffaff",
	mistyrose: "0xffe4e1ff",
	moccasin: "0xffe4b5ff",
	navajowhite: "0xffdeadff",
	navy: "0x000080ff",
	oldlace: "0xfdf5e6ff",
	olive: "0x808000ff",
	olivedrab: "0x6b8e23ff",
	orange: "0xffa500ff",
	orangered: "0xff4500ff",
	orchid: "0xda70d6ff",
	palegoldenrod: "0xeee8aaff",
	palegreen: "0x98fb98ff",
	paleturquoise: "0xafeeeeff",
	palevioletred: "0xdb7093ff",
	papayawhip: "0xffefd5ff",
	peachpuff: "0xffdab9ff",
	peru: "0xcd853fff",
	pink: "0xffc0cbff",
	plum: "0xdda0ddff",
	powderblue: "0xb0e0e6ff",
	purple: "0x800080ff",
	rebeccapurple: "0x663399ff",
	red: "0xff0000ff",
	rosybrown: "0xbc8f8fff",
	royalblue: "0x4169e1ff",
	saddlebrown: "0x8b4513ff",
	salmon: "0xfa8072ff",
	sandybrown: "0xf4a460ff",
	seagreen: "0x2e8b57ff",
	seashell: "0xfff5eeff",
	sienna: "0xa0522dff",
	silver: "0xc0c0c0ff",
	skyblue: "0x87ceebff",
	slateblue: "0x6a5acdff",
	slategray: "0x708090ff",
	slategrey: "0x708090ff",
	snow: "0xfffafaff",
	springgreen: "0x00ff7fff",
	steelblue: "0x4682b4ff",
	tan: "0xd2b48cff",
	teal: "0x008080ff",
	thistle: "0xd8bfd8ff",
	tomato: "0xff6347ff",
	transparent: "0x00000000",
	turquoise: "0x40e0d0ff",
	violet: "0xee82eeff",
	wheat: "0xf5deb3ff",
	white: "0xffffffff",
	whitesmoke: "0xf5f5f5ff",
	yellow: "0xffff00ff",
	yellowgreen: "0x9acd32ff"
}, d = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i, f = /^(rgba?)\((\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\s*),(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\s*),(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\s*)(,(\s*(-?\d+(?:\.\d+)?)\s*))?\)$/, p = /^(hsla?)\((\s*(360|3[0-5][0-9]|[12]?[0-9]{1,2})\s*),(\s*(100|[1-9]?[0-9])\s*)%,(\s*(100|[1-9]?[0-9])\s*)%(,(\s*(1|0(?:\.\d+)?)\s*))?\)$/, m = {}, h = (e) => {
	if (m[e] !== void 0) return m[e];
	let t = parseInt(e).toString(16).padStart(2, "0");
	return m[e] = t, t;
}, g = { normalize: (e = "", t = "0xffffffff") => {
	if (e = e.toString(), e.startsWith("0x") && e.length === 10) return e;
	if (u[e] !== void 0) return u[e];
	if (d.test(e)) {
		e = e.replace("#", "").toLowerCase(), e.length === 3 && (e = e.split("").map((e) => e + e).join(""));
		let t = "0x" + e.padEnd(8, "f");
		return u[e] = t, t;
	}
	let n = f.exec(e);
	if (n) {
		let t = h(n[3]), r = h(n[5]), i = h(n[7]), a = "ff";
		n[10] && n[1] === "rgba" && (a = h(Math.min(Math.max(Math.round(parseFloat(n[10]) * 255), 0), 255)));
		let o = "0x" + t + r + i + a;
		return u[e] = o, o;
	}
	return p.test(e) ? (console.warn("HSL(A) color format is not supported yet"), "0xffffffff") : t;
} }, _ = (e = "", t, r, i = null) => {
	let a = 0, o = 0, s = [], c = null, l = 0, u = /^<\/?([a-zA-Z0-9_\-.]+)\s*/, d = /^\s*(\/?>)\s*/, f = /^([A-Za-z0-9:.\-_@$]+)=\s*(["'])/, p = /^<>\s*/, m = /^\s*(<\/>)\s*/, h = () => {
		e = v(e);
		try {
			return _(b), D(s);
		} catch (e) {
			throw (e.name == "TemplateParseError" || e.name == "TemplateStructureError") && (e.message = `${e.message}\n${e.context}`), e;
		}
	}, _ = (t) => {
		a >= e.length || t();
	}, v = (e) => e.replace(/<!--.*?-->/gms, "").replace(/\r?\n\s*\r\n/gm, " ").replace(/\r?\n\s*(\S)/gm, " $1").replace(/\r?\n/g, "").trim(), y = (t) => {
		let n = e.slice(a).match(t);
		return n && (o = a, a += n[0].length), n;
	}, b = () => {
		y(p) ? (s.push({
			[Symbol.for("componentType")]: null,
			[n.type]: "opening",
			[n.level]: l,
			[n.cursorTagStart]: o
		}), l++, _(b)) : _(x);
	}, x = () => {
		y(m) ? (l--, s.push({
			[Symbol.for("componentType")]: null,
			[n.type]: "closing",
			[n.level]: l
		}), _(b)) : _(S);
	}, S = () => {
		let e = y(u);
		if (e) c = {
			[Symbol.for("componentType")]: e[1],
			[n.level]: l,
			[n.cursorTagStart]: o
		}, e[0].startsWith("</") ? (l--, c[n.type] = "closing", c[n.level] = l) : (c[n.type] = "opening", l++), _(C);
		else throw O("InvalidTag");
	}, C = () => {
		let t = y(d);
		if (t) {
			if (t[1] === "/>") {
				if (c[n.type] === "closing") throw O("InvalidClosingTag");
				c[n.type] = "self-closing", l--;
			}
			if (c[n.type] === "opening") {
				let t = e.slice(a, e.indexOf("<", a));
				t && (c[Symbol.for("tagContent")] = t, a += t.length);
			}
			s.push(c), _(b);
		} else _(w);
	}, w = () => {
		let e = y(f);
		if (e) {
			if (c[n.type] === "closing") throw O("AttributesInClosingTag");
			let t = e[2], r = RegExp(`^(.*?)${t}\\s*`), i = y(r);
			if (i) {
				let t = T(e[1], i[1]);
				c[t.name] = t.value, _(C);
			} else throw O("MissingOrInvalidAttributeValue");
		} else throw O("InvalidAttribute");
	}, T = (e, t) => {
		if (e.includes(".")) {
			let [n, r] = e.split(".");
			return {
				name: n,
				value: `{${r}: ${t}}`
			};
		}
		return [
			"color",
			":color",
			":border",
			"border",
			"shadow",
			":shadow",
			"shader",
			":shader"
		].includes(e) ? E(e, t) : {
			name: e,
			value: t
		};
	}, E = (e, t) => {
		let n = t, r = g.normalize(n, null);
		if (r === null) {
			let e = /'([^']+)'/g, i, a = 0, o = "";
			for (; (i = e.exec(t)) !== null;) {
				let e = i[1], n = i.index, s = i[0].length;
				o += t.slice(a, n), r = g.normalize(e, null), o += r === null ? t.slice(n, n + s) : `'${r}'`, a = n + s;
			}
			o += t.slice(a), n = o;
		} else n = r;
		return {
			name: e,
			value: n
		};
	}, D = (e) => {
		let t = [], r = !1, i = { children: [] }, a = i;
		for (let i = 0; i < e.length; i++) {
			let o = e[i];
			if (o[n.level] === 0 && o[n.type] !== "closing") {
				if (r) throw k("MultipleTopLevelTags", o);
				if (o[":for"] !== void 0) throw k("ForAttributeOnRootElement", o);
				r = !0;
			}
			if (o[n.type] === "opening") t.push({
				[n.level]: o[n.level],
				[n.type]: o[n.type],
				[n.cursorTagStart]: o[n.cursorTagStart],
				[Symbol.for("componentType")]: o[Symbol.for("componentType")],
				parent: a
			});
			else if (o[n.type] === "closing") {
				let e = t.length === 0, r = !1, i = !1;
				if (e || (r = t[t.length - 1][n.level] !== o[n.level], i = t[t.length - 1][Symbol.for("componentType")] !== o[Symbol.for("componentType")]), e || r || i) throw k("MismatchedClosingTag", o);
				a = t.pop().parent;
			}
			let s = { ...o };
			delete s[n.type], delete s[n.level], delete s[n.cursorTagStart], o[n.type] === "opening" ? (i + 1 < e.length && e[i + 1][n.type] !== "closing" && (s.children = []), a.children.push(s), a = s) : o[n.type] === "self-closing" && a.children.push(s);
		}
		if (t.length > 0) throw k("UnclosedTags", t);
		return i;
	}, O = (t) => {
		let n = j();
		t = `${t} in ${n}`;
		let r = Error(t);
		r.name = "TemplateParseError";
		let i = Math.max(0, o - 10), s = Math.min(e.length, a + 50), c = e.slice(i, s), l = a - i;
		return r.context = A(l, c), r;
	}, k = (t, r) => {
		let i = j();
		t = `${t} in ${i}`;
		let a = Error(t);
		a.name = "TemplateStructureError", a.context = Array.isArray(r) ? r.map((e) => o(e)).join("\n") : o(r);
		function o(t) {
			let r = Math.max(0, t[n.cursorTagStart] - 10), i = e.slice(r, r + 50);
			return A(10, i);
		}
		return a;
	}, A = (e, t) => `\n${t}\n${" ".repeat(e) + "^"}\n`, j = () => {
		if (r) {
			let e = t || "", n = r;
			for (; n;) e = `${n[Symbol.for("componentType")]}/${e}`, n = n.parent;
			return e;
		}
		return i || "Blits.Application";
	};
	return h();
};
function v(e, t, n) {
	let r = e >>> 24, i = e >>> 16 & 255, a = e >>> 8 & 255, o = e & 255, s = t >>> 24, c = t >>> 16 & 255, l = t >>> 8 & 255, u = t & 255, d = Math.round(s * n + r * (1 - n)), f = Math.round(c * n + i * (1 - n)), p = Math.round(l * n + a * (1 - n)), m = Math.round(u * n + o * (1 - n));
	return (d << 24 | f << 16 | p << 8 | m) >>> 0;
}
function y(e, t) {
	let n = e >>> 24, r = e >>> 16 & 255, i = e >>> 8 & 255, a = Math.trunc((e & 255) * t);
	return (n << 24 | r << 16 | i << 8 | a) >>> 0;
}
var b = !0;
function x(e) {
	b = e === "webgl";
}
function S(e, t, n = !1) {
	let r = (e & 255) / 255 * t, i = b ? r : 1, a = Math.trunc((e >>> 24) * i), o = Math.trunc((e >>> 16 & 255) * i), s = Math.trunc((e >>> 8 & 255) * i), c = Math.trunc(r * 255);
	return n ? (c << 24 | s << 16 | o << 8 | a) >>> 0 : (a << 24 | o << 16 | s << 8 | c) >>> 0;
}
var C = 1;
function w() {
	return C++;
}
function T(e) {
	if (typeof e != "object") return e;
	if (Array.isArray(e)) return e.map((e) => T(e));
	let t = {};
	for (let n in e) t[n] = T(e[n]);
	return t;
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/typeof.js
function E(e) {
	"@babel/helpers - typeof";
	return E = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, E(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPrimitive.js
function D(e, t) {
	if (E(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (E(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPropertyKey.js
function O(e) {
	var t = D(e, "string");
	return E(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/defineProperty.js
function k(e, t, n) {
	return (t = O(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/@lightningjs/renderer/dist/src/core/renderers/webgl/internal/BufferCollection.js
var A = class {
	constructor(e) {
		k(this, "config", void 0), k(this, "attributes", {}), k(this, "layoutVersion", 0), this.config = e;
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			for (let e in n.attributes) this.attributes[e] === void 0 && (this.attributes[e] = {
				buffer: n.buffer,
				info: n.attributes[e]
			});
		}
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	getBuffer(e) {
		let t = this.attributes[e];
		return t === void 0 ? void 0 : t.buffer;
	}
	getAttributeInfo(e) {
		let t = this.attributes[e];
		return t === void 0 ? void 0 : t.info;
	}
	get version() {
		return this.layoutVersion;
	}
	invalidateLayout() {
		this.layoutVersion++;
	}
};
function j(e, t) {
	if (t !== void 0) try {
		t(e);
	} catch {}
}
// node_modules/@lightningjs/renderer/dist/src/common/EventEmitter.js
var M = class {
	constructor() {
		k(this, "eventListeners", null);
	}
	on(e, t) {
		let n = this.eventListeners;
		n === null && (n = {}, this.eventListeners = n);
		let r = n[e];
		r === void 0 && (r = [], n[e] = r), r.push(t);
	}
	off(e, t) {
		let n = this.eventListeners;
		if (n === null) return;
		let r = n[e];
		if (r === void 0) return;
		if (t === void 0) {
			n[e] = void 0;
			return;
		}
		let i = r.indexOf(t);
		i >= 0 && r.splice(i, 1);
	}
	once(e, t) {
		let n = (r, i) => {
			this.off(e, n), t(r, i);
		};
		this.on(e, n);
	}
	emit(e, t) {
		let n = this.eventListeners;
		if (n === null) return;
		let r = n[e];
		if (r !== void 0 && r.length !== 0) for (let e = r.length - 1; e >= 0; e--) r[e](this, t);
	}
	emitSafe(e, t, n) {
		let r = this.eventListeners;
		if (r === null) return;
		let i = r[e];
		if (i !== void 0 && i.length !== 0) for (let e = i.length - 1; e >= 0; e--) {
			let r = i[e];
			try {
				r(this, t);
			} catch (e) {
				j(e, n);
			}
		}
	}
	hasListeners(e) {
		let t = this.eventListeners;
		if (t === null) return !1;
		if (e !== void 0) {
			let n = t[e];
			return n !== void 0 && n.length > 0;
		}
		for (let e in t) {
			let n = t[e];
			if (n !== void 0 && n.length > 0) return !0;
		}
		return !1;
	}
	removeAllListeners() {
		this.eventListeners = null;
	}
	clearListeners(e) {
		let t = this.eventListeners;
		if (t !== null) for (let n = 0; n < e.length; n++) {
			let r = t[e[n]];
			r !== void 0 && r.length > 0 && (r.length = 0);
		}
	}
};
// node_modules/@lightningjs/renderer/dist/src/core/textures/Texture.js
function N(e) {
	return e.data === void 0;
}
var P;
(function(e) {
	e[e.generic = 0] = "generic", e[e.color = 1] = "color", e[e.image = 2] = "image", e[e.noise = 3] = "noise", e[e.renderToTexture = 4] = "renderToTexture", e[e.subTexture = 5] = "subTexture";
})(P ||= {});
var F = class e extends M {
	notifyContextLost() {
		this.txManager.notifyContextLost();
	}
	constructor(e) {
		super(), k(this, "txManager", void 0), k(this, "_dimensions", null), k(this, "_error", null), k(this, "state", "initial"), k(this, "renderableOwners", /* @__PURE__ */ new Set()), k(this, "renderable", !1), k(this, "type", P.generic), k(this, "preventCleanup", !1), k(this, "ctxTexture", void 0), k(this, "loadGeneration", 0), k(this, "textureData", null), k(this, "memUsed", 0), k(this, "cacheKey", null), k(this, "retryCount", 0), k(this, "maxRetryCount", void 0), k(this, "createdAt", Date.now()), k(this, "gracePeriodExpired", !1), k(this, "freeTextureDataTask", () => {
			this.textureData = null;
		}), k(this, "releaseTask", () => {
			this.release();
		}), this.txManager = e, this.maxRetryCount = e.maxRetryCount;
	}
	get dimensions() {
		return this._dimensions;
	}
	get error() {
		return this._error;
	}
	isWithinStartupGracePeriod() {
		return this.gracePeriodExpired === !0 ? !1 : Date.now() - this.createdAt >= e.STARTUP_GRACE_PERIOD ? (this.gracePeriodExpired = !0, !1) : !0;
	}
	canBeCleanedUp() {
		return !(this.preventCleanup || this.isWithinStartupGracePeriod() || this.state === "loading" || this.renderable === !0 || this.renderableOwners.size > 0);
	}
	setRenderableOwner(e, t) {
		let n = this.renderableOwners;
		if (t === !0) {
			if (n.has(e) === !0) return;
			n.add(e), n.size === 1 && (this.renderable = !0, this.onChangeIsRenderable?.(!0), this.load());
		} else {
			if (n.has(e) === !1) return;
			n.delete(e), n.size === 0 && (this.renderable = !1, this.onChangeIsRenderable?.(!1));
		}
	}
	load() {
		this.retryCount > this.maxRetryCount || this.txManager.loadTexture(this);
	}
	cancel() {
		this.state !== "loading" || this.renderableOwners.size > 1 || (this.loadGeneration++, this.txManager.forgetLoad(this), this.textureData = null, this.setState("initial"));
	}
	loadCtxTexture() {
		return this.ctxTexture === void 0 && (this.ctxTexture = this.txManager.renderer.createCtxTexture(this), this.txManager.trackContextTexture(this)), this.ctxTexture;
	}
	free() {
		this.ctxTexture?.free(), this.ctxTexture = void 0, this.txManager.untrackContextTexture(this);
	}
	release() {
		this.ctxTexture?.release(), this.ctxTexture = void 0, this.txManager.untrackContextTexture(this), this.freeTextureData();
	}
	invalidateContext() {
		this.loadGeneration++, this.ctxTexture !== void 0 && "invalidateContext" in this.ctxTexture && this.ctxTexture.invalidateContext(), this.ctxTexture = void 0, this.state !== "failed" && (this.state = "freed"), this.textureData = null, this.memUsed = 0;
	}
	destroy() {
		this.ctxTexture !== void 0 && this.free(), this.txManager.untrackContextTexture(this), this.freeTextureData();
	}
	freeTextureData() {
		let e = this.loadGeneration;
		queueMicrotask(() => {
			e === this.loadGeneration && this.freeTextureDataTask();
		});
	}
	setState(e, t) {
		if (this.state === e) return;
		let n = null;
		if (e === "loaded") t !== void 0 && "w" in t && "h" in t && (this._dimensions = t), n = this._dimensions;
		else if (e === "failed") {
			this._error = t, n = this._error, this.retryCount += 1;
			let e = this.loadGeneration;
			queueMicrotask(() => {
				e === this.loadGeneration && this.releaseTask();
			});
		} else e === "loading" ? (this._error = null, this._dimensions = null) : this._error = null;
		this.state = e, this.emit(e, n);
	}
	getTextureData() {
		if (this.textureData !== null) return this.textureData;
		let e = this.loadGeneration, t = this.getTextureSource();
		return N(t) === !1 ? (e === this.loadGeneration && (this.textureData = t), t) : t.then((t) => (e === this.loadGeneration && (this.textureData = t), t));
	}
	static makeCacheKey(e) {
		return !1;
	}
	static resolveDefaults(e) {
		return {};
	}
};
k(F, "STARTUP_GRACE_PERIOD", 2e3);
// node_modules/@lightningjs/renderer/dist/src/core/lib/utils.js
var I = (e) => {
	let t = e >>> 24, n = e >>> 16 & 255, r = e >>> 8 & 255, i = e & 255;
	return [
		t / 255,
		n / 255,
		r / 255,
		i / 255
	];
};
function L(e, t, n, r, i) {
	return i ? (i.x1 = e, i.y1 = t, i.x2 = n, i.y2 = r, i) : {
		x1: e,
		y1: t,
		x2: n,
		y2: r
	};
}
function ee(e, t, n) {
	let r = Math.max(e.x, t.x), i = Math.max(e.y, t.y), a = Math.min(e.x + e.w, t.x + t.w) - r, o = Math.min(e.y + e.h, t.y + t.h) - i;
	return a > 0 && o > 0 ? n ? (n.x = r, n.y = i, n.w = a, n.h = o, n) : {
		x: r,
		y: i,
		w: a,
		h: o
	} : n ? (n.x = 0, n.y = 0, n.w = 0, n.h = 0, n) : {
		x: 0,
		y: 0,
		w: 0,
		h: 0
	};
}
function te(e, t) {
	return t ? (t.x = e.x, t.y = e.y, t.w = e.w, t.h = e.h, t) : {
		x: e.x,
		y: e.y,
		w: e.w,
		h: e.h
	};
}
function R(e, t) {
	return e === t ? !0 : e === null || t === null || e.x !== t.x || e.y !== t.y || e.w !== t.w || e.h !== t.h ? !1 : (e.clipRadius ?? 0) === (t.clipRadius ?? 0);
}
function ne(e, t) {
	return e.x1 <= t.x2 && e.y1 <= t.y2 && e.x2 >= t.x1 && e.y2 >= t.y1;
}
function re(e, t) {
	return e.x1 < t.x1 && e.x2 > t.x2 && e.y1 < t.y1 && e.y2 > t.y2;
}
function ie(e, t, n) {
	return !(e < n.x1 || e > n.x2 || t < n.y1 || t > n.y2);
}
function ae(e, t) {
	return L(e.x1 - t[3], e.y1 - t[0], e.x2 + t[1], e.y2 + t[2]);
}
function oe(e, t, n) {
	let r = [
		e[0],
		e[1],
		e[2],
		e[3]
	], i = Math.min(Math.min(Math.min(t / Math.max(t, e[0] + e[1]), t / Math.max(t, e[2] + e[3])), Math.min(n / Math.max(n, e[0] + e[3]), n / Math.max(n, e[1] + e[2]))), 1);
	return r[0] *= i, r[1] *= i, r[2] *= i, r[3] *= i, r;
}
// node_modules/@lightningjs/renderer/dist/src/core/lib/Matrix3d.js
var z = class e {
	constructor() {
		k(this, "ta", void 0), k(this, "tb", void 0), k(this, "tx", void 0), k(this, "tc", void 0), k(this, "td", void 0), k(this, "ty", void 0), k(this, "_floatArr", null), k(this, "mutation", void 0), this.ta = 0, this.tb = 0, this.tx = 0, this.tc = 0, this.td = 0, this.ty = 0, this.mutation = !0;
	}
	static get temp() {
		return se;
	}
	static multiply(t, n, r) {
		let i = t.ta * n.ta + t.tb * n.tc, a = t.ta * n.tb + t.tb * n.td, o = t.ta * n.tx + t.tb * n.ty + t.tx, s = t.tc * n.ta + t.td * n.tc, c = t.tc * n.tb + t.td * n.td, l = t.tc * n.tx + t.td * n.ty + t.ty;
		return r ||= new e(), r.ta = i, r.tb = a, r.tx = o, r.tc = s, r.td = c, r.ty = l, r.mutation = !0, r;
	}
	static identity(t) {
		return t ||= new e(), t.ta = 1, t.tb = 0, t.tx = 0, t.tc = 0, t.td = 1, t.ty = 0, t.mutation = !0, t;
	}
	static translate(t, n, r) {
		return r ||= new e(), r.ta = 1, r.tb = 0, r.tx = t, r.tc = 0, r.td = 1, r.ty = n, r.mutation = !0, r;
	}
	static scale(t, n, r) {
		return r ||= new e(), r.ta = t, r.tb = 0, r.tx = 0, r.tc = 0, r.td = n, r.ty = 0, r.mutation = !0, r;
	}
	static rotate(t, n) {
		if (n ||= new e(), t === 0) return n.ta = 1, n.tb = 0, n.tx = 0, n.tc = 0, n.td = 1, n.ty = 0, n.mutation = !0, n;
		let r = Math.cos(t), i = Math.sin(t);
		return n.ta = r, n.tb = -i, n.tx = 0, n.tc = i, n.td = r, n.ty = 0, n.mutation = !0, n;
	}
	static copy(t, n) {
		return n ||= new e(), n.ta = t.ta, n.tc = t.tc, n.tb = t.tb, n.td = t.td, n.tx = t.tx, n.ty = t.ty, n.mutation = !0, n;
	}
	translate(e, t) {
		return this.tx = this.ta * e + this.tb * t + this.tx, this.ty = this.tc * e + this.td * t + this.ty, this.mutation = !0, this;
	}
	setTranslate(e, t) {
		this.tx = e, this.ty = t, this.mutation = !0;
	}
	translateOrMultiply(e) {
		return e.ta === 1 && e.td === 1 && e.tb === 0 && e.tc === 0 ? this.translate(e.tx, e.ty) : this.multiply(e);
	}
	scale(e, t) {
		return this.ta *= e, this.tb *= t, this.tc *= e, this.td *= t, this.mutation = !0, this;
	}
	rotate(e) {
		if (e === 0 || !(e % Math.PI * 2)) return this;
		let t = Math.cos(e), n = Math.sin(e), r = this.ta * t + this.tb * n, i = this.tb * t - this.ta * n, a = this.tc * t + this.td * n, o = this.td * t - this.tc * n;
		return this.ta = r, this.tb = i, this.tc = a, this.td = o, this.mutation = !0, this;
	}
	multiply(t) {
		return e.multiply(this, t, this);
	}
	getFloatArr() {
		return this._floatArr ||= /* @__PURE__ */ new Float32Array(9), this.mutation &&= (this._floatArr[0] = this.ta, this._floatArr[1] = this.tc, this._floatArr[2] = 0, this._floatArr[3] = this.tb, this._floatArr[4] = this.td, this._floatArr[5] = 0, this._floatArr[6] = this.tx, this._floatArr[7] = this.ty, this._floatArr[8] = 1, !1), this._floatArr;
	}
}, se = new z(), ce = class e {
	constructor(e, t, n, r, i, a, o, s) {
		k(this, "x1", void 0), k(this, "y1", void 0), k(this, "x2", void 0), k(this, "y2", void 0), k(this, "x3", void 0), k(this, "y3", void 0), k(this, "x4", void 0), k(this, "y4", void 0), this.x1 = e, this.y1 = t, this.x2 = n, this.y2 = r, this.x3 = i, this.y3 = a, this.x4 = o, this.y4 = s;
	}
	static translate(t, n, r, i, a, o, s, c, l) {
		return l === void 0 ? new e(t, n, r, i, a, o, s, c) : (l.x1 = t, l.y1 = n, l.x2 = r, l.y2 = i, l.x3 = a, l.y3 = o, l.x4 = s, l.y4 = c, l);
	}
}, le;
(function(e) {
	e[e.Children = 0] = "Children", e[e.Texture = 1] = "Texture";
})(le ||= {});
var B;
(function(e) {
	e[e.None = 0] = "None", e[e.Filtered = 1] = "Filtered", e[e.All = 2] = "All";
})(B ||= {});
var V = (e, t, n) => {
	e.props.w = t, e.props.h = n, e.setUpdateType(G.Local | G.RecalcUniforms);
}, H = (e, t) => {
	let n = [];
	for (; e.length > 0;) {
		let r = e.pop(), i = t.get(r);
		n.push(i);
	}
	return n;
}, ue = 0, U = class {
	constructor(e) {
		k(this, "node", void 0), k(this, "id", ue++), k(this, "mode", le.Children), k(this, "updateType", B.All), k(this, "lastWidth", 0), k(this, "lastHeight", 0), k(this, "lastHasChanged", !1), k(this, "flaggedChildren", []), k(this, "childMap", /* @__PURE__ */ new Map()), k(this, "minX", 1e400), k(this, "minY", 1e400), k(this, "maxX", -1e400), k(this, "maxY", -1e400), k(this, "corners", [
			{
				x: 0,
				y: 0
			},
			{
				x: 0,
				y: 0
			},
			{
				x: 0,
				y: 0
			},
			{
				x: 0,
				y: 0
			}
		]), this.node = e, e.texture !== null && (this.mode = le.Texture);
	}
	attach(e) {
		if (this.childMap.set(e.id, e), e.parentAutosizer = this, e.children.length > 0 && e.autosizer === null) {
			let t = e.children;
			for (let e = 0; e < t.length; e++) this.attach(t[e]);
		}
	}
	detach(e) {
		if (this.childMap.delete(e.id) === !0) {
			if (e.parentAutosizer = null, e.children.length > 0 && e.autosizer === null) {
				let t = e.children;
				for (let e = 0; e < t.length; e++) this.detach(t[e]);
			}
			this.setUpdateType(B.All);
		}
	}
	patch(e) {
		this.childMap.get(e) !== void 0 && (this.flaggedChildren.push(e), this.setUpdateType(B.Filtered));
	}
	setUpdateType(e) {
		this.updateType |= e, this.node.setUpdateType(G.Autosize);
	}
	setMode(e) {
		this.mode = e, this.setUpdateType(B.All);
	}
	update() {
		let e = this.node;
		if (this.mode === le.Texture && e.texture !== null && e.texture.dimensions !== null) {
			let { w: t, h: n } = e.texture.dimensions;
			(t !== e.w || n !== e.h) && V(e, t, n), this.lastWidth = t, this.lastHeight = n, this.updateType = B.None;
			return;
		}
		let t = this.updateType === B.Filtered ? H(this.flaggedChildren, this.childMap) : Array.from(this.childMap.values());
		if (t.length === 0) return;
		let n = this.corners, r = this.minX, i = this.minY, a = this.maxX, o = this.maxY;
		for (let e = 0; e < t.length; e++) {
			let s = t[e];
			if (s.isRenderable === !1 || s.localTransform === void 0) continue;
			let { tx: c, ty: l, ta: u, tb: d, tc: f, td: p } = s.localTransform, m = s.props.w, h = s.props.h, g = c, _ = c + m * u, v = l, y = l + h * p;
			n[0].x = g, n[0].y = v, n[1].x = _, d === 0 && f === 0 ? (n[1].y = v, n[2].x = _, n[2].y = y, n[3].x = g, n[3].y = y) : (n[1].y = c + m * f, n[2].x = c + m * u + h * d, n[2].y = l + m * f + h * p, n[3].x = c + h * d, n[3].y = l + h * p);
			for (let e = 0; e < 4; e++) {
				let t = n[e];
				t.x < r && (r = t.x), t.y < i && (i = t.y), t.x > a && (a = t.x), t.y > o && (o = t.y);
			}
		}
		this.updateType = B.None;
		let s = a > 0 ? a : 0, c = o > 0 ? o : 0;
		V(e, s, c), this.lastWidth = s, this.lastHeight = c;
	}
	destroy() {
		if (this.childMap.size > 0) for (let e of this.childMap.values()) e.parentAutosizer = null;
		this.childMap.clear(), this.flaggedChildren.length = 0;
	}
}, de = (e, t) => {
	let n = [], r = [];
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = a.props.zIndex - t;
		n[o] === void 0 && (n[o] = [], r.push(o)), n[o].push(a);
	}
	for (let e = 1; e < r.length; e++) {
		let t = r[e], n = e - 1;
		for (; n >= 0 && r[n] > t;) r[n + 1] = r[n], n--;
		r[n + 1] = t;
	}
	let i = 0;
	for (let t = 0; t < r.length; t++) {
		let a = n[r[t]];
		for (let t = 0; t < a.length; t++) e[i++] = a[t];
	}
	n.length = 0, r.length = 0;
}, fe = (e, t) => {
	for (let n = 0; n < t.length; n++) if (t[n]._id === e._id) return n;
	return -1;
}, pe = (e, t) => {
	let n = fe(e, t);
	n !== -1 && t.splice(n, 1);
}, W;
(function(e) {
	e[e.Init = 0] = "Init", e[e.OutOfBounds = 2] = "OutOfBounds", e[e.InBounds = 4] = "InBounds", e[e.InViewport = 8] = "InViewport";
})(W ||= {});
var me = Object.freeze({
	x: 0,
	y: 0,
	w: 0,
	h: 0,
	valid: !1,
	clipRadius: 0
}), he = /* @__PURE__ */ new Map();
he.set(W.Init, "init"), he.set(W.OutOfBounds, "outOfBounds"), he.set(W.InBounds, "inBounds"), he.set(W.InViewport, "inViewport");
var G;
(function(e) {
	e[e.Children = 1] = "Children", e[e.Local = 2] = "Local", e[e.Global = 4] = "Global", e[e.Clipping = 8] = "Clipping", e[e.SortZIndexChildren = 16] = "SortZIndexChildren", e[e.PremultipliedColors = 32] = "PremultipliedColors", e[e.WorldAlpha = 64] = "WorldAlpha", e[e.RenderState = 128] = "RenderState", e[e.IsRenderable = 256] = "IsRenderable", e[e.RenderTexture = 512] = "RenderTexture", e[e.ParentRenderTexture = 1024] = "ParentRenderTexture", e[e.RenderBounds = 2048] = "RenderBounds", e[e.RecalcUniforms = 4096] = "RecalcUniforms", e[e.Autosize = 8192] = "Autosize", e[e.Translate = 16384] = "Translate", e[e.None = 0] = "None", e[e.All = 32767] = "All";
})(G ||= {});
var ge = G.Local | G.Translate | G.Global | G.Clipping | G.SortZIndexChildren | G.PremultipliedColors | G.WorldAlpha | G.IsRenderable | G.RenderTexture | G.RecalcUniforms, _e = class extends M {
	constructor(e, t) {
		super(), k(this, "stage", void 0), k(this, "children", []), k(this, "_id", w()), k(this, "props", void 0), k(this, "isCoreNode", !0), k(this, "renderOpBufferIdx", 0), k(this, "numQuads", 0), k(this, "renderOpTextures", []), k(this, "stencilDepth", 0), k(this, "quadBufferIndex", -1), k(this, "isQuadDirty", !1), k(this, "hasShaderUpdater", !1), k(this, "hasShaderTimeFn", !1), k(this, "hasColorProps", !1), k(this, "zIndexMin", 0), k(this, "zIndexMax", 0), k(this, "previousZIndex", -1), k(this, "updateType", G.All), k(this, "childUpdateType", G.None), k(this, "globalTransform", void 0), k(this, "localTransform", void 0), k(this, "sceneGlobalTransform", void 0), k(this, "renderCoords", void 0), k(this, "sceneRenderCoords", void 0), k(this, "renderBound", void 0), k(this, "strictBound", void 0), k(this, "preloadBound", void 0), k(this, "clippingRect", me), k(this, "textureCoords", void 0), k(this, "updateShaderUniforms", !1), k(this, "isRenderable", !1), k(this, "renderState", W.Init), k(this, "isSimple", !0), k(this, "_localIsTranslate", !1), k(this, "_globalIsTranslate", !1), k(this, "_hasContainResize", !1), k(this, "worldAlpha", 1), k(this, "premultipliedColorTl", 0), k(this, "premultipliedColorTr", 0), k(this, "premultipliedColorBl", 0), k(this, "premultipliedColorBr", 0), k(this, "calcZIndex", 0), k(this, "hasRTTupdates", !1), k(this, "parentHasRenderTexture", !1), k(this, "rttParent", null), k(this, "framebufferDimensions", null), k(this, "autosizer", null), k(this, "parentAutosizer", null), k(this, "destroyed", !1), k(this, "loadTextureTask", () => {
			let e = this.props.texture;
			e !== null && (e.state === "loaded" ? this.onTextureLoaded(e, e.dimensions) : e.state === "failed" ? this.onTextureFailed(e, e.error) : e.state === "freed" && this.onTextureFreed(e));
		}), k(this, "onTextureLoaded", (e, t) => {
			this.autosizer !== null && this.autosizer.update(), this.setUpdateType(G.IsRenderable), this.stage.requestRender(), this.parentHasRenderTexture && this.notifyParentRTTOfUpdate(), t.w > 1 && t.h > 1 && (this.pendingTextureLoadedDimensions = t, queueMicrotask(this.emitTextureLoadedTask)), this.stage.calculateTextureCoord === !0 && (this.textureCoords = this.stage.renderer.getTextureCoords(this)), this.props.textureOptions.resizeMode?.type === "contain" && this.setUpdateType(G.Local);
		}), k(this, "onTextureFailed", (e, t) => {
			this.isRenderable = !1, this.updateTextureOwnership(!1), this.setUpdateType(G.IsRenderable), this.parentHasRenderTexture && this.notifyParentRTTOfUpdate(), this.texture !== null && this.texture.retryCount > this.texture.maxRetryCount && (this.pendingTextureFailedError = t, queueMicrotask(this.emitTextureFailedTask));
		}), k(this, "onTextureFreed", () => {
			this.isRenderable = !1, this.updateTextureOwnership(!1), this.setUpdateType(G.IsRenderable), this.parentHasRenderTexture && this.notifyParentRTTOfUpdate(), queueMicrotask(this.emitTextureFreedTask);
		}), k(this, "pendingTextureLoadedDimensions", null), k(this, "emitTextureLoadedTask", () => {
			this.emit("loaded", {
				type: "texture",
				dimensions: this.pendingTextureLoadedDimensions
			});
		}), k(this, "pendingTextureFailedError", null), k(this, "emitTextureFailedTask", () => {
			this.emit("failed", {
				type: "texture",
				error: this.pendingTextureFailedError
			});
		}), k(this, "emitTextureFreedTask", () => {
			this.emit("freed", { type: "texture" });
		}), this.stage = e, this.renderOpTextures = [];
		let n = G.Local | G.RenderBounds | G.RenderState, r = this.props = {};
		r.x = t.x, r.y = t.y, r.w = t.w, r.h = t.h, r.alpha = t.alpha, r.autosize = t.autosize, r.clipping = t.clipping, r.clipRadius = t.clipRadius, r.color = t.color, r.colorTop = t.colorTop, r.colorBottom = t.colorBottom, r.colorLeft = t.colorLeft, r.colorRight = t.colorRight, r.colorTl = t.colorTl, r.colorTr = t.colorTr, r.colorBl = t.colorBl, r.colorBr = t.colorBr, (t.color > 0 || t.colorTop > 0 || t.colorBottom > 0 || t.colorLeft > 0 || t.colorRight > 0 || t.colorTl > 0 || t.colorTr > 0 || t.colorBl > 0 || t.colorBr > 0) && (this.hasColorProps = !0, n |= G.PremultipliedColors), r.scaleX = t.scaleX, r.scaleY = t.scaleY, r.rotation = t.rotation, r.pivotX = t.pivotX, r.pivotY = t.pivotY, r.mountX = t.mountX, r.mountY = t.mountY, r.mount = t.mount, r.pivot = t.pivot, r.zIndex = t.zIndex, r.textureOptions = t.textureOptions, r.data = t.data, r.imageType = t.imageType, r.srcX = t.srcX, r.srcY = t.srcY, r.srcWidth = t.srcWidth, r.srcHeight = t.srcHeight, r.parent = t.parent, r.texture = null, r.shader = null, r.src = null, r.rtt = !1, r.boundsMargin = null, t.zIndex !== 0 && (this.zIndex = t.zIndex), t.parent !== null && t.parent.addChild(this), t.texture !== null && (this.texture = t.texture), t.shader === null || t.shader === this.stage.defShaderNode ? r.shader = this.stage.defShaderNode : this.shader = t.shader, t.src !== null && (this.src = t.src), t.rtt !== !1 && (this.rtt = t.rtt), t.boundsMargin !== null && (this.boundsMargin = t.boundsMargin), t.interactive !== !1 && (this.interactive = t.interactive), r.autosize === !0 && (this.autosizer = new U(this)), this.setUpdateType(n);
		let i = e.defaultTexture;
		i !== null && i.state !== "loaded" && i.once("loaded", () => this.setUpdateType(G.IsRenderable)), this.updateIsSimple();
	}
	loadTexture() {
		let e = this.props.texture;
		if (e === null) return;
		this.textureOptions.preload === !0 && this.stage.txManager.loadTexture(e);
		let t = this.props.textureOptions.preventCleanup;
		t !== void 0 && (e.preventCleanup = t), e.on("loaded", this.onTextureLoaded), e.on("failed", this.onTextureFailed), e.on("freed", this.onTextureFreed), (e.state === "loaded" || e.state === "failed" || e.state === "freed") && queueMicrotask(this.loadTextureTask);
	}
	unloadTexture() {
		if (this.texture === null) return;
		let e = this.texture;
		e.off("loaded", this.onTextureLoaded), e.off("failed", this.onTextureFailed), e.off("freed", this.onTextureFreed), e.setRenderableOwner(this._id, !1);
	}
	setUpdateType(e) {
		this.updateType |= e;
		let t = this.props.parent;
		t != null && (t.updateType & G.Children || t.setUpdateType(G.Children));
	}
	updateIsSimple() {
		let e = this.props;
		this._hasContainResize = e.texture !== null && e.textureOptions.resizeMode?.type === "contain", this.isSimple = e.rotation === 0 && e.scaleX === 1 && e.scaleY === 1 && e.mountX === 0 && e.mountY === 0 && this._hasContainResize === !1;
	}
	updateLocalTransform() {
		let e = this.props, { x: t, y: n } = e;
		if (this.isSimple === !0) {
			if (this._localIsTranslate === !0) {
				this.localTransform.setTranslate(t, n);
				return;
			}
			this.localTransform = z.translate(t, n, this.localTransform), this._localIsTranslate = !0;
			return;
		}
		let { w: r, h: i } = e, a = e.mountX * r, o = e.mountY * i, s = e.rotation, c = e.scaleX, l = e.scaleY;
		if (s !== 0) {
			let u = z.rotate(s, z.temp).scale(c, l), d = e.pivotX * r, f = e.pivotY * i;
			this.localTransform = z.translate(t - a + d, n - o + f, this.localTransform).multiply(u).translate(-d, -f);
		} else if (c !== 1 || l !== 1) {
			let s = e.pivotX * r, u = e.pivotY * i;
			this.localTransform = z.translate(t - a + s, n - o + u, this.localTransform).scale(c, l).translate(-s, -u);
		} else this.localTransform = z.translate(t - a, n - o, this.localTransform);
		let u = e.texture;
		if (this._hasContainResize === !0 && u !== null && u.dimensions !== null) {
			let e = 1, t = 1, n = 0, a = 0, { w: o, h: s } = u.dimensions;
			if (o / s > r / i) {
				let e = r / o * s;
				a = (i - e) / 2, t = e / i;
			} else {
				let t = i / s * o;
				n = (r - t) / 2, e = t / r;
			}
			this.localTransform.translate(n, a).scale(e, t);
		}
		this._localIsTranslate = s === 0 && c === 1 && l === 1 && this._hasContainResize === !1;
	}
	updateLocalTranslation() {
		let e = this.props;
		if (e.rotation !== 0 || e.scaleX !== 1 || e.scaleY !== 1 || this._hasContainResize === !0) {
			this.updateLocalTransform();
			return;
		}
		let t = this.localTransform ??= new z();
		this._localIsTranslate === !1 && (t.ta = 1, t.tb = 0, t.tc = 0, t.td = 1), t.setTranslate(e.x - e.mountX * e.w, e.y - e.mountY * e.h), this._localIsTranslate = !0;
	}
	update(e, t) {
		let n = this.props, r = n.parent, i = this.parentHasRenderTexture, a = n.parent !== null, o = null, s = this.updateType, c = this.childUpdateType, l = !1;
		if (s & G.Autosize && this.autosizer !== null && this.autosizer.update(), this.updateType = 0, this.childUpdateType = 0, s & G.Local ? (this.updateLocalTransform(), s |= G.Global, l = a) : s & G.Translate && (this.updateLocalTranslation(), s |= G.Global, l = a), s & G.RenderTexture && this.rtt === !0 && (this.hasRTTupdates = !0), s & G.Global) {
			let e = this.localTransform, t = this.globalTransform ??= new z(), n = !1;
			if (this.parentHasRenderTexture === !0 && r?.rtt === !0) z.identity(t), this.sceneGlobalTransform = z.copy(r.sceneGlobalTransform || r.globalTransform || z.identity(z.temp), this.sceneGlobalTransform).translateOrMultiply(e), this._globalIsTranslate = this.isSimple;
			else if (this.parentHasRenderTexture === !0 && r?.rtt === !1) this.sceneGlobalTransform = z.copy(r.sceneGlobalTransform || e, this.sceneGlobalTransform).translateOrMultiply(e), z.copy(r.globalTransform || e, t), this._globalIsTranslate = !1;
			else {
				let i = r?.globalTransform;
				this._localIsTranslate === !0 && r !== null && r._globalIsTranslate === !0 && i !== void 0 ? (this._globalIsTranslate === !1 && (t.ta = 1, t.tb = 0, t.tc = 0, t.td = 1), t.setTranslate(i.tx + e.tx, i.ty + e.ty), this._globalIsTranslate = !0, n = !0) : (z.copy(i || e, t), this._globalIsTranslate = this._localIsTranslate === !0 && r !== null && r._globalIsTranslate === !0);
			}
			n === !1 && r !== null && (this._localIsTranslate === !0 ? t.translate(e.tx, e.ty) : t.translateOrMultiply(e)), this.calculateRenderCoords(), this.updateBoundingRect(), s |= G.RenderState, l = a, (s & G.Autosize) === 0 && (s |= G.Children, c |= G.Global), this.clipping === !0 && (s |= G.Clipping | G.RenderBounds, l = a, c |= G.RenderBounds);
		}
		if (s & G.RenderBounds && (this.createRenderBounds(), s |= G.RenderState | G.Children, l = a, c |= G.RenderBounds), s & G.RenderState && (o = this.checkRenderBounds(), s |= G.IsRenderable, l = a, o !== W.OutOfBounds && this.updateRenderState(o)), s & G.WorldAlpha) {
			let e = this.worldAlpha;
			this.worldAlpha = (r?.worldAlpha ?? 1) * this.props.alpha, e === 0 != (this.worldAlpha === 0) && this.stage.requestRenderListUpdate(), s |= G.PremultipliedColors | G.Children | G.IsRenderable, l = a, c |= G.WorldAlpha;
		}
		if (s & G.IsRenderable && this.updateIsRenderable(), s & G.Global && this.isRenderable === !0 && this.parentAutosizer !== null && this.parentAutosizer.patch(this.id), s & G.Clipping && (this.calculateClippingRect(t), s |= G.Children, l = a, c |= G.Clipping | G.RenderBounds), s & G.PremultipliedColors) {
			let e = this.worldAlpha, t = n.colorTl, r = n.colorTr, i = n.colorBl, a = n.colorBr, o = t === r && t === i && t === a, s = S(t, e, !0);
			this.premultipliedColorTl = s, o === !0 ? this.premultipliedColorTr = this.premultipliedColorBl = this.premultipliedColorBr = s : (this.premultipliedColorTr = S(r, e, !0), this.premultipliedColorBl = S(i, e, !0), this.premultipliedColorBr = S(a, e, !0));
		}
		if (this.stage.options.enableDirtyRepaints === !0 && s & (G.Global | G.PremultipliedColors | G.WorldAlpha) && (this.isQuadDirty = !0), this.renderState === W.OutOfBounds) this.updateType = s, this.childUpdateType = c;
		else {
			if (l === !0 && r.setUpdateType(G.Children), s & G.RecalcUniforms && this.hasShaderUpdater === !0 && (this.updateShaderUniforms = !0), this.isRenderable === !0 && this.updateShaderUniforms === !0 && (this.updateShaderUniforms = !1, this.shader.update()), s & G.Children && this.children.length > 0) {
				let t = this.clippingRect;
				this.rtt === !0 && (t = me);
				for (let n = 0, r = this.children.length; n < r; n++) {
					let r = this.children[n];
					c !== 0 && r.setUpdateType(c), r.updateType !== 0 && r.update(e, t);
				}
			}
			i === !0 && (this.hasRTTupdates === !0 || (s & ge) !== 0) && this.notifyParentRTTOfUpdate(), s & G.SortZIndexChildren && this.sortChildren(), o === W.OutOfBounds && (this.updateRenderState(o), this.updateIsRenderable(), this.rtt === !0 && o === W.OutOfBounds && this.notifyChildrenRTTOfUpdate(o));
		}
	}
	findParentRTTNode() {
		let e = this.parent;
		for (; e && !e.rtt;) e = e.parent;
		return e;
	}
	notifyChildrenRTTOfUpdate(e) {
		for (let t of this.children) t.updateRenderState(e), t.updateIsRenderable(), t.notifyChildrenRTTOfUpdate(e);
	}
	notifyParentRTTOfUpdate() {
		if (this.parent === null) return;
		let e = this.rttParent || this.findParentRTTNode();
		e && (e.hasRTTupdates = !0, e.setUpdateType(G.RenderTexture), e.parentHasRenderTexture === !0 && e.notifyParentRTTOfUpdate());
	}
	checkRenderBounds() {
		return ne(this.renderBound, this.strictBound) ? W.InViewport : ne(this.renderBound, this.preloadBound) ? W.InBounds : re(this.renderBound, this.strictBound) ? W.InViewport : this.parent !== null && (this.props.w === 0 || this.props.h === 0) ? this.parent.renderState : W.OutOfBounds;
	}
	updateBoundingRect() {
		let e = this.sceneGlobalTransform || this.globalTransform, t = this.sceneRenderCoords || this.renderCoords;
		if (e.tb === 0 || e.tc === 0) this.renderBound = L(t.x1, t.y1, t.x3, t.y3, this.renderBound);
		else {
			let { x1: e, y1: n, x2: r, y2: i, x3: a, y3: o, x4: s, y4: c } = t;
			this.renderBound = L(Math.min(e, r, a, s), Math.min(n, i, o, c), Math.max(e, r, a, s), Math.max(n, i, o, c), this.renderBound);
		}
	}
	createRenderBounds() {
		if (this.parent !== null && this.parent.strictBound !== void 0) {
			let e = this.parent.strictBound;
			this.strictBound = L(e.x1, e.y1, e.x2, e.y2), this.preloadBound = ae(this.strictBound, this.boundsMargin);
		} else this.strictBound = this.stage.strictBound, this.preloadBound = this.stage.preloadBound;
		if (this.props.clipping === !1 || this.renderBound === void 0 || ne(this.renderBound, this.preloadBound) === !1) return;
		let { x: e, y: t, w: n, h: r } = this.props, { tx: i, ty: a } = this.sceneGlobalTransform || this.globalTransform || {}, o = i ?? e, s = a ?? t;
		this.strictBound = L(o, s, o + n, s + r, this.strictBound), this.preloadBound = ae(this.strictBound, this.boundsMargin);
	}
	updateRenderState(e) {
		if (e === this.renderState) return;
		let t = this.renderState;
		this.renderState = e, this.stage.requestRenderListUpdate();
		let n = he.get(e);
		this.emit(n, {
			previous: t,
			current: e
		});
	}
	checkBasicRenderability() {
		return this.worldAlpha !== 0 && this.isOutOfBounds() === !1;
	}
	updateIsRenderable() {
		let e = !1, t = !1;
		if (this.checkBasicRenderability() === !1) this.updateTextureOwnership(!1), this.setRenderable(!1);
		else {
			if (this.texture !== null) {
				if (this.texture.retryCount > this.texture.maxRetryCount) {
					this.updateTextureOwnership(!1), this.setRenderable(!1);
					return;
				}
				t = !0, e = this.texture.state === "loaded";
			} else (this.props.shader !== null || this.hasColorProps === !0) && this.hasDimensions() === !0 && this.stage.defaultTexture && this.stage.defaultTexture.state === "loaded" && (e = !0);
			this.updateTextureOwnership(t), this.setRenderable(e);
		}
	}
	setRenderable(e) {
		let t = this.isRenderable;
		this.isRenderable = e, t !== e && (this.stage.requestRenderListUpdate(), this.emit("renderable", {
			type: "renderable",
			isRenderable: e
		}));
	}
	updateTextureOwnership(e) {
		this.texture?.setRenderableOwner(this._id, e);
	}
	isOutOfBounds() {
		return this.renderState <= W.OutOfBounds;
	}
	hasDimensions() {
		return this.props.w !== 0 && this.props.h !== 0;
	}
	calculateRenderCoords() {
		let { w: e, h: t } = this.props, n = this.globalTransform, r = n.tx, i = n.ty, a = n.ta, o = n.tb, s = n.tc, c = n.td;
		if (o === 0 && s === 0) {
			let n = r, o = r + e * a, s = i, l = i + t * c;
			this.renderCoords = ce.translate(n, s, o, s, o, l, n, l, this.renderCoords);
		} else this.renderCoords = ce.translate(r, i, r + e * a, i + e * s, r + e * a + t * o, i + e * s + t * c, r + t * o, i + t * c, this.renderCoords);
		if (this.sceneGlobalTransform === void 0) return;
		let { tx: l, ty: u, ta: d, tb: f, tc: p, td: m } = this.sceneGlobalTransform;
		if (f === 0 && p === 0) {
			let n = l, r = l + e * d, i = u, a = u + t * m;
			this.sceneRenderCoords = ce.translate(n, i, r, i, r, a, n, a, this.sceneRenderCoords);
		} else this.sceneRenderCoords = ce.translate(l, u, l + e * d, u + e * p, l + e * d + t * f, u + e * p + t * m, l + t * f, u + t * m, this.sceneRenderCoords);
	}
	calculateClippingRect(e) {
		let { props: t, globalTransform: n } = this, { clipping: r } = t, i = n.tb !== 0 || n.tc !== 0, a = r === !0 && i === !1 || e.valid === !0, o = this.clippingRect;
		if (a === !0) o === me && (o = {
			x: 0,
			y: 0,
			w: 0,
			h: 0,
			valid: !1,
			clipRadius: 0
		}, this.clippingRect = o);
		else {
			this.clippingRect = me;
			return;
		}
		if (r === !0 && i === !1 ? (o.x = n.tx, o.y = n.ty, o.w = this.props.w * n.ta, o.h = this.props.h * n.td, o.clipRadius = t.clipRadius, o.valid = !0) : (o.valid = !1, o.clipRadius = 0), e.valid === !0 && o.valid === !0) {
			let t = o.clipRadius;
			ee(e, o, o), o.clipRadius = t, (o.w <= 0 || o.h <= 0) && (o.clipRadius = 0);
		} else e.valid === !0 && (te(e, o), o.clipRadius = e.clipRadius, o.valid = !0);
	}
	destroy() {
		if (this.destroyed === !0) return;
		this.removeAllListeners(), this.destroyed = !0, this.stage.interactiveNodes.delete(this), this.unloadTexture(), this.isRenderable = !1, this.hasShaderTimeFn === !0 && this.stage.untrackTimedNode(this);
		let { children: e } = this;
		for (let t = e.length - 1; t > -1; t--) e[t].destroy();
		this.parent = null, this.props.texture = null, this.rtt === !0 && this.stage.renderer.removeRTTNode(this), this.stage.requestRender();
	}
	renderQuads(e) {
		if (this.parentHasRenderTexture === !0 && (e.renderToTextureActive === !1 || this.parentRenderTexture !== e.activeRttNode)) return;
		let t = this.props.texture || this.stage.defaultTexture;
		t && t.state === "loaded" && e.addQuad(this);
	}
	get quadBufferCollection() {
		return this.stage.renderer.quadBufferCollection;
	}
	get time() {
		return this.hasShaderTimeFn === !0 ? this.getTimerValue() : 0;
	}
	getTimerValue() {
		return typeof this.shader.time == "function" ? this.shader.time(this.stage) : this.stage.elapsedTime;
	}
	sortChildren() {
		let e = this.children, t = e.length;
		if (t === 0) {
			this.zIndexMin = 0, this.zIndexMax = 0;
			return;
		}
		let n = e[0].props.zIndex, r = n, i = n, a = n, o = !0;
		for (let n = 1; n < t; n++) {
			let t = e[n].props.zIndex;
			t < r ? r = t : t > i && (i = t), a > t && (o = !1), a = t;
		}
		this.zIndexMin = r, this.zIndexMax = i, r !== i && o !== !0 && (de(e, r), this.stage.requestRenderListUpdate());
	}
	removeChild(e, t = null) {
		if (t === null) {
			e.clearSubtreeIsRenderable(), this.props.rtt === !0 && this.parentHasRenderTexture === !0 && e.clearRTTInheritance();
			let t = this.autosizer || this.parentAutosizer;
			t !== null && t.detach(e);
		}
		let n = this.children;
		if (pe(e, n), this.stage.requestRenderListUpdate(), n.length === 0) {
			this.zIndexMin = 0, this.zIndexMax = 0;
			return;
		}
		let r = e.zIndex;
		(r === this.zIndexMin || r === this.zIndexMax) && this.setUpdateType(G.SortZIndexChildren);
	}
	addChild(e, t = null) {
		let n = this.props.rtt === !0 || this.parentHasRenderTexture === !0, r = this.children, i = e.zIndex, a = this.autosizer || this.parentAutosizer, o = a !== null;
		if (e.parentHasRenderTexture = n, t !== null) {
			let r = t.props.rtt === !0 || t.parentHasRenderTexture === !0;
			n === !1 && r === !0 && e.clearRTTInheritance();
			let i = e.autosizer || e.parentAutosizer;
			i !== null && ((a === null || i.id !== a.id) && i.detach(e), o = !1);
		}
		o === !0 && a.attach(e), n === !0 && e.markChildrenWithRTT(), r.push(e), r.length === 1 ? (this.zIndexMin = i, this.zIndexMax = i) : (i < this.zIndexMin && (this.zIndexMin = i), i > this.zIndexMax && (this.zIndexMax = i)), this.zIndexMax !== this.zIndexMin && this.setUpdateType(G.SortZIndexChildren), this.setUpdateType(G.Children), this.stage.requestRenderListUpdate();
	}
	get id() {
		return this._id;
	}
	get data() {
		return this.props.data;
	}
	set data(e) {
		this.props.data = e;
	}
	get x() {
		return this.props.x;
	}
	set x(e) {
		this.props.x !== e && (this.props.x = e, this.setUpdateType(G.Translate));
	}
	get absX() {
		return this.props.x + -this.props.w * this.props.mountX + (this.props.parent?.absX || this.props.parent?.globalTransform?.tx || 0);
	}
	get absY() {
		return this.props.y + -this.props.h * this.props.mountY + (this.props.parent?.absY ?? 0);
	}
	get y() {
		return this.props.y;
	}
	set y(e) {
		this.props.y !== e && (this.props.y = e, this.setUpdateType(G.Translate));
	}
	get w() {
		return this.props.w;
	}
	set w(e) {
		let t = this.props;
		if (t.w !== e) {
			t.w = e;
			let n = G.Local | G.RecalcUniforms;
			t.texture !== null && this.stage.calculateTextureCoord === !0 && (this.textureCoords = this.stage.renderer.getTextureCoords(this)), t.rtt === !0 && (this.framebufferDimensions.w = e, this.texture = this.stage.txManager.createTexture("RenderTexture", this.framebufferDimensions), n |= G.RenderTexture), this.setUpdateType(n);
		}
	}
	get h() {
		return this.props.h;
	}
	set h(e) {
		let t = this.props;
		if (t.h !== e) {
			t.h = e;
			let n = G.Local | G.RecalcUniforms;
			t.texture !== null && this.stage.calculateTextureCoord === !0 && (this.textureCoords = this.stage.renderer.getTextureCoords(this)), t.rtt === !0 && (this.framebufferDimensions.h = e, this.texture = this.stage.txManager.createTexture("RenderTexture", this.framebufferDimensions), n |= G.RenderTexture), this.setUpdateType(n);
		}
	}
	get scale() {
		return this.scaleX;
	}
	set scale(e) {
		this.scaleX = e, this.scaleY = e;
	}
	get scaleX() {
		return this.props.scaleX;
	}
	set scaleX(e) {
		this.props.scaleX !== e && (this.props.scaleX = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get scaleY() {
		return this.props.scaleY;
	}
	set scaleY(e) {
		this.props.scaleY !== e && (this.props.scaleY = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get mount() {
		return this.props.mount;
	}
	set mount(e) {
		(this.props.mountX !== e || this.props.mountY !== e) && (this.props.mountX = e, this.props.mountY = e, this.props.mount = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get mountX() {
		return this.props.mountX;
	}
	set mountX(e) {
		this.props.mountX !== e && (this.props.mountX = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get mountY() {
		return this.props.mountY;
	}
	set mountY(e) {
		this.props.mountY !== e && (this.props.mountY = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get pivot() {
		return this.props.pivot;
	}
	set pivot(e) {
		(this.props.pivotX !== e || this.props.pivotY !== e) && (this.props.pivotX = e, this.props.pivotY = e, this.props.pivot = e, this.setUpdateType(G.Local));
	}
	get pivotX() {
		return this.props.pivotX;
	}
	set pivotX(e) {
		this.props.pivotX !== e && (this.props.pivotX = e, this.setUpdateType(G.Local));
	}
	get pivotY() {
		return this.props.pivotY;
	}
	set pivotY(e) {
		this.props.pivotY !== e && (this.props.pivotY = e, this.setUpdateType(G.Local));
	}
	get rotation() {
		return this.props.rotation;
	}
	set rotation(e) {
		this.props.rotation !== e && (this.props.rotation = e, this.updateIsSimple(), this.setUpdateType(G.Local));
	}
	get alpha() {
		return this.props.alpha;
	}
	set alpha(e) {
		this.props.alpha = e, this.setUpdateType(G.PremultipliedColors | G.WorldAlpha | G.Children | G.IsRenderable), this.childUpdateType |= G.WorldAlpha;
	}
	get autosize() {
		return this.props.autosize;
	}
	set autosize(e) {
		this.props.autosize !== e && (this.props.autosize = e, this.autosizer = e === !0 && this.autosizer === null ? new U(this) : null);
	}
	get boundsMargin() {
		let e = this.props;
		if (e.boundsMargin !== null) return e.boundsMargin;
		let t = this.parent;
		if (t !== null) {
			let e = t.boundsMargin;
			if (e !== void 0) return e;
		}
		return this.stage.boundsMargin;
	}
	set boundsMargin(e) {
		if (e !== this.props.boundsMargin) {
			if (e === null) this.props.boundsMargin = e;
			else {
				let t = Array.isArray(e) ? e : [
					e,
					e,
					e,
					e
				];
				this.props.boundsMargin = t;
			}
			this.setUpdateType(G.RenderBounds);
		}
	}
	get clipping() {
		return this.props.clipping;
	}
	set clipping(e) {
		this.props.clipping = e, this.setUpdateType(G.Clipping | G.RenderBounds | G.Children), this.childUpdateType |= G.Global | G.Clipping, this.stage.requestRenderListUpdate();
	}
	get clipRadius() {
		return this.props.clipRadius;
	}
	set clipRadius(e) {
		this.props.clipRadius !== e && (this.props.clipRadius = e, this.setUpdateType(G.Clipping | G.RenderBounds | G.Children), this.childUpdateType |= G.Global | G.Clipping, this.stage.requestRenderListUpdate());
	}
	get color() {
		return this.props.color;
	}
	set color(e) {
		let t = this.props;
		if (t.color === e) return;
		t.color = e;
		let n = e > 0;
		this.hasColorProps = n, t.colorTop !== e && (this.colorTop = e), t.colorBottom !== e && (this.colorBottom = e), t.colorLeft !== e && (this.colorLeft = e), t.colorRight !== e && (this.colorRight = e), this.setUpdateType(G.PremultipliedColors);
	}
	get colorTop() {
		return this.props.colorTop;
	}
	set colorTop(e) {
		(this.props.colorTl !== e || this.props.colorTr !== e) && (this.colorTl = e, this.colorTr = e), this.props.colorTop = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorBottom() {
		return this.props.colorBottom;
	}
	set colorBottom(e) {
		(this.props.colorBl !== e || this.props.colorBr !== e) && (this.colorBl = e, this.colorBr = e), this.props.colorBottom = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorLeft() {
		return this.props.colorLeft;
	}
	set colorLeft(e) {
		(this.props.colorTl !== e || this.props.colorBl !== e) && (this.colorTl = e, this.colorBl = e), this.props.colorLeft = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorRight() {
		return this.props.colorRight;
	}
	set colorRight(e) {
		(this.props.colorTr !== e || this.props.colorBr !== e) && (this.colorTr = e, this.colorBr = e), this.props.colorRight = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorTl() {
		return this.props.colorTl;
	}
	set colorTl(e) {
		this.props.colorTl = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorTr() {
		return this.props.colorTr;
	}
	set colorTr(e) {
		this.props.colorTr = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorBl() {
		return this.props.colorBl;
	}
	set colorBl(e) {
		this.props.colorBl = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get colorBr() {
		return this.props.colorBr;
	}
	set colorBr(e) {
		this.props.colorBr = e, this.hasColorProps = e > 0, this.setUpdateType(G.PremultipliedColors);
	}
	get zIndex() {
		return this.props.zIndex;
	}
	set zIndex(e) {
		let t = e;
		if ((isNaN(t) || Number.isFinite(t) === !1) && (console.warn(`zIndex was set to an invalid value: ${e}, defaulting to 0`), t = 0), t > 2 ** 53 - 1 ? t = 1e3 : t < -(2 ** 53 - 1) && (t = -1e3), this.props.zIndex === t) return;
		this.previousZIndex = this.props.zIndex, this.props.zIndex = t;
		let n = this.parent;
		if (n !== null) {
			let e = n.zIndexMin, r = n.zIndexMax;
			(e !== r || t < e || t > r) && n.setUpdateType(G.SortZIndexChildren);
		}
	}
	get parent() {
		return this.props.parent;
	}
	set parent(e) {
		let t = this.props.parent;
		t !== e && (this.props.parent = e, t && t.removeChild(this, e), e !== null && e.addChild(this, t), this.setUpdateType(G.Global | G.RenderBounds | G.Clipping | G.WorldAlpha));
	}
	get rtt() {
		return this.props.rtt;
	}
	set rtt(e) {
		this.props.rtt !== e && (this.props.rtt = e, e === !0 ? (this.initRenderTexture(), this.markChildrenWithRTT()) : this.cleanupRenderTexture(), this.setUpdateType(G.RenderTexture), this.parentHasRenderTexture === !0 && this.notifyParentRTTOfUpdate());
	}
	initRenderTexture() {
		this.framebufferDimensions = {
			w: this.props.w,
			h: this.props.h
		}, this.texture = this.stage.txManager.createTexture("RenderTexture", this.framebufferDimensions), this.stage.renderer.renderToTexture(this);
	}
	cleanupRenderTexture() {
		this.unloadTexture(), this.clearRTTInheritance(), this.hasRTTupdates = !1, this.texture = null, this.framebufferDimensions = null;
	}
	markChildrenWithRTT(e = null) {
		let t = e || this;
		for (let e of t.children) e.setUpdateType(G.All), e.parentHasRenderTexture = !0, e.markChildrenWithRTT();
	}
	clearRTTInheritance() {
		if (!this.rtt) for (let e of this.children) e.parentHasRenderTexture = !1, e.rttParent = null, e.setUpdateType(G.All), e.clearRTTInheritance();
	}
	clearSubtreeIsRenderable() {
		this.updateTextureOwnership(!1), this.setRenderable(!1);
		for (let e of this.children) e.clearSubtreeIsRenderable();
	}
	get shader() {
		return this.props.shader;
	}
	set shader(e) {
		this.props.shader !== e && (e === null ? (this.hasShaderUpdater = this.hasShaderTimeFn = !1, this.props.shader = this.stage.defShaderNode, this.setUpdateType(G.IsRenderable)) : (this.hasShaderUpdater = e.update !== void 0, this.hasShaderTimeFn = e.time !== void 0, e.shaderKey !== "default" && e.attachNode(this), this.hasShaderTimeFn === !0 ? this.stage.trackTimedNode(this) : this.stage.untrackTimedNode(this), this.props.shader = e, this.setUpdateType(G.IsRenderable | G.RecalcUniforms)));
	}
	get src() {
		return this.props.src;
	}
	set src(e) {
		this.props.src !== e && (this.props.src = e, this.texture = e ? this.stage.txManager.createTexture("ImageTexture", {
			src: e,
			w: this.props.w,
			h: this.props.h,
			type: this.props.imageType,
			sx: this.props.srcX,
			sy: this.props.srcY,
			sw: this.props.srcWidth,
			sh: this.props.srcHeight
		}) : null);
	}
	set imageType(e) {
		this.props.imageType !== e && (this.props.imageType = e);
	}
	get imageType() {
		return this.props.imageType || null;
	}
	get srcHeight() {
		return this.props.srcHeight;
	}
	set srcHeight(e) {
		this.props.srcHeight = e;
	}
	get srcWidth() {
		return this.props.srcWidth;
	}
	set srcWidth(e) {
		this.props.srcWidth = e;
	}
	get srcX() {
		return this.props.srcX;
	}
	set srcX(e) {
		this.props.srcX = e;
	}
	get srcY() {
		return this.props.srcY;
	}
	set srcY(e) {
		this.props.srcY = e;
	}
	get parentFramebufferDimensions() {
		return this.rttParent === null ? (this.rttParent = this.findParentRTTNode(), this.rttParent ? this.rttParent.framebufferDimensions : null) : this.rttParent.framebufferDimensions;
	}
	get parentRenderTexture() {
		let e = this.parent;
		for (; e;) {
			if (e.rtt) return e;
			e = e.parent;
		}
		return null;
	}
	get texture() {
		return this.props.texture;
	}
	set texture(e) {
		this.props.texture !== e && (this.props.texture && (this.unloadTexture(), this.autosizer !== null && e === null && this.autosizer.setMode(le.Children)), this.textureCoords = void 0, this.props.texture = e, e !== null && (this.autosizer !== null && this.autosizer.setMode(le.Texture), e.setRenderableOwner(this._id, this.isRenderable), this.loadTexture()), this.setUpdateType(G.IsRenderable), this.stage.options.enableDirtyRepaints === !0 && (this.isQuadDirty = !0), this.updateIsSimple());
	}
	set textureOptions(e) {
		this.props.textureOptions = e, this.stage.calculateTextureCoord === !0 && (this.textureCoords = this.stage.renderer.getTextureCoords(this)), this.updateIsSimple();
	}
	get textureOptions() {
		return this.props.textureOptions;
	}
	set interactive(e) {
		this.props.interactive = e, e === !0 ? this.stage.interactiveNodes.add(this) : this.stage.interactiveNodes.delete(this);
	}
	get interactive() {
		return this.props.interactive;
	}
	setRTTUpdates(e) {
		this.hasRTTupdates = !0, this.parent?.setRTTUpdates(e);
	}
	animate(e, t) {
		return this.stage.animationManager.createAnimation(this, e, t);
	}
	flush() {}
	addTexture(e) {
		let t = this.renderOpTextures, n = t.length;
		for (let r = 0; r < n; r++) if (t[r] === e) return r;
		return n >= 1 ? 0xffffffff : (t.push(e), n);
	}
	draw(e) {
		let { glw: t, stage: n } = e, r = n.platform.canvas, i = this.props.shader;
		if (n.shManager.useShader(i.program), i.program.bindRenderOp(this), this.clippingRect.valid === !0) {
			let e = this.parentHasRenderTexture ? 1 : n.pixelRatio, i = Math.round(this.clippingRect.x * e), a = Math.round(this.clippingRect.w * e), o = Math.round(this.clippingRect.h * e), s = Math.round(r.height - o - this.clippingRect.y * e);
			if (this.parentHasRenderTexture) {
				let e = this.parentFramebufferDimensions;
				s = e === null ? 0 : Math.round(e.h - o - this.clippingRect.y);
			}
			t.setScissorTest(!0), t.scissor(i, s, a, o);
		} else t.setScissorTest(!1);
		let a = this.renderOpBufferIdx / 20 * 6 * 2;
		t.drawElements(t.TRIANGLES, 6 * this.numQuads, t.UNSIGNED_SHORT, a);
	}
}, ve = (e, t, n, r) => {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c;
	return function(e) {
		if (e >= 1) return 1;
		if (e <= 0) return 0;
		let t = .5, n, r, u;
		for (let d = 0; d < 20; d++) {
			if (n = t * (t * (t * o + a) + i), u = e - n, u > -1e-8 && u < 1e-8) return t * (t * (t * l + c) + s);
			if (r = t * (3 * o * t + 2 * a) + i, r > -1e-10 && r < 1e-10) break;
			t += u / r;
		}
		let d = 0, f = 1;
		for (let r = 0; r < 20; r++) {
			if (t = .5 * (d + f), n = t * (t * (t * o + a) + i), u = e - n, u > -1e-8 && u < 1e-8) return t * (t * (t * l + c) + s);
			u < 0 ? f = t : d = t;
		}
		return e;
	};
}, ye = {}, be = {
	ease: [
		.25,
		.1,
		.25,
		1
	],
	"ease-in": [
		.42,
		0,
		1,
		1
	],
	"ease-out": [
		0,
		0,
		.58,
		1
	],
	"ease-in-out": [
		.42,
		0,
		.58,
		1
	],
	"ease-in-sine": [
		.12,
		0,
		.39,
		0
	],
	"ease-out-sine": [
		.12,
		0,
		.39,
		0
	],
	"ease-in-out-sine": [
		.37,
		0,
		.63,
		1
	],
	"ease-in-cubic": [
		.32,
		0,
		.67,
		0
	],
	"ease-out-cubic": [
		.33,
		1,
		.68,
		1
	],
	"ease-in-out-cubic": [
		.65,
		0,
		.35,
		1
	],
	"ease-in-circ": [
		.55,
		0,
		1,
		.45
	],
	"ease-out-circ": [
		0,
		.55,
		.45,
		1
	],
	"ease-in-out-circ": [
		.85,
		0,
		.15,
		1
	],
	"ease-in-back": [
		.36,
		0,
		.66,
		-.56
	],
	"ease-out-back": [
		.34,
		1.56,
		.64,
		1
	],
	"ease-in-out-back": [
		.68,
		-.6,
		.32,
		1.6
	]
}, xe = (e) => e, Se = (e) => {
	let t = e.match(/-?\d*\.?\d+/g);
	if (t) {
		let [n, r, i, a] = t, o = ve(parseFloat(n || "0.42"), parseFloat(r || "0"), parseFloat(i || "1"), parseFloat(a || "1"));
		return ye[e] = o, o;
	}
	return console.warn("Unknown cubic-bezier timing: " + e), xe;
}, Ce = (e) => {
	if (e === "linear") return xe;
	if (ye[e] !== void 0) return ye[e];
	if (e === "step-start") return () => 1;
	if (e === "step-end") return (e) => +(e === 1);
	let t = be[e];
	if (t !== void 0) {
		let [n, r, i, a] = t, o = ve(n, r, i, a);
		return ye[e] = o, o;
	}
	return e.startsWith("cubic-bezier") ? Se(e) : (console.warn("Unknown timing function: " + e), xe);
};
function we(e) {
	return (e / 1024 / 1024).toFixed(2);
}
// node_modules/@lightningjs/renderer/dist/src/core/animations/CoreAnimation.js
var Te = 0, Ee = class e extends M {
	constructor() {
		super(), k(this, "id", 0), k(this, "duration", void 0), k(this, "easing", void 0), k(this, "loop", void 0), k(this, "repeat", void 0), k(this, "stopMethod", void 0), k(this, "hasEasing", !1), k(this, "invDuration", 0), k(this, "progress", 0), k(this, "delayFor", 0), k(this, "delay", 0), k(this, "timingFunction", void 0), k(this, "node", void 0), k(this, "activeIndex", -1), k(this, "propsGroup", {
			keys: [],
			starts: [],
			targets: [],
			isColor: [],
			length: 0
		}), k(this, "shaderPropsGroup", {
			keys: [],
			starts: [],
			targets: [],
			isColor: [],
			length: 0
		}), k(this, "propValuesMap", {
			props: null,
			shaderProps: null
		});
	}
	getLoopErrorHandler() {
		return this.node?.stage.platform.settings.handleLoopError;
	}
	applyEasing(e, t, n) {
		try {
			return this.timingFunction(e);
		} catch (e) {
			return j(e, n), t;
		}
	}
	init(e, t, n) {
		this.id = ++Te, this.node = e, this.progress = 0, this.activeIndex = -1, this.propValuesMap.props = null, this.propValuesMap.shaderProps = null, this.propsGroup.length = 0, this.shaderPropsGroup.length = 0;
		for (let n in t) if (n !== "shaderProps") {
			this.propValuesMap.props === null && (this.propValuesMap.props = this.propsGroup);
			let r = this.propsGroup, i = r.length++;
			r.keys[i] = n, r.starts[i] = e[n] || 0, r.targets[i] = t[n], r.isColor[i] = n.indexOf("color") !== -1;
		} else if (e.shader !== null) {
			this.propValuesMap.shaderProps = this.shaderPropsGroup;
			let n = this.shaderPropsGroup;
			for (let r in t.shaderProps) {
				let i = e.shader.props[r];
				Array.isArray(i) === !0 && (i = i[0]);
				let a = n.length++;
				n.keys[a] = r, n.starts[a] = i, n.targets[a] = t.shaderProps[r], n.isColor[a] = r.indexOf("color") !== -1;
			}
		}
		let r = n.easing || "linear", i = n.delay ?? 0, a = n.duration ?? 0;
		this.duration = a, this.invDuration = a > 0 ? 1 / a : 0, this.delay = i, this.easing = r, this.loop = n.loop ?? !1, this.repeat = n.repeat ?? 0, this.stopMethod = n.stopMethod ?? !1, this.timingFunction = typeof r == "string" ? Ce(r) : r, this.hasEasing = r !== "linear", this.delayFor = i;
	}
	release() {
		this.clearListeners(e.EVENTS), this.node = void 0;
	}
	reset() {
		this.progress = 0, this.delayFor = this.delay || 0;
		let e = this.propValuesMap.props, t = this.propValuesMap.shaderProps;
		e !== null && this.restoreValues(this.node, e), t !== null && this.restoreValues(this.node.shader.props, t);
	}
	restoreValues(e, t) {
		let n = t.keys, r = t.starts, i = t.length;
		for (let t = 0; t < i; t++) e[n[t]] = r[t];
	}
	restore() {
		this.reset();
	}
	reverseValues(e) {
		let t = e.starts, n = e.targets, r = e.length;
		for (let e = 0; e < r; e++) {
			let r = t[e];
			t[e] = n[e], n[e] = r;
		}
	}
	reverse() {
		this.progress = 0, this.propValuesMap.props !== null && this.reverseValues(this.propValuesMap.props), this.propValuesMap.shaderProps !== null && this.reverseValues(this.propValuesMap.shaderProps), this.loop === !1 && (this.stopMethod = !1);
	}
	updateValue(e, t, n, r, i) {
		return r === 1 ? t : r === 0 ? n : e === !0 ? n === t ? n : this.hasEasing === !0 ? v(n, t, this.applyEasing(r, r, i) || r) : v(n, t, r) : this.hasEasing === !0 ? this.applyEasing(r, r, i) * (t - n) + n : n + (t - n) * r;
	}
	updateValues(e, t, n, r) {
		let i = t.keys, a = t.starts, o = t.targets, s = t.isColor, c = t.length;
		for (let t = 0; t < c; t++) e[i[t]] = this.updateValue(s[t], o[t], a[t], n, r);
	}
	update(e) {
		let t = this.node, n = this.getLoopErrorHandler();
		if (t.destroyed) {
			this.emitSafe("destroyed", void 0, n);
			return;
		}
		if (this.delayFor > 0) {
			if (this.delayFor -= e, this.delayFor > 0) return;
			e = -this.delayFor, this.delayFor = 0;
		}
		let r = this.progress;
		if (r === 0 && this.emitSafe("animating", void 0, n), r = this.duration === 0 ? 1 : r + e * this.invDuration, r > 1 && (r = this.loop === !0 ? 0 : 1, this.delayFor = this.delay, this.stopMethod !== !1)) {
			this.progress = r, this.emitSafe("finished", void 0, n);
			return;
		}
		this.progress = r;
		let i = this.propValuesMap.props, a = this.propValuesMap.shaderProps;
		i !== null && this.updateValues(t, i, r, n), a !== null && this.updateValues(t.shader.props, a, r, n), r < 1 && this.emitSafe("tick", void 0, n), r === 1 && this.emitSafe("finished", void 0, n);
	}
};
k(Ee, "EVENTS", [
	"finished",
	"animating",
	"tick",
	"destroyed"
]);
// node_modules/@lightningjs/renderer/dist/src/core/animations/CoreAnimationController.js
var De = class e extends M {
	constructor() {
		super(), k(this, "stoppedPromise", null), k(this, "stoppedResolve", null), k(this, "state", void 0), k(this, "manager", void 0), k(this, "animation", void 0), k(this, "tickPayload", { progress: 0 }), k(this, "onDestroy", () => {
			this.unregisterAnimation();
			let e = this.animation, t = this.manager;
			this.stoppedResolve !== null && (this.stoppedResolve(), this.stoppedResolve = null), this.state = "stopped", this.emitSafe("stopped", this, this.getLoopErrorHandler()), t.releaseToPool(e, this);
		}), k(this, "onFinished", () => {
			let { loop: e, stopMethod: t } = this.animation;
			if (t === "reverse") {
				this.animation.reverse();
				return;
			}
			if (e) return;
			this.unregisterAnimation();
			let n = this.animation, r = this.manager;
			this.stoppedResolve !== null && (this.stoppedResolve(), this.stoppedResolve = null), this.state = "stopped", this.emitSafe("stopped", this, this.getLoopErrorHandler()), r.releaseToPool(n, this);
		}), k(this, "onAnimating", () => {
			this.state = "running", this.emitSafe("animating", this, this.getLoopErrorHandler());
		}), k(this, "onTick", () => {
			this.hasListeners("tick") !== !1 && (this.tickPayload.progress = this.animation.progress, this.emitSafe("tick", this.tickPayload, this.getLoopErrorHandler()));
		}), this.state = "stopped";
	}
	init(e, t) {
		this.manager = e, this.animation = t, this.state = "stopped", this.stoppedPromise = null, this.stoppedResolve = null;
	}
	start() {
		return this.state !== "running" && this.state !== "scheduled" && (this.stoppedPromise = null, this.registerAnimation(), this.state = "scheduled"), this;
	}
	getLoopErrorHandler() {
		return this.manager.getLoopErrorHandler();
	}
	stop(e = !0) {
		if (this.state === "stopped") return this;
		this.unregisterAnimation();
		let t = this.animation, n = this.manager;
		return this.stoppedResolve !== null && (this.stoppedResolve(), this.stoppedResolve = null), this.state = "stopped", this.emitSafe("stopped", this, this.getLoopErrorHandler()), e === !0 && t.reset(), n.releaseToPool(t, this), this;
	}
	pause() {
		return this.unregisterAnimation(), this.state = "paused", this;
	}
	restore() {
		return this.stoppedResolve = null, this.animation.restore(), this;
	}
	waitUntilStopped() {
		return this.state === "stopped" ? Promise.resolve() : (this.stoppedPromise === null && (this.stoppedPromise = new Promise((e) => {
			this.stoppedResolve = e;
		})), this.stoppedPromise);
	}
	release() {
		this.clearListeners(e.EVENTS);
	}
	registerAnimation() {
		this.animation.on("finished", this.onFinished), this.animation.on("animating", this.onAnimating), this.animation.on("tick", this.onTick), this.animation.on("destroyed", this.onDestroy), this.manager.registerAnimation(this.animation);
	}
	unregisterAnimation() {
		this.manager.unregisterAnimation(this.animation), this.animation.off("finished", this.onFinished), this.animation.off("animating", this.onAnimating), this.animation.off("tick", this.onTick), this.animation.off("destroyed", this.onDestroy);
	}
};
k(De, "EVENTS", [
	"stopped",
	"animating",
	"tick"
]);
// node_modules/@lightningjs/renderer/dist/src/core/animations/AnimationManager.js
var Oe = class {
	constructor(e) {
		k(this, "activeAnimations", []), k(this, "stage", void 0), k(this, "animationPool", []), k(this, "controllerPool", []), this.stage = e;
	}
	getLoopErrorHandler() {
		return this.stage.platform.settings.handleLoopError;
	}
	registerAnimation(e) {
		e.activeIndex = this.activeAnimations.length, this.activeAnimations.push(e), this.stage.activeAnimationCount++;
	}
	unregisterAnimation(e) {
		let t = e.activeIndex;
		if (t === -1) return;
		let n = this.activeAnimations, r = n.length - 1;
		if (t !== r) {
			let e = n[r];
			n[t] = e, e.activeIndex = t;
		}
		n.pop(), e.activeIndex = -1, this.stage.activeAnimationCount--;
	}
	update(e) {
		let t = this.activeAnimations;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			r.activeIndex >= 0 && r.update(e);
		}
	}
	createAnimation(e, t, n) {
		let r;
		r = this.animationPool.length > 0 ? this.animationPool.pop() : new Ee(), r.init(e, t, n);
		let i;
		return i = this.controllerPool.length > 0 ? this.controllerPool.pop() : new De(), i.init(this, r), i;
	}
	releaseToPool(e, t) {
		e.release(), t.release(), this.animationPool.push(e), this.controllerPool.push(t);
	}
}, ke = class extends F {
	constructor(e, t) {
		super(e), k(this, "type", P.color), k(this, "props", void 0), this.props = t;
	}
	get color() {
		return this.props.color;
	}
	set color(e) {
		this.props.color = e;
	}
	getTextureSource() {
		let e = /* @__PURE__ */ new Uint8Array(4);
		return this.color === 0xffffffff ? (e[0] = 255, e[1] = 255, e[2] = 255, e[3] = 255) : (e[0] = this.color >> 16 & 255, e[1] = this.color >> 8 & 255, e[2] = this.color & 255, e[3] = this.color >>> 24 & 255), {
			data: e,
			premultiplyAlpha: !0
		};
	}
	static makeCacheKey(e) {
		return `ColorTexture,${e.color || 0xffffffff}`;
	}
	static resolveDefaults(e) {
		return { color: e.color || 0xffffffff };
	}
};
k(ke, "z$__type__Props", void 0);
// node_modules/@lightningjs/renderer/dist/src/core/platforms/capabilities.js
var Ae = typeof ImageBitmap < "u", je = class extends F {
	constructor(e, t) {
		super(e), k(this, "platform", void 0), k(this, "props", void 0), k(this, "type", P.image), this.platform = e.platform, this.props = t, this.maxRetryCount = t.maxRetryCount;
	}
	getTextureSource() {
		let e = this.loadGeneration;
		if (this.txManager.renderer?.mode === "canvas") {
			let { src: e, type: t } = this.props;
			if (t === "compressed" || typeof e == "string" && Ne(e) === !0) {
				let t = /* @__PURE__ */ Error(`ImageTexture: Compressed textures are not supported in Canvas2D render mode (src: ${String(e)})`);
				return this.setState("failed", t), { data: null };
			}
		}
		let t;
		try {
			t = this.determineImageTypeAndLoadImage();
		} catch (t) {
			return e === this.loadGeneration && this.setState("failed", t), { data: null };
		}
		return t.data === void 0 ? t.then((t) => this.finishTextureSource(t, e), (t) => (e === this.loadGeneration && this.setState("failed", t), { data: null })) : this.finishTextureSource(t, e);
	}
	finishTextureSource(e, t) {
		return t === this.loadGeneration ? e.data === null ? (this.setState("failed", Error("ImageTexture: No image data")), { data: null }) : {
			data: e.data,
			premultiplyAlpha: this.props.premultiplyAlpha ?? !0,
			premultiplied: e.premultiplied
		} : (Ae === !0 && e.data instanceof ImageBitmap && (typeof this.props.src == "string" || this.props.src instanceof Blob) && e.data.close(), { data: null });
	}
	determineImageTypeAndLoadImage() {
		let { src: e, premultiplyAlpha: t, type: n, w: r, h: i, sx: a, sy: o, sw: s, sh: c } = this.props, l = this.platform, u = t ?? !0;
		return e === null ? { data: null } : typeof e == "string" ? n === "regular" ? l.loadImage(e, u, a, o, s, c) : n === "svg" || Me(e) === !0 ? l.loadSvg(e, r, i, a, o, s, c) : n === "compressed" || Ne(e) === !0 ? l.loadCompressedTexture(e) : l.loadImage(e, u, a, o, s, c) : e instanceof Blob ? l.createImage(e, u, a, o, s, c) : {
			data: typeof e == "function" ? e() : e,
			premultiplyAlpha: t
		};
	}
	static makeCacheKey(e) {
		let t = e.key || e.src;
		if (typeof t != "string") return !1;
		let n = `ImageTexture,${t},${e.premultiplyAlpha ?? !0},${e.maxRetryCount ?? 5}`;
		return e.sh != null && e.sw != null && (n += ",", n += e.sx ?? "", n += e.sy ?? "", n += e.sw || "", n += e.sh || ""), n;
	}
	static resolveDefaults(e) {
		return {
			src: e.src ?? "",
			premultiplyAlpha: e.premultiplyAlpha ?? !0,
			key: e.key ?? null,
			type: e.type ?? null,
			w: e.w ?? null,
			h: e.h ?? null,
			sx: e.sx ?? null,
			sy: e.sy ?? null,
			sw: e.sw ?? null,
			sh: e.sh ?? null,
			maxRetryCount: e.maxRetryCount ?? 5
		};
	}
};
k(je, "z$__type__Props", void 0);
function Me(e) {
	return e.length > 1e3 ? !1 : /\.(svg)(\?.*)?$/.test(e);
}
function Ne(e) {
	return /\.(ktx|pvr)$/.test(e);
}
// node_modules/@lightningjs/renderer/dist/src/core/textures/CanvasTextTexture.js
var Pe = class extends F {
	constructor(e, t) {
		super(e), k(this, "type", P.image), k(this, "props", void 0), k(this, "imageSource", null), this.props = t;
	}
	getTextureSource() {
		return this.disposeSource(), this.imageSource = this.props.render(), {
			data: this.imageSource,
			premultiplyAlpha: !0
		};
	}
	disposeSource() {
		let e = this.imageSource;
		if (this.imageSource = null, e !== null) {
			if (Ae === !0 && e instanceof ImageBitmap) e.close?.();
			else {
				let t = e;
				t.width = 0, t.height = 0;
			}
		}
	}
	freeTextureData() {
		if (this.txManager.renderer?.mode !== "canvas") {
			let e = this.loadGeneration, t = this.imageSource;
			queueMicrotask(() => {
				e === this.loadGeneration && this.imageSource === t && this.disposeSource();
			});
		}
		super.freeTextureData();
	}
	free() {
		super.free(), this.disposeSource();
	}
	releaseOwner(e) {
		this.setRenderableOwner(e, !1), this.state === "loading" && this.renderableOwners.size === 0 && this.cancel();
	}
	invalidateContext() {
		super.invalidateContext(), this.disposeSource();
	}
	destroy() {
		super.destroy(), this.disposeSource();
	}
	static makeCacheKey(e) {
		return e.key ?? !1;
	}
	static resolveDefaults(e) {
		return {
			render: e.render,
			key: e.key ?? null
		};
	}
};
k(Pe, "z$__type__Props", void 0);
// node_modules/@lightningjs/renderer/dist/src/core/textures/NoiseTexture.js
var Fe = class e extends F {
	constructor(e, t) {
		super(e), k(this, "props", void 0), k(this, "type", P.noise), this.props = t;
	}
	getTextureSource() {
		let { w: e, h: t } = this.props, n = e * t * 4, r = new Uint8ClampedArray(n);
		for (let e = 0; e < n; e += 4) {
			let t = Math.floor(Math.random() * 256);
			r[e] = t, r[e + 1] = t, r[e + 2] = t, r[e + 3] = 255;
		}
		return { data: new ImageData(r, e, t) };
	}
	static makeCacheKey(t) {
		if (t.cacheId === void 0) return !1;
		let n = e.resolveDefaults(t);
		return `NoiseTexture,${n.w},${n.h},${n.cacheId}`;
	}
	static resolveDefaults(e) {
		return {
			w: e.w ?? 128,
			h: e.h ?? 128,
			cacheId: e.cacheId ?? 0
		};
	}
};
k(Fe, "z$__type__Props", void 0);
// node_modules/@lightningjs/renderer/dist/src/core/textures/SubTexture.js
var Ie = 0, Le = class extends F {
	constructor(e, t) {
		super(e), k(this, "props", void 0), k(this, "parentTexture", void 0), k(this, "type", P.subTexture), k(this, "subtextureId", `subtexture-${Ie++}`), k(this, "onParentTxLoaded", () => {
			this.setState("loaded", {
				w: this.props.w,
				h: this.props.h
			});
		}), k(this, "onParentTxFailed", (e, t) => {
			this.retryCount = this.parentTexture.retryCount - 1, this.setState("failed", t);
		}), k(this, "onParentTxLoading", () => {
			this.setState("loading");
		}), k(this, "onParentTxFreed", () => {
			this.setState("freed");
		}), this.props = t, t.texture, t.texture instanceof je, this.parentTexture = e.resolveParentTexture(t.texture), this.renderableOwners.size > 0 && this.parentTexture.setRenderableOwner(this.subtextureId, !0), queueMicrotask(() => {
			let e = this.parentTexture;
			e.state === "loaded" && e.dimensions !== null ? this.onParentTxLoaded(e, e.dimensions) : e.state === "loading" ? this.onParentTxLoading() : e.state === "failed" && e.error !== null ? this.onParentTxFailed(e, e.error) : e.state === "freed" && this.onParentTxFreed(), e.on("loading", this.onParentTxLoading), e.on("loaded", this.onParentTxLoaded), e.on("failed", this.onParentTxFailed), e.on("freed", this.onParentTxFreed);
		});
	}
	onChangeIsRenderable(e) {
		this.parentTexture.setRenderableOwner(this.subtextureId, e);
	}
	getTextureSource() {
		return { data: this.props };
	}
	static makeCacheKey(e) {
		return !1;
	}
	static resolveDefaults(e) {
		return {
			texture: e.texture,
			x: e.x || 0,
			y: e.y || 0,
			w: e.w || 0,
			h: e.h || 0
		};
	}
};
k(Le, "z$__type__Props", void 0);
// node_modules/@lightningjs/renderer/dist/src/core/textures/RenderTexture.js
var Re = class extends F {
	constructor(e, t) {
		super(e), k(this, "props", void 0), k(this, "type", P.renderToTexture), this.props = t;
	}
	get w() {
		return this.props.w;
	}
	set w(e) {
		this.props.w = e;
	}
	get h() {
		return this.props.h;
	}
	set h(e) {
		this.props.h = e;
	}
	getTextureSource() {
		return {
			data: null,
			premultiplyAlpha: null
		};
	}
	static resolveDefaults(e) {
		return {
			w: e.w || 256,
			h: e.h || 256
		};
	}
};
k(Re, "z$__type__Props", void 0);
// node_modules/@lightningjs/renderer/dist/src/core/TextureError.js
var ze;
(function(e) {
	e.MEMORY_THRESHOLD_EXCEEDED = "MEMORY_THRESHOLD_EXCEEDED", e.TEXTURE_DATA_NULL = "TEXTURE_DATA_NULL", e.TEXTURE_TYPE_NOT_REGISTERED = "TEXTURE_TYPE_NOT_REGISTERED";
})(ze ||= {});
var Be = {
	[ze.MEMORY_THRESHOLD_EXCEEDED]: "Memory threshold exceeded",
	[ze.TEXTURE_DATA_NULL]: "Texture data is null",
	[ze.TEXTURE_TYPE_NOT_REGISTERED]: "Texture type is not registered"
}, Ve = class extends Error {
	constructor(e, t) {
		let n = Object.values(ze).includes(e), r = n ? e : void 0, i;
		i = n && r ? t ?? Be[r] : String(e), super(i), k(this, "code", void 0), this.name = new.target.name, r && (this.code = r);
	}
};
// node_modules/@lightningjs/renderer/dist/src/core/lib/TextureUploadQueue.js
function He() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0;
	function r() {
		n >= 64 && n >= e.length >> 1 && (e = e.slice(n), n = 0);
	}
	return {
		get size() {
			return t.size;
		},
		has(e) {
			return t.has(e);
		},
		enqueue(n) {
			t.has(n) !== !0 && (t.add(n), e.push(n));
		},
		dequeue() {
			for (; n < e.length;) {
				let i = e[n];
				if (n++, i !== null && t.has(i) === !0) return t.delete(i), r(), i;
			}
			r();
		},
		remove(n) {
			if (t.delete(n) === !1) return;
			let r = e.indexOf(n);
			r !== -1 && (e[r] = null);
		},
		clear() {
			e.length = 0, t.clear(), n = 0;
		}
	};
}
// node_modules/@lightningjs/renderer/dist/src/core/CoreTextureManager.js
var Ue = class extends M {
	trackContextTexture(e) {
		this.contextTextures.add(e);
	}
	notifyContextLost() {
		this.stage.onContextLost();
	}
	untrackContextTexture(e) {
		this.contextTextures.delete(e), this.restoreTextures.delete(e), this.pendingContextLoads.delete(e);
	}
	invalidateContext() {
		this.contextGeneration++, this.uploadTextureQueue.clear();
		for (let e of this.pendingContextLoads) this.restoreTextures.add(e), this.contextTextures.has(e) === !1 && e.invalidateContext();
		this.pendingContextLoads.clear();
		for (let e of this.contextTextures) this.restoreTextures.add(e), e.invalidateContext();
		this.contextTextures.clear();
	}
	restoreContext() {
		let e = this.stage.defaultTexture !== null && this.restoreTextures.has(this.stage.defaultTexture);
		for (let e of this.restoreTextures) e.type !== P.image && (this.restoreTextures.delete(e), e.load());
		e === !1 && this.stage.defaultTexture?.load();
	}
	constructor(e, t) {
		super(), k(this, "keyCache", /* @__PURE__ */ new Map()), k(this, "txConstructors", {}), k(this, "maxRetryCount", void 0), k(this, "uploadTextureQueue", He()), k(this, "contextTextures", /* @__PURE__ */ new Set()), k(this, "restoreTextures", /* @__PURE__ */ new Set()), k(this, "pendingContextLoads", /* @__PURE__ */ new Set()), k(this, "contextGeneration", 0), k(this, "stage", void 0), k(this, "platform", void 0), k(this, "renderer", void 0), k(this, "frameTime", 0), this.stage = e, this.platform = e.platform, this.maxRetryCount = t.maxRetryCount, this.registerTextureType("ImageTexture", je), this.registerTextureType("CanvasTextTexture", Pe), this.registerTextureType("ColorTexture", ke), this.registerTextureType("NoiseTexture", Fe), this.registerTextureType("SubTexture", Le), this.registerTextureType("RenderTexture", Re);
	}
	registerTextureType(e, t) {
		this.txConstructors[e] = t;
	}
	enqueueUploadTexture(e) {
		this.uploadTextureQueue.enqueue(e);
	}
	createTexture(e, t) {
		let n, r = this.txConstructors[e];
		if (!r) throw new Ve(ze.TEXTURE_TYPE_NOT_REGISTERED, `Texture type "${e}" is not registered`);
		let i = r.makeCacheKey(t);
		if (i && this.keyCache.has(i)) n = this.keyCache.get(i);
		else {
			let e = r.resolveDefaults(t);
			n = new r(this, e), i && this.initTextureToCache(n, i);
		}
		return n;
	}
	loadTexture(e, t) {
		if (this.stage.contextState !== "running") {
			this.restoreTextures.add(e);
			return;
		}
		if (e.type === P.subTexture || e.state === "loaded" || e.state === "loading") return;
		e.state === "freed" && e.cacheKey !== null && this.keyCache.set(e.cacheKey, e);
		let n = this.contextGeneration;
		this.restoreTextures.delete(e), this.pendingContextLoads.add(e), e.setState("loading");
		let r;
		try {
			r = e.getTextureData();
		} catch (t) {
			this.failTextureLoad(e, n, "Failed to load texture:", t);
			return;
		}
		N(r) === !1 ? this.uploadOrEnqueueTexture(e, n, t) : this.loadTextureAsync(e, r, n, t);
	}
	async loadTextureAsync(e, t, n, r) {
		let i = e.loadGeneration;
		try {
			await t;
		} catch (t) {
			if (e.loadGeneration !== i) return;
			this.failTextureLoad(e, n, "Failed to load texture:", t);
			return;
		}
		e.loadGeneration === i && n === this.contextGeneration && this.stage.contextState === "running" && this.uploadOrEnqueueTexture(e, n, r);
	}
	uploadOrEnqueueTexture(e, t, n) {
		if (e.state === "failed") this.pendingContextLoads.delete(e);
		else if (e.type !== P.image || n === !0) {
			try {
				this.uploadTexture(e);
			} catch (n) {
				this.failTextureLoad(e, t, "Failed to upload texture:", n);
				return;
			}
			t === this.contextGeneration && this.pendingContextLoads.delete(e);
		} else this.enqueueUploadTexture(e);
	}
	failTextureLoad(e, t, n, r) {
		t === this.contextGeneration && (console.error(n, r), e.setState("failed", r instanceof Error ? r : new Ve(String(r))), this.pendingContextLoads.delete(e));
	}
	uploadTexture(e) {
		if (this.stage.contextState !== "running") return;
		let t = this.contextGeneration, n = () => {
			t === this.contextGeneration && this.pendingContextLoads.delete(e);
		};
		if (this.stage.txMemManager.doNotExceedCriticalThreshold === !0 && this.stage.txMemManager.criticalCleanupRequested === !0) {
			e.setState("failed", new Ve(ze.MEMORY_THRESHOLD_EXCEEDED)), n();
			return;
		}
		if (e.state === "failed" || e.state === "freed" || e.state === "loaded") {
			n();
			return;
		}
		if (e.textureData === null) {
			e.setState("failed", new Ve(ze.TEXTURE_DATA_NULL, "Texture data is null, cannot upload texture")), n();
			return;
		}
		let r = e.loadCtxTexture();
		r !== null && r.state === "loaded" ? (e.setState("loaded"), n()) : (r.load(), n());
	}
	isProcessingTexture(e) {
		return this.uploadTextureQueue.has(e);
	}
	processSome(e, t) {
		let n = this.platform, r = n.getTimeStamp(), i = 0;
		for (; this.restoreTextures.size > 0 && i < t && n.getTimeStamp() - r < e;) {
			let e = this.restoreTextures.values().next().value;
			if (e === void 0) break;
			this.restoreTextures.delete(e), e.load(), i++;
		}
		for (; this.uploadTextureQueue.size > 0 && i < t && n.getTimeStamp() - r < e;) {
			let e = this.uploadTextureQueue.dequeue();
			if (e === void 0) break;
			let t = this.contextGeneration;
			try {
				this.uploadTexture(e);
			} catch (n) {
				this.failTextureLoad(e, t, "Failed to upload texture:", n);
			}
			i++;
		}
	}
	hasUpdates() {
		return this.uploadTextureQueue.size > 0 || this.restoreTextures.size > 0;
	}
	initTextureToCache(e, t) {
		this.keyCache.set(t, e), e.cacheKey = t;
	}
	getTextureFromCache(e) {
		return this.keyCache.get(e);
	}
	removeTextureFromCache(e) {
		let t = e.cacheKey;
		t !== null && this.keyCache.delete(t);
	}
	removeTextureFromQueue(e) {
		this.uploadTextureQueue.remove(e);
	}
	forgetLoad(e) {
		this.uploadTextureQueue.remove(e), this.pendingContextLoads.delete(e);
	}
	destroy() {
		this.contextGeneration++, this.uploadTextureQueue.clear(), this.contextTextures.clear(), this.restoreTextures.clear(), this.pendingContextLoads.clear(), this.keyCache.clear();
	}
	resolveParentTexture(e) {
		if (!e?.props) return e;
		let t = je.makeCacheKey(e.props);
		return (t ? this.getTextureFromCache(t) : void 0) ?? e;
	}
};
// node_modules/@lightningjs/renderer/dist/src/core/renderers/CoreShaderNode.js
function We(e) {
	return typeof e == "object" && !!e && e.default !== void 0;
}
function Ge(e, t) {
	for (let n in t) {
		if (!We(t[n]) && e[n] === void 0) {
			e[n] = t[n];
			continue;
		}
		let r = t[n], i = e[n] !== void 0;
		r.resolve === void 0 ? i && r.set !== void 0 ? r.set(e[n], e) : i || (e[n] = e[n] === void 0 && r.get === void 0 ? T(r.default) : r.get(e)) : e[n] = r.resolve(e[n], e);
	}
}
var Ke = class {
	constructor(e, t, n, r) {
		k(this, "shaderKey", void 0), k(this, "stage", void 0), k(this, "shaderType", void 0), k(this, "propsConfig", void 0), k(this, "resolvedProps", void 0), k(this, "definedProps", void 0), k(this, "node", null), k(this, "time", void 0), k(this, "update", void 0), k(this, "beforeDraw", void 0), k(this, "_valueKeyCache", ""), k(this, "_valueKeyDirty", !0), k(this, "_lastW", 0), k(this, "_lastH", 0), this.shaderKey = e, this.stage = n, this.shaderType = t, this.time = t.time, r !== void 0 && (this.resolvedProps = r, this.defineProps(r));
	}
	defineProps(e) {
		let t = {};
		for (let n in e) {
			let e = this.shaderType.props[n], r = We(e);
			Object.defineProperty(t, n, {
				get: () => this.resolvedProps[n],
				set: (t) => {
					r === !0 && e.resolve !== void 0 ? this.resolvedProps[n] = e.resolve(t, this.resolvedProps) : r === !0 && e.set !== void 0 ? e.set(t, this.resolvedProps) : this.resolvedProps[n] = t, this._valueKeyDirty = !0, this.update !== void 0 && this.node !== null ? this.node.setUpdateType(G.RecalcUniforms) : this.stage.requestRender();
				}
			});
		}
		this.definedProps = t;
	}
	attachNode(e) {
		this.node = e;
	}
	createValueKey() {
		let e = this.shaderType.getValueKey;
		if (e !== void 0) return `${this.shaderKey}:${e(this.resolvedProps, this.node)}`;
		if (this._valueKeyDirty === !1 && this.node !== null && this.node.w === this._lastW && this.node.h === this._lastH) return this._valueKeyCache;
		let t = "";
		for (let e in this.resolvedProps) t += `${e}:${this.resolvedProps[e]};`;
		return t += `node-width:${this.node.w}`, t += `node-height:${this.node.h}`, this._valueKeyCache = t, this._valueKeyDirty = !1, this._lastW = this.node.w, this._lastH = this.node.h, t;
	}
	get props() {
		return this.definedProps;
	}
	set props(e) {
		if (e !== void 0) for (let t in e) this.props[t] = e[t];
	}
}, qe = class {
	constructor(e) {
		k(this, "stage", void 0), k(this, "shTypes", {}), k(this, "shCache", /* @__PURE__ */ new Map()), k(this, "valuesCache", /* @__PURE__ */ new Map()), k(this, "valuesCacheUsage", /* @__PURE__ */ new Map()), k(this, "attachedShader", null), this.stage = e;
	}
	registerShaderType(e, t) {
		this.shTypes[e] === void 0 ? this.stage.renderer.supportsShaderType(t) === !1 ? console.warn("The renderer being used does not support this shader type. Breaking off registration.") : this.shTypes[e] = T(t) : console.warn(`ShaderType already exists with the name: ${e}. Breaking off registration.`);
	}
	unregisterShaderType(e) {
		if (this.shTypes[e] === void 0) console.warn(`ShaderType not found with the name: ${e}. Nothing to unregister.`);
		else {
			delete this.shTypes[e];
			for (let t of [...this.shCache.keys()]) if (t === e || t.startsWith(`${e}-`)) {
				let e = this.shCache.get(t);
				e !== void 0 && (this.attachedShader === e && this.releaseShader(), e.destroy !== void 0 && e.destroy()), this.shCache.delete(t);
			}
		}
	}
	updateShaderType(e, t) {
		this.shTypes[e] === void 0 ? console.warn(`ShaderType not found with the name: ${e}. Registering as new.`) : this.unregisterShaderType(e), this.registerShaderType(e, t);
	}
	createShader(e, t) {
		let n = this.shTypes[e];
		if (n === void 0) return console.warn("ShaderType not found falling back on renderer default shader"), this.stage.defShaderNode;
		let r = e;
		if (n.props !== void 0 && (t ||= {}, Ge(t, n.props), n.getCacheMarkers !== void 0 && (r += `-${n.getCacheMarkers(t)}`)), this.stage.renderer.mode === "canvas") return this.stage.renderer.createShaderNode(r, n, t);
		let i = this.shCache.get(r);
		if (i === void 0) {
			try {
				i = this.stage.renderer.createShaderProgram(n, t);
			} catch (e) {
				return console.warn(`Shader "${r}" failed to compile falling back on renderer default shader`, e), this.stage.defShaderNode;
			}
			this.shCache.set(r, i);
		}
		return this.stage.renderer.createShaderNode(r, n, t, i);
	}
	mutateShaderValueUsage(e, t) {
		let n = this.valuesCacheUsage.get(e) || 0;
		this.valuesCacheUsage.set(e, n + t);
	}
	getShaderValues(e) {
		let t = this.valuesCache.get(e);
		if (t !== void 0) return this.mutateShaderValueUsage(e, 1), t;
	}
	setShaderValues(e, t) {
		this.valuesCache.set(e, t), this.mutateShaderValueUsage(e, 1);
	}
	cleanup() {
		let e = [...this.valuesCacheUsage.entries()].sort((e, t) => e[1] < t[1] ? -1 : +(e[1] > t[1]));
		for (let t = 0; t < e.length && !(e[t][1] > 0); t++) this.valuesCacheUsage.delete(e[t][0]), this.valuesCache.delete(e[t][0]);
	}
	restoreContext() {
		this.attachedShader = null, this.stage.renderer.restoreShaderPrograms?.();
	}
	useShader(e) {
		this.attachedShader !== e && (this.attachedShader && this.attachedShader.detach && this.attachedShader.detach(), e.attach && e.attach(), this.attachedShader = e);
	}
	releaseShader() {
		this.attachedShader = null;
	}
}, Je = class {
	constructor() {
		k(this, "data", {});
	}
	reset() {
		this.data = {};
	}
	increment(e) {
		this.data[e] || (this.data[e] = 0), this.data[e]++;
	}
	getData() {
		return { ...this.data };
	}
}, Ye = class {
	invalidateContext() {
		for (let e of this.loadedTextures) e !== null && (e.memUsed = 0);
		this.loadedTextures = [], this.memUsed = 0, this.criticalCleanupRequested = !1, this.hasWarnedAboveCritical = !1;
	}
	constructor(e, t) {
		k(this, "stage", void 0), k(this, "memUsed", 0), k(this, "loadedTextures", []), k(this, "criticalThreshold", 124e6), k(this, "targetThreshold", .5), k(this, "cleanupInterval", 5e3), k(this, "debugLogging", !1), k(this, "loggingID", 0), k(this, "lastCleanupTime", 0), k(this, "baselineMemoryAllocation", 26e6), k(this, "hasWarnedAboveCritical", !1), k(this, "criticalCleanupRequested", !1), k(this, "doNotExceedCriticalThreshold", !1), k(this, "frameTime", 0), this.stage = e, this.updateSettings(t);
	}
	setTextureMemUse(e, t) {
		if (this.memUsed -= e.memUsed, t === 0) {
			let t = this.loadedTextures.indexOf(e);
			t !== -1 && (this.loadedTextures[t] = null), e.memUsed = 0;
		} else {
			if (e.memUsed = t, this.memUsed += t, this.loadedTextures.indexOf(e) === -1) {
				let t = this.loadedTextures.indexOf(null);
				t === -1 ? this.loadedTextures.push(e) : this.loadedTextures[t] = e;
			}
			this.criticalThreshold > 0 && this.memUsed > this.criticalThreshold && (this.criticalCleanupRequested = !0);
		}
	}
	checkCleanup() {
		return this.criticalCleanupRequested || this.criticalThreshold > 0 && this.memUsed > this.targetThreshold && this.frameTime - this.lastCleanupTime >= this.cleanupInterval;
	}
	checkCriticalCleanup() {
		return this.criticalThreshold > 0 && this.memUsed > this.criticalThreshold;
	}
	destroyTexture(e) {
		this.debugLogging === !0 && console.log(`[TextureMemoryManager] Destroying texture. State: ${e.state}`);
		let t = this.loadedTextures.indexOf(e);
		t !== -1 && (this.loadedTextures[t] = null), this.stage.txManager.removeTextureFromCache(e), e.destroy(), this.memUsed -= e.memUsed, e.memUsed = 0;
	}
	cleanup(e = !1) {
		let t = this.criticalCleanupRequested;
		this.lastCleanupTime = this.frameTime, t === !0 && this.stage.queueFrameEvent("criticalCleanup", {
			memUsed: this.memUsed,
			criticalThreshold: this.criticalThreshold
		}), this.debugLogging === !0 && console.log(`[TextureMemoryManager] Cleaning up textures. Critical: ${t}. Full: ${e}`);
		let n = t ? this.criticalThreshold : this.targetThreshold, r = this.memUsed;
		for (let t = 0; t < this.loadedTextures.length && !(e === !1 && r < n); t++) {
			let e = this.loadedTextures[t];
			if (e && (e.type === P.image || e.type === P.noise || e.type === P.renderToTexture) && e.canBeCleanedUp() === !0) {
				let t = e.memUsed;
				this.destroyTexture(e), r -= t;
			}
		}
		this.memUsed >= this.criticalThreshold ? (this.stage.queueFrameEvent("criticalCleanupFailed", {
			memUsed: this.memUsed,
			criticalThreshold: this.criticalThreshold
		}), !this.hasWarnedAboveCritical && this.debugLogging === !0 && (console.warn(`[TextureMemoryManager] Memory usage above critical threshold after cleanup: ${this.memUsed}`), this.hasWarnedAboveCritical = !0)) : (this.criticalCleanupRequested = !1, this.hasWarnedAboveCritical = !1);
	}
	getMemoryInfo() {
		let e = 0, t = this.baselineMemoryAllocation;
		for (let n of this.loadedTextures) n && n.renderable && (e += 1, t += n.memUsed);
		let n = this.loadedTextures.filter((e) => e !== null).length;
		return {
			criticalThreshold: this.criticalThreshold,
			targetThreshold: this.targetThreshold,
			renderableMemUsed: t,
			memUsed: this.memUsed,
			renderableTexturesLoaded: e,
			loadedTextures: n,
			baselineMemoryAllocation: this.baselineMemoryAllocation
		};
	}
	updateSettings(e) {
		let { criticalThreshold: t, doNotExceedCriticalThreshold: n } = e;
		if (this.doNotExceedCriticalThreshold = n || !1, this.criticalThreshold = Math.round(t), this.memUsed === 0) this.memUsed = Math.round(e.baselineMemoryAllocation);
		else {
			let t = this.memUsed - this.baselineMemoryAllocation;
			this.memUsed = Math.round(e.baselineMemoryAllocation + t);
		}
		this.baselineMemoryAllocation = Math.round(e.baselineMemoryAllocation);
		let r = Math.max(0, Math.min(1, e.targetThresholdLevel));
		if (this.targetThreshold = Math.max(Math.round(t * r), this.baselineMemoryAllocation), this.cleanupInterval = e.cleanupInterval, this.debugLogging = e.debugLogging, this.loggingID && !e.debugLogging && (clearInterval(this.loggingID), this.loggingID = 0), e.debugLogging && !this.loggingID) {
			let e = 0;
			this.loggingID = setInterval(() => {
				e !== this.memUsed && (e = this.memUsed, console.log(`[TextureMemoryManager] Memory used: ${we(this.memUsed)} mb / ${we(this.criticalThreshold)} mb (${(this.memUsed / this.criticalThreshold * 100).toFixed(1)}%)`));
			}, 1e3);
		}
		t === 0 && (this.setTextureMemUse = () => {});
	}
	destroy() {
		this.loggingID &&= (clearInterval(this.loggingID), 0);
		for (let e = 0; e < this.loadedTextures.length; e++) {
			let t = this.loadedTextures[e];
			t != null && this.destroyTexture(t);
		}
		this.loadedTextures = [], this.memUsed = 0;
	}
}, Xe;
(function(e) {
	e[e.none = 0] = "none", e[e.width = 1] = "width", e[e.height = 2] = "height", e[e.both = 3] = "both";
})(Xe ||= {});
var Ze = "sans-serif", Qe = "normal", $e = "left", et = 1.2, tt = "break-word", nt = "none", rt = class extends _e {
	constructor(e, t, n) {
		super(e, t), k(this, "textRenderer", void 0), k(this, "fontHandler", void 0), k(this, "_layoutGenerated", !1), k(this, "_waitingForFont", !1), k(this, "_containType", Xe.none), k(this, "_sdfCache", null), k(this, "_canvasTexture", null), k(this, "textProps", void 0), k(this, "_renderInfo", null), k(this, "onTextureLoaded", (e, t) => {
			this.parentHasRenderTexture && this.notifyParentRTTOfUpdate(), t.w > 1 && t.h > 1 && (this.pendingTextureLoadedDimensions = t, queueMicrotask(this.emitTextureLoadedTask)), this.setUpdateType(G.IsRenderable), this.stage.requestRender(), this.stage.options.enableDirtyRepaints === !0 && (this.isQuadDirty = !0);
		}), k(this, "emitTextLoadedEvent", () => {
			this._renderInfo !== null && this.emit("loaded", {
				type: "text",
				dimensions: {
					w: this._renderInfo.width,
					h: this._renderInfo.height
				}
			});
		}), this.textRenderer = n, this.fontHandler = n.font, this.textProps = t, this._containType = Xe[t.contain], this.setUpdateType(G.All);
	}
	releaseSdfCache() {
		this._sdfCache = null;
	}
	releaseCanvasTexture() {
		let e = this._canvasTexture;
		e !== null && (this._canvasTexture = null, this.texture === e && (this.texture = null), e.releaseOwner(this._id));
	}
	allowTextGeneration() {
		let e = this.props.parent;
		return e !== null && e.worldAlpha > 0 && e.renderState > W.OutOfBounds;
	}
	updateLocalTransform() {
		let e = this.props, { x: t, y: n, w: r, h: i } = e, a = e.mountX, o = e.mountY, s = e.mountX * r, c = e.mountY * i, l = null, { textAlign: u, verticalAlign: d, maxWidth: f, maxHeight: p } = this.textProps, m = this._containType, h = f > 0;
		if (m > 0 && (h || p > 0)) {
			let e = 0, t = 0;
			m & Xe.width && h === !0 && (u === "right" ? e = f - r : u === "center" && (e = (f - r) * .5), s = a * f), m & Xe.height && p > 0 && (d === "bottom" ? t = p - i : d === "middle" && (t = (p - i) * .5), c = o * p), l = z.translate(e, t);
		}
		if (e.rotation !== 0 || e.scaleX !== 1 || e.scaleY !== 1) {
			let a = z.rotate(e.rotation).scale(e.scaleX, e.scaleY), o = m & Xe.width && f > 0 ? f : r, l = m & Xe.height && p > 0 ? p : i, u = e.pivotX * o, d = e.pivotY * l;
			this.localTransform = z.translate(t - s + u, n - c + d, this.localTransform).multiply(a).translate(-u, -d);
		} else this.localTransform = z.translate(t - s, n - c, this.localTransform);
		l !== null && (this.localTransform = this.localTransform.multiply(l));
	}
	renderText(e) {
		let t = typeof this.textProps.text == "string" && this.textProps.text.length > 0;
		if (t === !0 && (e === !0 || this.allowTextGeneration() === !0) && this._layoutGenerated === !1) {
			let e = this.fontHandler.isFontLoaded(this.textProps.fontFamily);
			if (e === !0 ? this._waitingForFont = !1 : this._waitingForFont === !1 && (this.fontHandler.requestLoad?.(this.stage, this.textProps.fontFamily), this.fontHandler.waitingForFont(this.textProps.fontFamily, this), this._waitingForFont = !0), e === !0 || this.textRenderer.type === "canvas") {
				this._renderInfo = null, this.releaseSdfCache();
				let e = this.textRenderer.renderText(this.textProps);
				this.handleRenderResult(e), this._layoutGenerated = !0;
			}
		} else t === !1 && (this.props.w = 0, this.props.h = 0, this.setRenderable(!1), this._layoutGenerated = !1, this._renderInfo = null, this.releaseSdfCache(), this.releaseCanvasTexture());
	}
	update(e, t) {
		this.renderText(this.textProps.forceLoad), super.update(e, t);
	}
	updateIsRenderable() {
		let e = typeof this.textProps.text == "string" && this.textProps.text.length > 0, t = this._renderInfo;
		e === !1 || t === null ? this.setRenderable(!1) : t.type === "canvas" ? super.updateIsRenderable() : this.setRenderable(!0);
	}
	handleRenderResult(e) {
		let t = e.type, n = e.width, r = e.height;
		if (n === 0 || r === 0) this.emit("failed", {
			type: "text",
			error: /* @__PURE__ */ Error("Text rendering failed, width or height zero")
		});
		else {
			if (t === "canvas") {
				if (typeof e.renderSource != "function") {
					this.emit("failed", {
						type: "text",
						error: /* @__PURE__ */ Error("Canvas text rendering failed, no source generator returned")
					});
					return;
				}
				this.props.w = n, this.props.h = r, this.setUpdateType(G.Local), this.setRenderable(!1), this.releaseCanvasTexture();
				let t = this.textProps, i = this.stage.txManager.createTexture("CanvasTextTexture", {
					render: e.renderSource,
					rich: this.textProps.richText === !0,
					key: this.textRenderer.getCacheKey(t)
				});
				this._canvasTexture = i, this.texture = i, this.renderState > W.OutOfBounds && this.texture.setRenderableOwner(this._id, !0);
			} else {
				let t = e.layout;
				if (t === void 0) {
					this.emit("failed", {
						type: "text",
						error: /* @__PURE__ */ Error("SDF text rendering failed, no layout data returned")
					});
					return;
				}
				this.props.w = n, this.props.h = r, this.setUpdateType(G.Local), this.setRenderable(!0), this.numQuads = t.totalQuadCount, this._sdfCache = {
					vertices: null,
					glyphCount: 0,
					color: 0,
					alpha: 0,
					transform: /* @__PURE__ */ new Float32Array(6),
					layoutRef: null,
					lastStartQuad: 0,
					lastWriteDirty: !1
				}, this.renderOpTextures = [e.atlasTexture];
			}
			this.emit("textCalculated", {
				type: "text",
				dimensions: {
					w: n,
					h: r
				}
			}), this._renderInfo = e, queueMicrotask(this.emitTextLoadedEvent);
		}
	}
	renderQuads(e) {
		if (this.parentHasRenderTexture === !0 && (e.renderToTextureActive === !1 || this.parentRenderTexture !== e.activeRttNode) || this._renderInfo === null) return;
		if (this._renderInfo.type === "canvas") {
			super.renderQuads(e);
			return;
		}
		let t = this._renderInfo.layout;
		this.textRenderer.renderQuads(e, t, null, {
			fontFamily: this.textProps.fontFamily,
			fontSize: this.textProps.fontSize,
			color: this.props.color,
			offsetY: this.textProps.offsetY,
			worldAlpha: this.worldAlpha,
			globalTransform: this.globalTransform.getFloatArr(),
			clippingRect: this.clippingRect,
			width: t.width,
			height: t.height,
			parentHasRenderTexture: this.parentHasRenderTexture,
			framebufferDimensions: this.parentFramebufferDimensions,
			stage: this.stage,
			sdfCache: this._sdfCache ?? void 0
		});
	}
	updateRenderState(e) {
		super.updateRenderState(e), this._renderInfo !== null && this._renderInfo.type === "sdf" && e === W.OutOfBounds && this.releaseSdfCache();
	}
	destroy() {
		this._waitingForFont === !0 && this.fontHandler.stopWaitingForFont(this.textProps.fontFamily, this), this._renderInfo = null, this.releaseSdfCache(), this.releaseCanvasTexture(), super.destroy();
	}
	set w(e) {
		this.maxWidth = e;
	}
	get w() {
		return this.props.w;
	}
	set h(e) {
		this.maxHeight = e;
	}
	get h() {
		return this.props.h;
	}
	get maxWidth() {
		return this.textProps.maxWidth;
	}
	set maxWidth(e) {
		this.textProps.maxWidth !== e && (this.textProps.maxWidth = e, this.invalidateLayout());
	}
	get maxHeight() {
		return this.textProps.maxHeight;
	}
	set maxHeight(e) {
		this.textProps.maxHeight !== e && (this.textProps.maxHeight = e, this.invalidateLayout());
	}
	get contain() {
		return this.textProps.contain;
	}
	set contain(e) {
		e ||= nt, this.textProps.contain !== e && (this.textProps.contain = e, this._containType = Xe[e], this.setUpdateType(G.Local));
	}
	get text() {
		return this.textProps.text;
	}
	set text(e) {
		let t;
		t = e == null ? "" : typeof e == "string" ? e : String(e), this.textProps.text !== t && (this.textProps.text = t, this.invalidateLayout());
	}
	get fontSize() {
		return this.textProps.fontSize;
	}
	set fontSize(e) {
		e === void 0 && (e = 16), this.textProps.fontSize !== e && (this.textProps.fontSize = e, this.invalidateLayout());
	}
	get fontFamily() {
		return this.textProps.fontFamily;
	}
	set fontFamily(e) {
		e ||= Ze, this.textProps.fontFamily !== e && (this._waitingForFont === !0 && (this.fontHandler.stopWaitingForFont(this.textProps.fontFamily, this), this._waitingForFont = !1), this.textProps.fontFamily = e, this.invalidateLayout());
	}
	get fontStyle() {
		return this.textProps.fontStyle;
	}
	set fontStyle(e) {
		e ||= Qe, this.textProps.fontStyle !== e && (this.textProps.fontStyle = e, this.invalidateLayout());
	}
	get textAlign() {
		return this.textProps.textAlign;
	}
	set textAlign(e) {
		e ||= $e, this.textProps.textAlign !== e && (this.textProps.textAlign = e, this.invalidateLayout());
	}
	get letterSpacing() {
		return this.textProps.letterSpacing;
	}
	set letterSpacing(e) {
		e ||= 0, this.textProps.letterSpacing !== e && (this.textProps.letterSpacing = e, this.invalidateLayout());
	}
	get lineHeight() {
		return this.textProps.lineHeight;
	}
	set lineHeight(e) {
		e === void 0 && (e = et), this.textProps.lineHeight !== e && (this.textProps.lineHeight = e, this.invalidateLayout());
	}
	get maxLines() {
		return this.textProps.maxLines;
	}
	set maxLines(e) {
		e ||= 0, this.textProps.maxLines !== e && (this.textProps.maxLines = e, this.invalidateLayout());
	}
	get verticalAlign() {
		return this.textProps.verticalAlign;
	}
	set verticalAlign(e) {
		e ||= "top", this.textProps.verticalAlign !== e && (this.textProps.verticalAlign = e, this.invalidateLayout());
	}
	get overflowSuffix() {
		return this.textProps.overflowSuffix;
	}
	set overflowSuffix(e) {
		e === void 0 && (e = "..."), this.textProps.overflowSuffix !== e && (this.textProps.overflowSuffix = e, this.invalidateLayout());
	}
	get wordBreak() {
		return this.textProps.wordBreak;
	}
	set wordBreak(e) {
		e ||= tt, this.textProps.wordBreak !== e && (this.textProps.wordBreak = e, this.invalidateLayout());
	}
	get offsetY() {
		return this.textProps.offsetY;
	}
	set offsetY(e) {
		e ||= 0, this.textProps.offsetY !== e && (this.textProps.offsetY = e, this.invalidateLayout());
	}
	get forceLoad() {
		return this.textProps.forceLoad;
	}
	set forceLoad(e) {
		this.textProps.forceLoad !== e && (this.textProps.forceLoad = e, this.setUpdateType(G.Local));
	}
	get richText() {
		return this.textProps.richText;
	}
	set richText(e) {
		this.textProps.richText !== e && (this.textProps.richText = e, this.invalidateLayout());
	}
	get renderInfo() {
		return this._renderInfo;
	}
	invalidateLayout() {
		this._layoutGenerated = !1, this.setUpdateType(G.Local);
	}
};
// node_modules/@lightningjs/renderer/dist/src/main-api/utils.js
function it(e) {
	let t = {
		boolean: !0,
		string: !0,
		number: !0,
		undefined: !0
	}, n = Object.keys(e);
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		if (!i) continue;
		let a = e[i], o = typeof a;
		o === "string" && a.length > 2048 && (console.warn(`Custom Data value for ${i} is too long, it will be truncated to 2048 characters`), e[i] = a.substring(0, 2048)), t[o] || (console.warn(`Custom Data value for ${i} is not a boolean, string, or number, it will be ignored`), delete e[i]);
	}
	return e;
}
// node_modules/@lightningjs/renderer/dist/src/core/lib/fps.js
var at = [
	20,
	40,
	60,
	80,
	100
], ot = 1e3, st = {
	start: 0,
	end: 0,
	total: 0,
	boundaries: [],
	count: {},
	increment(e) {
		this.total++;
		let t = this.boundaries;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (e <= r) {
				this.count[r]++;
				return;
			}
		}
		this.count.overflow++;
	},
	get averageFps() {
		return this.total / (this.end - this.start) * 1e3;
	}
};
function ct(e) {
	at = e.slice().sort((e, t) => e - t);
}
function lt(e) {
	ot = e;
}
function ut(e) {
	let t = Object.create(st);
	t.boundaries = at, t.start = e, t.end = e + ot, t.total = 0, t.count = Object.create(null);
	for (let e = 0; e < at.length; e++) {
		let n = at[e];
		t.count[n] = 0;
	}
	return t.count.overflow = 0, t;
}
// node_modules/@lightningjs/renderer/dist/src/core/Stage.js
var dt = class {
	clearRestoreTimeout() {
		this.restoreTimeoutHandle !== null && clearTimeout(this.restoreTimeoutHandle), this.restoreTimeoutHandle = null;
	}
	onContextLost() {
		if (this.contextState === "destroyed" || this.contextState === "lost") return;
		this.platform.suspendFrameLoop?.(), this.contextState = "lost", this.contextSuspended = !0, this.contextGeneration++, this.contextLostAt = this.platform.getTimeStamp(), this.pendingRestoreEvent = !1, this.txManager.invalidateContext(), this.txMemManager.invalidateContext(), this.clearRestoreTimeout();
		let e = this.contextGeneration, t = this.options.contextRestoreTimeout ?? 1e4;
		t > 0 && (this.restoreTimeoutHandle = setTimeout(() => {
			this.contextState === "lost" && this.contextGeneration === e && (this.restoreTimeoutHandle = null, this.eventBus.emit("contextRestoreFailed", {
				generation: e,
				error: /* @__PURE__ */ Error("WebGL context restoration timed out")
			}));
		}, t)), this.eventBus.emit("contextLost", { generation: this.contextGeneration });
	}
	onContextRestored() {
		if (this.contextState !== "lost" && this.contextState !== "failed") return !1;
		let e = this.contextGeneration;
		this.contextState = "restoring", this.clearRestoreTimeout();
		try {
			let t = this.renderer;
			if (t.restoreContext === void 0) throw Error("Renderer does not support context restoration");
			if (t.restoreContext(), this.shManager.restoreContext(), this.contextGeneration !== e || this.contextState !== "restoring" || (this.contextState = "running", this.txManager.restoreContext(), this.contextGeneration !== e || this.contextState !== "running")) return !1;
			this.lastFrameTime = 0, this.currentFrameTime = 0, this.root.setUpdateType(G.RenderBounds | G.Children);
			for (let e of t.rttNodes) e.hasRTTupdates = !0;
			return this.requestRenderListUpdate(), this.requestRender(), this.contextSuspended = !1, this.pendingRestoreEvent = !0, !0;
		} catch (t) {
			return this.contextGeneration === e && (this.contextState = "failed", this.contextSuspended = !0, this.eventBus.emit("contextRestoreFailed", {
				generation: e,
				error: t
			})), !1;
		}
	}
	onRecoveryFrameFailed(e) {
		return this.pendingRestoreEvent === !1 || this.contextState !== "running" ? !1 : (this.pendingRestoreEvent = !1, this.contextState = "failed", this.contextSuspended = !0, this.eventBus.emit("contextRestoreFailed", {
			generation: this.contextGeneration,
			error: e
		}), !0);
	}
	onRecoveryFrameCompleted() {
		this.pendingRestoreEvent !== !1 && this.contextState === "running" && (this.pendingRestoreEvent = !1, this.eventBus.emit("contextRestored", {
			generation: this.contextGeneration,
			duration: this.platform.getTimeStamp() - this.contextLostAt
		}));
	}
	constructor(e) {
		k(this, "options", void 0), k(this, "ready", void 0), k(this, "resolveReady", () => void 0), k(this, "firstFrameDrawn", !1), k(this, "contextState", "running"), k(this, "contextSuspended", !1), k(this, "contextGeneration", 0), k(this, "contextLostAt", 0), k(this, "pendingRestoreEvent", !1), k(this, "restoreTimeoutHandle", null), k(this, "animationManager", void 0), k(this, "txManager", void 0), k(this, "txMemManager", void 0), k(this, "textRenderers", {}), k(this, "fontHandlers", {}), k(this, "shManager", void 0), k(this, "renderer", void 0), k(this, "root", void 0), k(this, "interactiveNodes", /* @__PURE__ */ new Set()), k(this, "boundsMargin", void 0), k(this, "defShaderNode", null), k(this, "strictBound", void 0), k(this, "preloadBound", void 0), k(this, "defaultTexture", null), k(this, "pixelRatio", void 0), k(this, "activeAnimationCount", 0), k(this, "frameTickPayload", {
			time: 0,
			delta: 0
		}), k(this, "bufferMemory", 2e6), k(this, "platform", void 0), k(this, "calculateTextureCoord", void 0), k(this, "quadsPayload", { quads: 0 }), k(this, "targetFrameTime", 0), k(this, "eventBus", void 0), k(this, "startTime", 0), k(this, "deltaTime", 0), k(this, "lastFrameTime", 0), k(this, "currentFrameTime", 0), k(this, "elapsedTime", 0), k(this, "currentFrameCounter", null), k(this, "timedNodes", []), k(this, "clrColor", 0), k(this, "numQuadsRendered", 0), k(this, "renderRequested", !1), k(this, "frameEventQueue", []), k(this, "renderListNodes", []), k(this, "renderListOps", /* @__PURE__ */ new Uint8Array(256)), k(this, "renderListLen", 0), k(this, "renderListDirty", !0), k(this, "hasOnlyOneFontEngine", void 0), k(this, "hasOnlyCanvasFontEngine", void 0), k(this, "hasCanvasEngine", void 0), k(this, "initializedTextEngines", /* @__PURE__ */ new Set()), k(this, "singleFontEngine", null), k(this, "singleFontHandler", null), k(this, "contextSpy", null), this.options = e, this.ready = new Promise((e) => {
			this.resolveReady = e;
		});
		let { clearColor: t, appWidth: n, appHeight: r, boundsMargin: i, enableContextSpy: a, textureMemory: o, renderEngine: s, fontEngines: c, createImageBitmapSupport: l, platform: u, maxRetryCount: d } = e;
		this.platform = u, this.startTime = u.getTimeStamp(), this.eventBus = e.eventBus, this.targetFrameTime = e.targetFPS > 0 ? 1e3 / e.targetFPS : 0, this.txManager = new Ue(this, {
			createImageBitmapSupport: l,
			maxRetryCount: d
		}), this.txMemManager = new Ye(this, o), this.animationManager = new Oe(this), this.contextSpy = a ? new Je() : null, e.fpsBoundaries !== void 0 && ct(e.fpsBoundaries), lt(e.fpsUpdateInterval);
		let f = [
			0,
			0,
			0,
			0
		];
		i && (f = Array.isArray(i) ? i : [
			i,
			i,
			i,
			i
		]), this.boundsMargin = f, this.strictBound = L(0, 0, n, r), this.preloadBound = ae(this.strictBound, f), this.clrColor = t, this.pixelRatio = e.devicePhysicalPixelRatio * e.deviceLogicalPixelRatio, this.renderer = new s(this), this.txManager.renderer = this.renderer, this.shManager = new qe(this), this.defShaderNode = this.renderer.getDefaultShaderNode(), this.calculateTextureCoord = this.renderer.getTextureCoords !== void 0;
		let p = this.renderer.mode || "webgl";
		if (p === "canvas" && this.txMemManager.updateSettings({
			...o,
			criticalThreshold: 0,
			doNotExceedCriticalThreshold: !1
		}), this.createDefaultTexture(), x(p), this.hasOnlyOneFontEngine = c.length === 1, this.hasOnlyCanvasFontEngine = c.length === 1 && c[0].type === "canvas", this.hasCanvasEngine = !1, this.singleFontEngine = this.hasOnlyOneFontEngine ? c[0] : null, this.singleFontHandler = this.hasOnlyOneFontEngine ? c[0]?.font : null, this.singleFontEngine === null) c.filter((e) => {
			let t = e.type;
			return t === "sdf" && p === "canvas" ? (console.warn("MsdfTextRenderer is not compatible with Canvas renderer. Skipping..."), !1) : (t === "canvas" && (this.hasCanvasEngine = !0), !0);
		}).sort((e, t) => e.type === "sdf" ? -1 : 1).forEach((e) => {
			let t = e.type;
			this.textRenderers[t] = e, this.fontHandlers[t] = e.font;
		});
		else {
			let e = this.singleFontEngine, t = e.type;
			t === "sdf" && p === "canvas" ? console.warn("MsdfTextRenderer is not compatible with Canvas renderer. Skipping...") : (t === "canvas" && (this.hasCanvasEngine = !0), this.textRenderers[t] = e, this.fontHandlers[t] = e.font);
		}
		Object.keys(this.textRenderers).length === 0 && console.warn("No text renderers available. Your text will not render.");
		let m = new _e(this, {
			x: 0,
			y: 0,
			w: n,
			h: r,
			alpha: 1,
			autosize: !1,
			boundsMargin: null,
			clipping: !1,
			clipRadius: 0,
			color: 0,
			colorTop: 0,
			colorBottom: 0,
			colorLeft: 0,
			colorRight: 0,
			colorTl: 0,
			colorTr: 0,
			colorBl: 0,
			colorBr: 0,
			zIndex: 0,
			scaleX: 1,
			scaleY: 1,
			mountX: 0,
			mountY: 0,
			mount: 0,
			pivot: .5,
			pivotX: .5,
			pivotY: .5,
			rotation: 0,
			parent: null,
			texture: null,
			textureOptions: {},
			shader: this.defShaderNode,
			rtt: !1,
			src: null,
			scale: 1
		});
		this.root = m, e.autoStart === !0 && this.platform.startLoop(this);
	}
	setClearColor(e) {
		this.clearColor = e, this.renderer.updateClearColor(e), this.renderRequested = !0;
	}
	updateTargetFrameTime() {
		this.targetFrameTime = this.options.targetFPS > 0 ? 1e3 / this.options.targetFPS : 0;
	}
	updateFrameTime() {
		let e = this.platform.getTimeStamp();
		this.lastFrameTime = this.currentFrameTime, this.currentFrameTime = e, this.elapsedTime = e - this.startTime, this.deltaTime = this.lastFrameTime === 0 ? 100 / 6 : e - this.lastFrameTime, this.txManager.frameTime = e, this.txMemManager.frameTime = e, this.frameTickPayload.time = this.currentFrameTime, this.frameTickPayload.delta = this.deltaTime, this.eventBus.emitSafe("frameTick", this.frameTickPayload, this.platform.settings.handleLoopError);
	}
	createDefaultTexture() {
		this.defaultTexture = this.txManager.createTexture("ColorTexture", { color: 0xffffffff }), this.defaultTexture instanceof ke, this.txManager.loadTexture(this.defaultTexture, !0), this.defaultTexture.setRenderableOwner("stage", !0), this.defaultTexture.once("loaded", () => {
			this.requestRender();
		});
	}
	updateAnimations() {
		let { animationManager: e } = this;
		this.root && e.update(this.deltaTime);
	}
	hasSceneUpdates() {
		return !!this.root.updateType || this.renderRequested || this.txManager.hasUpdates();
	}
	drawFrame() {
		if (this.contextSuspended === !0) return;
		let { renderer: e, renderRequested: t, root: n } = this;
		if (n.updateType !== 0 && n.update(this.deltaTime, n.clippingRect), this.txManager.hasUpdates() === !0) {
			let e = this.options.maxTextureUploadsDuringAnimation, t = this.activeAnimationCount > 0 && e > 0 ? e : 0x7fffffff;
			this.txManager.processSome(this.options.textureProcessingTimeLimit, t), n.updateType !== 0 && n.update(this.deltaTime, n.clippingRect);
		}
		if (e.reset(), e.rttNodes.length > 0 && e.renderRTTNodes(), this.renderListDirty === !0) this.renderListLen = 0, this.renderListNodes.length = 0, this.buildRenderList(this.root), this.renderListDirty = !1;
		else {
			let t = this.renderListNodes, n = this.renderListOps, r = this.renderListLen;
			for (let i = 0; i < r; i++) {
				let r = n[i], a = t[i];
				r === 0 ? a.renderQuads(e) : r === 1 ? e.beginRoundedClip(a) : e.endRoundedClip(a);
			}
		}
		if (e.render(), this.calculateFps(), this.calculateQuads(), t === !0 && (this.renderRequested = !1), this.timedNodes.length > 0) {
			for (let e in this.timedNodes) if (this.timedNodes[e].isRenderable === !0) {
				this.requestRender();
				break;
			}
		}
		this.txMemManager.criticalCleanupRequested === !0 && this.txMemManager.cleanup(), this.firstFrameDrawn === !1 && (this.firstFrameDrawn = !0, this.resolveReady());
	}
	queueFrameEvent(e, t) {
		this.frameEventQueue.push([e, t]);
	}
	flushFrameEvents() {
		let e = this.platform.settings.handleLoopError;
		for (let [t, n] of this.frameEventQueue) this.eventBus.emitSafe(t, n, e);
		this.frameEventQueue = [];
	}
	calculateFps() {
		let { fpsUpdateInterval: e } = this.options;
		if (e > 0) {
			let e = this.currentFrameCounter, t = this.elapsedTime;
			e === null && (e = this.currentFrameCounter = ut(t)), e.increment(this.deltaTime), e.end <= t && (this.queueFrameEvent("fpsUpdate", {
				fps: Math.round(e.total / (t - e.start) * 1e3),
				contextSpyData: this.contextSpy?.getData() ?? null,
				frameCount: {
					boundaries: [].concat(e.boundaries),
					count: e.count,
					total: e.total
				}
			}), this.contextSpy?.reset(), this.currentFrameCounter = null);
		}
	}
	updateFpsUpdateInterval(e) {
		this.options.fpsUpdateInterval = e, lt(e), this.currentFrameCounter = null;
	}
	updateFpsBoundaries(e) {
		this.options.fpsBoundaries = e, ct(e), this.currentFrameCounter = null;
	}
	calculateQuads() {
		let e = this.renderer.getQuadCount();
		e && e !== this.numQuadsRendered && (this.numQuadsRendered = e, this.quadsPayload.quads = e, this.queueFrameEvent("quadsUpdate", this.quadsPayload));
	}
	requestRenderListUpdate() {
		this.renderListDirty !== !0 && (this.renderListDirty = !0, this.requestRender(), this.options.enableDirtyRepaints === !0 && this.renderer.invalidateQuadBuffer !== void 0 && this.renderer.invalidateQuadBuffer());
	}
	pushRenderOp(e, t) {
		let n = this.renderListLen;
		if (n >= this.renderListOps.length) {
			let e = new Uint8Array(this.renderListOps.length * 2);
			e.set(this.renderListOps), this.renderListOps = e;
		}
		this.renderListOps[n] = t, this.renderListNodes[n] = e, this.renderListLen = n + 1;
	}
	buildRenderList(e, t = !0) {
		let n = this.renderer, r = e.props.clipping === !0 && e.props.clipRadius > 0;
		r === !0 && (n.beginRoundedClip(e), t === !0 && this.pushRenderOp(e, 1)), e.isRenderable === !0 && (e.renderQuads(n), t === !0 && this.pushRenderOp(e, 0));
		let i = e.children;
		for (let e = 0, n = i.length; e < n; e++) {
			let n = i[e];
			n !== void 0 && n.worldAlpha !== 0 && n.renderState !== W.OutOfBounds && this.buildRenderList(n, t);
		}
		r === !0 && (n.endRoundedClip(e), t === !0 && this.pushRenderOp(e, 2));
	}
	addSubtreeQuads(e) {
		this.buildRenderList(e, !1);
	}
	requestRender() {
		this.renderRequested = !0;
	}
	ensureTextEngineInitialized(e) {
		if (this.initializedTextEngines.has(e)) return;
		let t = this.textRenderers[e];
		t !== void 0 && (t.init(this), this.initializedTextEngines.add(e));
	}
	resolveTextRenderer(e, t = null) {
		if (t !== null) {
			let n = String(t);
			return this.textRenderers[n] === void 0 ? (console.warn(`Text renderer override '${n}' not found.`), null) : (this.ensureTextEngineInitialized(n), this.fontHandlers[n]?.requestLoad?.(this, e.fontFamily), this.textRenderers[n]);
		}
		if (this.singleFontEngine !== null) {
			if (this.hasOnlyCanvasFontEngine === !0) return this.ensureTextEngineInitialized("canvas"), this.fontHandlers.canvas?.requestLoad?.(this, e.fontFamily), this.singleFontEngine;
			if (this.singleFontHandler?.canRenderFont(e) === !0) {
				let t = this.singleFontEngine.type;
				return this.ensureTextEngineInitialized(t), this.singleFontHandler?.requestLoad?.(this, e.fontFamily), this.singleFontEngine;
			}
			return console.warn("Text renderer cannot render font", e), null;
		}
		return this.fontHandlers.sdf?.canRenderFont(e) === !0 ? (this.ensureTextEngineInitialized("sdf"), this.fontHandlers.sdf?.requestLoad?.(this, e.fontFamily), this.textRenderers.sdf || null) : this.hasCanvasEngine === !0 ? (this.ensureTextEngineInitialized("canvas"), this.fontHandlers.canvas?.requestLoad?.(this, e.fontFamily), this.textRenderers.canvas || null) : (console.warn("No text renderers available. Your text will not render."), null);
	}
	createNode(e) {
		let t = this.resolveNodeDefaults(e);
		return new _e(this, t);
	}
	createTextNode(e) {
		let t = e.fontSize || 16, n = Object.assign(this.resolveNodeDefaults(e), {
			text: e.text || "",
			textRendererOverride: e.textRendererOverride || null,
			fontSize: t,
			fontFamily: e.fontFamily || "sans-serif",
			fontStyle: e.fontStyle || "normal",
			textAlign: e.textAlign || "left",
			offsetY: e.offsetY || 0,
			letterSpacing: e.letterSpacing || 0,
			lineHeight: e.lineHeight || 1.2,
			maxLines: e.maxLines || 0,
			verticalAlign: e.verticalAlign || "top",
			overflowSuffix: e.overflowSuffix || "...",
			wordBreak: e.wordBreak || "break-word",
			contain: e.contain || "none",
			maxWidth: e.maxWidth || 0,
			maxHeight: e.maxHeight || 0,
			forceLoad: e.forceLoad || !1,
			richText: e.richText ?? !1
		}), r = this.resolveTextRenderer(n, n.textRendererOverride);
		if (!r) throw Error(`No compatible text renderer found for ${n.fontFamily}`);
		return new rt(this, n, r);
	}
	setBoundsMargin(e) {
		this.boundsMargin = Array.isArray(e) ? e : [
			e,
			e,
			e,
			e
		], this.root.setUpdateType(G.RenderBounds);
	}
	updateViewportBounds() {
		let { appWidth: e, appHeight: t } = this.options;
		this.strictBound = L(0, 0, e, t), this.preloadBound = ae(this.strictBound, this.boundsMargin), this.root.setUpdateType(G.RenderBounds | G.Children), this.root.childUpdateType |= G.RenderBounds;
	}
	findNodesAtPoint(e) {
		let t = e.x / this.options.deviceLogicalPixelRatio, n = e.y / this.options.deviceLogicalPixelRatio, r = [];
		for (let e of this.interactiveNodes) e.isRenderable !== !1 && ie(t, n, e.renderBound) === !0 && r.push(e);
		return r;
	}
	getNodeFromPosition(e) {
		let t = this.findNodesAtPoint(e);
		if (t.length === 0) return null;
		let n = t[t.length - 1];
		for (let e = 0; e < t.length; e++) t[e].zIndex > n.zIndex && (n = t[e]);
		return n || null;
	}
	trackTimedNode(e) {
		this.timedNodes[e.id] === void 0 && (this.timedNodes[e.id] = e);
	}
	untrackTimedNode(e) {
		this.timedNodes[e.id] !== void 0 && delete this.timedNodes[e.id];
	}
	resolveNodeDefaults(e) {
		let { colorTop: t, colorBottom: n, colorLeft: r, colorRight: i } = e, a = e.color ?? 0xffffffff, o = t ?? a, s = n ?? a, c = r ?? a, l = i ?? a, u = e.colorTl ?? t ?? r ?? a, d = e.colorTr ?? t ?? i ?? a, f = e.colorBl ?? n ?? r ?? a, p = e.colorBr ?? n ?? i ?? a, m = e.scale ?? null, h = e.mount ?? 0, g = e.pivot ?? .5, _ = this.options.inspector ? it(e.data ?? {}) : {};
		return {
			x: e.x ?? 0,
			y: e.y ?? 0,
			w: e.w ?? 0,
			h: e.h ?? 0,
			alpha: e.alpha ?? 1,
			autosize: e.autosize ?? !1,
			boundsMargin: e.boundsMargin ?? null,
			clipping: e.clipping ?? !1,
			clipRadius: e.clipRadius ?? 0,
			color: a,
			colorTop: o,
			colorBottom: s,
			colorLeft: c,
			colorRight: l,
			colorTl: u,
			colorTr: d,
			colorBl: f,
			colorBr: p,
			zIndex: e.zIndex ?? 0,
			parent: e.parent ?? null,
			texture: e.texture ?? null,
			textureOptions: e.textureOptions ?? {},
			shader: e.shader ?? this.defShaderNode,
			src: e.src ?? null,
			srcHeight: e.srcHeight,
			srcWidth: e.srcWidth,
			srcX: e.srcX,
			srcY: e.srcY,
			scale: m,
			scaleX: e.scaleX ?? m ?? 1,
			scaleY: e.scaleY ?? m ?? 1,
			mount: h,
			mountX: e.mountX ?? h,
			mountY: e.mountY ?? h,
			pivot: g,
			pivotX: e.pivotX ?? g,
			pivotY: e.pivotY ?? g,
			rotation: e.rotation ?? 0,
			rtt: e.rtt ?? !1,
			data: _,
			imageType: e.imageType,
			interactive: e.interactive ?? !1
		};
	}
	cleanup(e = !1) {
		this.txMemManager.cleanup(e);
	}
	destroy() {
		this.clearRestoreTimeout(), this.contextState = "destroyed", this.contextSuspended = !0, this.contextGeneration++, this.platform.suspendFrameLoop?.(), this.resolveReady(), this.platform.stopLoop(), this.root.destroy(), this.txMemManager.destroy(), this.txManager.destroy(), this.renderer.destroy();
		for (let e in this.textRenderers) this.textRenderers[e].clearCache();
	}
	set clearColor(e) {
		this.renderer.updateClearColor(e), this.renderRequested = !0, this.clrColor = e;
	}
	get clearColor() {
		return this.clrColor;
	}
	async loadFont(e, t) {
		let n = String(e), r = this.fontHandlers[n];
		if (!r) throw Error(`Font handler for renderer type '${n}' not found. Available types: ${Object.keys(this.fontHandlers).join(", ")}`);
		return r.loadFont(this, t);
	}
	async preloadFont(e, t) {
		let n = String(e), r = this.fontHandlers[n];
		if (!r) throw Error(`Font handler for renderer type '${n}' not found. Available types: ${Object.keys(this.fontHandlers).join(", ")}`);
		return r.preloadFont === void 0 ? r.loadFont(this, t) : r.preloadFont(this, t);
	}
}, ft = class {
	constructor(e = {}) {
		k(this, "settings", void 0), k(this, "glw", null), k(this, "canvas", null), this.settings = {
			numImageWorkers: e.numImageWorkers ?? 2,
			forceWebGL2: e.forceWebGL2 ?? !1,
			handleLoopError: e.handleLoopError
		}, this.canvas = e.canvas || this.createCanvas();
	}
}, pt = class {
	constructor(e, t) {
		k(this, "imageWorkersEnabled", !0), k(this, "messageManager", {}), k(this, "workers", []), k(this, "workerLoad", []), k(this, "nextId", 0), k(this, "maxWorkers", void 0), k(this, "workerFactory", void 0), k(this, "blobURL", void 0), this.maxWorkers = Math.max(1, e), this.workerFactory = t, this.blobURL = this.createBlobURL(t);
	}
	isLegacyResponse(e) {
		return e.data instanceof Blob;
	}
	createImageFromBlob(e) {
		return new Promise((t, n) => {
			let r = URL.createObjectURL(e), i = new Image();
			i.onload = () => {
				URL.revokeObjectURL(r), t({
					data: i,
					premultiplied: !1
				});
			}, i.onerror = () => {
				URL.revokeObjectURL(r), n(/* @__PURE__ */ Error("Image loading failed for legacy worker response."));
			}, i.src = r;
		});
	}
	handleMessage(e, t) {
		let { id: n, data: r, error: i } = e.data, a = this.messageManager[n];
		if (this.workerLoad[t] && this.workerLoad[t]--, a) {
			let [e, t] = a;
			delete this.messageManager[n], i ? t(Error(i)) : this.isLegacyResponse(r) ? this.createImageFromBlob(r.data).then(e).catch(t) : e(r);
		}
	}
	createBlobURL(e) {
		let t = `(${e.toString()})()`;
		t = t.replace("\"use strict\";", "");
		let n = new Blob([t], { type: "application/javascript" });
		return (self.URL ? URL : webkitURL).createObjectURL(n);
	}
	addWorker() {
		if (this.workers.length >= this.maxWorkers) return -1;
		let e = new Worker(this.blobURL), t = this.workers.length;
		return e.onmessage = (e) => this.handleMessage(e, t), this.workers.push(e), this.workerLoad.push(0), t;
	}
	getNextWorkerIndex() {
		if (this.workers.length === 0) return this.addWorker();
		let e = 99, t = 0;
		for (let n = 0; n < this.workers.length; n++) {
			let r = this.workerLoad[n] || 0;
			if (r === 0) return n;
			r < e && (e = r, t = n);
		}
		let n = this.addWorker();
		return n === -1 ? t : n;
	}
	getImage(e, t, n, r, i, a) {
		return new Promise((o, s) => {
			if (this.workers) {
				let c = this.nextId++;
				this.messageManager[c] = [o, s];
				let l = this.getNextWorkerIndex();
				if (l !== -1) {
					let o = this.workers[l];
					if (o === void 0) {
						delete this.messageManager[c], s(/* @__PURE__ */ Error("No image worker available."));
						return;
					}
					this.workerLoad[l] = (this.workerLoad[l] ?? 0) + 1, o.postMessage({
						id: c,
						src: e,
						premultiplyAlpha: t,
						sx: n,
						sy: r,
						sw: i,
						sh: a
					});
				}
			}
		});
	}
};
// node_modules/@lightningjs/renderer/dist/src/core/platforms/web/lib/ImageWorkerDefault.js
function mt() {
	function e(e, t, n, r, i, a) {
		return new Promise(function(o, s) {
			var c = new XMLHttpRequest();
			c.open("GET", e, !0), c.responseType = "blob", c.onload = function() {
				if (c.status !== 200 && c.status !== 0) return s(/* @__PURE__ */ Error(`Image loading failed. HTTP status code: ${c.status || "N/A"}. URL: ${e}`));
				var l = c.response;
				i !== null && a !== null ? createImageBitmap(l, n || 0, r || 0, i, a, {
					premultiplyAlpha: t ? "premultiply" : "none",
					colorSpaceConversion: "none",
					imageOrientation: "none"
				}).then(function(e) {
					o({
						data: e,
						premultiplied: t
					});
				}).catch(function(e) {
					s(e);
				}) : createImageBitmap(l, {
					premultiplyAlpha: t ? "premultiply" : "none",
					colorSpaceConversion: "none",
					imageOrientation: "none"
				}).then(function(e) {
					o({
						data: e,
						premultiplied: t
					});
				}).catch(function(e) {
					s(e);
				});
			}, c.onerror = function() {
				s(/* @__PURE__ */ Error("Network error occurred while trying to fetch the image."));
			}, c.send();
		});
	}
	self.onmessage = (t) => {
		var n = t.data.src, r = t.data.id;
		e(n, t.data.premultiplyAlpha, t.data.sx, t.data.sy, t.data.sw, t.data.sh).then(function(e) {
			self.postMessage({
				id: r,
				src: n,
				data: e
			}, [e.data]);
		}).catch(function(e) {
			self.postMessage({
				id: r,
				src: n,
				error: e.message
			});
		});
	};
}
// node_modules/@lightningjs/renderer/dist/src/core/platforms/web/lib/utils.js
var ht = /^(data|ftps?|https?):/;
function gt(e) {
	return e.startsWith("data:") === !0;
}
function _t(e) {
	e = e.replace(/^data:/, "");
	let t = e.match(/image\/[^;]+/)?.[0] || "", n = e.replace(/^[^,]+,/, ""), r = 1024, i = atob(n), a = i.length, o = Math.ceil(a / r), s = Array(o);
	for (let e = 0; e < o; ++e) {
		let t = e * r, n = Math.min(t + r, a), o = Array(n - t);
		for (let e = t, r = 0; e < n; ++r, ++e) o[r] = i[e]?.charCodeAt(0);
		s[e] = new Uint8Array(o);
	}
	return new Blob(s, { type: t });
}
function vt(e) {
	if (self.location.protocol === "file:" && !ht.test(e)) {
		let t = self.location.pathname.split("/");
		t.pop();
		let n = t.join("/"), r = self.location.protocol + "//" + n;
		return e.charAt(0) === "." && (e = e.slice(1)), e.charAt(0) === "/" && (e = e.slice(1)), r + "/" + e;
	}
	return new URL(e, self.location.href).href;
}
function yt(e, t = !1) {
	let n = {
		alpha: !0,
		antialias: !1,
		depth: !1,
		stencil: !0,
		desynchronized: !1,
		powerPreference: "high-performance",
		premultipliedAlpha: !0,
		preserveDrawingBuffer: !1
	}, r = e.getContext(t ? "webgl2" : "webgl", n) || e.getContext("experimental-webgl", n);
	if (!r) throw Error("Unable to create WebGL context");
	return r;
}
// node_modules/@lightningjs/renderer/dist/src/core/platforms/web/lib/textureSvg.js
var bt = (e, t, n, r, i, a, o) => new Promise((s, c) => {
	let l = document.createElement("canvas"), u = l.getContext("2d");
	u.imageSmoothingEnabled = !0;
	let d = new Image();
	d.onload = () => {
		let e = r ?? 0, c = i ?? 0, f = t || d.width, p = n || d.height;
		l.width = f, l.height = p, u.drawImage(d, 0, 0, f, p), s({
			data: u.getImageData(e, c, a ?? f, o ?? p),
			premultiplied: !1
		});
	}, d.onerror = (e) => {
		c(e);
	}, d.src = e;
}), xt = 55727696, St = {
	0: 35841,
	1: 35843,
	2: 35840,
	3: 35842,
	6: 36196,
	7: 33776,
	8: 33778,
	9: 33778,
	10: 33779,
	11: 33779
}, Ct = 0x5ca1ab13, wt = {
	"4x4": 37808,
	"5x5": 37809,
	"6x6": 37810,
	"8x8": 37811,
	"10x10": 37812,
	"12x12": 37813
}, Tt = [
	171,
	75,
	84,
	88,
	32,
	49,
	49,
	187,
	13,
	10,
	26,
	10
], Et = async (e) => {
	try {
		let t = await fetch(e);
		if (!t.ok) throw Error(`Failed to fetch compressed texture: ${t.status} ${t.statusText}`);
		let n = await t.arrayBuffer();
		if (n.byteLength < 16) throw Error(`File too small to be a valid compressed texture (${n.byteLength} bytes). Expected at least 16 bytes for header inspection.`);
		let r = new DataView(n), i = r.getUint32(0, !0);
		if (i === xt) return jt(r);
		if (i === Ct) return Ot(r);
		let a = !0;
		for (let e = 0; e < Tt.length; e++) if (r.getUint8(e) !== Tt[e]) {
			a = !1;
			break;
		}
		if (a === !0) return kt(r);
		throw Error("Unrecognized compressed texture format");
	} catch (t) {
		throw Error(`Failed to load compressed texture from ${e}: ${t}`);
	}
};
function Dt(e, t) {
	return e.getUint8(t) + (e.getUint8(t + 1) << 8) + (e.getUint8(t + 2) << 16);
}
var Ot = async function(e) {
	let t = e.getUint8(4), n = e.getUint8(5), r = Dt(e, 7), i = Dt(e, 10);
	if (r === 0 || i === 0) throw Error(`Invalid ASTC texture dimensions: ${r}x${i}`);
	let a = Math.ceil(r / t) * Math.ceil(i / n) * 16, o = e.byteLength - 16;
	if (a !== o) throw Error(`Invalid ASTC texture data size: expected ${a}, got ${o}`);
	let s = wt[`${t}x${n}`];
	if (s === void 0) throw Error(`Unsupported ASTC block size: ${t}x${n}`);
	let c = e.buffer, l = [];
	return l.push(c.slice(16)), {
		data: {
			blockInfo: Bt[s],
			glInternalFormat: s,
			mipmaps: l,
			w: r,
			h: i,
			type: "ASTC"
		},
		premultiplied: !1
	};
}, kt = async function(e) {
	let t = e.getUint32(12, !0), n = t === 67305985;
	if (n === !1 && t !== 16909060) throw Error("Invalid KTX endianness value");
	let r = e.getUint32(16, n), i = e.getUint32(24, n);
	if (r !== 0 || i !== 0) throw Error(`KTX texture is not compressed (glType: ${r}, glFormat: ${i})`);
	let a = e.getUint32(28, n);
	if (Bt[a] === void 0) throw Error(`Unsupported KTX compressed texture format: 0x${a.toString(16)}`);
	let o = e.getUint32(36, n), s = e.getUint32(40, n);
	if (o === 0 || s === 0) throw Error(`Invalid KTX texture dimensions: ${o}x${s}`);
	let c = e.getUint32(56, n);
	if (c === 0) throw Error("KTX texture has no mipmap levels");
	let l = e.getUint32(60, n), u = [], d = e.buffer, f = 64 + l;
	if (f > e.byteLength) throw Error("Invalid KTX file: key/value data exceeds file size");
	for (let t = 0; t < c; t++) {
		let t = e.getUint32(f, n);
		f += 4;
		let r = f + t;
		u.push(d.slice(f, r)), f = r, f % 4 != 0 && (f += 4 - f % 4);
	}
	return {
		data: {
			blockInfo: Bt[a],
			glInternalFormat: a,
			mipmaps: u,
			w: o,
			h: s,
			type: "KTX"
		},
		premultiplied: !1
	};
};
function At(e, t, n) {
	return Math.max(e, n === 2 ? 16 : 8) * Math.max(t, 8) * n / 8;
}
var jt = async function(e) {
	let t = e.getUint32(8, !0), n = St[t];
	if (n === void 0) throw Error(`Unsupported PVR pixel format: 0x${t.toString(16)}`);
	let r = e.getInt32(24, !0), i = e.getInt32(28, !0);
	if (i === 0 || r === 0) throw Error(`Invalid PVR texture dimensions: ${i}x${r}`);
	let a = e.getInt32(44, !0), o = e.getUint32(48, !0), s = e.buffer, c = 52 + o;
	if (c > s.byteLength) throw Error("Invalid PVR file: metadata exceeds file size");
	let l = [], u = Bt[n];
	for (let n = 0; n < a; n++) {
		let a = e.getUint32(c, !0), o = s.byteLength - (c + 4);
		if (a > 0 && a <= o) {
			c += 4;
			let e = c, t = c + a;
			l.push(s.slice(e, t)), c = t, c = c + 3 & -4;
		} else if (t === 0 || t === 1 || t === 2 || t === 3) {
			let e = t === 0 || t === 1 ? 2 : 4, a = At(i >> n, r >> n, e);
			l.push(s.slice(c, c + a)), c += a, c = c + 3 & -4;
		} else if (u !== void 0) {
			let e = Math.ceil((i >> n) / u.width) * Math.ceil((r >> n) / u.height) * u.bytes;
			l.push(s.slice(c, c + e)), c += e, c = c + 3 & -4;
		}
	}
	return {
		data: {
			blockInfo: Bt[n],
			glInternalFormat: n,
			mipmaps: l,
			w: i,
			h: r,
			type: "PVR"
		},
		premultiplied: !1
	};
}, Mt = {
	width: 4,
	height: 4,
	bytes: 8
}, Nt = {
	width: 4,
	height: 4,
	bytes: 16
}, Pt = {
	width: 5,
	height: 5,
	bytes: 16
}, Ft = {
	width: 6,
	height: 6,
	bytes: 16
}, It = {
	width: 8,
	height: 4,
	bytes: 8
}, Lt = {
	width: 8,
	height: 8,
	bytes: 16
}, Rt = {
	width: 10,
	height: 10,
	bytes: 16
}, zt = {
	width: 12,
	height: 12,
	bytes: 16
}, Bt = {
	33776: Mt,
	33777: Mt,
	33778: Nt,
	33779: Nt,
	36196: Mt,
	37492: Mt,
	37493: Mt,
	37496: Nt,
	37497: Nt,
	35840: Mt,
	35842: Mt,
	35841: It,
	35843: It,
	37808: Nt,
	37840: Nt,
	37809: Pt,
	37841: Pt,
	37810: Ft,
	37842: Ft,
	37811: Lt,
	37843: Lt,
	37812: Rt,
	37844: Rt,
	37813: zt,
	37845: zt
}, Vt = class {
	isContextLost() {
		return !1;
	}
}, Ht = class extends Vt {
	constructor(e) {
		super(), k(this, "gl", void 0), k(this, "activeTextureUnit", 0), k(this, "texture2dUnits", void 0), k(this, "texture2dParams", /* @__PURE__ */ new WeakMap()), k(this, "scissorEnabled", void 0), k(this, "scissorX", void 0), k(this, "scissorY", void 0), k(this, "scissorWidth", void 0), k(this, "scissorHeight", void 0), k(this, "stencilTestEnabled", void 0), k(this, "stencilFuncMode", void 0), k(this, "stencilFuncRef", void 0), k(this, "stencilFuncMask", void 0), k(this, "stencilOpFail", void 0), k(this, "stencilOpZFail", void 0), k(this, "stencilOpZPass", void 0), k(this, "stencilMaskValue", void 0), k(this, "colorMaskR", void 0), k(this, "colorMaskG", void 0), k(this, "colorMaskB", void 0), k(this, "colorMaskA", void 0), k(this, "blendEnabled", void 0), k(this, "blendSrcRgb", void 0), k(this, "blendDstRgb", void 0), k(this, "blendSrcAlpha", void 0), k(this, "blendDstAlpha", void 0), k(this, "boundArrayBuffer", void 0), k(this, "curProgram", void 0), k(this, "curUniformLocations", {}), k(this, "curVertexArray", null), k(this, "attribTables", /* @__PURE__ */ new Map()), k(this, "extCache", /* @__PURE__ */ new Map()), k(this, "canvas", void 0), k(this, "MAX_RENDERBUFFER_SIZE", void 0), k(this, "MAX_TEXTURE_SIZE", void 0), k(this, "MAX_VIEWPORT_DIMS", void 0), k(this, "MAX_VERTEX_TEXTURE_IMAGE_UNITS", void 0), k(this, "MAX_TEXTURE_IMAGE_UNITS", void 0), k(this, "MAX_COMBINED_TEXTURE_IMAGE_UNITS", void 0), k(this, "MAX_VERTEX_ATTRIBS", void 0), k(this, "MAX_VARYING_VECTORS", void 0), k(this, "MAX_VERTEX_UNIFORM_VECTORS", void 0), k(this, "MAX_FRAGMENT_UNIFORM_VECTORS", void 0), k(this, "TEXTURE_MAG_FILTER", void 0), k(this, "TEXTURE_MIN_FILTER", void 0), k(this, "TEXTURE_WRAP_S", void 0), k(this, "TEXTURE_WRAP_T", void 0), k(this, "LINEAR", void 0), k(this, "LINEAR_MIPMAP_LINEAR", void 0), k(this, "CLAMP_TO_EDGE", void 0), k(this, "RGB", void 0), k(this, "RGBA", void 0), k(this, "UNSIGNED_BYTE", void 0), k(this, "UNPACK_PREMULTIPLY_ALPHA_WEBGL", void 0), k(this, "UNPACK_FLIP_Y_WEBGL", void 0), k(this, "FLOAT", void 0), k(this, "TRIANGLES", void 0), k(this, "UNSIGNED_SHORT", void 0), k(this, "ONE", void 0), k(this, "ONE_MINUS_SRC_ALPHA", void 0), k(this, "VERTEX_SHADER", void 0), k(this, "FRAGMENT_SHADER", void 0), k(this, "STATIC_DRAW", void 0), k(this, "COMPILE_STATUS", void 0), k(this, "LINK_STATUS", void 0), k(this, "DYNAMIC_DRAW", void 0), k(this, "COLOR_ATTACHMENT0", void 0), k(this, "INVALID_ENUM", void 0), k(this, "INVALID_OPERATION", void 0), k(this, "STENCIL_TEST", void 0), k(this, "ALWAYS", void 0), k(this, "EQUAL", void 0), k(this, "KEEP", void 0), k(this, "REPLACE", void 0), k(this, "INCR", void 0), k(this, "DECR", void 0), k(this, "STENCIL_BUFFER_BIT", void 0), k(this, "isWebGl2", void 0), this.gl = e, this.isWebGl2 = typeof WebGL2RenderingContext < "u" && e instanceof WebGL2RenderingContext, this.activeTextureUnit = e.getParameter(e.ACTIVE_TEXTURE) - e.TEXTURE0;
		let t = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS);
		this.texture2dUnits = Array(t).fill(void 0).map((t, n) => (this.activeTexture(n), e.getParameter(e.TEXTURE_BINDING_2D))), this.activeTexture(this.activeTextureUnit), this.scissorEnabled = e.isEnabled(e.SCISSOR_TEST);
		let n = e.getParameter(e.SCISSOR_BOX);
		this.scissorX = n[0], this.scissorY = n[1], this.scissorWidth = n[2], this.scissorHeight = n[3], this.stencilTestEnabled = e.isEnabled(e.STENCIL_TEST), this.stencilFuncMode = e.getParameter(e.STENCIL_FUNC), this.stencilFuncRef = e.getParameter(e.STENCIL_REF), this.stencilFuncMask = e.getParameter(e.STENCIL_VALUE_MASK), this.stencilOpFail = e.getParameter(e.STENCIL_FAIL), this.stencilOpZFail = e.getParameter(e.STENCIL_PASS_DEPTH_FAIL), this.stencilOpZPass = e.getParameter(e.STENCIL_PASS_DEPTH_PASS), this.stencilMaskValue = e.getParameter(e.STENCIL_WRITEMASK);
		let r = e.getParameter(e.COLOR_WRITEMASK);
		this.colorMaskR = r[0], this.colorMaskG = r[1], this.colorMaskB = r[2], this.colorMaskA = r[3], this.blendEnabled = e.isEnabled(e.BLEND), this.blendSrcRgb = e.getParameter(e.BLEND_SRC_RGB), this.blendDstRgb = e.getParameter(e.BLEND_DST_RGB), this.blendSrcAlpha = e.getParameter(e.BLEND_SRC_ALPHA), this.blendDstAlpha = e.getParameter(e.BLEND_DST_ALPHA), this.boundArrayBuffer = e.getParameter(e.ARRAY_BUFFER_BINDING), this.curProgram = e.getParameter(e.CURRENT_PROGRAM), this.canvas = e.canvas, this.curVertexArray = this.isWebGl2 === !0 ? e.getParameter(e.VERTEX_ARRAY_BINDING) : null, this.initAttribTable(this.curVertexArray), this.MAX_RENDERBUFFER_SIZE = e.MAX_RENDERBUFFER_SIZE, this.MAX_TEXTURE_SIZE = e.MAX_TEXTURE_SIZE, this.MAX_VIEWPORT_DIMS = e.MAX_VIEWPORT_DIMS, this.MAX_VERTEX_TEXTURE_IMAGE_UNITS = e.MAX_VERTEX_TEXTURE_IMAGE_UNITS, this.MAX_TEXTURE_IMAGE_UNITS = e.MAX_TEXTURE_IMAGE_UNITS, this.MAX_COMBINED_TEXTURE_IMAGE_UNITS = e.MAX_COMBINED_TEXTURE_IMAGE_UNITS, this.MAX_VERTEX_ATTRIBS = e.MAX_VERTEX_ATTRIBS, this.MAX_VARYING_VECTORS = e.MAX_VARYING_VECTORS, this.MAX_VERTEX_UNIFORM_VECTORS = e.MAX_VERTEX_UNIFORM_VECTORS, this.MAX_FRAGMENT_UNIFORM_VECTORS = e.MAX_FRAGMENT_UNIFORM_VECTORS, this.TEXTURE_MAG_FILTER = e.TEXTURE_MAG_FILTER, this.TEXTURE_MIN_FILTER = e.TEXTURE_MIN_FILTER, this.TEXTURE_WRAP_S = e.TEXTURE_WRAP_S, this.TEXTURE_WRAP_T = e.TEXTURE_WRAP_T, this.LINEAR = e.LINEAR, this.LINEAR_MIPMAP_LINEAR = e.LINEAR_MIPMAP_LINEAR, this.CLAMP_TO_EDGE = e.CLAMP_TO_EDGE, this.RGB = e.RGB, this.RGBA = e.RGBA, this.UNSIGNED_BYTE = e.UNSIGNED_BYTE, this.UNPACK_PREMULTIPLY_ALPHA_WEBGL = e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.UNPACK_FLIP_Y_WEBGL = e.UNPACK_FLIP_Y_WEBGL, this.FLOAT = e.FLOAT, this.TRIANGLES = e.TRIANGLES, this.UNSIGNED_SHORT = e.UNSIGNED_SHORT, this.ONE = e.ONE, this.ONE_MINUS_SRC_ALPHA = e.ONE_MINUS_SRC_ALPHA, this.MAX_VERTEX_TEXTURE_IMAGE_UNITS = e.MAX_VERTEX_TEXTURE_IMAGE_UNITS, this.TRIANGLES = e.TRIANGLES, this.UNSIGNED_SHORT = e.UNSIGNED_SHORT, this.VERTEX_SHADER = e.VERTEX_SHADER, this.FRAGMENT_SHADER = e.FRAGMENT_SHADER, this.STATIC_DRAW = e.STATIC_DRAW, this.COMPILE_STATUS = e.COMPILE_STATUS, this.LINK_STATUS = e.LINK_STATUS, this.DYNAMIC_DRAW = e.DYNAMIC_DRAW, this.COLOR_ATTACHMENT0 = e.COLOR_ATTACHMENT0, this.INVALID_ENUM = e.INVALID_ENUM, this.INVALID_OPERATION = e.INVALID_OPERATION, this.STENCIL_TEST = e.STENCIL_TEST, this.ALWAYS = e.ALWAYS, this.EQUAL = e.EQUAL, this.KEEP = e.KEEP, this.REPLACE = e.REPLACE, this.INCR = e.INCR, this.DECR = e.DECR, this.STENCIL_BUFFER_BIT = e.STENCIL_BUFFER_BIT;
	}
	attribTable() {
		let e = this.attribTables.get(this.curVertexArray);
		return e === void 0 && (e = {
			enabled: Array(this.MAX_VERTEX_ATTRIBS).fill(!1),
			pointers: Array(this.MAX_VERTEX_ATTRIBS).fill(null),
			elementBuffer: null
		}, this.attribTables.set(this.curVertexArray, e)), e;
	}
	initAttribTable(e) {
		let t = this.gl, n = t.getParameter(t.MAX_VERTEX_ATTRIBS), r = Array(n).fill(!1), i = Array(n).fill(null);
		for (let e = 0; e < n; e++) if (t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_ENABLED) === !0) {
			r[e] = !0;
			let n = t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
			n !== null && (i[e] = {
				buffer: n,
				size: t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_SIZE),
				type: t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_TYPE),
				normalized: t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_NORMALIZED),
				stride: t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_STRIDE),
				offset: t.getVertexAttrib(e, t.VERTEX_ATTRIB_ARRAY_POINTER)
			});
		}
		let a = t.getParameter(t.ELEMENT_ARRAY_BUFFER_BINDING);
		this.attribTables.set(e, {
			enabled: r,
			pointers: i,
			elementBuffer: a
		});
	}
	activeTexture(e) {
		this.activeTextureUnit !== e && (this.gl.activeTexture(e + this.gl.TEXTURE0), this.activeTextureUnit = e);
	}
	bindTexture(e) {
		this.texture2dUnits[this.activeTextureUnit] !== e && (this.texture2dUnits[this.activeTextureUnit] = e, this.gl.bindTexture(this.gl.TEXTURE_2D, e));
	}
	_getActiveTexture() {
		return this.texture2dUnits[this.activeTextureUnit];
	}
	texParameteri(e, t) {
		let n = this._getActiveTexture();
		if (!n) throw Error("No active texture");
		let r = this.texture2dParams.get(n);
		r || (r = {}, this.texture2dParams.set(n, r)), r[e] !== t && (r[e] = t, this.gl.texParameteri(this.gl.TEXTURE_2D, e, t));
	}
	texImage2D(e, t, n, r, i, a, o, s) {
		a ? this.gl.texImage2D(this.gl.TEXTURE_2D, e, t, n, r, i, a, o, s) : this.gl.texImage2D(this.gl.TEXTURE_2D, e, t, n, r, i);
	}
	compressedTexImage2D(e, t, n, r, i, a) {
		this.gl.compressedTexImage2D(this.gl.TEXTURE_2D, e, t, n, r, i, a);
	}
	pixelStorei(e, t) {
		this.gl.pixelStorei(e, t);
	}
	generateMipmap() {
		this.gl.generateMipmap(this.gl.TEXTURE_2D);
	}
	createTexture() {
		return this.gl.createTexture();
	}
	deleteTexture(e) {
		e && this.texture2dParams.delete(e), this.gl.deleteTexture(e);
	}
	deleteFramebuffer(e) {
		this.gl.deleteFramebuffer(e);
	}
	viewport(e, t, n, r) {
		this.gl.viewport(e, t, n, r);
	}
	clearColor(e, t, n, r) {
		this.gl.clearColor(e, t, n, r);
	}
	setScissorTest(e) {
		e !== this.scissorEnabled && (e ? this.gl.enable(this.gl.SCISSOR_TEST) : this.gl.disable(this.gl.SCISSOR_TEST), this.scissorEnabled = e);
	}
	scissor(e, t, n, r) {
		(e !== this.scissorX || t !== this.scissorY || n !== this.scissorWidth || r !== this.scissorHeight) && (this.gl.scissor(e, t, n, r), this.scissorX = e, this.scissorY = t, this.scissorWidth = n, this.scissorHeight = r);
	}
	setBlend(e) {
		e !== this.blendEnabled && (e ? this.gl.enable(this.gl.BLEND) : this.gl.disable(this.gl.BLEND), this.blendEnabled = e);
	}
	setStencilTest(e) {
		e !== this.stencilTestEnabled && (e === !0 ? this.gl.enable(this.gl.STENCIL_TEST) : this.gl.disable(this.gl.STENCIL_TEST), this.stencilTestEnabled = e);
	}
	stencilFunc(e, t, n) {
		(e !== this.stencilFuncMode || t !== this.stencilFuncRef || n !== this.stencilFuncMask) && (this.gl.stencilFunc(e, t, n), this.stencilFuncMode = e, this.stencilFuncRef = t, this.stencilFuncMask = n);
	}
	stencilOp(e, t, n) {
		(e !== this.stencilOpFail || t !== this.stencilOpZFail || n !== this.stencilOpZPass) && (this.gl.stencilOp(e, t, n), this.stencilOpFail = e, this.stencilOpZFail = t, this.stencilOpZPass = n);
	}
	stencilMask(e) {
		e !== this.stencilMaskValue && (this.gl.stencilMask(e), this.stencilMaskValue = e);
	}
	clearStencil(e) {
		this.gl.clearStencil(e), this.gl.clear(this.gl.STENCIL_BUFFER_BIT);
	}
	colorMask(e, t, n, r) {
		(e !== this.colorMaskR || t !== this.colorMaskG || n !== this.colorMaskB || r !== this.colorMaskA) && (this.gl.colorMask(e, t, n, r), this.colorMaskR = e, this.colorMaskG = t, this.colorMaskB = n, this.colorMaskA = r);
	}
	blendFunc(e, t) {
		(e !== this.blendSrcRgb || t !== this.blendDstRgb || e !== this.blendSrcAlpha || t !== this.blendDstAlpha) && (this.gl.blendFunc(e, t), this.blendSrcRgb = e, this.blendDstRgb = t, this.blendSrcAlpha = e, this.blendDstAlpha = t);
	}
	createBuffer() {
		return this.gl.createBuffer();
	}
	createFramebuffer() {
		return this.gl.createFramebuffer();
	}
	bindFramebuffer(e) {
		this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, e);
	}
	framebufferTexture2D(e, t, n) {
		let r = this.gl;
		r.framebufferTexture2D(r.FRAMEBUFFER, e, r.TEXTURE_2D, t, n);
	}
	clear() {
		this.gl.clear(this.gl.COLOR_BUFFER_BIT);
	}
	arrayBufferData(e, t, n) {
		this.boundArrayBuffer !== e && (this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e), this.boundArrayBuffer = e), this.gl.bufferData(this.gl.ARRAY_BUFFER, t, n);
	}
	arrayBufferSubData(e, t, n) {
		this.boundArrayBuffer !== e && (this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e), this.boundArrayBuffer = e), this.gl.bufferSubData(this.gl.ARRAY_BUFFER, t, n);
	}
	elementArrayBufferData(e, t, n) {
		let r = this.attribTable();
		r.elementBuffer !== e && (this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, e), r.elementBuffer = e), this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, t, n);
	}
	bindElementArrayBuffer(e) {
		let t = this.attribTable();
		t.elementBuffer !== e && (this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, e), t.elementBuffer = e);
	}
	vertexAttribPointer(e, t, n, r, i, a, o) {
		this.boundArrayBuffer !== e && (this.gl.bindBuffer(this.gl.ARRAY_BUFFER, e), this.boundArrayBuffer = e);
		let s = this.attribTable(), c = s.pointers[t];
		(c == null || c.buffer !== e || c.size !== n || c.type !== r || c.normalized !== i || c.stride !== a || c.offset !== o) && (this.gl.vertexAttribPointer(t, n, r, i, a, o), s.pointers[t] = {
			buffer: e,
			size: n,
			type: r,
			normalized: i,
			stride: a,
			offset: o
		});
	}
	getUniformLocations(e) {
		let t = this.gl, n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS), r = {};
		for (let i = 0; i < n; i++) {
			let n = t.getActiveUniform(e, i).name.replace(/\[.*?\]/g, "");
			r[n] = t.getUniformLocation(e, n);
		}
		return r;
	}
	getAttributeLocations(e) {
		let t = this.gl, n = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES), r = [];
		for (let i = 0; i < n; i++) {
			let { name: n } = t.getActiveAttrib(e, i);
			r[t.getAttribLocation(e, n)] = n;
		}
		return r;
	}
	useProgram(e, t) {
		this.curProgram !== e && (this.gl.useProgram(e), this.curProgram = e, this.curUniformLocations = t);
	}
	uniform1f(e, t) {
		this.gl.uniform1f(this.curUniformLocations[e] || null, t);
	}
	uniform1fv(e, t) {
		this.gl.uniform1fv(this.curUniformLocations[e] || null, t);
	}
	uniform1i(e, t) {
		this.gl.uniform1i(this.curUniformLocations[e] || null, t);
	}
	uniform1iv(e, t) {
		this.gl.uniform1iv(this.curUniformLocations[e] || null, t);
	}
	uniform2f(e, t, n) {
		this.gl.uniform2f(this.curUniformLocations[e] || null, t, n);
	}
	uniform2fa(e, t) {
		this.gl.uniform2f(this.curUniformLocations[e] || null, t[0], t[1]);
	}
	uniform2fv(e, t) {
		this.gl.uniform2fv(this.curUniformLocations[e] || null, t);
	}
	uniform2i(e, t, n) {
		this.gl.uniform2i(this.curUniformLocations[e] || null, t, n);
	}
	uniform2iv(e, t) {
		this.gl.uniform2iv(this.curUniformLocations[e] || null, t);
	}
	uniform3f(e, t, n, r) {
		this.gl.uniform3f(this.curUniformLocations[e] || null, t, n, r);
	}
	uniform3fa(e, t) {
		this.gl.uniform3f(this.curUniformLocations[e] || null, t[0], t[1], t[2]);
	}
	uniform3fv(e, t) {
		this.gl.uniform3fv(this.curUniformLocations[e] || null, t);
	}
	uniform3i(e, t, n, r) {
		this.gl.uniform3i(this.curUniformLocations[e] || null, t, n, r);
	}
	uniform3iv(e, t) {
		this.gl.uniform3iv(this.curUniformLocations[e] || null, t);
	}
	uniform4f(e, t, n, r, i) {
		this.gl.uniform4f(this.curUniformLocations[e] || null, t, n, r, i);
	}
	uniform4fa(e, t) {
		this.gl.uniform4f(this.curUniformLocations[e] || null, t[0], t[1], t[2], t[3]);
	}
	uniform4fv(e, t) {
		this.gl.uniform4fv(this.curUniformLocations[e] || null, t);
	}
	uniform4i(e, t, n, r, i) {
		this.gl.uniform4i(this.curUniformLocations[e] || null, t, n, r, i);
	}
	uniform4iv(e, t) {
		this.gl.uniform4iv(this.curUniformLocations[e] || null, t);
	}
	uniformMatrix2fv(e, t) {
		this.gl.uniformMatrix2fv(this.curUniformLocations[e] || null, !1, t);
	}
	uniformMatrix3fv(e, t) {
		this.gl.uniformMatrix3fv(this.curUniformLocations[e] || null, !1, t);
	}
	uniformMatrix4fv(e, t) {
		this.gl.uniformMatrix4fv(this.curUniformLocations[e] || null, !1, t);
	}
	getParameter(e) {
		return this.gl.getParameter(e);
	}
	drawElements(e, t, n, r) {
		this.gl.drawElements(e, t, n, r);
	}
	drawArrays(e, t, n) {
		this.gl.drawArrays(e, t, n);
	}
	getExtension(e) {
		return this.extCache.has(e) === !1 && this.extCache.set(e, this.gl.getExtension(e)), this.extCache.get(e);
	}
	clearExtensionCache() {
		this.extCache.clear();
	}
	getError() {
		return this.gl.getError();
	}
	isContextLost() {
		return this.gl.isContextLost();
	}
	createVertexArray() {
		if (this.isWebGl2 === !0) return this.gl.createVertexArray();
	}
	bindVertexArray(e) {
		if (this.isWebGl2 === !0) {
			if (this.curVertexArray === e) return;
			this.gl.bindVertexArray(e), this.curVertexArray = e;
		}
	}
	getAttribLocation(e, t) {
		return this.gl.getAttribLocation(e, t);
	}
	getUniformLocation(e, t) {
		return this.gl.getUniformLocation(e, t);
	}
	enableVertexAttribArray(e) {
		let t = this.attribTable();
		t.enabled[e] !== !0 && (this.gl.enableVertexAttribArray(e), t.enabled[e] = !0);
	}
	disableVertexAttribArray(e) {
		let t = this.attribTable();
		t.enabled[e] === !0 && (this.gl.disableVertexAttribArray(e), t.enabled[e] = !1);
	}
	createShader(e) {
		return this.gl.createShader(e);
	}
	compileShader(e) {
		this.gl.compileShader(e);
	}
	attachShader(e, t) {
		this.gl.attachShader(e, t);
	}
	linkProgram(e) {
		this.gl.linkProgram(e);
	}
	deleteProgram(e) {
		this.gl.deleteProgram(e);
	}
	getShaderParameter(e, t) {
		return this.gl.getShaderParameter(e, t);
	}
	getShaderInfoLog(e) {
		return this.gl.getShaderInfoLog(e);
	}
	createProgram() {
		return this.gl.createProgram();
	}
	getProgramParameter(e, t) {
		return this.gl.getProgramParameter(e, t);
	}
	getProgramInfoLog(e) {
		return this.gl.getProgramInfoLog(e);
	}
	shaderSource(e, t) {
		this.gl.shaderSource(e, t);
	}
	deleteShader(e) {
		this.gl.deleteShader(e);
	}
	deleteBuffer(e) {
		let { gl: t } = this;
		t.deleteBuffer(e), this.boundArrayBuffer === e && (this.boundArrayBuffer = null);
		for (let t of this.attribTables.values()) {
			t.elementBuffer === e && (t.elementBuffer = null);
			let n = t.pointers;
			for (let t = 0; t < n.length; t++) n[t]?.buffer === e && (n[t] = null);
		}
	}
	deleteVertexArray(e) {
		this.isWebGl2 === !0 && (this.gl.deleteVertexArray(e), this.attribTables.delete(e), this.curVertexArray === e && (this.curVertexArray = null));
	}
	checkError(e) {
		let t = this.getError();
		if (t !== 0) {
			let n = "UNKNOWN_ERROR";
			switch (t) {
				case this.INVALID_ENUM:
					n = "INVALID_ENUM";
					break;
				case 1281:
					n = "INVALID_VALUE";
					break;
				case this.INVALID_OPERATION:
					n = "INVALID_OPERATION";
					break;
				case 1285:
					n = "OUT_OF_MEMORY";
					break;
				case 37442: n = "CONTEXT_LOST_WEBGL";
			}
			let r = `WebGL ${n} (0x${t.toString(16)}) during ${e}`;
			return {
				error: t,
				errorName: n,
				message: r
			};
		}
		return null;
	}
	ensureCompressedFormatSupported(e) {
		if (e >= 35840 && e <= 35843) {
			if (this.getExtension("WEBGL_compressed_texture_pvrtc") !== null || this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc") !== null) return;
			throw Error(`Compressed texture format 0x${e.toString(16)} requires extension "WEBGL_compressed_texture_pvrtc" or "WEBKIT_WEBGL_compressed_texture_pvrtc" which is not supported by this device`);
		}
		let t = null;
		if (e >= 33776 && e <= 33779) t = "WEBGL_compressed_texture_s3tc";
		else if (e === 36196) t = "WEBGL_compressed_texture_etc1";
		else if (e >= 37488 && e <= 37497) {
			if (this.isWebGl2 === !0) return;
			t = "WEBGL_compressed_texture_etc";
		} else e >= 37808 && e <= 37845 && (t = "WEBGL_compressed_texture_astc");
		if (t === null) throw Error(`Compressed texture format 0x${e.toString(16)} is not a recognized compressed texture format`);
		if (this.getExtension(t) === null) throw Error(`Compressed texture format 0x${e.toString(16)} requires extension "${t}" which is not supported by this device`);
	}
	uploadKTX(e, t) {
		let { glInternalFormat: n, mipmaps: r, w: i, h: a, blockInfo: o } = t;
		if (r === void 0) return;
		this.ensureCompressedFormatSupported(n), this.bindTexture(e);
		let s = o.width, c = o.height, l = i, u = a;
		for (let e = 0; e < r.length; e++) {
			let t = new Uint8Array(r[e]), i = Math.ceil(l / s) * s, a = Math.ceil(u / c) * c, d = Math.ceil(l / s) * Math.ceil(u / c) * o.bytes;
			if (t.byteLength < d) {
				let e = new Uint8Array(d);
				e.set(t), t = e;
			}
			this.compressedTexImage2D(e, n, i, a, 0, t), l = Math.max(1, l >> 1), u = Math.max(1, u >> 1);
		}
		this.texParameteri(this.TEXTURE_WRAP_S, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_WRAP_T, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_MAG_FILTER, this.LINEAR), this.texParameteri(this.TEXTURE_MIN_FILTER, r.length > 1 ? this.LINEAR_MIPMAP_LINEAR : this.LINEAR);
	}
	uploadPVR(e, t) {
		let { glInternalFormat: n, mipmaps: r, w: i, h: a } = t;
		if (r === void 0) return;
		this.ensureCompressedFormatSupported(n), this.bindTexture(e);
		let o = i, s = a;
		for (let e = 0; e < r.length; e++) this.compressedTexImage2D(e, n, o, s, 0, new Uint8Array(r[e])), o = Math.max(1, o >> 1), s = Math.max(1, s >> 1);
		this.texParameteri(this.TEXTURE_WRAP_S, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_WRAP_T, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_MAG_FILTER, this.LINEAR), this.texParameteri(this.TEXTURE_MIN_FILTER, r.length > 1 ? this.LINEAR_MIPMAP_LINEAR : this.LINEAR);
	}
	uploadASTC(e, t) {
		let { glInternalFormat: n, mipmaps: r, w: i, h: a } = t;
		if (this.ensureCompressedFormatSupported(n), this.bindTexture(e), r === void 0) return;
		let o = new Uint8Array(r[0]);
		this.compressedTexImage2D(0, n, i, a, 0, o), this.texParameteri(this.TEXTURE_WRAP_S, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_WRAP_T, this.CLAMP_TO_EDGE), this.texParameteri(this.TEXTURE_MAG_FILTER, this.LINEAR), this.texParameteri(this.TEXTURE_MIN_FILTER, this.LINEAR);
	}
}, Ut = class extends ft {
	constructor(e = {}) {
		super(e), k(this, "useImageWorker", void 0), k(this, "numImageWorkers", void 0), k(this, "_imageWorkerManager", null), k(this, "hasWorker", !!self.Worker), k(this, "loopGeneration", 0), k(this, "frameHandle", null), k(this, "timerHandle", null), k(this, "detachContextEvents", null), this.numImageWorkers = e.numImageWorkers ?? 0, this.useImageWorker = this.numImageWorkers > 0 && this.hasWorker;
	}
	get imageWorkerManager() {
		return this._imageWorkerManager === null && this.useImageWorker === !0 && (this._imageWorkerManager = this.createImageWorkerManager(this.numImageWorkers)), this._imageWorkerManager;
	}
	createImageWorkerManager(e) {
		return new pt(e, this.getImageWorkerFactory());
	}
	getImageWorkerFactory() {
		return mt;
	}
	createCanvas() {
		return document.createElement("canvas");
	}
	createOffscreenCanvas() {
		return typeof OffscreenCanvas < "u" ? new OffscreenCanvas(0, 0) : null;
	}
	createContext() {
		if (this.canvas === null) throw Error("Canvas has not been created yet.");
		let e = yt(this.canvas, this.settings.forceWebGL2);
		return this.glw = new Ht(e), this.glw;
	}
	getElementById(e) {
		return document.getElementById(e);
	}
	startLoop(e) {
		if (this.detachContextEvents !== null && this.detachContextEvents(), e.renderer.mode === "webgl" && this.canvas !== null) {
			let t = this.canvas, n = (t) => {
				t.preventDefault(), e.onContextLost();
			}, r = () => {
				(e.contextState === "lost" || e.contextState === "failed") && e.onContextRestored() === !0 && this.scheduleRecoveryFrame(e);
			};
			if (t.addEventListener("webglcontextlost", n), t.addEventListener("webglcontextrestored", r), this.detachContextEvents = () => {
				t.removeEventListener("webglcontextlost", n), t.removeEventListener("webglcontextrestored", r);
			}, this.glw !== null && this.glw !== void 0) {
				let t = this.glw.isContextLost();
				if (t === !0 && e.contextState === "running") e.onContextLost();
				else if (t === !1 && (e.contextState === "lost" || e.contextState === "failed") && e.onContextRestored() === !0) {
					this.cancelScheduledFrame(), this.scheduleRecoveryFrame(e);
					return;
				}
			}
		}
		this.cancelScheduledFrame();
		let t = ++this.loopGeneration, n = !1, r = (e) => {
			e === void 0 ? this.frameHandle = requestAnimationFrame(i) : this.timerHandle = setTimeout(() => {
				this.timerHandle = null, t === this.loopGeneration && (this.frameHandle = requestAnimationFrame(i));
			}, e);
		}, i = (i = 0) => {
			if (t !== this.loopGeneration || (this.frameHandle = null, e.contextState !== "running")) return;
			let a = e.targetFrameTime;
			if (a > 0 && +i < a) {
				let e = a - +i;
				r(e);
			} else if (e.updateFrameTime(), e.contextState === "running" && (e.updateAnimations(), e.contextState === "running")) {
				if (e.hasSceneUpdates() === !1) {
					if (e.calculateFps(), r(a > 0 ? Math.max(a, 16.666666666666668) : 16.666666666666668), n === !1 && (e.shManager.cleanup(), e.eventBus.emitSafe("idle", void 0, e.platform.settings.handleLoopError), n = !0), e.contextState !== "running") return;
					e.txMemManager.checkCleanup() === !0 && e.txMemManager.cleanup(), e.flushFrameEvents();
				} else if (n === !0 && (e.eventBus.emitSafe("active", void 0, e.platform.settings.handleLoopError), n = !1), e.drawFrame(), e.contextState === "running" && (e.flushFrameEvents(), t === this.loopGeneration && e.contextState === "running")) {
					if (a > 0) {
						let e = Math.max(0, a - (performance.now() - i));
						r(e);
					} else r();
				}
			}
		};
		r();
	}
	drawRecoveryFrame(e, t) {
		if (t === this.loopGeneration && e.contextState === "running" && (this.frameHandle = null, e.updateFrameTime(), t === this.loopGeneration && e.contextState === "running" && (e.updateAnimations(), t === this.loopGeneration && e.contextState === "running"))) {
			try {
				e.drawFrame();
			} catch (n) {
				if (t !== this.loopGeneration || e.contextState !== "running") return;
				if (e.onRecoveryFrameFailed(n) === !1) throw n;
				return;
			}
			t === this.loopGeneration && e.contextState === "running" && (e.flushFrameEvents(), t === this.loopGeneration && e.contextState === "running" && (e.onRecoveryFrameCompleted(), t === this.loopGeneration && e.contextState === "running" && this.startLoop(e)));
		}
	}
	cancelScheduledFrame() {
		this.frameHandle !== null && cancelAnimationFrame(this.frameHandle), this.timerHandle !== null && clearTimeout(this.timerHandle), this.frameHandle = null, this.timerHandle = null;
	}
	suspendFrameLoop() {
		this.loopGeneration++, this.cancelScheduledFrame();
	}
	scheduleRecoveryFrame(e) {
		this.cancelScheduledFrame();
		let t = ++this.loopGeneration;
		this.frameHandle = requestAnimationFrame(() => {
			this.drawRecoveryFrame(e, t);
		});
	}
	stopLoop() {
		if (this.loopGeneration++, this.cancelScheduledFrame(), this.detachContextEvents !== null && this.detachContextEvents(), this.detachContextEvents = null, this._imageWorkerManager !== null) {
			for (let e of this._imageWorkerManager.workers) e.terminate();
			this._imageWorkerManager = null;
		}
	}
	fetch(e) {
		return new Promise((t, n) => {
			let r = new XMLHttpRequest();
			r.responseType = "blob", r.onreadystatechange = function() {
				r.readyState == XMLHttpRequest.DONE && (r.status === 0 || r.status === 200 ? r.response instanceof Blob ? t(r.response) : n(/* @__PURE__ */ Error("Expected blob response while loading image.")) : n(r.statusText));
			}, r.open("GET", e, !0), r.send(null);
		});
	}
	async createImage(e, t, n, r, i, a) {
		return i !== null && a !== null ? {
			data: await createImageBitmap(e, n || 0, r || 0, i, a, {
				premultiplyAlpha: t ? "premultiply" : "none",
				colorSpaceConversion: "none",
				imageOrientation: "none"
			}),
			premultiplied: t
		} : {
			data: await createImageBitmap(e, {
				premultiplyAlpha: t ? "premultiply" : "none",
				colorSpaceConversion: "none",
				imageOrientation: "none"
			}),
			premultiplied: t
		};
	}
	async loadImage(e, t, n, r, i, a) {
		let o = gt(e), s = vt(e), c = n ?? null, l = r ?? null, u = i ?? null, d = a ?? null;
		if (this.imageWorkerManager !== null && o === !1) return this.imageWorkerManager.getImage(s, t, c, l, u, d);
		let f;
		return f = o === !0 ? _t(e) : await this.fetch(s), this.createImage(f, t, c, l, u, d);
	}
	async loadSvg(e, t, n, r, i, a, o) {
		return bt(vt(e), t, n, r ?? null, i ?? null, a ?? null, o ?? null);
	}
	async loadCompressedTexture(e) {
		return Et(vt(e));
	}
	getTimeStamp() {
		return performance ? performance.now() : Date.now();
	}
	addFont(e) {
		document.fonts.add(e);
	}
	async loadFontFace(e, t) {
		let n = await new FontFace(e, `url(${t})`).load();
		return this.addFont(n), n;
	}
}, Wt = class extends M {
	constructor(e, t) {
		super(), k(this, "root", void 0), k(this, "canvas", void 0), k(this, "stage", void 0), k(this, "inspector", null);
		let n = this.resolveTxSettings(e.textureMemory || {});
		e = {
			appWidth: e.appWidth || 1920,
			appHeight: e.appHeight || 1080,
			textureMemory: n,
			boundsMargin: e.boundsMargin || 0,
			deviceLogicalPixelRatio: e.deviceLogicalPixelRatio || 1,
			devicePhysicalPixelRatio: e.devicePhysicalPixelRatio || this.windowDevicePixelRatio() || 1,
			clearColor: e.clearColor ?? 0,
			fpsUpdateInterval: e.fpsUpdateInterval || 0,
			fpsBoundaries: e.fpsBoundaries,
			enableClear: e.enableClear ?? !0,
			targetFPS: e.targetFPS || 0,
			numImageWorkers: e.numImageWorkers === void 0 ? 2 : e.numImageWorkers,
			enableContextSpy: e.enableContextSpy ?? !1,
			forceWebGL2: e.forceWebGL2 ?? !1,
			inspector: e.inspector ?? !1,
			inspectorOptions: e.inspectorOptions ?? {},
			renderEngine: e.renderEngine,
			quadBufferSize: e.quadBufferSize ?? 4194304,
			enableDirtyRepaints: e.enableDirtyRepaints ?? !0,
			contextRestoreTimeout: e.contextRestoreTimeout ?? 1e4,
			fontEngines: e.fontEngines ?? [],
			textureProcessingTimeLimit: e.textureProcessingTimeLimit || 42,
			maxTextureUploadsDuringAnimation: e.maxTextureUploadsDuringAnimation ?? 1,
			canvas: e.canvas,
			createImageBitmapSupport: e.createImageBitmapSupport || "full",
			platform: e.platform || Ut,
			maxRetryCount: e.maxRetryCount ?? 5,
			handleLoopError: e.handleLoopError,
			autoStart: e.autoStart ?? !0
		};
		let { appWidth: r, appHeight: i, deviceLogicalPixelRatio: a, devicePhysicalPixelRatio: o, inspector: s } = e;
		e.platform;
		let c = new e.platform(e), l = r * a, u = i * a;
		if (this.canvas = c.canvas, this.canvas.width = l * o, this.canvas.height = u * o, this.canvas.style && (this.canvas.style.width = `${l}px`, this.canvas.style.height = `${u}px`), this.stage = new dt({
			appWidth: r,
			appHeight: i,
			boundsMargin: e.boundsMargin,
			clearColor: e.clearColor,
			deviceLogicalPixelRatio: a,
			devicePhysicalPixelRatio: o,
			enableContextSpy: e.enableContextSpy,
			fpsUpdateInterval: e.fpsUpdateInterval,
			fpsBoundaries: e.fpsBoundaries,
			enableClear: e.enableClear,
			renderEngine: e.renderEngine,
			textureMemory: n,
			eventBus: this,
			quadBufferSize: e.quadBufferSize,
			enableDirtyRepaints: e.enableDirtyRepaints,
			contextRestoreTimeout: e.contextRestoreTimeout,
			fontEngines: e.fontEngines,
			inspector: s !== !1,
			targetFPS: e.targetFPS,
			textureProcessingTimeLimit: e.textureProcessingTimeLimit,
			maxTextureUploadsDuringAnimation: e.maxTextureUploadsDuringAnimation,
			createImageBitmapSupport: e.createImageBitmapSupport,
			platform: c,
			maxRetryCount: e.maxRetryCount ?? 5,
			autoStart: e.autoStart
		}), this.root = this.stage.root, t) {
			let e;
			if (e = typeof t == "string" ? document.getElementById(t) : t, !e) throw Error("Could not find target element");
			e.appendChild(this.canvas);
		} else if (e.canvas !== this.canvas) throw Error("New canvas element could not be appended to undefined target");
	}
	resolveTxSettings(e, t = {}) {
		return {
			criticalThreshold: e.criticalThreshold ?? t.criticalThreshold ?? 124e6,
			targetThresholdLevel: e.targetThresholdLevel ?? t.targetThresholdLevel ?? .5,
			cleanupInterval: e.cleanupInterval ?? t.cleanupInterval ?? 5e3,
			debugLogging: e.debugLogging ?? t.debugLogging ?? !1,
			baselineMemoryAllocation: e.baselineMemoryAllocation ?? t.baselineMemoryAllocation ?? 26e6,
			doNotExceedCriticalThreshold: e.doNotExceedCriticalThreshold ?? t.doNotExceedCriticalThreshold ?? !1
		};
	}
	createNode(e) {
		let t = this.stage.createNode(e);
		return this.inspector ? this.inspector.createNode(t) : t;
	}
	createTextNode(e) {
		let t = this.stage.createTextNode(e);
		return this.inspector ? this.inspector.createTextNode(t) : t;
	}
	destroyNode(e) {
		return this.inspector && this.inspector.destroyNode(e.id), e.destroy();
	}
	createTexture(e, t) {
		return this.stage.txManager.createTexture(e, t);
	}
	createShader(e, t) {
		return this.stage.shManager.createShader(e, t);
	}
	unregisterShaderType(e) {
		this.stage.shManager.unregisterShaderType(e);
	}
	updateShaderType(e, t) {
		this.stage.shManager.updateShaderType(e, t);
	}
	getNodeById(e) {
		let t = this.stage.root, n = (t) => {
			if (t.id === e) return t;
			for (let e of t.children) {
				let t = n(e);
				if (t) return t;
			}
			return null;
		};
		return n(t);
	}
	toggleFreeze() {
		throw Error("Not implemented");
	}
	advanceFrame() {
		throw Error("Not implemented");
	}
	getBufferInfo() {
		return this.stage.renderer.getBufferInfo();
	}
	rerender() {
		this.stage.requestRender();
	}
	cleanup() {
		this.stage.cleanup();
	}
	setClearColor(e) {
		this.stage.setClearColor(e);
	}
	setOptions(e) {
		let t = this.stage;
		if (e.textureMemory !== void 0) {
			let n = e.textureMemory = this.resolveTxSettings(e.textureMemory, t.options.textureMemory);
			t.txMemManager.updateSettings(n), t.txMemManager.cleanup();
		}
		if (e.boundsMargin !== void 0) {
			let t = e.boundsMargin;
			e.boundsMargin = Array.isArray(t) ? t : [
				t,
				t,
				t,
				t
			];
		}
		let n = t.options;
		for (let t in e) n[t] = e[t];
		e.inspector;
		let r = !1;
		(e.deviceLogicalPixelRatio || e.devicePhysicalPixelRatio !== void 0) && (this.stage.pixelRatio = n.devicePhysicalPixelRatio * n.deviceLogicalPixelRatio, this.inspector?.updateViewport(n.appWidth, n.appHeight, n.deviceLogicalPixelRatio), r = !0), (e.appWidth !== void 0 || e.appHeight !== void 0) && (this.inspector?.updateViewport(n.appWidth, n.appHeight, n.deviceLogicalPixelRatio), r = !0), e.fpsUpdateInterval !== void 0 && t.updateFpsUpdateInterval(e.fpsUpdateInterval), e.fpsBoundaries !== void 0 && t.updateFpsBoundaries(e.fpsBoundaries), e.boundsMargin !== void 0 && t.setBoundsMargin(e.boundsMargin), e.clearColor !== void 0 && t.setClearColor(e.clearColor), r && this.updateAppDimensions();
	}
	updateAppDimensions() {
		let { appWidth: e, appHeight: t, deviceLogicalPixelRatio: n, devicePhysicalPixelRatio: r } = this.stage.options, i = e * n, a = t * n;
		this.canvas.width = i * r, this.canvas.height = a * r, this.canvas.style && (this.canvas.style.width = `${i}px`, this.canvas.style.height = `${a}px`), this.stage.renderer.updateViewport(), this.root.w = e, this.root.h = t, this.stage.updateViewportBounds();
	}
	get settings() {
		return this.stage.options;
	}
	get ready() {
		return this.stage.ready;
	}
	get targetFPS() {
		return this.stage.options.targetFPS || 0;
	}
	set targetFPS(e) {
		this.stage.options.targetFPS = e > 0 ? e : 0, this.stage.updateTargetFrameTime();
	}
	windowDevicePixelRatio() {
		return typeof window < "u" ? window.devicePixelRatio : void 0;
	}
	registerAnimation() {
		this.stage.activeAnimationCount++;
	}
	unregisterAnimation() {
		this.stage.activeAnimationCount > 0 && this.stage.activeAnimationCount--;
	}
	close() {
		this.inspector?.destroy(), this.inspector = null, this.stage.destroy(), this.canvas.remove();
	}
}, Gt = (e) => Array.isArray(e) ? e.length === 4 ? e : e.length === 3 ? (e[3] = e[0], e) : e.length === 2 ? (e[2] = e[0], e[3] = e[1], e) : (e[0] = e[0] || 0, e[1] = e[0], e[2] = e[0], e[3] = e[0], e) : [
	e,
	e,
	e,
	e
];
// node_modules/@lightningjs/renderer/dist/src/core/shaders/templates/BorderTemplate.js
function Kt(e) {
	let t = e && e.length > 0 ? `${e}-` : "", n = t + "w";
	return {
		[n]: {
			default: [
				0,
				0,
				0,
				0
			],
			resolve(e) {
				return e === void 0 ? [].concat(this.default) : Gt(e);
			}
		},
		[t + "color"]: 0xffffffff,
		[t + "align"]: {
			default: 0,
			resolve(e) {
				if (!isNaN(e)) return e;
				if (typeof e == "string") switch (e) {
					case "inside": return 0;
					case "center": return .5;
					case "outside": return 1;
				}
				return this.default;
			}
		},
		[t + "gap"]: 0,
		[t + "top"]: {
			default: 0,
			set(e, t) {
				t[n][0] = e;
			},
			get(e) {
				return e[n][0];
			}
		},
		[t + "right"]: {
			default: 0,
			set(e, t) {
				t[n][1] = e;
			},
			get(e) {
				return e[n][1];
			}
		},
		[t + "bottom"]: {
			default: 0,
			set(e, t) {
				t[n][2] = e;
			},
			get(e) {
				return e[n][2];
			}
		},
		[t + "left"]: {
			default: 0,
			set(e, t) {
				t[n][3] = e;
			},
			get(e) {
				return e[n][3];
			}
		}
	};
}
var qt = { props: Kt() }, Jt = { props: {
	x: 0,
	y: 0,
	w: 50,
	h: 50,
	radius: {
		default: [
			0,
			0,
			0,
			0
		],
		resolve(e) {
			return e === void 0 ? [].concat(this.default) : Gt(e);
		}
	}
} }, Yt = { props: {
	radius: {
		default: [
			0,
			0,
			0,
			0
		],
		resolve(e) {
			return e === void 0 ? [].concat(this.default) : Gt(e);
		}
	},
	"top-left": {
		default: 0,
		set(e, t) {
			t.radius[0] = e;
		},
		get(e) {
			return e.radius[0];
		}
	},
	"top-right": {
		default: 0,
		set(e, t) {
			t.radius[1] = e;
		},
		get(e) {
			return e.radius[1];
		}
	},
	"bottom-right": {
		default: 0,
		set(e, t) {
			t.radius[2] = e;
		},
		get(e) {
			return e.radius[2];
		}
	},
	"bottom-left": {
		default: 0,
		set(e, t) {
			t.radius[3] = e;
		},
		get(e) {
			return e.radius[3];
		}
	}
} };
// node_modules/@lightningjs/renderer/dist/src/core/shaders/templates/ShadowTemplate.js
function Xt(e) {
	let t = e && e.length > 0 ? `${e}-` : "", n = t + "projection";
	return {
		[t + "color"]: 255,
		[n]: { default: [
			0,
			0,
			5,
			5
		] },
		[t + "x"]: {
			default: 0,
			set(e, t) {
				t[n][0] = e;
			},
			get(e) {
				return e[n][0];
			}
		},
		[t + "y"]: {
			default: 0,
			set(e, t) {
				t[n][1] = e;
			},
			get(e) {
				return e[n][1];
			}
		},
		[t + "blur"]: {
			default: 10,
			set(e, t) {
				t[n][2] = e;
			},
			get(e) {
				return e[n][2];
			}
		},
		[t + "spread"]: {
			default: 10,
			set(e, t) {
				t[n][3] = e;
			},
			get(e) {
				return e[n][3];
			}
		}
	};
}
var Zt = { props: Xt() }, Qt = { props: {
	colors: {
		default: [255, 0xffffffff],
		resolve(e) {
			return e !== void 0 && e.length > 0 ? e : [].concat(this.default);
		}
	},
	stops: {
		default: [0, 1],
		resolve(e, t) {
			if (e !== void 0 && e.length === t.colors.length) return e;
			e === void 0 && (e = []);
			let n = t.colors.length;
			for (let t = 0; t < n; t++) e[t] = t * (1 / (n - 1));
			return e;
		}
	},
	angle: 0
} }, $t = { props: {
	colors: {
		default: [255, 0xffffffff],
		resolve(e) {
			return e !== void 0 && e.length > 0 ? e : [].concat(this.default);
		}
	},
	stops: {
		default: [0, 1],
		resolve(e, t) {
			if (e !== void 0 && e.length === t.colors.length) return e;
			e === void 0 && (e = []);
			let n = t.colors.length;
			for (let t = 0; t < n; t++) e[t] = t * (1 / (n - 1));
			return e;
		}
	},
	w: 50,
	h: 50,
	pivot: [.5, .5]
} }, en = {
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_textureCoords;\n    attribute vec4 a_color;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    void main() {\n      vec2 normalized = a_position * u_pixelRatio / u_resolution;\n      vec2 zero_two = normalized * 2.0;\n      vec2 clip_space = zero_two - 1.0;\n\n      v_color = a_color;\n      v_textureCoords = a_textureCoords;\n      v_nodeCoords = a_nodeCoords;\n\n      gl_Position = vec4(clip_space * vec2(1.0, -1.0), 0, 1);\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform sampler2D u_texture;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n\n    void main() {\n      gl_FragColor = v_color * texture2D(u_texture, v_textureCoords);\n    }\n  "
}, tn = class extends Ke {
	constructor(e, t, n, r, i) {
		super(e, t, r, i), k(this, "program", void 0), k(this, "updater", void 0), k(this, "beforeDrawFn", void 0), k(this, "valueKey", ""), k(this, "additionalTextureCount", 0), k(this, "uniforms", {
			hasStoredUniforms: !1,
			single: {},
			vec2: {},
			vec3: {},
			vec4: {}
		}), this.program = n, t.update !== void 0 && (this.updater = t.update, this.update = () => {
			if (this.props === void 0) {
				this.updater(this.node, this.props), this.updateUniformUsage();
				return;
			}
			let e = this.valueKey;
			if (this.valueKey = this.createValueKey(), e === this.valueKey) return;
			e.length > 0 && r.shManager.mutateShaderValueUsage(e, -1);
			let t = r.shManager.getShaderValues(this.valueKey);
			t === void 0 ? (this.uniforms = {
				hasStoredUniforms: !1,
				single: {},
				vec2: {},
				vec3: {},
				vec4: {}
			}, this.updater(this.node), this.updateUniformUsage(), r.shManager.setShaderValues(this.valueKey, this.uniforms)) : this.uniforms = t;
		}), t.beforeDraw !== void 0 && (this.beforeDrawFn = t.beforeDraw, this.beforeDraw = () => {
			this.additionalTextureCount = 0, this.beforeDrawFn(this.node, this.props);
		});
	}
	bindTexture(e, t) {
		let n = this.program.glw, r = this.additionalTextureCount + this.node.renderOpTextures.length;
		if (this.uniform1i(e, r), this.additionalTextureCount++, t.state === "loaded") {
			n.activeTexture(r);
			let e = t.ctxTexture.ctxTexture;
			n.bindTexture(e);
		}
	}
	updateUniformUsage() {
		for (let e in this.uniforms.single) {
			this.uniforms.hasStoredUniforms = !0;
			return;
		}
		for (let e in this.uniforms.vec2) {
			this.uniforms.hasStoredUniforms = !0;
			return;
		}
		for (let e in this.uniforms.vec3) {
			this.uniforms.hasStoredUniforms = !0;
			return;
		}
		for (let e in this.uniforms.vec4) {
			this.uniforms.hasStoredUniforms = !0;
			return;
		}
		this.uniforms.hasStoredUniforms = !1;
	}
	uniformRGBA(e, t, n = !1) {
		let r = I(t);
		if (n === !1 || r[3] === 1) {
			this.uniform4fa(e, r);
			return;
		}
		let i = r[3];
		r[0] *= i, r[1] *= i, r[2] *= i, this.uniform4fa(e, r);
	}
	uniform1f(e, t) {
		this.uniforms.single[e] = {
			method: "uniform1f",
			value: t
		};
	}
	uniform1fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform1fv",
			value: t
		};
	}
	uniform1i(e, t) {
		this.uniforms.single[e] = {
			method: "uniform1i",
			value: t
		};
	}
	uniform1iv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform1iv",
			value: t
		};
	}
	uniform2f(e, t, n) {
		this.uniforms.vec2[e] = {
			method: "uniform2f",
			value: [t, n]
		};
	}
	uniform2fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform2fv",
			value: t
		};
	}
	uniform2fa(e, t) {
		this.uniforms.vec2[e] = {
			method: "uniform2f",
			value: t
		};
	}
	uniform2i(e, t, n) {
		this.uniforms.vec2[e] = {
			method: "uniform2i",
			value: [t, n]
		};
	}
	uniform2iv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform2iv",
			value: t
		};
	}
	uniform3f(e, t, n, r) {
		this.uniforms.vec3[e] = {
			method: "uniform3f",
			value: [
				t,
				n,
				r
			]
		};
	}
	uniform3fa(e, t) {
		this.uniforms.vec3[e] = {
			method: "uniform3f",
			value: t
		};
	}
	uniform3fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform3fv",
			value: t
		};
	}
	uniform3i(e, t, n, r) {
		this.uniforms.vec3[e] = {
			method: "uniform3i",
			value: [
				t,
				n,
				r
			]
		};
	}
	uniform3iv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform3iv",
			value: t
		};
	}
	uniform4f(e, t, n, r, i) {
		this.uniforms.vec4[e] = {
			method: "uniform4f",
			value: [
				t,
				n,
				r,
				i
			]
		};
	}
	uniform4fa(e, t) {
		this.uniforms.vec4[e] = {
			method: "uniform4f",
			value: t
		};
	}
	uniform4fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform4fv",
			value: t
		};
	}
	uniform4i(e, t, n, r, i) {
		this.uniforms.vec4[e] = {
			method: "uniform4i",
			value: [
				t,
				n,
				r,
				i
			]
		};
	}
	uniform4iv(e, t) {
		this.uniforms.single[e] = {
			method: "uniform4iv",
			value: t
		};
	}
	uniformMatrix2fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniformMatrix2fv",
			value: t
		};
	}
	uniformMatrix3fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniformMatrix3fv",
			value: t
		};
	}
	uniformMatrix4fv(e, t) {
		this.uniforms.single[e] = {
			method: "uniformMatrix4fv",
			value: t
		};
	}
};
// node_modules/@lightningjs/renderer/dist/src/core/renderers/webgl/internal/ShaderUtils.js
function nn(e, t, n) {
	let r = e.createShader(t);
	if (!r) {
		let n = e.getError();
		throw Error(`Unable to create the shader: ${t === e.VERTEX_SHADER ? "VERTEX_SHADER" : "FRAGMENT_SHADER"}.${n ? ` WebGlContext Error: ${n}` : ""}`);
	}
	if (e.shaderSource(r, n), e.compileShader(r), e.getShaderParameter(r, e.COMPILE_STATUS)) return r;
	console.error(e.getShaderInfoLog(r)), e.deleteShader(r);
}
function rn(e, t, n) {
	let r = e.createProgram();
	if (!r) throw Error("Unable to create program");
	if (e.attachShader(r, t), e.attachShader(r, n), e.linkProgram(r), e.getProgramParameter(r, e.LINK_STATUS)) return r;
	let i = e.getProgramInfoLog(r) || "Unknown program link error";
	throw console.warn(i), e.deleteProgram(r), Error(`Unable to link shader program: ${i}`);
}
// node_modules/@lightningjs/renderer/dist/src/core/renderers/webgl/WebGlShaderProgram.js
var an = class e {
	constructor(e, t, n) {
		k(this, "config", void 0), k(this, "resolvedProps", void 0), k(this, "program", void 0), k(this, "vao", void 0), k(this, "vaoCollection", null), k(this, "vaoCollectionVersion", -1), k(this, "renderer", void 0), k(this, "glw", void 0), k(this, "attributeLocations", void 0), k(this, "uniformLocations", void 0), k(this, "lifecycle", void 0), k(this, "useSystemAlpha", !1), k(this, "useSystemDimensions", !1), k(this, "useTimeValue", !1), k(this, "isDestroyed", !1), k(this, "supportsIndexedTextures", !1), k(this, "lastPixelRatio", -1), k(this, "lastResolutionW", -1), k(this, "lastResolutionH", -1), k(this, "lastAlpha", -1), k(this, "lastDimensionsW", -1), k(this, "lastDimensionsH", -1), k(this, "lastTime", -1), k(this, "lastBoundUniforms", null), this.config = t, this.resolvedProps = n, this.renderer = e;
		let r = this.glw = e.glw, i = r.isWebGl2, a = [];
		this.supportsIndexedTextures = t.supportsIndexedTextures || this.supportsIndexedTextures, a = i === !0 && t.webgl2Extensions || i === !1 && t.webgl1Extensions || [];
		let o = i === !0 ? "2.0" : "1.0";
		a.forEach((e) => {
			if (!r.getExtension(e)) throw Error(`Shader "${this.constructor.name}" requires extension "${e}" for WebGL ${o} but wasn't found`);
		});
		let s = t.vertex instanceof Function ? t.vertex(e, n) : t.vertex;
		s === void 0 && (s = en.vertex);
		let c = t.fragment instanceof Function ? t.fragment(e, n) : t.fragment, l = nn(r, r.VERTEX_SHADER, s);
		if (!l) throw Error("Vertex shader creation failed");
		let u = nn(r, r.FRAGMENT_SHADER, c);
		if (!u) throw r.deleteShader(l), Error("fragment shader creation failed");
		let d;
		try {
			d = rn(r, l, u);
		} catch (e) {
			throw r.deleteShader(l), r.deleteShader(u), e;
		}
		r.deleteShader(l), r.deleteShader(u), this.program = d, this.attributeLocations = r.getAttributeLocations(d);
		let f = this.uniformLocations = r.getUniformLocations(d);
		this.useSystemAlpha = f.u_alpha !== void 0, this.useSystemDimensions = f.u_dimensions !== void 0, this.useTimeValue = this.glw.getUniformLocation(d, "u_dimensions") !== null && t.time !== void 0, this.lifecycle = {
			update: t.update,
			canBatch: t.canBatch
		};
	}
	static createDeferred(t, n, r) {
		let i = Object.create(e.prototype);
		return i.renderer = t, i.config = n, i.resolvedProps = r, i.glw = t.glw, i.program = null, i.isDestroyed = !1, i.attributeLocations = [], i.uniformLocations = null, i.lifecycle = {}, i.vao = void 0, i.vaoCollection = null, i.vaoCollectionVersion = -1, i;
	}
	restoreContext() {
		this.isDestroyed !== !0 && Object.assign(this, new e(this.renderer, this.config, this.resolvedProps));
	}
	disableAttribute(e) {
		this.glw.disableVertexAttribArray(e);
	}
	disableAttributes() {
		let e = this.glw, t = this.attributeLocations.length;
		for (let n = 0; n < t; n++) e.disableVertexAttribArray(n);
	}
	reuseRenderOp(e, t) {
		if (this.lifecycle.canBatch !== void 0) return this.lifecycle.canBatch(e, t);
		if (this.useTimeValue === !0 && e.time !== t.time || this.useSystemAlpha === !0 && e.worldAlpha !== t.worldAlpha || this.useSystemDimensions === !0 && (e.w !== t.w || e.h !== t.h)) return !1;
		let n = e.props.shader, r = t.shader;
		if (n === r) return !0;
		if (n === null || r === null) return !1;
		if (n.uniforms === r.uniforms) return !0;
		let i = n.resolvedProps, a = r.resolvedProps;
		if (i === void 0 && a !== void 0 || i !== void 0 && a === void 0) return !1;
		if (i !== void 0 && a !== void 0) {
			for (let e in i) if (i[e] !== a[e]) return !1;
		}
		return !0;
	}
	bindRenderOp(e) {
		this.bindTextures(e.renderOpTextures), this.bindBufferCollection(e.quadBufferCollection);
		let t = e.parentHasRenderTexture, n = e.isCoreNode ? e.parentFramebufferDimensions : e.framebufferDimensions, r, i, a;
		t === !0 && n ? (r = 1, i = n.w, a = n.h) : (r = e.stage.pixelRatio, i = this.glw.canvas.width, a = this.glw.canvas.height), r !== this.lastPixelRatio && (this.glw.uniform1f("u_pixelRatio", r), this.lastPixelRatio = r), (i !== this.lastResolutionW || a !== this.lastResolutionH) && (this.glw.uniform2f("u_resolution", i, a), this.lastResolutionW = i, this.lastResolutionH = a), this.useTimeValue === !0 && e.time !== this.lastTime && (this.glw.uniform1f("u_time", e.time), this.lastTime = e.time), this.useSystemAlpha === !0 && e.worldAlpha !== this.lastAlpha && (this.glw.uniform1f("u_alpha", e.worldAlpha), this.lastAlpha = e.worldAlpha), this.useSystemDimensions === !0 && (e.w !== this.lastDimensionsW || e.h !== this.lastDimensionsH) && (this.glw.uniform2f("u_dimensions", e.w, e.h), this.lastDimensionsW = e.w, this.lastDimensionsH = e.h);
		let o = e.shader, s = o.uniforms;
		if (o.beforeDraw !== void 0 && o.beforeDraw(), s.hasStoredUniforms === !0) {
			if (s === this.lastBoundUniforms) return;
			this.lastBoundUniforms = s;
			for (let e in s.single) {
				let { method: t, value: n } = s.single[e];
				this.glw[t](e, n);
			}
			for (let e in s.vec2) {
				let { method: t, value: n } = s.vec2[e];
				this.glw[t](e, n[0], n[1]);
			}
			for (let e in s.vec3) {
				let { method: t, value: n } = s.vec3[e];
				this.glw[t](e, n[0], n[1], n[2]);
			}
			for (let e in s.vec4) {
				let { method: t, value: n } = s.vec4[e];
				this.glw[t](e, n[0], n[1], n[2], n[3]);
			}
		}
	}
	bindBufferCollection(e) {
		let { glw: t } = this;
		if (t.isWebGl2 === !0) {
			if (this.vao === void 0 && (this.vao = t.createVertexArray()), this.vaoCollection === e && this.vaoCollectionVersion === e.version) {
				t.bindVertexArray(this.vao);
				return;
			}
			t.bindVertexArray(this.vao), this.bindAttributesToCurrentVao(e), t.bindElementArrayBuffer(this.renderer.indexBuffer), this.vaoCollection = e, this.vaoCollectionVersion = e.version;
		} else this.bindAttributesToCurrentVao(e);
	}
	bindAttributesToCurrentVao(e) {
		let { glw: t } = this, n = this.attributeLocations, r = n.length;
		for (let i = 0; i < r; i++) {
			let r = e.getAttribute(n[i]);
			if (r === void 0) continue;
			let a = r.info;
			t.enableVertexAttribArray(i), t.vertexAttribPointer(r.buffer, i, a.size, a.type, a.normalized, a.stride, a.offset);
		}
	}
	bindTextures(e) {
		let t = e[0];
		t !== void 0 && (this.glw.activeTexture(0), this.glw.bindTexture(t.ctxTexture));
	}
	attach() {
		this.isDestroyed !== !0 && (this.glw.useProgram(this.program, this.uniformLocations), this.glw.isWebGl2 === !0 && (this.vao === void 0 && (this.vao = this.glw.createVertexArray()), this.glw.bindVertexArray(this.vao)));
	}
	bindForStencil(e) {
		this.isDestroyed !== !0 && (this.glw.useProgram(this.program, this.uniformLocations), this.bindBufferCollection(e));
	}
	detach() {
		this.glw.isWebGl2 === !0 && this.vao !== void 0 ? this.glw.bindVertexArray(null) : this.disableAttributes();
	}
	destroy() {
		if (this.isDestroyed === !0) return;
		let e = this.glw;
		this.detach(), this.vao !== void 0 && (e.deleteVertexArray(this.vao), this.vao = void 0), this.vaoCollection = null, this.vaoCollectionVersion = -1, e.deleteProgram(this.program), this.program = null, this.uniformLocations = null, this.isDestroyed = !0, this.renderer.untrackShaderProgram(this);
		let t = this.attributeLocations, n = this.attributeLocations.length;
		for (let e = 0; e < n; e++) this.glw.deleteBuffer(t[e]);
	}
}, on = {
	alpha: (e) => ({
		prop: "opacity",
		value: e === 1 ? null : `${e}`
	}),
	x: (e) => ({
		prop: "left",
		value: `${e}px`
	}),
	y: (e) => ({
		prop: "top",
		value: `${e}px`
	}),
	w: (e) => e === 0 ? {
		prop: "width",
		value: "auto"
	} : {
		prop: "width",
		value: `${e}px`
	},
	h: (e) => e === 0 ? {
		prop: "height",
		value: "auto"
	} : {
		prop: "height",
		value: `${e}px`
	},
	fontSize: (e) => ({
		prop: "font-size",
		value: e === 0 ? null : `${e}px`
	}),
	lineHeight: (e) => ({
		prop: "line-height",
		value: e === 0 ? null : `${e}px`
	}),
	zIndex: () => "z-index",
	fontFamily: () => "font-family",
	fontStyle: () => "font-style",
	letterSpacing: () => "letter-spacing",
	textAlign: () => "text-align",
	overflowSuffix: () => "overflow-suffix",
	maxLines: () => "max-lines",
	contain: () => "contain",
	verticalAlign: () => "vertical-align",
	clipping: (e) => ({
		prop: "overflow",
		value: e === !1 ? null : "hidden"
	}),
	rotation: () => ({
		prop: "transform",
		value: ""
	}),
	scale: () => ({
		prop: "transform",
		value: ""
	}),
	scaleX: () => ({
		prop: "transform",
		value: ""
	}),
	scaleY: () => ({
		prop: "transform",
		value: ""
	}),
	color: (e) => ({
		prop: "color",
		value: e === 0 ? null : sn(e)
	})
}, sn = (e) => {
	let t = (e & 255) / 255, n = e >> 8 & 255, r = e >> 16 & 255;
	return `rgba(${e >> 24 & 255},${r},${n},${t})`;
}, cn = { id: "test-id" }, ln = {
	[P.generic]: "generic",
	[P.color]: "color",
	[P.image]: "image",
	[P.noise]: "noise",
	[P.renderToTexture]: "renderToTexture",
	[P.subTexture]: "subTexture"
}, un = /* @__PURE__ */ new Set([
	...Object.keys(on),
	...Object.keys(cn),
	"src",
	"parent",
	"data",
	"text",
	"mount",
	"mountX",
	"mountY"
]), dn = class e {
	constructor(e, t) {
		k(this, "root", null), k(this, "canvas", null), k(this, "mutationObserver", new MutationObserver(() => {})), k(this, "resizeObserver", new ResizeObserver(() => {})), k(this, "height", 1080), k(this, "width", 1920), k(this, "scaleX", 1), k(this, "scaleY", 1), k(this, "textureMetrics", /* @__PURE__ */ new Map()), k(this, "performanceSettings", {
			enablePerformanceMonitoring: !1,
			excessiveCallThreshold: 100,
			resetInterval: 5e3,
			enableAnimationMonitoring: !1,
			maxAnimationHistory: 1e3,
			animationStatsInterval: 0
		}), k(this, "animationStatsTimer", null);
	}
	trackSetterCall(t, n) {
		if (!this.performanceSettings.enablePerformanceMonitoring) return;
		let r = `${t}_${n}`, i = Date.now(), a = e.setterCallCount.get(r);
		a ? i - a.lastReset > this.performanceSettings.resetInterval ? (a.count = 1, a.lastReset = i) : (a.count++, a.count === this.performanceSettings.excessiveCallThreshold ? console.warn(`🚨 Inspector Performance Warning: Setter '${n}' called ${a.count} times in ${this.performanceSettings.resetInterval}ms on node ${t}`) : a.count > this.performanceSettings.excessiveCallThreshold && a.count % 50 == 0 && console.warn(`🚨 Inspector Performance Warning: Setter '${n}' called ${a.count} times in ${this.performanceSettings.resetInterval}ms on node ${t} (continuing...)`)) : e.setterCallCount.set(r, {
			count: 1,
			lastReset: i,
			nodeId: t
		});
	}
	static getPerformanceStats() {
		let t = [], n = Date.now();
		return e.setterCallCount.forEach((e, r) => {
			let i = r.split("_"), a = i[0], o = i[1];
			if (a && o) {
				let r = n - e.lastReset;
				t.push({
					nodeId: parseInt(a, 10),
					setterName: o,
					count: e.count,
					timeWindow: r
				});
			}
		}), t.sort((e, t) => t.count - e.count);
	}
	static clearPerformanceStats() {
		e.setterCallCount.clear();
	}
	static generateAnimationId() {
		return `anim_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
	}
	wrapAnimationController(t, n, r, i, a) {
		if (!this.performanceSettings.enableAnimationMonitoring) {
			let e = t.start.bind(t);
			return t.start = () => (this.animateNode(a, r, i), e()), t;
		}
		let o = e.generateAnimationId(), s = {
			start: () => (this.trackAnimationStart(o, n, r, i, t), this.animateNode(a, r, i), t.start()),
			stop: () => (this.trackAnimationEnd(o, "stopped"), t.stop()),
			pause: () => (this.updateAnimationState(o, "paused"), t.pause()),
			restore: () => (this.trackAnimationEnd(o, "cancelled"), t.restore()),
			waitUntilStopped: () => t.waitUntilStopped().then(() => {
				this.trackAnimationEnd(o, "finished");
			}),
			get state() {
				return t.state;
			},
			on: t.on.bind(t),
			off: t.off.bind(t),
			once: t.once.bind(t),
			emit: t.emit.bind(t)
		};
		return t.on("animating", () => {
			this.updateAnimationState(o, "running");
		}), t.on("stopped", () => {
			this.trackAnimationEnd(o, "finished");
		}), s;
	}
	trackAnimationStart(t, n, r, i, a) {
		let o = Date.now();
		e.activeAnimations.set(t, {
			nodeId: n,
			animationId: t,
			startTime: o,
			props: r,
			settings: i,
			controller: a,
			state: "scheduled"
		});
	}
	updateAnimationState(t, n) {
		let r = e.activeAnimations.get(t);
		r && (r.state = n);
	}
	trackAnimationEnd(t, n) {
		let r = e.activeAnimations.get(t);
		if (!r) return;
		let i = Date.now(), a = i - r.startTime, o = r.settings.duration || 1e3;
		e.animationHistory.unshift({
			nodeId: r.nodeId,
			animationId: r.animationId,
			startTime: r.startTime,
			endTime: i,
			duration: o,
			actualDuration: a,
			props: r.props,
			settings: r.settings,
			completionType: n
		}), e.animationHistory.length > this.performanceSettings.maxAnimationHistory && e.animationHistory.splice(this.performanceSettings.maxAnimationHistory), e.activeAnimations.delete(t);
	}
	static getActiveAnimations() {
		let t = Date.now(), n = [];
		return e.activeAnimations.forEach((e) => {
			n.push({
				nodeId: e.nodeId,
				animationId: e.animationId,
				startTime: e.startTime,
				duration: e.settings.duration || 1e3,
				elapsedTime: t - e.startTime,
				props: e.props,
				settings: e.settings,
				state: e.state
			});
		}), n.sort((e, t) => t.startTime - e.startTime);
	}
	static getAnimationStats() {
		let t = e.animationHistory.length, n = e.activeAnimations.size, r = e.animationHistory.filter((e) => e.completionType === "finished");
		return {
			totalAnimations: t,
			activeCount: n,
			averageDuration: r.length > 0 ? r.reduce((e, t) => e + t.actualDuration, 0) / r.length : 0
		};
	}
	static clearAnimationStats() {
		e.activeAnimations.clear(), e.animationHistory.length = 0;
	}
	startAnimationStatsTimer() {
		console.log(`Starting animation stats timer with interval: ${this.performanceSettings.animationStatsInterval} seconds`), this.performanceSettings.animationStatsInterval > 0 && (this.animationStatsTimer = setInterval(() => {
			this.printAnimationStats();
		}, this.performanceSettings.animationStatsInterval * 1e3));
	}
	stopAnimationStatsTimer() {
		this.animationStatsTimer &&= (clearInterval(this.animationStatsTimer), null);
	}
	printAnimationStats() {
		let t = e.getAnimationStats();
		console.log(`🎬 Animation Stats: ${t.activeCount} active, ${t.totalAnimations} completed, ${Math.round(t.averageDuration)}ms avg duration`);
	}
	setRootPosition() {
		if (this.root === null || this.canvas === null) return;
		let e = this.canvas.getBoundingClientRect(), t = document.documentElement.scrollTop + e.top, n = document.documentElement.scrollLeft + e.left;
		this.root.id = "root", this.root.style.left = `${n}px`, this.root.style.top = `${t}px`, this.root.style.width = `${this.width}px`, this.root.style.height = `${this.height}px`, this.root.style.position = "absolute", this.root.style.transformOrigin = "0 0 0", this.root.style.transform = `scale(${this.scaleX}, ${this.scaleY})`, this.root.style.overflow = "hidden", this.root.style.zIndex = "65534";
	}
	createDiv(e, t) {
		let n = document.createElement("div");
		n.style.position = "absolute", n.id = e.id.toString(), n.setAttribute("type", e.constructor.name);
		for (let e in t) this.updateNodeProperty(n, e, t[e], t);
		return n;
	}
	createNodes(e) {
		if (this.root === null) return !1;
		let t = this.root.querySelector(`[id="${e.id}"]`);
		t === null && e instanceof rt ? this.createTextNode(e) : t === null && e instanceof _e && this.createNode(e);
		for (let t of e.children) this.createNodes(t);
		return !0;
	}
	createNode(e) {
		let t = this.createDiv(e, e.props);
		return t.node = e, e.div = t, e.on("inViewport", () => t.setAttribute("state", "inViewport")), e.on("inBounds", () => t.setAttribute("state", "inBounds")), e.on("outOfBounds", () => t.setAttribute("state", "outOfBounds")), this.createProxy(e, t);
	}
	createTextNode(e) {
		let t = this.createDiv(e, e.textProps);
		return t.node = e, e.div = t, this.createProxy(e, t);
	}
	createProxy(t, n) {
		let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (e) => {
			let t = () => {
				this.updateTextNodeDimensions(n, e);
			};
			e.on("loaded", t), i.set(e, { onLoaded: t });
		}, o = (e) => {
			if (r.forEach((e, t) => {
				t.off("loaded", e.onLoaded), t.off("failed", e.onFailed), t.off("freed", e.onFreed);
			}), r.clear(), e) {
				this.textureMetrics.has(e) || this.textureMetrics.set(e, {
					previousState: e.state,
					loadedCount: 0,
					failedCount: 0,
					freedCount: 0
				});
				let t = () => {
					let t = this.textureMetrics.get(e);
					t && (t.previousState = t.previousState === e.state ? "loading" : t.previousState, t.loadedCount++), this.updateTextureAttributes(n, e);
				}, i = () => {
					let t = this.textureMetrics.get(e);
					t && (t.previousState = t.previousState === e.state ? "loading" : t.previousState, t.failedCount++), this.updateTextureAttributes(n, e);
				}, a = () => {
					let t = this.textureMetrics.get(e);
					t && (t.previousState = t.previousState === e.state ? e.state : t.previousState, t.freedCount++), this.updateTextureAttributes(n, e);
				};
				e.on("loaded", t), e.on("failed", i), e.on("freed", a), r.set(e, {
					onLoaded: t,
					onFailed: i,
					onFreed: a
				});
			}
		};
		un.forEach((e) => {
			let r = t, i = Object.getOwnPropertyDescriptor(r, e);
			for (; i === void 0;) {
				if (r = Object.getPrototypeOf(r), r === null) return;
				i = Object.getOwnPropertyDescriptor(r, e);
			}
			e === "text" && a(t), Object.defineProperty(t, e, {
				get() {
					return i?.get?.call(t);
				},
				set: (r) => {
					if (this.trackSetterCall(t.id, e), i?.set?.call(t, r), this.updateNodeProperty(n, e, r, t.props), e === "texture") {
						let e = r && typeof r == "object" && "state" in r ? r : null;
						o(e);
					}
				},
				configurable: !0,
				enumerable: !0
			});
		});
		let s = t.destroy;
		Object.defineProperty(t, "destroy", {
			value: () => {
				r.forEach((e, t) => {
					t.off("loaded", e.onLoaded), t.off("failed", e.onFailed), t.off("freed", e.onFreed), this.textureMetrics.delete(t);
				}), r.clear(), i.forEach((e, t) => {
					t.off("loaded", e.onLoaded);
				}), i.clear();
				for (let [n, r] of e.activeAnimations) r.nodeId === t.id && e.activeAnimations.delete(n);
				n.parentNode && n.parentNode.removeChild(n), n.node = null, t.div = null, s.call(t);
				for (let e = 0; e < un.size; e++) {
					let n = un[e];
					try {
						delete t[n];
					} catch {}
				}
				try {
					delete t.destroy, delete t.animate;
				} catch {}
			},
			configurable: !0
		});
		let c = t.animate;
		return Object.defineProperty(t, "animate", {
			value: (e, r) => {
				let i = c.call(t, e, r);
				return this.wrapAnimationController(i, t.id, e, r, n);
			},
			configurable: !0
		}), t;
	}
	updateTextNodeDimensions(e, t) {
		let n = t.renderInfo;
		n ? (e.style.width = `${n.width}px`, e.style.height = `${n.height}px`) : (e.style.removeProperty("width"), e.style.removeProperty("height"));
	}
	updateTextureAttributes(e, t) {
		e.setAttribute("data-texture-state", t.state), e.setAttribute("data-texture-type", ln[t.type] || "unknown"), t.dimensions ? (e.setAttribute("data-texture-width", String(t.dimensions.w)), e.setAttribute("data-texture-height", String(t.dimensions.h))) : (e.removeAttribute("data-texture-width"), e.removeAttribute("data-texture-height")), e.setAttribute("data-texture-owners", String(t.renderableOwners.size)), e.setAttribute("data-texture-retry-count", String(t.retryCount)), t.maxRetryCount === null ? e.removeAttribute("data-texture-max-retry-count") : e.setAttribute("data-texture-max-retry-count", String(t.maxRetryCount));
		let n = this.textureMetrics.get(t);
		n ? (e.setAttribute("data-texture-previous-state", n.previousState), e.setAttribute("data-texture-loaded-count", String(n.loadedCount)), e.setAttribute("data-texture-failed-count", String(n.failedCount)), e.setAttribute("data-texture-freed-count", String(n.freedCount))) : (e.removeAttribute("data-texture-previous-state"), e.removeAttribute("data-texture-loaded-count"), e.removeAttribute("data-texture-failed-count"), e.removeAttribute("data-texture-freed-count")), t.error ? e.setAttribute("data-texture-error", t.error.code || t.error.message) : e.removeAttribute("data-texture-error");
	}
	destroy() {
		this.stopAnimationStatsTimer(), this.mutationObserver.disconnect(), this.resizeObserver.disconnect(), window.removeEventListener("resize", this.setRootPosition.bind(this)), this.root && this.root.parentNode && this.root.remove(), e.clearAnimationStats();
	}
	destroyNode(e) {
		let t = document.getElementById(e.toString());
		t && (t.node = null, t.remove());
	}
	updateNodeProperty(e, t, n, r) {
		if (this.root !== null && n !== void 0) {
			if ((t === "w" || t === "mountX" || t === "mount") && this.updateNodeProperty(e, "x", r.x, r), (t === "h" || t === "mountY" || t === "mount") && this.updateNodeProperty(e, "y", r.y, r), t === "parent") n ? n.id === n.stage.root.id ? this.root.appendChild(e) : n.div.appendChild(e) : e.parentNode?.removeChild(e);
			else if (t === "text") e.innerHTML = String(n), e.style.opacity = "0.001", e.style.pointerEvents = "none", e.style.userSelect = "none";
			else if (t === "src" && n) e.setAttribute("data-src", String(n));
			else if (t === "rtt" && n) e.setAttribute("data-rtt", String(n));
			else if (on[t]) {
				let i = on[t]?.(n);
				if (typeof i == "string") {
					e.style.setProperty(i, String(n));
					return;
				}
				if (typeof i == "object") {
					let n = i.value;
					if (n === null) {
						e.style.removeProperty(i.prop);
						return;
					}
					if (t === "x") {
						let e = r.mountX, t = r.w;
						e && (n = `${parseInt(n) - t * e}px`);
					} else if (t === "y") {
						let e = r.mountY, t = r.h;
						e && (n = `${parseInt(n) - t * e}px`);
					} else if (i.prop === "transform") {
						let t = r.rotation, i = r.scaleX, a = r.scaleY;
						if (t !== 0 && (n = `rotate(${t}rad)`), (i !== 1 || a !== 1) && (n += ` scale(${i}, ${a})`), n === "") {
							e.style.removeProperty("transform");
							return;
						}
						n = n.trim();
					}
					e.style.setProperty(i.prop, n);
				}
			} else if (cn[t]) {
				let r = cn[t];
				if (!r) return;
				e.setAttribute(String(r), String(n));
			} else if (t === "data") for (let t in n) {
				let r = n[t];
				r === void 0 ? e.removeAttribute(`data-${t}`) : e.setAttribute(`data-${t}`, String(r));
			}
		}
	}
	updateViewport(e, t, n) {
		this.scaleX = n ?? 1, this.scaleY = n ?? 1, this.width = e, this.height = t, this.setRootPosition();
	}
	animateNode(e, t, n) {
		let { duration: r = 1e3, delay: i = 0 } = n, { x: a, y: o, w: s, h: c, alpha: l = 1, rotation: u = 0, scale: d = 1, color: f, mountX: p, mountY: m } = t;
		function h() {
			setTimeout(() => {
				e.style.top = `${o - c * m}px`, e.style.left = `${a - s * p}px`, e.style.width = `${s}px`, e.style.height = `${c}px`, e.style.opacity = `${l}`, e.style.rotate = `${u}rad`, e.style.scale = `${d}`, e.style.color = sn(f);
			}, r);
		}
		setTimeout(h, i);
	}
};
k(dn, "setterCallCount", /* @__PURE__ */ new Map()), k(dn, "activeAnimations", /* @__PURE__ */ new Map()), k(dn, "animationHistory", []);
// node_modules/@lightningjs/blits/src/constants.js
var fn = {
	37: "left",
	39: "right",
	38: "up",
	40: "down",
	13: "enter",
	32: "space",
	8: "back",
	27: "escape"
}, pn = {
	hd: .66666667,
	"720p": .66666667,
	720: .66666667,
	fhd: 1,
	fullhd: 1,
	"1080p": 1,
	1080: 1,
	"4k": 2,
	"2160p": 2,
	2160: 2
}, mn = {
	low: .66666667,
	medium: .85,
	high: 1,
	retina: 2
}, hn = {
	sdf: "sdf",
	msdf: "sdf",
	canvas: "canvas",
	web: "canvas"
}, gn = (e) => hn[e] || "sdf", _n = (e = []) => {
	let t = !1, n = !1, r = Array.isArray(e) ? e.length : 0;
	for (let i = 0; i < r && (gn(e[i] && e[i].type) === "sdf" ? t = !0 : n = !0, t !== !0 || n !== !0); i++);
	return {
		hasSdfFont: t,
		hasCanvasFont: n
	};
}, vn = /[\u200B\u200C\u200D\uFEFF\u00AD\u2060]/g;
function yn(e) {
	return vn.test(e) === !0;
}
function bn(e) {
	return JSON.stringify([
		"CanvasText",
		+(e.richText === !0),
		e.fontFamily,
		e.fontStyle,
		e.fontSize,
		e.letterSpacing,
		e.lineHeight,
		e.textAlign,
		e.maxLines,
		e.overflowSuffix,
		e.wordBreak,
		e.maxWidth,
		e.maxHeight,
		e.richText === !0 ? e.color : 0,
		e.text
	]);
}
function xn(e) {
	return `${e.text}-${e.fontFamily}-${e.fontSize}-${e.letterSpacing}-${e.lineHeight}-${e.maxHeight}-${e.maxWidth}-${e.textAlign}-${e.wordBreak}-${e.maxLines}-${e.overflowSuffix}-${e.richText}`;
}
// node_modules/@lightningjs/renderer/dist/src/core/text-rendering/TextLayoutEngine.js
var Sn = /[ \u200B]+/g, Cn = {
	ascender: 800,
	descender: -200,
	lineGap: 200,
	unitsPerEm: 1e3
}, wn = (e, t) => {
	let n = t / e.unitsPerEm;
	return {
		ascender: e.ascender * n,
		descender: e.descender * n,
		lineGap: e.lineGap * n
	};
}, Tn = (e, t, n, r, i, a, o, s, c, l, u, d) => {
	let f = t.ascender - t.descender, p = a <= 3 ? a * f : a, m = (p - f) * .5, h = l;
	if (d > 0) {
		let e = Math.floor(d / p);
		e < 1 && (e = 1), (h === 0 || e < h) && (h = e);
	}
	let [g, _, v] = u > 0 ? Dn(e, n, i, u, c, o, s, h) : En(e, n.split("\n"), i, c, h), y = g.length, b = 0;
	if (y > 0 && (b = g[0][1], y > 1)) for (let e = 1; e < y; e++) b = Math.max(b, g[e][1]);
	if (r !== "left") for (let e = 0; e < y; e++) {
		let t = g[e], n = t[1];
		t[3] = r === "right" ? b - n : (b - n) / 2;
	}
	let x = y * p, S = m;
	for (let e = 0; e < y; e++) {
		let t = g[e];
		t[4] = S + p * e;
	}
	return [
		g,
		_,
		v,
		f,
		p,
		b,
		x
	];
}, En = (e, t, n, r, i) => {
	let a = [], o = i > 0 ? i : t.length, s = 0, c = 0;
	for (; o > 0 && s < t.length;) {
		let i = t[s];
		if (s++, i === void 0) continue;
		o--;
		let l = e(i, n, r, c);
		a.push([
			i,
			l,
			!1,
			0,
			0,
			c
		]), c += i.length + 1;
	}
	return [
		a,
		o,
		i > 0 && t.length - a.length > 0
	];
}, Dn = (e, t, n, r, i, a, o, s) => {
	let c = t.split("\n"), l = [], u = e(" ", n, i, -1), d = e(a, n, i, -1), f = [], p = s > 0 ? s : 1e3, m = !0, h = s > 0, g = 0;
	for (let t = 0; t < c.length; t++) {
		let s = c[t];
		if (s !== void 0) {
			[f, p, m] = s.length > 0 ? On(e, s, n, r, i, u, a, d, o, p, g) : [
				[[
					"",
					0,
					!1,
					0,
					0,
					g
				]],
				p,
				t < c.length - 1
			], g += s.length + 1, p--;
			for (let e = 0; e < f.length; e++) l.push(f[e]);
			if (h === !0 && p <= 0) {
				let o = l[l.length - 1];
				if (t < c.length - 1 && o[2] === !1) {
					let [t, s] = Nn(e, n, i, o[0], o[1], "", r, a, d, o[5]);
					o[0] = t, o[1] = s, o[2] = !0;
				}
				break;
			}
		}
	}
	return [
		l,
		p,
		m
	];
}, On = (e, t, n, r, i, a, o, s, c, l, u = 0) => {
	let d = t.split(Sn), f = t.match(Sn) || [], p = [], m = "", h = 0, g = kn(c), _ = 0, v = 0, y = "", b = u, x = -1, S = u;
	for (; (y.length > 0 || _ < d.length) && l > 0;) {
		let t, c, u = "", C;
		y.length > 0 ? (t = y, C = S, y = "") : (C = b, t = d[_++], b += t.length + (f[_ - 1]?.length ?? 0)), c = e(t, n, i, C);
		let w = t.length;
		if (h === 0) {
			if (c > r) {
				l--;
				let a = l === 0, d = a;
				if ([t, u, c] = a ? Pn(e, t, c, r, n, i, o, s, C) : Fn(e, t, c, r, n, i, C), u.length > 0) {
					if (t.length === 0) {
						if (o.length > 0) t = o, c = s;
						else {
							if (t = u.charAt(0), t.length === 0) break;
							c = e(t, n, i, C + (w - u.length));
						}
						u = "", l = 0, d = !0;
					}
					y = u, S = C + (w - u.length);
				}
				p.push([
					t,
					c,
					d,
					0,
					0,
					C
				]);
			} else c + a >= r ? (l--, p.push([
				t,
				c,
				!1,
				0,
				0,
				C
			])) : (m = t, h = c, x = C);
			continue;
		}
		let T = f[v++] || "", E = T === "​" ? 0 : a, D = h + E + c;
		D < r ? (m += T === "​" || E > 0 ? T + t : t, h = D) : (l--, D === r ? (m += T === "​" || E > 0 ? T + t : t, h = D, p.push([
			m,
			h,
			!1,
			0,
			0,
			x
		]), m = "", h = 0, x = -1) : ([m, h, u, x, S] = g(e, t, c, n, i, p, m, h, l, u, r, T, a, o, s, x, C), u.length > 0 && (y = u)));
	}
	return h > 0 && l > 0 && p.push([
		m,
		h,
		!1,
		0,
		0,
		x
	]), [
		p,
		l,
		!0
	];
}, kn = (e) => e === "break-word" ? jn : e === "break-all" ? Mn : e === "overflow" ? An : jn, An = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h = -1, g = -1) => (o += d + t, s += f + n, c === 0 && (o += p, s += m), a.push([
	o,
	s,
	!0,
	0,
	0,
	h
]), [
	"",
	0,
	"",
	-1,
	g + t.length
]), jn = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h = -1, g = -1) => (l = t, c === 0 ? ([o, s, l] = Nn(e, r, i, o, s, l, u, p, m, h), a.push([
	o,
	s,
	!0,
	0,
	0,
	h
]), [
	o,
	s,
	l,
	-1,
	g
]) : (a.push([
	o,
	s,
	!1,
	0,
	0,
	h
]), o = "", s = 0, [
	o,
	s,
	l,
	-1,
	g
])), Mn = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h = -1, g = -1) => {
	let _ = u - s;
	s > 0 && (_ -= f);
	let v = c === 0, y = t.length;
	[t, l, n] = v ? Pn(e, t, n, _, r, i, p, m, g) : Fn(e, t, n, _, r, i, g), o += d + t, s += f + n, a.push([
		o,
		s,
		v,
		0,
		0,
		h
	]), o = "", s = 0;
	let b = g + (y - l.length);
	return [
		o,
		s,
		l,
		-1,
		b
	];
}, Nn = (e, t, n, r, i, a, o, s, c, l = -1) => {
	if (i + c <= o) return r += s, i += c, a = "", [
		r,
		i,
		a
	];
	let u = !1;
	for (let d = r.length - 1; d > 0; d--) {
		let f = e(r.charAt(d), t, n, l < 0 ? -1 : l + d);
		if (i -= f, i + c <= o) {
			r = r.substring(0, d) + s, i += c, a = r.substring(d) + " " + a, u = !0;
			break;
		}
	}
	return u === !1 && (r = s, i = c, a = r), [
		r,
		i,
		a
	];
}, Pn = (e, t, n, r, i, a, o, s, c = -1) => {
	let l = r - s;
	if (l <= 0) return [
		"",
		t,
		0
	];
	if (!(n - l < n / 2)) {
		let r = n;
		for (let n = t.length - 1; n > 0; n--) {
			let u = e(t.charAt(n), i, a, c < 0 ? -1 : c + n);
			if (r -= u, r <= l) {
				let e = t.substring(n);
				return [
					t.substring(0, n) + o,
					e,
					r + s
				];
			}
		}
		return [
			o,
			t,
			s
		];
	}
	let u = 0;
	for (let n = 0; n < t.length; n++) {
		let r = e(t.charAt(n), i, a, c < 0 ? -1 : c + n);
		if (u + r > l) {
			let e = t.substring(n);
			return [
				t.substring(0, n) + o,
				e,
				u + s
			];
		}
		u += r;
	}
	return [
		t + o,
		"",
		n + s
	];
}, Fn = (e, t, n, r, i, a, o = -1) => {
	if (r <= 0) return [
		"",
		t,
		0
	];
	if (!(n - r < n / 2)) {
		let s = n;
		for (let n = t.length - 1; n > 0; n--) {
			let c = e(t.charAt(n), i, a, o < 0 ? -1 : o + n);
			if (s -= c, s <= r) {
				let e = t.substring(n);
				return [
					t.substring(0, n),
					e,
					s
				];
			}
		}
		return [
			"",
			t,
			0
		];
	}
	let s = 0;
	for (let n = 0; n < t.length; n++) {
		let c = e(t.charAt(n), i, a, o < 0 ? -1 : o + n);
		if (s + c > r) {
			let e = t.substring(n);
			return [
				t.substring(0, n),
				e,
				s
			];
		}
		s += c;
	}
	return [
		t,
		"",
		n
	];
}, In = /* @__PURE__ */ t({
	canRenderFont: () => Kn,
	getAtlas: () => or,
	getFontData: () => sr,
	getFontFamilies: () => $n,
	getFontMetrics: () => nr,
	getGlyph: () => ir,
	getKerning: () => ar,
	getLoadedFonts: () => lr,
	getMaxCharHeight: () => cr,
	init: () => er,
	isFontLoaded: () => tr,
	loadFont: () => qn,
	measureText: () => dr,
	preloadFont: () => Jn,
	processFontMetrics: () => rr,
	requestLoad: () => Yn,
	stopWaitingForFont: () => Qn,
	type: () => "sdf",
	unloadFont: () => ur,
	waitingForFont: () => Zn
}), Ln = /* @__PURE__ */ new Map(), Rn = /* @__PURE__ */ new Map(), zn = /* @__PURE__ */ new Map(), Bn = /* @__PURE__ */ new Map(), Vn = Object.create(null), Hn = !1, Un = (e) => {
	let t = {}, n = 0, r = e.length;
	for (; n < r;) {
		let r = e[n];
		if (n++, r === void 0) continue;
		let i = r.second, a = t[i];
		a === void 0 && (a = {}, t[i] = a), a[r.first] = r.amount;
	}
	return t;
}, Wn = (e) => {
	let t = /* @__PURE__ */ new Map(), n = 0, r = 0, i = e.length;
	for (; r < i;) {
		let i = e[r];
		if (r++, i === void 0) continue;
		t.set(i.id, i);
		let a = i.yoffset + i.height;
		a > n && (n = a);
	}
	return t;
}, Gn = (e, t, n, r) => {
	let i = Wn(t.chars), a = Un(t.kernings), o = 0, s = 0, c = t.chars.length;
	for (; s < c;) {
		let e = t.chars[s];
		if (e !== void 0) {
			let t = e.yoffset + e.height;
			t > o && (o = t);
		}
		s++;
	}
	r === void 0 && t.lightningMetrics === void 0 && console.warn(`Font metrics not found for SDF font ${e}. Make sure you are using the latest version of the Lightning 3 msdf-generator tool to generate your SDF fonts. Using default metrics.`), r = r || t.lightningMetrics || {
		ascender: 800,
		descender: -200,
		lineGap: 200,
		unitsPerEm: 1e3
	}, Ln.set(e, {
		data: t,
		glyphMap: i,
		kernings: a,
		atlasTexture: n,
		metrics: r,
		maxCharHeight: o
	});
}, Kn = (e) => tr(e.fontFamily) || Rn.has(e.fontFamily) || zn.has(e.fontFamily), qn = async (e, t) => {
	let { fontFamily: n, atlasUrl: r, atlasDataUrl: i, metrics: a } = t;
	if (Ln.get(n) === void 0) {
		if (i === void 0) throw Error(`Atlas data URL must be provided for SDF font: ${n}`);
		if (!r) throw Error("Atlas texture must be provided for SDF fonts");
		zn.set(n, {
			atlasUrl: r,
			atlasDataUrl: i,
			metrics: a
		});
	}
}, Jn = async (e, t) => {
	await qn(e, t), await Xn(e, t.fontFamily);
}, Yn = (e, t) => {
	zn.has(t) === !0 && Ln.has(t) === !1 && Rn.has(t) === !1 && Xn(e, t).catch((e) => {
		console.error(`Failed to load SDF font: ${t}`, e);
	});
}, Xn = (e, t) => {
	if (Ln.get(t) !== void 0) return Promise.resolve();
	let n = Rn.get(t);
	if (n !== void 0) return n;
	let r = zn.get(t);
	if (r === void 0) return Promise.reject(/* @__PURE__ */ Error(`SDF font not registered: ${t}`));
	let { atlasUrl: i, atlasDataUrl: a, metrics: o } = r, s = Vn[t] ||= [], c = (async () => {
		let n = await fetch(a);
		if (!n.ok) throw Error(`Failed to load font data: ${n.statusText}`);
		let r = await n.json();
		if (!r || !r.chars) throw Error("Invalid SDF font data format");
		return new Promise((n, a) => {
			let c = e.txManager.createTexture("ImageTexture", {
				src: i,
				premultiplyAlpha: !1
			});
			if (c.setRenderableOwner(t, !0), c.preventCleanup = !0, c.state === "loaded") {
				Gn(t, r, c, o), Rn.delete(t);
				for (let e in s) s[e].setUpdateType(G.Local);
				return delete Vn[t], n();
			}
			c.on("loaded", () => {
				Gn(t, r, c, o), Rn.delete(t);
				for (let e in s) s[e].setUpdateType(G.Local);
				delete Vn[t], n();
			}), c.on("failed", (e, n) => {
				Ln[t] && delete Ln[t], a(n);
			});
		});
	})().catch((e) => {
		throw Rn.delete(t), console.error(`Failed to load SDF font: ${t}`, e), e;
	});
	return Rn.set(t, c), c;
}, Zn = (e, t) => {
	Vn[e] !== void 0 && (Vn[e][t.id] = t);
}, Qn = (e, t) => {
	Vn[e] !== void 0 && delete Vn[e][t.id];
}, $n = () => ({}), er = (e) => {
	Hn !== !0 && (Hn = !0);
}, tr = (e) => Ln.has(e), nr = (e, t) => {
	let n = Bn.get(e);
	return n === void 0 ? rr(e, t, Ln.get(e).metrics) : n;
}, rr = (e, t, n) => {
	let r = e + t, i = wn(n, t);
	return Bn.set(r, i), i;
}, ir = (e, t) => {
	let n = Ln.get(e);
	return n === void 0 ? null : n.glyphMap.get(t) || n.glyphMap.get(63) || null;
}, ar = (e, t, n) => {
	let r = Ln.get(e);
	if (r === void 0) return 0;
	let i = r.kernings[n];
	return i && i[t] || 0;
}, or = (e) => {
	let t = Ln.get(e);
	return t === void 0 ? null : t.atlasTexture;
}, sr = (e) => Ln.get(e), cr = (e) => {
	let t = Ln.get(e);
	return t === void 0 ? 0 : t.maxCharHeight;
}, lr = () => Array.from(Ln.keys()), ur = (e) => {
	let t = Ln.get(e);
	t !== void 0 && (typeof t.atlasTexture.free == "function" && t.atlasTexture.free(), Ln.delete(e));
}, dr = (e, t, n) => {
	if (e.length === 0) return 0;
	let r = 0, i = 0;
	for (let a of e) {
		let e = a.codePointAt(0);
		if (e === void 0 || yn(a)) continue;
		let o = ir(t, e);
		if (o === null) continue;
		let s = o.xadvance;
		if (i !== 0) {
			let e = ar(t, i, o.id);
			s += e;
		}
		r += s + n, i = o.id;
	}
	return r;
}, fr = class {
	constructor(e, t) {
		k(this, "textureSource", void 0), k(this, "memManager", void 0), k(this, "state", "freed"), this.memManager = e, this.textureSource = t;
	}
	setTextureMemUse(e) {
		this.memManager.setTextureMemUse(this.textureSource, e);
	}
	get renderable() {
		return this.textureSource.renderable;
	}
}, pr = class {
	constructor(e) {
		k(this, "mode", void 0), k(this, "defaultTextureCoords", void 0), k(this, "stage", void 0), k(this, "rttNodes", []), this.stage = e;
	}
	deleteBuffer(e) {}
	beginRoundedClip(e) {}
	endRoundedClip(e) {}
};
// node_modules/@lightningjs/renderer/dist/src/core/renderers/webgl/internal/RendererUtils.js
function mr(e) {
	let t = {
		MAX_RENDERBUFFER_SIZE: 0,
		MAX_TEXTURE_SIZE: 0,
		MAX_VIEWPORT_DIMS: 0,
		MAX_VERTEX_TEXTURE_IMAGE_UNITS: 0,
		MAX_TEXTURE_IMAGE_UNITS: 0,
		MAX_COMBINED_TEXTURE_IMAGE_UNITS: 0,
		MAX_VERTEX_ATTRIBS: 0,
		MAX_VARYING_VECTORS: 0,
		MAX_VERTEX_UNIFORM_VECTORS: 0,
		MAX_FRAGMENT_UNIFORM_VECTORS: 0
	};
	return Object.keys(t).forEach((n) => {
		t[n] = e.getParameter(e[n]);
	}), t;
}
function hr(e) {
	let t = {
		ANGLE_instanced_arrays: null,
		WEBGL_compressed_texture_s3tc: null,
		WEBGL_compressed_texture_astc: null,
		WEBGL_compressed_texture_etc: null,
		WEBGL_compressed_texture_etc1: null,
		WEBGL_compressed_texture_pvrtc: null,
		WEBKIT_WEBGL_compressed_texture_pvrtc: null,
		WEBGL_compressed_texture_s3tc_srgb: null,
		OES_vertex_array_object: null
	};
	return Object.keys(t).forEach((n) => {
		t[n] = e.getExtension(n);
	}), t;
}
var gr = 16384;
function _r(e) {
	return Math.min(~~(e / 80), gr);
}
function vr(e, t) {
	let n = _r(t), r = new Uint16Array(n * 6);
	for (let e = 0; e < n; e++) {
		let t = e * 6, n = e * 4;
		r[t] = n, r[t + 1] = n + 1, r[t + 2] = n + 2, r[t + 3] = n + 2, r[t + 4] = n + 1, r[t + 5] = n + 3;
	}
	let i = e.createBuffer();
	return e.elementArrayBufferData(i, r, e.STATIC_DRAW), i;
}
function yr(e) {
	return e !== null && (typeof e == "object" && e.constructor && e.constructor.name === "HTMLImageElement" || typeof Image < "u" && e instanceof Image);
}
// node_modules/@lightningjs/renderer/dist/src/core/renderers/webgl/WebGlCtxTexture.js
var br = new Uint8Array([
	0,
	0,
	0,
	0
]), xr = class extends fr {
	invalidateContext() {
		this.contextInvalidated = !0, this._nativeCtxTexture = null, this.state = "freed";
	}
	constructor(e, t, n) {
		super(t, n), k(this, "glw", void 0), k(this, "_nativeCtxTexture", null), k(this, "contextInvalidated", !1), k(this, "_w", 0), k(this, "_h", 0), k(this, "txCoords", {
			x1: 0,
			y1: 0,
			x2: 1,
			y2: 1
		}), this.glw = e;
	}
	checkGLError() {
		return this.state === "failed";
	}
	get ctxTexture() {
		return this.state === "freed" ? (this.load(), null) : this._nativeCtxTexture;
	}
	get w() {
		return this._w;
	}
	get h() {
		return this._h;
	}
	load() {
		if (this.state !== "loading" && this.state !== "loaded") {
			if (this.state = "loading", this.textureSource.setState("loading"), this._nativeCtxTexture = this.createNativeCtxTexture(), this._nativeCtxTexture === null) {
				if (this.glw.isContextLost() === !0) {
					this.textureSource.notifyContextLost();
					return;
				}
				this.state = "failed";
				let e = /* @__PURE__ */ Error("Could not create WebGL Texture");
				throw this.textureSource.setState("failed", e), console.error("Could not create WebGL Texture"), e;
			}
			try {
				let { w: e, h: t } = this.onLoadRequest();
				if (this.contextInvalidated === !0 || this.state === "freed") return;
				this.state = "loaded", this._w = e, this._h = t, this.textureSource.setState("loaded", {
					w: e,
					h: t
				}), this.textureSource.freeTextureData();
			} catch (e) {
				if (this.contextInvalidated === !0 || this.state === "freed") return;
				this.state = "failed";
				let t = e instanceof Error ? e : Error(String(e));
				throw this.textureSource.setState("failed", t), this.textureSource.freeTextureData(), console.error(e), t;
			}
		}
	}
	onLoadRequest() {
		let { glw: e } = this, t = this.textureSource.textureData;
		if (t === null || this._nativeCtxTexture === null) throw Error("Texture data or native texture is null " + this.textureSource.type);
		e.texImage2D(0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, null), this.setTextureMemUse(br.byteLength);
		let n = 0, r = 0;
		e.activeTexture(0);
		let i = t.data, a = e.RGBA, o = Ae === !0 && i instanceof ImageBitmap, s = typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement;
		if (o === !0 || s === !0 || i instanceof ImageData || yr(i) === !0) {
			if (n = i.width, r = i.height, e.bindTexture(this._nativeCtxTexture), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!t.premultiplyAlpha && !(t.premultiplied ?? o)), e.texImage2D(0, a, a, e.UNSIGNED_BYTE, i), this.checkGLError() === !0) throw Error("WebGL texture upload failed");
			this.setTextureMemUse(r * n * 4 * 1.1);
		} else if (i === null) n = 0, r = 0, e.bindTexture(this._nativeCtxTexture), e.texImage2D(0, a, 1, 1, 0, a, e.UNSIGNED_BYTE, br), this.setTextureMemUse(br.byteLength);
		else if ("mipmaps" in i && i.mipmaps) {
			let { mipmaps: t, type: a, blockInfo: o } = i;
			if (e["upload" + a](this._nativeCtxTexture, i), this.checkGLError() === !0) throw Error("WebGL texture upload failed");
			n = i.w, r = i.h, this.txCoords.x2 = n / (Math.ceil(n / o.width) * o.width), this.txCoords.y2 = r / (Math.ceil(r / o.height) * o.height), this.setTextureMemUse(t[0]?.byteLength ?? 0);
		} else if (i && i instanceof Uint8Array) {
			if (n = 1, r = 1, e.bindTexture(this._nativeCtxTexture), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!t.premultiplyAlpha), e.texImage2D(0, a, n, r, 0, a, e.UNSIGNED_BYTE, i), this.checkGLError() === !0) throw Error("WebGL texture upload failed");
			this.setTextureMemUse(n * r * 4);
		} else throw Error("WebGlCoreCtxTexture.onLoadRequest: Unexpected textureData returned");
		return {
			w: n,
			h: r
		};
	}
	free() {
		this.state !== "freed" && (this.state = "freed", this.textureSource.setState("freed"), this.release());
	}
	release() {
		this._w = 0, this._h = 0, this._nativeCtxTexture !== null && (this.glw.deleteTexture(this._nativeCtxTexture), this.setTextureMemUse(0), this._nativeCtxTexture = null), this.textureSource.freeTextureData();
	}
	createNativeCtxTexture() {
		let { glw: e } = this, t = e.createTexture();
		return t ? (e.activeTexture(0), e.bindTexture(t), e.texParameteri(e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), t) : null;
	}
}, Sr = class extends xr {
	constructor(e, t, n) {
		super(e, t, n);
	}
	onLoadRequest() {
		let e = this.textureSource.textureData;
		return e.data instanceof Uint8Array ? {
			w: 1,
			h: 1
		} : this.extractDimensions(e.data);
	}
	extractDimensions(e) {
		return e === null ? {
			w: 0,
			h: 0
		} : this.hasWidthHeight(e) === !0 ? {
			w: e.width,
			h: e.height
		} : this.hasWH(e) === !0 ? {
			w: e.w,
			h: e.h
		} : {
			w: 0,
			h: 0
		};
	}
	hasWidthHeight(e) {
		return typeof e.width == "number" && typeof e.height == "number";
	}
	hasWH(e) {
		return typeof e.w == "number" && typeof e.h == "number";
	}
}, Cr = class {
	constructor(e, t, n = 524288) {
		k(this, "layout", void 0), k(this, "floatsPerVertex", void 0), k(this, "buffer", void 0), k(this, "fBuffer", void 0), k(this, "uiBuffer", void 0), k(this, "idx", 0), k(this, "quadCount", 0), k(this, "changed", !0), k(this, "lastUploadedSize", 0), k(this, "quadBufferCollection", void 0), this.layout = t, this.floatsPerVertex = t === "plain" ? 6 : 9, this.buffer = new ArrayBuffer(n), this.fBuffer = new Float32Array(this.buffer), this.uiBuffer = new Uint32Array(this.buffer);
		let r = e.createBuffer();
		if (r === null) throw Error("Failed to create WebGL buffer for SDF text rendering");
		this.quadBufferCollection = this.createBufferCollection(e, r);
	}
	ensureCapacity(e) {
		let t = this.fBuffer;
		if (e <= t.length) return;
		let n = t.length * 2;
		for (; n < e;) n *= 2;
		let r = new ArrayBuffer(n * Float32Array.BYTES_PER_ELEMENT), i = new Float32Array(r);
		i.set(t), this.buffer = r, this.fBuffer = i, this.uiBuffer = new Uint32Array(r), this.changed = !0;
	}
	clear() {
		this.idx = 0, this.quadCount = 0;
	}
	createBufferCollection(e, t) {
		let n = this.floatsPerVertex, r = n * Float32Array.BYTES_PER_ELEMENT, i = {
			a_position: {
				name: "a_position",
				size: 2,
				type: e.FLOAT,
				normalized: !1,
				stride: r,
				offset: 0
			},
			a_textureCoords: {
				name: "a_textureCoords",
				size: 2,
				type: e.FLOAT,
				normalized: !1,
				stride: r,
				offset: 2 * Float32Array.BYTES_PER_ELEMENT
			},
			a_color: {
				name: "a_color",
				size: 4,
				type: e.UNSIGNED_BYTE,
				normalized: !0,
				stride: r,
				offset: 4 * Float32Array.BYTES_PER_ELEMENT
			},
			a_distRange: {
				name: "a_distRange",
				size: 1,
				type: e.FLOAT,
				normalized: !1,
				stride: r,
				offset: (n - 1) * Float32Array.BYTES_PER_ELEMENT
			}
		};
		return this.layout === "rich" && (i.a_strokeColor = {
			name: "a_strokeColor",
			size: 4,
			type: e.UNSIGNED_BYTE,
			normalized: !0,
			stride: r,
			offset: 5 * Float32Array.BYTES_PER_ELEMENT
		}, i.a_strokeWidth = {
			name: "a_strokeWidth",
			size: 1,
			type: e.FLOAT,
			normalized: !1,
			stride: r,
			offset: 6 * Float32Array.BYTES_PER_ELEMENT
		}, i.a_style = {
			name: "a_style",
			size: 1,
			type: e.FLOAT,
			normalized: !1,
			stride: r,
			offset: 7 * Float32Array.BYTES_PER_ELEMENT
		}), new A([{
			buffer: t,
			attributes: i
		}]);
	}
}, wr = class {}, Tr = class extends wr {
	constructor(e, t, n, r, i, a, o, s, c, l) {
		super(), k(this, "renderer", void 0), k(this, "shader", void 0), k(this, "sdfBuffer", void 0), k(this, "worldAlpha", void 0), k(this, "clippingRect", void 0), k(this, "w", void 0), k(this, "h", void 0), k(this, "rtt", void 0), k(this, "parentHasRenderTexture", void 0), k(this, "framebufferDimensions", void 0), k(this, "numQuads", 0), k(this, "isCoreNode", !1), k(this, "renderOpTextures", []), k(this, "time", 0), k(this, "stage", void 0), k(this, "startQuad", 0), this.renderer = e, this.shader = t, this.sdfBuffer = n, this.worldAlpha = r, this.clippingRect = i, this.w = a, this.h = o, this.rtt = s, this.parentHasRenderTexture = c, this.framebufferDimensions = l, this.stage = e.stage;
	}
	get quadBufferCollection() {
		return this.sdfBuffer.quadBufferCollection;
	}
	addTexture(e) {
		let { renderOpTextures: t } = this, n = t.length;
		for (let r = 0; r < n; r++) if (t[r] === e) return r;
		return n >= 1 ? 0xffffffff : (t.push(e), n);
	}
	draw() {
		let { glw: e, stage: t } = this.renderer, n = t.platform.canvas;
		if (t.shManager.useShader(this.shader.program), this.shader.program.bindRenderOp(this), this.clippingRect.valid === !0) {
			let r = this.parentHasRenderTexture ? 1 : t.pixelRatio, i = Math.round(this.clippingRect.x * r), a = Math.round(this.clippingRect.w * r), o = Math.round(this.clippingRect.h * r), s = Math.round(n.height - o - this.clippingRect.y * r);
			this.parentHasRenderTexture && (s = this.framebufferDimensions ? this.framebufferDimensions.h - this.h : 0), e.setScissorTest(!0), e.scissor(i, s, a, o);
		} else e.setScissorTest(!1);
		let r = this.startQuad * 6 * 2;
		e.drawElements(e.TRIANGLES, 6 * this.numQuads, e.UNSIGNED_SHORT, r);
	}
}, Er = class extends xr {
	constructor(e, t, n) {
		super(e, t, n), k(this, "framebuffer", null), k(this, "txCoords", {
			x1: 0,
			y1: 1,
			x2: 1,
			y2: 0
		});
	}
	onLoadRequest() {
		let { glw: e } = this, t = this._nativeCtxTexture = this.createNativeCtxTexture();
		if (!t) throw Error("Failed to create native texture for RenderTexture");
		let { w: n, h: r } = this.textureSource;
		return this.framebuffer = e.createFramebuffer(), e.texImage2D(0, e.RGBA, n, r, 0, e.RGBA, e.UNSIGNED_BYTE, null), this.setTextureMemUse(n * r * 4), e.bindFramebuffer(this.framebuffer), e.framebufferTexture2D(e.COLOR_ATTACHMENT0, t, 0), e.bindFramebuffer(null), {
			w: n,
			h: r
		};
	}
	free() {
		super.free(), this.glw.deleteFramebuffer(this.framebuffer), this.framebuffer = null;
	}
}, Dr = {
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n\n    varying vec2 v_nodeCoords;\n\n    void main() {\n      vec2 normalized = a_position * u_pixelRatio;\n      vec2 screenSpace = vec2(2.0 / u_resolution.x, -2.0 / u_resolution.y);\n\n      v_nodeCoords = a_nodeCoords;\n\n      gl_Position = vec4(normalized.x * screenSpace.x - 1.0, normalized.y * -abs(screenSpace.y) + 1.0, 0.0, 1.0);\n      gl_Position.y = -sign(screenSpace.y) * gl_Position.y;\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_dimensions;\n    uniform float u_radius;\n    uniform float u_pixelRatio;\n\n    varying vec2 v_nodeCoords;\n\n    float roundedBox(vec2 p, vec2 s, float r) {\n      vec2 q = abs(p) - s + r;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) - r;\n    }\n\n    void main() {\n      vec2 halfDimensions = u_dimensions * 0.5;\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - halfDimensions;\n      float boxDist = roundedBox(boxUv, halfDimensions, u_radius);\n\n      float edgeWidth = 1.0 / u_pixelRatio;\n      float alpha = 1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, boxDist);\n\n      if (alpha < 0.5) {\n        discard;\n      }\n\n      gl_FragColor = vec4(0.0);\n    }\n  "
}, Or = .4, kr = 0xffffffff, Ar = (e, t) => {
	if (t === kr) return e;
	if (t === 0) return 0;
	let n = (e >>> 24 & 255) * (t >>> 24 & 255) + 127 >> 8;
	return (t & 0xffffff | n << 24) >>> 0;
}, jr = class {
	constructor() {
		k(this, "kind", 0), k(this, "x", 0), k(this, "y", 0), k(this, "w", 0), k(this, "h", 0), k(this, "clipRadius", 0), k(this, "pixelRatio", 1), k(this, "canvasHeight", 0), k(this, "parentHasRenderTexture", !1), k(this, "parentFramebufferH", 0), k(this, "stencilRef", 0);
	}
}, Mr = class extends pr {
	get system() {
		return this._system === null && (this._system = {
			parameters: mr(this.glw),
			extensions: hr(this.glw)
		}), this._system;
	}
	get sdfBufferPlain() {
		return this._sdfBufferPlain === null && (this._sdfBufferPlain = new Cr(this.glw, "plain")), this._sdfBufferPlain;
	}
	set sdfBufferPlain(e) {
		this._sdfBufferPlain = e;
	}
	get sdfBufferRich() {
		return this._sdfBufferRich === null && (this._sdfBufferRich = new Cr(this.glw, "rich")), this._sdfBufferRich;
	}
	set sdfBufferRich(e) {
		this._sdfBufferRich = e;
	}
	constructor(e) {
		super(e), k(this, "glw", void 0), k(this, "_system", null), k(this, "quadBuffer", void 0), k(this, "fQuadBuffer", void 0), k(this, "uiQuadBuffer", void 0), k(this, "renderOps", []), k(this, "curBufferIdx", 0), k(this, "curRenderOp", null), k(this, "rttNodes", []), k(this, "activeRttNode", null), k(this, "needsFullUpload", !0), k(this, "lastUploadedBufferSize", 0), k(this, "dirtyQuadCount", 0), k(this, "rttQuadBuffer", null), k(this, "fRttQuadBuffer", null), k(this, "uiRttQuadBuffer", null), k(this, "_quadScratchBuffer", new ArrayBuffer(20 * Float32Array.BYTES_PER_ELEMENT)), k(this, "_quadScratchU", new Uint32Array(this._quadScratchBuffer)), k(this, "useDirtyRepaints", void 0), k(this, "_sdfBufferPlain", null), k(this, "_sdfBufferRich", null), k(this, "curSdfRenderOp", null), k(this, "defaultTextureCoords", {
			x1: 0,
			y1: 0,
			x2: 1,
			y2: 1
		}), k(this, "defaultShaderNode", null), k(this, "shaderPrograms", /* @__PURE__ */ new Set()), k(this, "quadBufferCollection", void 0), k(this, "indexBuffer", null), k(this, "stencilClipProgram", null), k(this, "stencilDepth", 0), k(this, "stencilQuadBufferCollection", null), k(this, "stencilOpPool", []), k(this, "stencilOpPoolIdx", 0), k(this, "_stencilScratchBuffer", new ArrayBuffer(20 * Float32Array.BYTES_PER_ELEMENT)), k(this, "_stencilScratchF", new Float32Array(this._stencilScratchBuffer)), k(this, "_stencilScratchU", new Uint32Array(this._stencilScratchBuffer)), k(this, "clearColor", {
			raw: 0,
			normalized: [
				0,
				0,
				0,
				0
			]
		}), k(this, "quadBufferUsage", 0), k(this, "numQuadsRendered", 0), k(this, "renderToTextureActive", !1), this.useDirtyRepaints = e.options.enableDirtyRepaints === !0, this.quadBuffer = new ArrayBuffer(e.options.quadBufferSize), this.fQuadBuffer = new Float32Array(this.quadBuffer), this.uiQuadBuffer = new Uint32Array(this.quadBuffer), this.mode = "webgl", this.initializeContext();
	}
	restoreContext() {
		this._system = null, this.clearColor.raw = NaN, this._sdfBufferPlain = null, this._sdfBufferRich = null, this.stencilClipProgram = null, this.renderOps.length = 0, this.curRenderOp = null, this.curSdfRenderOp = null, this.renderToTextureActive = !1, this.activeRttNode = null, this.stencilOpPool.length = 0, this.initializeContext(), this.invalidateQuadBuffer(), this.needsFullUpload = !0;
	}
	initializeContext() {
		let e = this.stage, t = e.platform, n = t.canvas, r = this.glw = t.createContext();
		r.viewport(0, 0, n.width, n.height), this.updateClearColor(e.clearColor), r.setBlend(!0), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), this.indexBuffer = vr(r, e.bufferMemory);
		let i = r.createBuffer(), a = 5 * Float32Array.BYTES_PER_ELEMENT, o = _r(this.stage.bufferMemory), s = new Float32Array(o * 8);
		for (let e = 0; e < o * 8; e += 8) s[e] = 0, s[e + 1] = 0, s[e + 2] = 1, s[e + 3] = 0, s[e + 4] = 0, s[e + 5] = 1, s[e + 6] = 1, s[e + 7] = 1;
		let c = r.createBuffer();
		r.arrayBufferData(c, s, r.STATIC_DRAW), this.quadBufferCollection = new A([{
			buffer: i,
			attributes: {
				a_position: {
					name: "a_position",
					size: 2,
					type: r.FLOAT,
					normalized: !1,
					stride: a,
					offset: 0
				},
				a_textureCoords: {
					name: "a_textureCoords",
					size: 2,
					type: r.FLOAT,
					normalized: !1,
					stride: a,
					offset: 2 * Float32Array.BYTES_PER_ELEMENT
				},
				a_color: {
					name: "a_color",
					size: 4,
					type: r.UNSIGNED_BYTE,
					normalized: !0,
					stride: a,
					offset: 4 * Float32Array.BYTES_PER_ELEMENT
				}
			}
		}, {
			buffer: c,
			attributes: { a_nodeCoords: {
				name: "a_nodeCoords",
				size: 2,
				type: r.FLOAT,
				normalized: !1,
				stride: 2 * Float32Array.BYTES_PER_ELEMENT,
				offset: 0
			} }
		}]);
		let l = r.createBuffer(), u = 5 * Float32Array.BYTES_PER_ELEMENT;
		r.arrayBufferData(l, /* @__PURE__ */ new Float32Array(20), r.DYNAMIC_DRAW), this.stencilQuadBufferCollection = new A([{
			buffer: l,
			attributes: { a_position: {
				name: "a_position",
				size: 2,
				type: r.FLOAT,
				normalized: !1,
				stride: u,
				offset: 0
			} }
		}, {
			buffer: c,
			attributes: { a_nodeCoords: {
				name: "a_nodeCoords",
				size: 2,
				type: r.FLOAT,
				normalized: !1,
				stride: 2 * Float32Array.BYTES_PER_ELEMENT,
				offset: 0
			} }
		}]);
	}
	reset() {
		let { glw: e } = this;
		this.curBufferIdx = 0, this.curRenderOp = null, this.dirtyQuadCount = 0, this.curSdfRenderOp = null, this.renderOps.length = 0, this._sdfBufferPlain?.clear(), this._sdfBufferRich?.clear(), this.stencilOpPoolIdx = 0, this.stencilDepth = 0, e.setScissorTest(!1), e.setStencilTest(!1), this.stage.options.enableClear !== !1 && e.clear();
	}
	createShaderProgram(e, t) {
		let n = this.stage.contextState === "running" ? new an(this, e, t) : an.createDeferred(this, e, t);
		return this.shaderPrograms.add(n), n;
	}
	untrackShaderProgram(e) {
		this.shaderPrograms.delete(e);
	}
	restoreShaderPrograms() {
		for (let e of this.shaderPrograms) e.restoreContext();
	}
	createShaderNode(e, t, n, r) {
		return new tn(e, t, r, this.stage, n);
	}
	supportsShaderType(e) {
		return e.fragment !== void 0;
	}
	createCtxTexture(e) {
		return e instanceof Le ? new Sr(this.glw, this.stage.txMemManager, e) : e instanceof Re ? new Er(this.glw, this.stage.txMemManager, e) : new xr(this.glw, this.stage.txMemManager, e);
	}
	addQuad(e) {
		let t = this.useDirtyRepaints, n = this.renderToTextureActive === !0, r = this.fQuadBuffer, i = this.uiQuadBuffer;
		t === !0 && n === !0 && (this.fRttQuadBuffer === null && (this.rttQuadBuffer = new ArrayBuffer(this.stage.options.quadBufferSize), this.fRttQuadBuffer = new Float32Array(this.rttQuadBuffer), this.uiRttQuadBuffer = new Uint32Array(this.rttQuadBuffer)), r = this.fRttQuadBuffer, i = this.uiRttQuadBuffer);
		let a = e.props.texture || this.stage.defaultTexture;
		a.type === P.subTexture && (a = a.parentTexture);
		let o = a.ctxTexture;
		if (o === void 0) return;
		let s = this.curBufferIdx;
		t === !0 && n === !1 && (e.quadBufferIndex = s), this.curBufferIdx = s + 20, this.reuseRenderOp(e) === !1 && this.newRenderOp(e, s);
		let c = this.curRenderOp.addTexture(o);
		c === 0xffffffff && (this.newRenderOp(e, s), c = this.curRenderOp.addTexture(o)), t === !0 && n === !1 && e.isQuadDirty === !0 && this.dirtyQuadCount++;
		let l = e.renderCoords, u = e.textureCoords || this.defaultTextureCoords, d = a instanceof Pe && a.props.rich === !0, f = e.premultipliedColorTl, p = e.premultipliedColorTr, m = e.premultipliedColorBl, h = e.premultipliedColorBr;
		d && (f = (f >>> 24 & 255) * 16843009 >>> 0, p = (p >>> 24 & 255) * 16843009 >>> 0, m = (m >>> 24 & 255) * 16843009 >>> 0, h = (h >>> 24 & 255) * 16843009 >>> 0), r[s] = l.x1, r[s + 1] = l.y1, r[s + 2] = u.x1, r[s + 3] = u.y1, i[s + 4] = f, r[s + 5] = l.x2, r[s + 6] = l.y2, r[s + 7] = u.x2, r[s + 8] = u.y1, i[s + 9] = p, r[s + 10] = l.x4, r[s + 11] = l.y4, r[s + 12] = u.x1, r[s + 13] = u.y2, i[s + 14] = m, r[s + 15] = l.x3, r[s + 16] = l.y3, r[s + 17] = u.x2, r[s + 18] = u.y2, i[s + 19] = h, this.curRenderOp.numQuads++;
	}
	newRenderOp(e, t) {
		let n = e;
		n.renderOpBufferIdx = t, n.numQuads = 0, n.renderOpTextures.length = 0, n.stencilDepth = this.stencilDepth, this.curRenderOp = n, this.renderOps.push(n);
	}
	reuseRenderOp(e) {
		let t = this.curRenderOp;
		if (t === null || t instanceof jr || t instanceof Tr || t.stencilDepth !== this.stencilDepth) return !1;
		let n = e.props.shader, r = t.shader;
		if (r?.shaderKey !== n?.shaderKey || R(t.clippingRect, e.clippingRect) === !1) return !1;
		let i = t.rtt;
		if (t.parentHasRenderTexture !== e.parentHasRenderTexture || i !== (e.props.rtt === !0)) return !1;
		if (e.parentHasRenderTexture === !0 && e.parentFramebufferDimensions !== null) {
			let n = t.isCoreNode ? t.parentFramebufferDimensions : t.framebufferDimensions;
			if (n === null || n.w !== e.parentFramebufferDimensions.w || n.h !== e.parentFramebufferDimensions.h) return !1;
		}
		return r?.shaderKey === "default" && n?.shaderKey === "default" || r?.program.reuseRenderOp(e, t) !== !1;
	}
	addRenderOp(e) {
		this.renderOps.push(e), this.curRenderOp = null;
	}
	addSdfQuads(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
		if (n === 0) return;
		e.changed = !0;
		let h = e.layout === "rich", g = e.floatsPerVertex, _ = h ? 14 : 8, v = e.idx;
		e.ensureCapacity(v + n * g * 4);
		let b = e.fBuffer, x = e.uiBuffer, S = new Uint32Array(t.buffer, t.byteOffset, t.length), C = y(a, o), w = C >>> 24, T = C >>> 16 & 255, E = C >>> 8 & 255, D = C & 255, O = (w | T << 8 | E << 16 | D << 24) >>> 0, k = i[0] * r, A = i[1] * r, j = i[3] * r, M = i[4] * r, N = i[6], P = i[7], F = e.quadCount, I = 0;
		for (let e = 0; e < n; e++) {
			let e = t[I], n = t[I + 1], r = e + t[I + 2], i = n + t[I + 3], a = t[I + 4], o = t[I + 5], c = a + t[I + 6], l = o + t[I + 7], u = O, d = 0, f = 0, p = 0, m = 0, y = 0;
			h && (m = t[I + 8], y = t[I + 9], u = Ar(O, S[I + 10]), p = t[I + 11], d = Ar(O, S[I + 12]), f = t[I + 13]), I += _;
			let C = e + m, w = r + m, T = e + y, E = r + y, D = k * C + j * n + N, F = A * C + M * n + P, L = k * w + j * n + N, ee = A * w + M * n + P, te = k * T + j * i + N, R = A * T + M * i + P, ne = k * E + j * i + N, re = A * E + M * i + P;
			b[v] = D, b[v + 1] = F, b[v + 2] = a, b[v + 3] = o, x[v + 4] = u, h ? (x[v + 5] = d, b[v + 6] = f, b[v + 7] = p, b[v + 8] = s) : b[v + 5] = s, v += g, b[v] = L, b[v + 1] = ee, b[v + 2] = c, b[v + 3] = o, x[v + 4] = u, h ? (x[v + 5] = d, b[v + 6] = f, b[v + 7] = p, b[v + 8] = s) : b[v + 5] = s, v += g, b[v] = te, b[v + 1] = R, b[v + 2] = a, b[v + 3] = l, x[v + 4] = u, h ? (x[v + 5] = d, b[v + 6] = f, b[v + 7] = p, b[v + 8] = s) : b[v + 5] = s, v += g, b[v] = ne, b[v + 1] = re, b[v + 2] = c, b[v + 3] = l, x[v + 4] = u, h ? (x[v + 5] = d, b[v + 6] = f, b[v + 7] = p, b[v + 8] = s) : b[v + 5] = s, v += g;
		}
		e.idx = v, e.quadCount += n, this.finalizeSdfBatch(e, F, n, c, l, o, u, d, f, p, m);
	}
	addSdfCachedQuads(e, t, n, r, i, a, o, s, c, l, u) {
		if (n === 0) return;
		let d = e.quadCount;
		e.ensureCapacity(e.idx + t.length), e.fBuffer.set(t, e.idx), e.idx += t.length, e.quadCount += n, this.finalizeSdfBatch(e, d, n, r, i, a, o, s, c, l, u);
	}
	addSdfTranslatedQuads(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		if (n === 0) return;
		e.changed = !0;
		let p = e.quadCount, m = e.idx;
		e.ensureCapacity(m + t.length);
		let h = e.fBuffer;
		h.set(t, m);
		let g = m + t.length, _ = e.floatsPerVertex;
		for (let e = m; e < g; e += _) h[e] = h[e] + r, h[e + 1] = h[e + 1] + i;
		e.idx = g, e.quadCount += n, this.finalizeSdfBatch(e, p, n, a, o, s, c, l, u, d, f);
	}
	finalizeSdfBatch(e, t, n, r, i, a, o, s, c, l, u) {
		let d = this.curSdfRenderOp, f = !1;
		if (d !== null && d.sdfBuffer === e && d.renderOpTextures.length === 1 && d.renderOpTextures[0] === r && R(d.clippingRect, i) && d.parentHasRenderTexture === c && d.rtt === !1 && (f = !0), f && d !== null && (this.renderOps[this.renderOps.length - 1] === d ? d.numQuads += n : f = !1), f === !1) {
			let d = new Tr(this, u, e, a, i, o, s, !1, c, l);
			d.startQuad = t, d.numQuads = n, d.addTexture(r), this.renderOps.push(d), this.curSdfRenderOp = d, this.curRenderOp = null;
		}
	}
	uploadSdfBuffer() {
		this._sdfBufferPlain && this.uploadSdfBufferLayout(this._sdfBufferPlain), this._sdfBufferRich && this.uploadSdfBufferLayout(this._sdfBufferRich);
	}
	uploadSdfBufferLayout(e) {
		if (e.idx === 0 || e.changed === !1 && e.idx === e.lastUploadedSize) return;
		let t = this.glw, n = e.quadBufferCollection.getBuffer("a_position") || null, r = new Float32Array(e.buffer, 0, e.idx);
		t.arrayBufferData(n, r, t.DYNAMIC_DRAW), e.lastUploadedSize = e.idx, e.changed = !1;
	}
	render(e = "screen") {
		let { quadBuffer: t } = this, n = this.quadBufferCollection.getBuffer("a_position") || null, r = Float32Array.BYTES_PER_ELEMENT;
		if (this.useDirtyRepaints === !1) this.uploadFullBuffer(n, t);
		else {
			let e = this.needsFullUpload || this.curBufferIdx > this.lastUploadedBufferSize;
			e === !1 && (e = this.dirtyQuadCount > this.stage.renderListLen * Or), e === !0 ? this.uploadFullDirty(n, t) : this.uploadSurgicalQuads(n, r);
		}
		this.uploadSdfBuffer();
		for (let e = 0, t = this.renderOps.length; e < t; e++) {
			let t = this.renderOps[e];
			t instanceof jr ? t.kind === 0 ? this.drawStencilBegin(t) : this.drawStencilEnd(t) : t.draw(this);
		}
		this.quadBufferUsage = this.curBufferIdx * r;
		let i = 5 * r * 4;
		this.numQuadsRendered = this.quadBufferUsage / i;
	}
	uploadFullBuffer(e, t) {
		let { glw: n } = this, r = new Float32Array(t, 0, this.curBufferIdx);
		n.arrayBufferData(e, r, n.STATIC_DRAW);
	}
	uploadFullDirty(e, t) {
		let { glw: n } = this, r = this.stage.renderListNodes, i = new Float32Array(t, 0, this.curBufferIdx);
		n.arrayBufferData(e, i, n.DYNAMIC_DRAW), this.needsFullUpload = !1, this.lastUploadedBufferSize = this.curBufferIdx;
		for (let e = 0; e < this.stage.renderListLen; e++) r[e].isQuadDirty = !1;
	}
	uploadSurgicalQuads(e, t) {
		let { glw: n } = this, r = this.stage.renderListNodes, i = this._quadScratchU, a = this.uiQuadBuffer;
		for (let o = 0; o < this.stage.renderListLen; o++) {
			let s = r[o];
			if (s.isQuadDirty === !0 && s.quadBufferIndex !== -1) {
				let r = s.quadBufferIndex;
				for (let e = 0; e < 20; e++) i[e] = a[r + e];
				n.arrayBufferSubData(e, r * t, i), s.isQuadDirty = !1;
			}
		}
	}
	getQuadCount() {
		return this.numQuadsRendered;
	}
	renderToTexture(e) {
		for (let t = 0; t < this.rttNodes.length; t++) if (this.rttNodes[t] === e) return;
		this.insertRTTNodeInOrder(e);
	}
	insertRTTNodeInOrder(e) {
		let t = this.rttNodes.length, n = this.rttNodes, r = /* @__PURE__ */ new Map();
		for (let e = 0; e < n.length; e++) r.set(n[e].id, e);
		let i = e;
		for (; i.parent !== null;) {
			let e = r.get(i.parent.id);
			if (e !== void 0) {
				t = e;
				break;
			}
			i = i.parent;
		}
		let a = this.findMaxChildRTTIndex(e, r);
		a !== -1 && (t = Math.max(t, a + 1)), this.rttNodes.splice(t, 0, e);
	}
	findMaxChildRTTIndex(e, t) {
		let n = -1, r = [e];
		for (; r.length !== 0;) {
			let e = r.pop(), i = t.get(e.id);
			i !== void 0 && i > n && (n = i);
			let a = e.children;
			for (let e = 0; e < a.length; e++) r.push(a[e]);
		}
		return n;
	}
	renderRTTNodes() {
		let { glw: e } = this, t = this.useDirtyRepaints, n = t === !0 ? this.curBufferIdx : 0;
		for (let n = 0; n < this.rttNodes.length; n++) {
			let r = this.rttNodes[n];
			if (r === void 0 || r.hasRTTupdates === !1 || r.worldAlpha === 0 || r.renderState === W.OutOfBounds || r.texture === null || r.texture.state !== "loaded") continue;
			this.activeRttNode = r;
			let i = r.texture.ctxTexture;
			this.renderToTextureActive = !0, e.bindFramebuffer(i.framebuffer), e.viewport(0, 0, i.w, i.h), e.clearColor(0, 0, 0, 0), e.setScissorTest(!1), e.clear(), t === !0 && (this.curBufferIdx = 0, this.curRenderOp = null);
			for (let e = 0; e < r.children.length; e++) {
				let t = r.children[e];
				t !== void 0 && (this.stage.addSubtreeQuads(t), t.hasRTTupdates = !1);
			}
			t === !0 ? this.renderRTT() : this.render(), this._sdfBufferPlain !== null && (this._sdfBufferPlain.changed = !0), this._sdfBufferRich !== null && (this._sdfBufferRich.changed = !0), this.renderOps.length = 0, r.hasRTTupdates = !1;
		}
		t === !0 && (this.curBufferIdx = n, this.curRenderOp = null, this.needsFullUpload = !0, this.lastUploadedBufferSize = 0);
		let r = this.clearColor.normalized;
		e.clearColor(r[0], r[1], r[2], r[3]), e.bindFramebuffer(null), e.viewport(0, 0, this.glw.canvas.width, this.glw.canvas.height), this.renderToTextureActive = !1;
	}
	renderRTT() {
		let e = this.glw, t = this.quadBufferCollection.getBuffer("a_position") || null, n = new Float32Array(this.rttQuadBuffer, 0, this.curBufferIdx);
		e.arrayBufferData(t, n, e.STATIC_DRAW), this.uploadSdfBuffer();
		for (let e = 0, t = this.renderOps.length; e < t; e++) {
			let t = this.renderOps[e];
			t instanceof jr ? t.kind === 0 ? this.drawStencilBegin(t) : this.drawStencilEnd(t) : t.draw(this);
		}
	}
	updateViewport() {
		this.stage.contextState === "running" && this.glw.viewport(0, 0, this.glw.canvas.width, this.glw.canvas.height);
	}
	removeRTTNode(e) {
		let t = this.rttNodes.indexOf(e);
		t !== -1 && this.rttNodes.splice(t, 1);
	}
	invalidateQuadBuffer() {
		if (this.useDirtyRepaints === !1) return;
		let e = this.stage.renderListNodes;
		for (let t = 0; t < this.stage.renderListLen; t++) {
			let n = e[t];
			n.quadBufferIndex = -1, n.isQuadDirty = !0;
		}
		this.curBufferIdx = 0, this.lastUploadedBufferSize = 0, this.needsFullUpload = !0;
	}
	getBufferInfo() {
		return {
			totalAvailable: this.stage.options.quadBufferSize,
			totalUsed: this.quadBufferUsage
		};
	}
	getDefaultShaderNode() {
		return this.defaultShaderNode === null && (this.stage.shManager.registerShaderType("default", en), this.defaultShaderNode = this.stage.shManager.createShader("default")), this.defaultShaderNode;
	}
	getTextureCoords(e) {
		let t = e.texture;
		if (t === null) return;
		let n = t.parentTexture === void 0 ? t.ctxTexture : t.parentTexture.ctxTexture;
		if (n === void 0) return;
		let r = e.props.textureOptions;
		if (t.type !== P.subTexture && r === void 0) return n.txCoords;
		let { x1: i, x2: a, y1: o, y2: s } = n.txCoords;
		if (t.type === P.subTexture) {
			let { w: e, h: n } = t.parentTexture.dimensions, { x: r, y: c, w: l, h: u } = t.props;
			i = r / e, o = c / n, a = i + l / e, s = o + u / n;
		}
		let c = r.resizeMode;
		if (c !== void 0 && c.type === "cover" && t.dimensions !== null) {
			let n = t.dimensions, r = e.props.w, l = e.props.h, u = r / n.w, d = l / n.h, f = Math.max(u, d), p = 1 / f;
			if (u < f) {
				let t = p * e.props.w;
				i = (1 - t / n.w) * (c.clipX ?? .5), a = i + t / n.w;
			}
			if (d < f) {
				let t = p * e.props.h;
				o = (1 - t / n.h) * (c.clipY ?? .5), s = o + t / n.h;
			}
		}
		return r.flipX === !0 && ([i, a] = [a, i]), r.flipY === !0 && ([o, s] = [s, o]), {
			x1: i,
			y1: o,
			x2: a,
			y2: s
		};
	}
	updateClearColor(e) {
		if (this.clearColor.raw === e) return;
		let t = this.glw, n = I(e);
		(this.stage.contextState === "running" || this.stage.contextState === "restoring") && t.clearColor(n[0], n[1], n[2], n[3]), this.clearColor = {
			raw: e,
			normalized: n
		};
	}
	getStencilClipProgram() {
		return this.stencilClipProgram === null && (this.stencilClipProgram = new an(this, Dr, {})), this.stencilClipProgram;
	}
	allocStencilOp() {
		let e = this.stencilOpPool, t = this.stencilOpPoolIdx;
		return t >= e.length && e.push(new jr()), this.stencilOpPoolIdx = t + 1, e[t];
	}
	beginRoundedClip(e) {
		let t = e.clippingRect, n = e.parentHasRenderTexture ? 1 : this.stage.pixelRatio, r = this.stage.platform.canvas;
		this.stencilDepth++;
		let i = this.allocStencilOp();
		i.kind = 0, i.x = Math.round(t.x * n), i.w = Math.round(t.w * n), i.h = Math.round(t.h * n), i.y = Math.round(r.height - i.h - t.y * n), i.clipRadius = t.clipRadius * n, i.pixelRatio = n, i.canvasHeight = r.height, i.parentHasRenderTexture = e.parentHasRenderTexture, i.parentFramebufferH = e.parentHasRenderTexture && e.parentFramebufferDimensions !== null ? e.parentFramebufferDimensions.h : 0, i.stencilRef = this.stencilDepth, this.curRenderOp = null, this.renderOps.push(i);
	}
	endRoundedClip(e) {
		let t = this.allocStencilOp();
		t.kind = 1, t.stencilRef = this.stencilDepth, this.stencilDepth--, this.renderOps.push(t);
	}
	drawStencilBegin(e) {
		let t = this.glw;
		this.getStencilClipProgram().bindForStencil(this.stencilQuadBufferCollection), e.parentHasRenderTexture === !0 && e.parentFramebufferH !== 0 ? (t.uniform1f("u_pixelRatio", 1), t.uniform2f("u_resolution", e.w, e.parentFramebufferH)) : (t.uniform1f("u_pixelRatio", e.pixelRatio), t.uniform2f("u_resolution", t.canvas.width, t.canvas.height)), t.uniform2f("u_dimensions", e.w / e.pixelRatio, e.h / e.pixelRatio), t.uniform1f("u_radius", e.clipRadius / e.pixelRatio), t.setScissorTest(!0), t.scissor(e.x, e.y, e.w, e.h), t.setStencilTest(!0), t.stencilMask(255), t.stencilFunc(t.ALWAYS, e.stencilRef, 255), t.stencilOp(t.KEEP, t.KEEP, t.REPLACE), t.colorMask(!1, !1, !1, !1);
		let n = this._stencilScratchF, r = this._stencilScratchU, i = e.x / e.pixelRatio, a = e.canvasHeight / e.pixelRatio - e.y / e.pixelRatio - e.h / e.pixelRatio, o = i + e.w / e.pixelRatio, s = a + e.h / e.pixelRatio, c = 0xffffffff;
		n[0] = i, n[1] = a, n[2] = 0, n[3] = 0, r[4] = c, n[5] = o, n[6] = a, n[7] = 1, n[8] = 0, r[9] = c, n[10] = i, n[11] = s, n[12] = 0, n[13] = 1, r[14] = c, n[15] = o, n[16] = s, n[17] = 1, n[18] = 1, r[19] = c;
		let l = this.stencilQuadBufferCollection.getBuffer("a_position") || null;
		t.arrayBufferData(l, this._stencilScratchF, t.DYNAMIC_DRAW), t.drawElements(t.TRIANGLES, 6, t.UNSIGNED_SHORT, 0), t.colorMask(!0, !0, !0, !0), t.stencilMask(0), t.stencilFunc(t.EQUAL, e.stencilRef, 255), t.stencilOp(t.KEEP, t.KEEP, t.KEEP), this.stage.shManager.releaseShader();
	}
	drawStencilEnd(e) {
		let t = this.glw;
		e.stencilRef <= 1 ? (t.setStencilTest(!1), t.stencilMask(255)) : (t.stencilMask(255), t.stencilFunc(t.EQUAL, e.stencilRef - 1, 255), t.stencilOp(t.KEEP, t.KEEP, t.KEEP), t.stencilMask(0));
	}
	destroy() {
		this.shaderPrograms.clear(), this.glw.getExtension("WEBGL_lose_context")?.loseContext();
	}
	deleteBuffer(e) {
		this.glw.deleteBuffer(e);
	}
}, Nr = "\n  // Pre-transformed world-pixel position\n  attribute vec2 a_position;\n  attribute vec2 a_textureCoords;\n  // Per-vertex color (RGBA, unsigned byte, normalized). Carries the node tint\n  // (with world alpha) merged with any span color override.\n  attribute vec4 a_color;\n  // Per-vertex SDF distance range (font-specific)\n  attribute float a_distRange;\n\n  uniform vec2 u_resolution;\n  uniform float u_pixelRatio;\n\n  varying vec2 v_texcoord;\n  varying float v_scaledDistRange;\n  varying vec4 v_color;\n", Pr = {
	vertex: `
    # ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    # else
    precision mediump float;
    # endif
    ${Nr}
    
  void main() {
    // a_position is already in world pixel space (pre-transformed on CPU)
    vec2 screenSpace = (a_position * u_pixelRatio / u_resolution * 2.0 - 1.0) * vec2(1, -1);

    gl_Position = vec4(screenSpace, 0.0, 1.0);
    v_texcoord = a_textureCoords;
    v_scaledDistRange = a_distRange * u_pixelRatio;
    v_color = a_color;
  }

  `,
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n    uniform sampler2D u_texture;\n\n    varying vec2 v_texcoord;\n    varying float v_scaledDistRange;\n    varying vec4 v_color;\n\n    float median(float r, float g, float b) {\n        return clamp(b, min(r, g), max(r, g));\n    }\n\n    void main() {\n        vec3 s = texture2D(u_texture, v_texcoord).rgb;\n        float sigDist = v_scaledDistRange * (median(s.r, s.g, s.b) - 0.5);\n        float opacity = clamp(sigDist + 0.5, 0.0, 1.0) * v_color.a;\n\n        // IMPORTANT: We must premultiply the color by the alpha value before returning it.\n        gl_FragColor = vec4(v_color.rgb * opacity, opacity);\n    }\n  "
}, Fr = {
	vertex: `
    # ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    # else
    precision mediump float;
    # endif
    ${Nr}
    // Per-vertex outline color (RGBA bytes, normalized) and width (CSS px).
    attribute vec4 a_strokeColor;
    attribute float a_strokeWidth;
    // Per-vertex style flag: 0.0 = normal, 1.0 = bold.
    attribute float a_style;

    varying vec4 v_strokeColor;
    varying float v_strokeWidthDevice;
    varying float v_style;

    void main() {
      vec2 screenSpace = (a_position * u_pixelRatio / u_resolution * 2.0 - 1.0) * vec2(1, -1);

      gl_Position = vec4(screenSpace, 0.0, 1.0);
      v_texcoord = a_textureCoords;
      v_scaledDistRange = a_distRange * u_pixelRatio;
      v_color = a_color;
      v_strokeColor = a_strokeColor;
      v_strokeWidthDevice = a_strokeWidth * u_pixelRatio;
      v_style = a_style;
    }
  `,
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n    uniform sampler2D u_texture;\n\n    varying vec2 v_texcoord;\n    varying float v_scaledDistRange;\n    varying vec4 v_color;\n    varying vec4 v_strokeColor;\n    varying float v_strokeWidthDevice;\n    varying float v_style;\n\n    float median(float r, float g, float b) {\n        return clamp(b, min(r, g), max(r, g));\n    }\n\n    void main() {\n        // Decoration quads use u = -1.0 as a sentinel for solid-fill (no SDF lookup).\n        // step(0.5, -u): 1.0 when u <= -0.5 — safely catches only the -1.0 sentinel.\n        // Cannot use step(0.0, -u) because that also catches u = 0.0, which is a\n        // valid atlas coordinate for any glyph packed at the left edge of the atlas.\n        float isSolid = step(0.5, -v_texcoord.x);\n\n        // SDF path — runs unconditionally; result is masked out for solid quads via\n        // mix() below. Sampling with u = -1.0 is safe: the atlas uses CLAMP_TO_EDGE\n        // so it returns the leftmost texel column, but the result is zeroed by mix().\n        vec3 s = texture2D(u_texture, v_texcoord).rgb;\n        // Bold shifts the SDF threshold down by 0.15, expanding glyph edges.\n        // Must match SDF_BOLD_THRESHOLD_SHIFT in RichTextMetrics.ts — the CPU\n        // side derives its matching advance-width extra (sdfBoldExtra) from\n        // that constant, so the two must never drift apart.\n        // v_style: 0.0 = normal, 1.0 = bold.\n        float threshold = 0.5 - v_style * 0.15;\n        float sigDist = v_scaledDistRange * (median(s.r, s.g, s.b) - threshold);\n        // v_color already carries node tint × world alpha × span override.\n        float opacity = clamp(sigDist + threshold, 0.0, 1.0) * v_color.a;\n        vec3 col = v_color.rgb;\n        // IMPORTANT: premultiply before returning.\n        vec4 sdfResult = vec4(col * opacity, opacity);\n\n        // Outline path — outer edge expanded by the stroke width. Unstroked\n        // quads carry width 0 and transparent black, yielding zero alpha so\n        // the composite below reduces to the fill alone.\n        float strokeDelta = v_strokeWidthDevice / max(v_scaledDistRange, 1e-4);\n        float outerThreshold = threshold - strokeDelta;\n        float sigDistOuter = v_scaledDistRange * (median(s.r, s.g, s.b) - outerThreshold);\n        float strokeOpacity = clamp(sigDistOuter + outerThreshold, 0.0, 1.0) * v_strokeColor.a;\n        vec4 strokeResult = vec4(v_strokeColor.rgb * strokeOpacity, strokeOpacity);\n        // Fill-over-stroke composite, premultiplied.\n        vec3 compRgb = sdfResult.rgb + strokeResult.rgb * (1.0 - opacity);\n        float compA = strokeOpacity + opacity * (1.0 - strokeOpacity);\n        vec4 combined = vec4(compRgb, compA);\n\n        // Solid fill path — premultiplied alpha.\n        vec4 fc = v_color;\n        vec4 solidResult = vec4(fc.rgb * fc.a, fc.a);\n\n        vec4 glyphOut = mix(sdfResult, combined, step(0.001, v_strokeWidthDevice));\n        gl_FragColor = mix(glyphOut, solidResult, isSolid);\n    }\n  "
}, Ir = 91, Lr = 47, Rr = 48, zr = 120, Br = 88, Vr = 61, Hr = 44, Ur = 45, Wr = -64, Gr = 64, Kr = 64, qr = 1, Jr = 2, Yr = 3, Xr = 4, Zr = 5, Qr = 6, $r = 7, ei = 64, ti = 8, ni = Object.create(null);
ni.red = 0xff0000ff, ni.green = 0xff00ff, ni.blue = 65535, ni.white = 0xffffffff, ni.black = 255, ni.yellow = 0xffff00ff, ni.cyan = 0xffffff, ni.magenta = 0xff00ffff, ni.orange = 0xff8000ff, ni.purple = 0x800080ff, ni.pink = 0xff69b4ff, ni.brown = 0xa52a2aff, ni.gray = 0x808080ff, ni.grey = 0x808080ff;
var ri = class {
	constructor() {
		k(this, "start", 0), k(this, "end", 0), k(this, "bold", !1), k(this, "italic", !1), k(this, "underline", !1), k(this, "strikethrough", !1), k(this, "color", 0), k(this, "shadowColor", 0), k(this, "shadowOffsetX", 0), k(this, "shadowOffsetY", 0), k(this, "shadowBlur", 0), k(this, "strokeColor", 0), k(this, "strokeWidth", 0);
	}
}, ii = class {
	constructor() {
		k(this, "stripped", ""), k(this, "spanCount", 0), k(this, "spans", void 0), this.spans = Array(ei);
		for (let e = 0; e < ei; e++) this.spans[e] = new ri();
	}
	reset() {
		this.stripped = "", this.spanCount = 0;
	}
}, ai = class {
	constructor() {
		k(this, "bold", !1), k(this, "italic", !1), k(this, "underline", !1), k(this, "strikethrough", !1), k(this, "color", 0), k(this, "shadowColor", 0), k(this, "shadowOffsetX", 0), k(this, "shadowOffsetY", 0), k(this, "shadowBlur", 0), k(this, "strokeColor", 0), k(this, "strokeWidth", 0), k(this, "tagType", 0);
	}
	copyFrom(e) {
		this.bold = e.bold, this.italic = e.italic, this.underline = e.underline, this.strikethrough = e.strikethrough, this.color = e.color, this.shadowColor = e.shadowColor, this.shadowOffsetX = e.shadowOffsetX, this.shadowOffsetY = e.shadowOffsetY, this.shadowBlur = e.shadowBlur, this.strokeColor = e.strokeColor, this.strokeWidth = e.strokeWidth, this.tagType = e.tagType;
	}
}, oi = Array(ti);
for (let e = 0; e < ti; e++) oi[e] = new ai();
var si = (e) => e >= 48 && e <= 57 ? e - 48 : e >= 97 && e <= 102 ? e - 87 : e >= 65 && e <= 70 ? e - 55 : -1, ci = (e, t, n) => {
	if (t >= n) return -1;
	if (e.charCodeAt(t) === Rr) {
		let r = e.charCodeAt(t + 1);
		if ((r === zr || r === Br) && n - t - 2 == 8) {
			let n = 0;
			for (let r = 2; r < 10; r++) {
				let i = si(e.charCodeAt(t + r));
				if (i === -1) return -1;
				n = n * 16 + i;
			}
			return n >>> 0;
		}
	}
	return -1;
}, li = 0, ui = (e, t, n) => {
	if (t >= n) return -1;
	let r = t, i = 0, a = 0;
	for (; r < n;) {
		let t = e.charCodeAt(r);
		if (t < 48 || t > 57) break;
		i = i * 10 + (t - 48), a++, r++;
	}
	let o = i;
	if (r < n && e.charCodeAt(r) === 46) {
		r++;
		let t = 0, s = 1, c = 0;
		for (; r < n;) {
			let n = e.charCodeAt(r);
			if (n < 48 || n > 57) break;
			t = t * 10 + (n - 48), s *= 10, c++, r++;
		}
		if (a === 0 && c === 0) return -1;
		o = i + t / s;
	} else if (a === 0) return -1;
	return r !== n || !(o > 0) || o > 64 ? -1 : o;
}, di = (e, t, n) => {
	if (t >= n || e.charCodeAt(t) !== Rr) return -1;
	let r = e.charCodeAt(t + 1);
	if (r !== zr && r !== Br || t + 10 > n) return -1;
	let i = 0;
	for (let n = 2; n < 10; n++) {
		let r = si(e.charCodeAt(t + n));
		if (r === -1) return -1;
		i = i * 16 + r;
	}
	let a = t + 10;
	if (a === n) return li = 1, i >>> 0;
	if (e.charCodeAt(a) !== 44) return -1;
	let o = ui(e, a + 1, n);
	return o === -1 ? -1 : (li = o, i >>> 0);
}, fi = (e, t, n) => {
	let r = e.charCodeAt(t), i = n - t;
	return i === 1 ? r === 98 ? qr : r === 105 ? Jr : r === 117 ? Yr : r === 115 ? Xr : 0 : r === 99 && e.charCodeAt(t + 1) === 111 && e.charCodeAt(t + 2) === 108 && e.charCodeAt(t + 3) === 111 && e.charCodeAt(t + 4) === 114 && (i === 5 || e.charCodeAt(t + 5) === Vr) ? Zr : r === 115 && i >= 6 && e.charCodeAt(t + 1) === 104 && e.charCodeAt(t + 2) === 97 && e.charCodeAt(t + 3) === 100 && e.charCodeAt(t + 4) === 111 && e.charCodeAt(t + 5) === 119 && (i === 6 || e.charCodeAt(t + 6) === Vr) ? Qr : r === 115 && i >= 6 && e.charCodeAt(t + 1) === 116 && e.charCodeAt(t + 2) === 114 && e.charCodeAt(t + 3) === 111 && e.charCodeAt(t + 4) === 107 && e.charCodeAt(t + 5) === 101 && (i === 6 || e.charCodeAt(t + 6) === Vr) ? $r : 0;
}, pi = 0, mi = 0, hi = 0, gi = (e, t, n) => {
	if (t >= n) return NaN;
	let r = t, i = !1;
	if (e.charCodeAt(r) === Ur && (i = !0, r++, r >= n)) return NaN;
	let a = 0;
	for (; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t < 48 || t > 57) return NaN;
		a = a * 10 + (t - 48);
	}
	return i ? -a : a;
}, _i = (e, t, n) => {
	if (t >= n) return -1;
	let r = -1, i = -1, a = -1;
	for (let o = t; o < n; o++) if (e.charCodeAt(o) === Hr) {
		if (r === -1) r = o;
		else if (i === -1) i = o;
		else if (a === -1) a = o;
		else return -1;
	}
	let o = ci(e, t, r === -1 ? n : r);
	if (o === -1) return -1;
	let s = 2, c = 2, l = 2;
	if (r !== -1) {
		let t = i === -1 ? n : i, a = gi(e, r + 1, t);
		if (Number.isNaN(a) || a < Wr || a > Gr) return -1;
		s = a;
	}
	if (i !== -1) {
		let t = a === -1 ? n : a, r = gi(e, i + 1, t);
		if (Number.isNaN(r) || r < Wr || r > Gr) return -1;
		c = r;
	}
	if (a !== -1) {
		let t = gi(e, a + 1, n);
		if (Number.isNaN(t) || t < 0 || t > Kr) return -1;
		l = t;
	}
	return pi = s, mi = c, hi = l, o;
}, vi = (e, t, n, r, i = 0, a = 0, o = 0, s = 0) => {
	if (t === !0) {
		for (let t = n; t > 0; t--) if (oi[t].tagType === e) return t - 1;
		return n;
	}
	if (n >= 7) return n;
	let c = n + 1;
	return oi[c].copyFrom(oi[n]), oi[c].tagType = e, e === qr ? oi[c].bold = !0 : e === Jr ? oi[c].italic = !0 : e === Yr ? oi[c].underline = !0 : e === Xr ? oi[c].strikethrough = !0 : e === Zr ? oi[c].color = r : e === Qr ? (oi[c].shadowColor = r, oi[c].shadowOffsetX = a, oi[c].shadowOffsetY = o, oi[c].shadowBlur = s) : e === $r && (oi[c].strokeColor = r, oi[c].strokeWidth = i), c;
}, yi = (e, t, n, r, i) => {
	if (r <= n || t >= ei) return t;
	let a = e[t];
	return a.start = n, a.end = r, a.bold = i.bold, a.italic = i.italic, a.underline = i.underline, a.strikethrough = i.strikethrough, a.color = i.color, a.shadowColor = i.shadowColor, a.shadowOffsetX = i.shadowOffsetX, a.shadowOffsetY = i.shadowOffsetY, a.shadowBlur = i.shadowBlur, a.strokeColor = i.strokeColor, a.strokeWidth = i.strokeWidth, t + 1;
}, bi = (e, t) => e.bold === t.bold && e.italic === t.italic && e.underline === t.underline && e.strikethrough === t.strikethrough && e.color === t.color && e.shadowColor === t.shadowColor && e.shadowOffsetX === t.shadowOffsetX && e.shadowOffsetY === t.shadowOffsetY && e.shadowBlur === t.shadowBlur && e.strokeColor === t.strokeColor && e.strokeWidth === t.strokeWidth, xi = (e, t) => {
	t.reset();
	let n = e.length;
	if (n === 0) return;
	let r = oi[0];
	r.bold = !1, r.italic = !1, r.underline = !1, r.strikethrough = !1, r.color = 0, r.shadowColor = 0, r.shadowOffsetX = 0, r.shadowOffsetY = 0, r.shadowBlur = 0, r.strokeColor = 0, r.strokeWidth = 0, r.tagType = 0;
	let i = 0, a = 0, o = 0, s = "", c = 0, l = 0;
	for (; l < n;) {
		if (e.charCodeAt(l) !== Ir) {
			l++;
			continue;
		}
		let n = e.indexOf("]", l + 1);
		if (n === -1) {
			l++;
			continue;
		}
		let r = l + 1, u = !1;
		if (e.charCodeAt(r) === Lr && (u = !0, r++), r >= n) {
			l++;
			continue;
		}
		let d = fi(e, r, n);
		if (d === 0) {
			l++;
			continue;
		}
		let f = 0, p = 0;
		if (d === Zr && u === !1) {
			if (f = ci(e, r + 6, n), f === -1) {
				l++;
				continue;
			}
		} else if (d === $r && u === !1) {
			if (f = di(e, r + 7, n), f === -1) {
				l++;
				continue;
			}
			p = li;
		}
		let m = 0, h = 0, g = 0;
		if (d === Qr && u === !1) {
			if (n - r <= 7 || (f = _i(e, r + 7, n), f === -1)) {
				l++;
				continue;
			}
			m = pi, h = mi, g = hi;
		}
		s += e.substring(c, l), c = n + 1;
		let _ = i;
		i = vi(d, u, i, f, p, m, h, g), bi(oi[_], oi[i]) === !1 && (o = yi(t.spans, o, a, s.length, oi[_]), a = s.length), l = n + 1;
	}
	s += e.substring(c, n), o = yi(t.spans, o, a, s.length, oi[i]), t.stripped = s, t.spanCount = o;
}, Si = .15, Ci = Math.tan(14 * Math.PI / 180), wi = (e) => 2 * Si * e, Ti = (e, t) => e / t, Ei = (e, t) => {
	let n = 0;
	for (let r = 0; r < t; r++) {
		let t = e[r].strokeWidth;
		t > n && (n = t);
	}
	return n;
}, Di = (e, t) => {
	let n = e - t;
	return n > 0 ? n * Ci : 0;
}, Oi = (e, t, n, r) => `${e.italic === !0 ? "italic" : t} ${e.bold === !0 ? "bold " : ""}${n}px Unknown, ${r}`, ki = (e, t, n, r) => {
	let i = r;
	for (; i < t - 1 && n >= e[i].end;) i++;
	return i;
}, Ai = (e) => Math.max(1, Math.round(e / 20)), ji = (e) => Math.max(1, Math.round(e * .08)), Mi = .6, Ni = (e) => e * Mi, Pi = (e, t) => {
	let n = 0, r = 0, i = 0, a = 0;
	for (let o = 0; o < t; o++) {
		let t = e[o];
		if (t.shadowColor === 0) continue;
		let s = t.shadowBlur, c = s - t.shadowOffsetX, l = t.shadowOffsetX + s, u = s - t.shadowOffsetY, d = t.shadowOffsetY + s;
		c > n && (n = c), l > i && (i = l), u > r && (r = u), d > a && (a = d);
	}
	return n < 0 && (n = 0), r < 0 && (r = 0), i < 0 && (i = 0), a < 0 && (a = 0), {
		left: n,
		top: r,
		right: i,
		bottom: a
	};
}, Fi = 0xffffffff, Ii = new ii(), Li = "sdf", Ri = null, zi = null, Bi = null, Vi = null, Hi = (e) => {
	er(), e.shManager.registerShaderType("Sdf", Fr), e.shManager.registerShaderType("SdfPlain", Pr);
}, Ui = (e, t) => t === !0 ? ((Bi !== e || Ri === null) && (Ri = e.shManager.createShader("Sdf"), Bi = e), Ri) : ((Vi !== e || zi === null) && (zi = e.shManager.createShader("SdfPlain"), Vi = e), zi), Wi = In, Gi = /* @__PURE__ */ new Map(), Ki = (e) => {
	let t = e >>> 24 & 255, n = e >>> 16 & 255, r = e >>> 8 & 255, i = e & 255;
	return (t | n << 8 | r << 16 | i << 24) >>> 0;
}, qi = (e) => {
	let t = xn(e), n = Gi.get(t);
	if (n !== void 0) return n;
	let r = Qi(e, sr(e.fontFamily));
	return n = {
		type: Li,
		layout: r,
		width: r.width,
		height: r.height,
		remainingLines: r.remainingLines,
		hasRemainingText: r.hasRemainingText,
		atlasTexture: or(e.fontFamily).ctxTexture
	}, Gi.set(t, n), n;
}, Ji = (e, t, n, r) => {
	let i = or(r.fontFamily);
	if (i === null) return;
	let a = e, o = r.sdfCache, s = i.ctxTexture, c = t.richText === !0, l = c ? a.sdfBufferRich : a.sdfBufferPlain, u = Ui(a.stage, c);
	if (o !== void 0 && o.vertices !== null) {
		let e = o.transform, n = r.globalTransform;
		if (o.layoutRef === t && o.color === r.color && o.alpha === r.worldAlpha && e[0] === n[0] && e[1] === n[1] && e[2] === n[3] && e[3] === n[4]) {
			let i = n[6] - e[4], c = n[7] - e[5];
			if (i === 0 && c === 0) {
				let e = l.quadCount;
				(e !== o.lastStartQuad || o.lastWriteDirty === !0) && (l.changed = !0), o.lastStartQuad = e, o.lastWriteDirty = !1, a.addSdfCachedQuads(l, o.vertices, o.glyphCount, s, r.clippingRect, r.worldAlpha, t.width, t.height, r.parentHasRenderTexture, r.framebufferDimensions, u);
				return;
			}
			o.lastStartQuad = l.quadCount, o.lastWriteDirty = !0, a.addSdfTranslatedQuads(l, o.vertices, o.glyphCount, i, c, s, r.clippingRect, r.worldAlpha, t.width, t.height, r.parentHasRenderTexture, r.framebufferDimensions, u);
			return;
		}
	}
	let d = l.idx, f = l.quadCount;
	if (a.addSdfQuads(l, t.glyphs, t.glyphCount, t.fontScale, r.globalTransform, r.color, r.worldAlpha, t.distanceRange, s, r.clippingRect, t.width, t.height, r.parentHasRenderTexture, r.framebufferDimensions, u), o !== void 0) {
		let e = l.idx, n = e - d;
		if (n > 0) {
			(o.vertices === null || o.vertices.length !== n) && (o.vertices = new Float32Array(n)), o.vertices.set(l.fBuffer.subarray(d, e)), o.glyphCount = t.glyphCount, o.color = r.color, o.alpha = r.worldAlpha, o.layoutRef = t, o.lastStartQuad = f, o.lastWriteDirty = !1;
			let i = r.globalTransform, a = o.transform;
			a[0] = i[0], a[1] = i[1], a[2] = i[3], a[3] = i[4], a[4] = i[6], a[5] = i[7];
		}
	}
}, Yi = (e, t, n, r, i, a, o, s, c, l) => (e[n] = r, e[n + 1] = a, e[n + 2] = i - r, e[n + 3] = o - a, e[n + 4] = -1, e[n + 5] = 0, e[n + 6] = 0, e[n + 7] = 0, e[n + 8] = c, e[n + 9] = l, t[n + 10] = s, e[n + 11] = 0, t[n + 12] = 0, e[n + 13] = 0, n + 14), Xi = (e, t, n) => {
	let r = Ii.spans;
	return (i, a, o, s) => {
		let c = Ii.spanCount;
		if (i.length === 0) return 0;
		if (s === void 0 || s < 0 || c === 0) return dr(i, a, o);
		let l = 0, u = 0, d = -1, f = 0, p = s, m = ki(r, c, s, 0);
		for (let s of i) {
			let i = s.length;
			if (yn(s) === !0) {
				p += i;
				continue;
			}
			let h = s.codePointAt(0);
			if (h === void 0) {
				p += i;
				continue;
			}
			let g = ir(a, h);
			if (g === null) {
				p += i;
				continue;
			}
			m = ki(r, c, p, m);
			let _ = r[m];
			u !== 0 && d === m && (l += ar(a, u, g.id)), f > 0 && _.italic === !1 && (l += f), f = _.italic === !0 ? Di(t, g.yoffset) : 0, l += g.xadvance + o + (_.bold === !0 ? e : 0) + (_.strokeWidth > 0 ? Ti(_.strokeWidth, n) : 0), u = g.id, d = m, p += i;
		}
		return l + f;
	};
}, Zi = (e, t, n, r, i, a) => {
	if (Ii.spanCount === 0) return a;
	let o = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a[0].length === 0) continue;
		let s = t(a[0], n, r, a[5]);
		a[1] = s, s > o && (o = s);
	}
	if (i !== "left") for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n[3] = i === "right" ? o - n[1] : (o - n[1]) / 2;
	}
	return o > 0 ? o : a;
}, Qi = (e, t) => {
	let n = e.fontSize, r = e.fontFamily, i = e.lineHeight, a = nr(r, n), o = t.data, s = o.common, c = o.info.size, l = s.scaleW, u = s.scaleH, d = n / c, f = e.letterSpacing / d, p = e.maxWidth / d, m = e.maxHeight, h = e.richText === !0, g = e.text;
	h === !0 && (xi(e.text, Ii), g = Ii.stripped);
	let _ = wi(o.distanceField.distanceRange), v = s.base, y = h === !0 ? Xi(_, v, d) : dr, [b, x, S, C, w, T, E] = Tn(y, a, g, e.textAlign, r, i, e.overflowSuffix, e.wordBreak, f, e.maxLines, p, m), D = h === !0 ? Zi(b, y, r, f, e.textAlign, T) : T, O = h === !0 ? Ei(Ii.spans, Ii.spanCount) : 0, k = O > 0 ? O / d : 0, A = O;
	if (k > 0) for (let e = 0; e < b.length; e++) {
		let t = b[e];
		t[3] += k, t[4] += A;
	}
	let j = s.base, M = Ai(n) / d, N = j + ji(n) / d, P = Math.round(Ni(j)), F = b.length;
	if (h === !1) {
		let e = 0;
		for (let t = 0; t < F; t++) {
			let n = b[t][0];
			for (let t of n) {
				if (yn(t) === !0) continue;
				let n = t.codePointAt(0);
				n !== void 0 && ir(r, n) !== null && e++;
			}
		}
		let t = new Float32Array(e * 8), n = 0, i = 0, a = 0;
		for (let e = 0; e < F; e++) {
			let o = b[e], s = o[0], c = 0;
			i = o[3], a = o[4] / d;
			for (let e of s) {
				if (yn(e) === !0) continue;
				let o = e.codePointAt(0);
				if (o === void 0) continue;
				let s = ir(r, o);
				if (s === null) continue;
				c !== 0 && (i += ar(r, c, s.id));
				let d = i + s.xoffset, p = a + s.yoffset, m = s.x / l, h = s.y / u;
				t[n] = d, t[n + 1] = p, t[n + 2] = s.width, t[n + 3] = s.height, t[n + 4] = m, t[n + 5] = h, t[n + 6] = s.width / l, t[n + 7] = s.height / u, n += 8, i += s.xadvance + f, c = s.id;
			}
		}
		return {
			glyphs: t,
			glyphCount: e,
			totalQuadCount: e,
			richText: !1,
			distanceRange: d * o.distanceField.distanceRange,
			width: D * d,
			height: E,
			fontScale: d,
			lineHeight: w,
			fontFamily: r,
			remainingLines: x,
			hasRemainingText: S
		};
	}
	let I = 0, L = 0, ee = 0, te = 0, R = 0, ne = 0;
	for (let e = 0; e < F; e++) {
		let t = b[e][0];
		R = b[e][5];
		for (let e of t) {
			let t = e.length;
			if (yn(e) === !0) {
				R += t;
				continue;
			}
			let n = e.codePointAt(0);
			if (n === void 0 || ir(r, n) === null) {
				R += t;
				continue;
			}
			for (I++; ne < Ii.spanCount - 1 && R >= Ii.spans[ne].end;) ne++;
			let i = Ii.spans[ne];
			i.underline === !0 && L++, i.strikethrough === !0 && L++, i.shadowColor !== 0 && (ee++, i.underline === !0 && te++, i.strikethrough === !0 && te++), R += t;
		}
	}
	let re = 0, ie = 0, ae = 0, oe = 0;
	if (Ii.spanCount > 0) {
		let e = Pi(Ii.spans, Ii.spanCount);
		re = Math.ceil(e.left), ie = Math.ceil(e.top), ae = Math.ceil(e.right), oe = Math.ceil(e.bottom);
	}
	let z = re / d, se = ie / d, ce = ee + te, le = I + L + ce, B = new Float32Array(le * 14), V = new Uint32Array(B.buffer), H = 0, ue = ee * 14, U = ce * 14, de = (ce + I) * 14;
	R = 0, ne = 0;
	let fe = 0, pe = 0;
	for (let e = 0; e < F; e++) {
		let t = b[e], n = t[0], i = 0, a = -1, o = 0;
		fe = t[3] + z, R = t[5], pe = t[4] / d + se;
		let s = pe + j;
		for (let e of n) {
			let t = e.length;
			if (yn(e) === !0) {
				R += t;
				continue;
			}
			let n = e.codePointAt(0);
			if (n === void 0) {
				R += t;
				continue;
			}
			let c = ir(r, n);
			if (c === null) {
				R += t;
				continue;
			}
			let p = Fi, m = Fi, h = 0, g = 0, v = !1, y = !1, b = !1, x = !1, S = 0, C = 0, w = !1;
			for (; ne < Ii.spanCount - 1 && R >= Ii.spans[ne].end;) ne++;
			let T = Ii.spans[ne];
			p = T.color === 0 ? Fi : Ki(T.color), T.strokeWidth > 0 && T.strokeColor !== 0 && (h = Ki(T.strokeColor), g = T.strokeWidth), v = T.underline, y = T.strikethrough, b = T.bold, x = T.italic, T.shadowColor !== 0 && (w = !0, m = Ki(T.shadowColor), S = T.shadowOffsetX / d, C = T.shadowOffsetY / d), i !== 0 && a === ne && (fe += ar(r, i, c.id)), o > 0 && x === !1 && (fe += o), o = 0;
			let E = b === !0 ? _ : 0, D = g > 0 ? Ti(g, d) : 0, O = fe + c.xoffset + E * .5 + D * .5, k = pe + c.yoffset, A = k + c.height, j = c.x / l, F = c.y / u, I = fe, L = c.xadvance + f + E + D;
			x === !0 && (o = Di(s, k));
			let ee = x ? (s - k) * Ci : 0, te = x ? (s - A) * Ci : 0, re = +!!b;
			if (w === !0 && (B[H] = O + S, B[H + 1] = k + C, B[H + 2] = c.width, B[H + 3] = c.height, B[H + 4] = j, B[H + 5] = F, B[H + 6] = c.width / l, B[H + 7] = c.height / u, B[H + 8] = ee, B[H + 9] = te, V[H + 10] = m, B[H + 11] = re, V[H + 12] = g > 0 ? m : 0, B[H + 13] = g, H += 14), B[U] = O, B[U + 1] = k, B[U + 2] = c.width, B[U + 3] = c.height, B[U + 4] = j, B[U + 5] = F, B[U + 6] = c.width / l, B[U + 7] = c.height / u, B[U + 8] = ee, B[U + 9] = te, V[U + 10] = p, B[U + 11] = re, V[U + 12] = h, B[U + 13] = g, U += 14, fe += L, i = c.id, a = ne, v === !0) {
				let e = pe + N, t = e + M, n = x ? (s - e) * Ci : 0, r = x ? (s - t) * Ci : 0;
				w === !0 && (ue = Yi(B, V, ue, I + S, I + L + S, e + C, t + C, m, n, r)), de = Yi(B, V, de, I, I + L, e, t, p, n, r);
			}
			if (y === !0) {
				let e = pe + P, t = e + M, n = x ? (s - e) * Ci : 0, r = x ? (s - t) * Ci : 0;
				w === !0 && (ue = Yi(B, V, ue, I + S, I + L + S, e + C, t + C, m, n, r)), de = Yi(B, V, de, I, I + L, e, t, p, n, r);
			}
			R += t;
		}
	}
	let W = O > 0 ? O * 2 + 1 : 0;
	return {
		glyphs: B,
		glyphCount: le,
		totalQuadCount: le,
		richText: !0,
		distanceRange: d * o.distanceField.distanceRange,
		width: D * d + re + ae + W,
		height: E + ie + oe + W,
		fontScale: d,
		lineHeight: w,
		fontFamily: r,
		remainingLines: x,
		hasRemainingText: S
	};
}, $i = {
	type: Li,
	font: Wi,
	renderText: qi,
	renderQuads: Ji,
	init: Hi,
	clearCache: () => {
		Gi.clear();
	},
	getCacheKey: xn
}, ea = {
	props: Yt.props,
	update(e) {
		this.uniform4fa("u_radius", oe(this.props.radius, e.w, e.h));
	},
	vertex: "\n  # ifdef GL_FRAGMENT_PRECISION_HIGH\n  precision highp float;\n  # else\n  precision mediump float;\n  # endif\n\n  attribute vec2 a_position;\n  attribute vec2 a_textureCoords;\n  attribute vec4 a_color;\n  attribute vec2 a_nodeCoords;\n\n  uniform vec2 u_resolution;\n  uniform float u_pixelRatio;\n  uniform vec2 u_dimensions;\n\n  varying vec4 v_color;\n  varying vec2 v_textureCoords;\n  varying vec2 v_nodeCoords;\n\n  void main() {\n    vec2 normalized = a_position * u_pixelRatio;\n    vec2 screenSpace = vec2(2.0 / u_resolution.x, -2.0 / u_resolution.y);\n\n    v_color = a_color;\n    v_nodeCoords = a_nodeCoords;\n    v_textureCoords = a_textureCoords;\n\n    gl_Position = vec4(normalized.x * screenSpace.x - 1.0, normalized.y * -abs(screenSpace.y) + 1.0, 0.0, 1.0);\n    gl_Position.y = -sign(screenSpace.y) * gl_Position.y;\n  }\n",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    //renderer applies these uniforms automatically\n    uniform vec2 u_resolution;\n    uniform vec2 u_dimensions;\n    uniform float u_alpha;\n    uniform float u_pixelRatio;\n    uniform sampler2D u_texture;\n\n    //custom uniforms\n    uniform vec4 u_radius;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    float roundedBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) - r.x;\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec2 halfDimensions = (u_dimensions * 0.5);\n\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - halfDimensions;\n      float boxDist = roundedBox(boxUv, halfDimensions, u_radius);\n\n      float edgeWidth = 1.0 / u_pixelRatio;\n      float roundedAlpha = 1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, boxDist);\n\n      vec4 resColor = vec4(0.0);\n      resColor = mix(resColor, color, roundedAlpha);\n      gl_FragColor = resColor * u_alpha;\n    }\n  "
}, ta = {
	props: { props: Object.assign({}, Yt.props, Kt("border")) }.props,
	update(e) {
		this.uniformRGBA("u_borderColor", this.props["border-color"]), this.uniform4fa("u_borderWidth", this.props["border-w"]), this.uniform1f("u_borderGap", this.props["border-gap"]), this.uniform1f("u_borderAlign", this.props["border-align"]), this.uniform4fa("u_radius", oe(this.props.radius, e.w, e.h));
	},
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_textureCoords;\n    attribute vec4 a_color;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform vec2 u_dimensions;\n\n    uniform vec4 u_radius;\n    uniform vec4 u_borderWidth;\n    uniform float u_borderGap;\n    uniform float u_borderAlign;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec4 v_innerBorderRadius;\n    varying vec4 v_outerBorderRadius;\n    varying vec2 v_halfDimensions;\n\n    void main() {\n      vec2 vertexPos = a_position * u_pixelRatio;\n      vec2 screenSpace = vec2(2.0 / u_resolution.x, -2.0 / u_resolution.y);\n      vec2 edge = clamp(a_nodeCoords * 2.0 - vec2(1.0), -1.0, 1.0);\n      vec2 edgeOffset = vec2(0.0);\n      float borderZero = 1.0 - step(0.001, dot(abs(u_borderWidth), vec4(1.0)));\n\n      v_innerSize = vec2(0.0);\n      v_outerSize = vec2(0.0);\n\n      // Compute all border values unconditionally — edgeOffset is masked by\n      // (1.0 - borderZero) so geometry is unaffected when no border is present.\n      vec4 adjustedBorderWidth = u_borderWidth - 1.0 + clamp(u_borderWidth, -1.0, 1.0);\n\n      float borderTop = adjustedBorderWidth.x;\n      float borderRight = adjustedBorderWidth.y;\n      float borderBottom = adjustedBorderWidth.z;\n      float borderLeft = adjustedBorderWidth.w;\n\n      v_outerBorderUv = vec2(0.0);\n      v_innerBorderUv = vec2(0.0);\n\n      vec2 borderSize = vec2(borderRight + borderLeft, borderTop + borderBottom);\n      vec2 extraSize = borderSize * u_borderAlign;\n      float gapLeft = step(0.001, borderLeft) * u_borderGap;\n      float gapRight = step(0.001, borderRight) * u_borderGap;\n      float gapTop = step(0.001, borderTop) * u_borderGap;\n      float gapBottom = step(0.001, borderBottom) * u_borderGap;\n      vec2 gapSize = vec2(gapLeft + gapRight, gapTop + gapBottom);\n\n      v_outerSize = (u_dimensions + gapSize + extraSize) * 0.5;\n      v_innerSize = v_outerSize - borderSize * 0.5;\n\n      // Use sign() to avoid branching\n      vec2 borderDiff = vec2(borderRight - borderLeft, borderBottom - borderTop);\n      vec2 signDiff = sign(borderDiff);\n      borderDiff = abs(borderDiff);\n\n      vec2 gapDiff = vec2(gapRight - gapLeft, gapBottom - gapTop);\n      vec2 signGapDiff = sign(gapDiff);\n      gapDiff = abs(gapDiff);\n\n      v_outerBorderUv = -signDiff * borderDiff * u_borderAlign * 0.5 - signGapDiff * gapDiff * 0.5;\n      v_innerBorderUv = v_outerBorderUv + signDiff * borderDiff * 0.5;\n\n      v_outerBorderRadius = vec4(\n        max(0.0, u_radius.x + max(borderTop * u_borderAlign + u_borderGap, borderLeft * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.y + max(borderTop * u_borderAlign + u_borderGap, borderRight * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.z + max(borderBottom * u_borderAlign + u_borderGap, borderRight * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.w + max(borderBottom * u_borderAlign + u_borderGap, borderLeft * u_borderAlign + u_borderGap))\n      );\n\n      v_innerBorderRadius = vec4(\n        max(0.0, v_outerBorderRadius.x - max(borderTop, borderLeft)),\n        max(0.0, v_outerBorderRadius.y - max(borderTop, borderRight)),\n        max(0.0, v_outerBorderRadius.z - max(borderBottom, borderRight)),\n        max(0.0, v_outerBorderRadius.w - max(borderBottom, borderLeft))\n      );\n\n      vec2 edgeOffsetExtra = step(u_dimensions * 0.5, v_outerSize) * edge * (extraSize + u_borderGap);\n      // Mask edgeOffset to zero when no border — replaces the if(borderZero == 0.0) block.\n      edgeOffset = edgeOffsetExtra * (1.0 - borderZero);\n\n      vertexPos = (a_position + edge + edgeOffset) * u_pixelRatio;\n\n      gl_Position = vec4(vertexPos.x * screenSpace.x - 1.0, -sign(screenSpace.y) * (vertexPos.y * -abs(screenSpace.y)) + 1.0, 0.0, 1.0);\n\n      v_color = a_color;\n      v_nodeCoords = a_nodeCoords + (screenSpace + edgeOffset) / (u_dimensions);\n      v_textureCoords = a_textureCoords + (screenSpace + edgeOffset) / (u_dimensions);\n\n      v_halfDimensions = u_dimensions * 0.5;\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_alpha;\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n\n    uniform vec4 u_radius;\n    uniform vec4 u_borderWidth;\n    uniform vec4 u_borderColor;\n    uniform float u_borderGap;\n    uniform float u_borderAlign;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec4 v_innerBorderRadius;\n    varying vec4 v_outerBorderRadius;\n    varying vec2 v_halfDimensions;\n\n    float roundedBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) - r.x;\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec4 resultColor = vec4(0.0);\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - v_halfDimensions;\n      float borderZero = 1.0 - step(0.001, dot(abs(u_borderWidth), vec4(1.0)));\n      float edgeWidth = 1.0 / u_pixelRatio;\n\n      float nodeDist = roundedBox(boxUv, v_halfDimensions - edgeWidth, u_radius);\n      float nodeAlpha = 1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, nodeDist);\n      resultColor = mix(resultColor, color, nodeAlpha);\n\n      float outerDist = roundedBox(boxUv + v_outerBorderUv, v_outerSize - edgeWidth, v_outerBorderRadius);\n      float innerDist = roundedBox(boxUv + v_innerBorderUv, v_innerSize - edgeWidth, v_innerBorderRadius);\n\n      float borderDist = max(-innerDist, outerDist);\n      // Multiply by (1.0 - borderZero) to zero out border contribution when no border\n      // is present — replaces the if(borderZero == 1.0) early return.\n      float borderAlpha = (1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, borderDist)) * u_borderColor.a * (1.0 - borderZero);\n\n      resultColor = mix(resultColor, vec4(u_borderColor.rgb, 1.0), borderAlpha);\n      gl_FragColor = resultColor * u_alpha;\n    }\n  "
}, na = {
	props: { props: Object.assign({}, Yt.props, Kt("border"), Xt("shadow")) }.props,
	update(e) {
		let t = this.props;
		this.uniformRGBA("u_borderColor", t["border-color"]), this.uniform4fa("u_borderWidth", t["border-w"]), this.uniform1f("u_borderGap", this.props["border-gap"]), this.uniform1f("u_borderAlign", this.props["border-align"]), this.uniformRGBA("u_shadowColor", t["shadow-color"]), this.uniform4fa("u_shadow", t["shadow-projection"]), this.uniform4fa("u_radius", oe(t.radius, e.w, e.h));
	},
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_textureCoords;\n    attribute vec4 a_color;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_rtt;\n    uniform vec2 u_dimensions;\n\n    uniform vec4 u_shadow;\n    uniform vec4 u_radius;\n    uniform vec4 u_borderWidth;\n    uniform float u_borderGap;\n    uniform float u_borderAlign;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec4 v_innerBorderRadius;\n    varying vec4 v_outerBorderRadius;\n    varying vec2 v_halfDimensions;\n\n    void main() {\n      vec2 screenSpace = vec2(2.0 / u_resolution.x,  -2.0 / u_resolution.y);\n      vec2 edge = clamp(a_nodeCoords * 2.0 - vec2(1.0), -1.0, 1.0);\n      float borderZero = 1.0 - step(0.001, dot(abs(u_borderWidth), vec4(1.0)));\n\n      vec2 edgeOffset = edge * ((u_shadow.w * 2.0)+ u_shadow.z) + u_shadow.xy;\n      vec2 vertexPos = (a_position + edge + edgeOffset) * u_pixelRatio;\n\n      v_innerSize = vec2(0.0);\n      v_outerSize = vec2(0.0);\n\n      // Compute all border values unconditionally — edgeOffset extra is masked by\n      // (1.0 - borderZero) so geometry is unaffected when no border is present.\n      vec4 adjustedBorderWidth = u_borderWidth - 1.0 + clamp(u_borderWidth, -1.0, 1.0);\n\n      float borderTop = adjustedBorderWidth.x;\n      float borderRight = adjustedBorderWidth.y;\n      float borderBottom = adjustedBorderWidth.z;\n      float borderLeft = adjustedBorderWidth.w;\n\n      v_outerBorderUv = vec2(0.0);\n      v_innerBorderUv = vec2(0.0);\n\n      vec2 borderSize = vec2(borderRight + borderLeft, borderTop + borderBottom);\n      vec2 extraSize = borderSize * u_borderAlign;\n      float gapLeft = step(0.001, borderLeft) * u_borderGap;\n      float gapRight = step(0.001, borderRight) * u_borderGap;\n      float gapTop = step(0.001, borderTop) * u_borderGap;\n      float gapBottom = step(0.001, borderBottom) * u_borderGap;\n      vec2 gapSize = vec2(gapLeft + gapRight, gapTop + gapBottom);\n\n      v_outerSize = (u_dimensions + gapSize + extraSize) * 0.5;\n      v_innerSize = v_outerSize - borderSize * 0.5;\n\n      // Use sign() to avoid branching\n      vec2 borderDiff = vec2(borderRight - borderLeft, borderBottom - borderTop);\n      vec2 signDiff = sign(borderDiff);\n      borderDiff = abs(borderDiff);\n\n      vec2 gapDiff = vec2(gapRight - gapLeft, gapBottom - gapTop);\n      vec2 signGapDiff = sign(gapDiff);\n      gapDiff = abs(gapDiff);\n\n      v_outerBorderUv = -signDiff * borderDiff * u_borderAlign * 0.5 - signGapDiff * gapDiff * 0.5;\n      v_innerBorderUv = v_outerBorderUv + signDiff * borderDiff * 0.5;\n\n      v_outerBorderRadius = vec4(\n        max(0.0, u_radius.x + max(borderTop * u_borderAlign + u_borderGap, borderLeft * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.y + max(borderTop * u_borderAlign + u_borderGap, borderRight * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.z + max(borderBottom * u_borderAlign + u_borderGap, borderRight * u_borderAlign + u_borderGap)),\n        max(0.0, u_radius.w + max(borderBottom * u_borderAlign + u_borderGap, borderLeft * u_borderAlign + u_borderGap))\n      );\n\n      v_innerBorderRadius = vec4(\n        max(0.0, v_outerBorderRadius.x - max(borderTop, borderLeft)),\n        max(0.0, v_outerBorderRadius.y - max(borderTop, borderRight)),\n        max(0.0, v_outerBorderRadius.z - max(borderBottom, borderRight)),\n        max(0.0, v_outerBorderRadius.w - max(borderBottom, borderLeft))\n      );\n\n      vec2 edgeOffsetExtra = step(u_dimensions * 0.5, v_outerSize) * edge * (extraSize + u_borderGap);\n      // Mask extra border offset to zero when no border — replaces if(borderZero == 0.0).\n      edgeOffset += edgeOffsetExtra * (1.0 - borderZero);\n\n      vertexPos = (a_position + edge + edgeOffset) * u_pixelRatio;\n\n      gl_Position = vec4(vertexPos.x * screenSpace.x - 1.0, -sign(screenSpace.y) * (vertexPos.y * -abs(screenSpace.y)) + 1.0, 0.0, 1.0);\n\n      v_halfDimensions = u_dimensions * 0.5;\n      v_color = a_color;\n      v_nodeCoords = a_nodeCoords + (screenSpace + edgeOffset) / (u_dimensions);\n      v_textureCoords = a_textureCoords + (screenSpace + edgeOffset) / (u_dimensions);\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_alpha;\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n    uniform float u_rtt;\n\n    uniform vec4 u_radius;\n    uniform vec4 u_borderWidth;\n    uniform vec4 u_borderColor;\n    uniform vec4 u_shadowColor;\n    uniform vec4 u_shadow;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec4 v_innerBorderRadius;\n    varying vec4 v_outerBorderRadius;\n    varying vec2 v_halfDimensions;\n\n    float roundedBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) - r.x;\n    }\n\n    float shadowBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;\n      return 1.0 - smoothstep(-u_shadow.w, u_shadow.w + u_shadow.z, dist);\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec4 resultColor = vec4(0.0);\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - v_halfDimensions;\n      float borderZero = 1.0 - step(0.001, dot(abs(u_borderWidth), vec4(1.0)));\n      float edgeWidth = 1.0 / u_pixelRatio;\n      float nodeDist = roundedBox(boxUv, v_halfDimensions - edgeWidth, u_radius);\n      float nodeAlpha = 1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, nodeDist);\n\n      // Compute both shadow paths unconditionally and mix on the condition —\n      // replaces the if(borderZero == 1.0) early-return and the varying-driven\n      // if/else that caused warp divergence on Mali 400.\n      float shadowAlphaInner = shadowBox(boxUv - u_shadow.xy, v_halfDimensions + u_shadow.w - edgeWidth, u_radius + u_shadow.z);\n      float shadowAlphaOuter = shadowBox(boxUv + v_outerBorderUv - u_shadow.xy, v_outerSize + u_shadow.w - edgeWidth, v_outerBorderRadius + u_shadow.z);\n      // useOuter: 1.0 when outer border exceeds node half-dimensions AND border exists.\n      float useOuter = step(0.0, max(v_outerSize.x - v_halfDimensions.x, v_outerSize.y - v_halfDimensions.y)) * (1.0 - borderZero);\n      float shadowAlpha = mix(shadowAlphaInner, shadowAlphaOuter, useOuter);\n\n      float outerDist = roundedBox(boxUv + v_outerBorderUv, v_outerSize - edgeWidth, v_outerBorderRadius);\n      float innerDist = roundedBox(boxUv + v_innerBorderUv, v_innerSize - edgeWidth, v_innerBorderRadius);\n      float borderDist = max(-innerDist, outerDist);\n      // Multiply by (1.0 - borderZero) to zero out border contribution when no border\n      // is present — replaces the if(borderZero == 1.0) early return.\n      float borderAlpha = (1.0 - smoothstep(-0.5 * edgeWidth, 0.5 * edgeWidth, borderDist)) * u_borderColor.a * (1.0 - borderZero);\n\n      resultColor = mix(resultColor, u_shadowColor, shadowAlpha);\n      resultColor = mix(resultColor, color, nodeAlpha);\n      resultColor = mix(resultColor, vec4(u_borderColor.rgb, 1.0), borderAlpha);\n      gl_FragColor = resultColor * u_alpha;\n    }\n  "
}, ra = { props: Object.assign({}, Yt.props, Xt("shadow")) }, ia = {
	props: Zt.props,
	update() {
		this.uniformRGBA("u_color", this.props.color), this.uniform4fa("u_shadow", this.props.projection);
	},
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_textureCoords;\n    attribute vec4 a_color;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_rtt;\n    uniform vec2 u_dimensions;\n\n    uniform vec4 u_shadow;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying float v_edgeWidth;\n    varying vec2 v_halfDimensions;\n\n    void main() {\n      vec2 screenSpace = vec2(2.0 / u_resolution.x,  -2.0 / u_resolution.y);\n      vec2 outerEdge = clamp(a_nodeCoords * 2.0 - vec2(1.0), -1.0, 1.0);\n\n      vec2 shadowEdge = outerEdge * ((u_shadow.w * 2.0)+ u_shadow.z) + u_shadow.xy;\n\n      vec2 vertexPos = (a_position + outerEdge + shadowEdge) * u_pixelRatio;\n      gl_Position = vec4(vertexPos.x * screenSpace.x - 1.0, -sign(screenSpace.y) * (vertexPos.y * -abs(screenSpace.y)) + 1.0, 0.0, 1.0);\n\n      v_color = a_color;\n      v_nodeCoords = a_nodeCoords + (screenSpace + shadowEdge) / (u_dimensions);\n      v_textureCoords = a_textureCoords + (screenSpace + shadowEdge) / (u_dimensions);\n\n      v_halfDimensions = u_dimensions * 0.5;\n      v_edgeWidth = 1.0 / u_pixelRatio;\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_alpha;\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n\n    uniform vec4 u_color;\n    uniform vec4 u_shadow;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_halfDimensions;\n    varying float v_edgeWidth;\n\n    float box(vec2 p, vec2 s) {\n      vec2 q = abs(p) - s;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) + 2.0;\n    }\n\n    float shadowBox(vec2 p, vec2 s, float r) {\n      vec2 q = abs(p) - s + r;\n      float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;\n      return 1.0 - smoothstep(-u_shadow.w, u_shadow.w + u_shadow.z, dist);\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - v_halfDimensions;\n      float boxDist = box(boxUv, v_halfDimensions - v_edgeWidth);\n\n      float boxAlpha = 1.0 - smoothstep(0.0, u_pixelRatio, boxDist);\n      float shadowDist = shadowBox(boxUv - u_shadow.xy, v_halfDimensions + u_shadow.w - v_edgeWidth, u_shadow.z);\n\n      vec4 resColor = vec4(0.0);\n      resColor = mix(resColor, u_color, shadowDist);\n      resColor = mix(resColor, color, min(color.a, boxAlpha));\n      gl_FragColor = resColor * u_alpha;\n    }\n  "
}, aa = {
	props: ra.props,
	update(e) {
		this.uniformRGBA("u_shadow_color", this.props["shadow-color"]), this.uniform4fa("u_shadow", this.props["shadow-projection"]), this.uniform4fa("u_radius", oe(this.props.radius, e.w, e.h));
	},
	vertex: ia.vertex,
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_alpha;\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n\n    uniform vec4 u_shadow_color;\n    uniform vec4 u_shadow;\n    uniform vec4 u_radius;\n\n    uniform int u_asymWidth;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying float v_edgeWidth;\n\n    float roundedBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0))) - r.x;\n    }\n\n    float shadowBox(vec2 p, vec2 s, vec4 r) {\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      vec2 q = abs(p) - s + r.x;\n      float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;\n      return 1.0 - smoothstep(-(u_shadow.w), (u_shadow.w + u_shadow.z), dist);\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec2 halfDimensions = (u_dimensions * 0.5);\n\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - halfDimensions;\n      float boxDist = roundedBox(boxUv, halfDimensions - v_edgeWidth, u_radius);\n\n      float roundedAlpha = 1.0 - smoothstep(-0.5 * v_edgeWidth, 0.5 * v_edgeWidth, boxDist);\n\n      float shadowAlpha = shadowBox(boxUv - u_shadow.xy, halfDimensions + u_shadow.w - v_edgeWidth, u_radius + u_shadow.z);\n\n      vec4 resColor = vec4(0.0);\n      resColor = mix(resColor, u_shadow_color, shadowAlpha);\n      resColor = mix(resColor, color, min(color.a, roundedAlpha));\n      gl_FragColor = resColor * u_alpha;\n    }\n  "
}, oa = {
	props: qt.props,
	update(e) {
		this.uniform4fa("u_borderWidth", this.props.w), this.uniformRGBA("u_borderColor", this.props.color), this.uniform1f("u_borderGap", this.props.gap), this.uniform1f("u_borderAlign", this.props.align);
	},
	vertex: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    attribute vec2 a_position;\n    attribute vec2 a_textureCoords;\n    attribute vec4 a_color;\n    attribute vec2 a_nodeCoords;\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform vec2 u_dimensions;\n\n    uniform vec4 u_radius;\n    uniform vec4 u_borderWidth;\n    uniform float u_borderGap;\n    uniform float u_borderAlign;\n\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n    varying vec2 v_nodeCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec2 v_halfDimensions;\n    varying float v_edgeWidth;\n\n    void main() {\n      vec2 screenSpace = vec2(2.0 / u_resolution.x, -2.0 / u_resolution.y);\n      vec2 edge = clamp(a_nodeCoords * 2.0 - vec2(1.0), -1.0, 1.0);\n      v_edgeWidth = 1.0 / u_pixelRatio;\n\n      vec4 adjustedBorderWidth = u_borderWidth - 1.0 + clamp(u_borderWidth, -1.0, 1.0);\n\n      float borderTop = adjustedBorderWidth.x;\n      float borderRight = adjustedBorderWidth.y;\n      float borderBottom = adjustedBorderWidth.z;\n      float borderLeft = adjustedBorderWidth.w;\n\n      v_outerBorderUv = vec2(0.0);\n      v_innerBorderUv = vec2(0.0);\n\n      vec2 borderSize = vec2(borderRight + borderLeft, borderTop + borderBottom);\n      vec2 extraSize = borderSize * u_borderAlign;\n      float gapLeft = step(0.001, borderLeft) * u_borderGap;\n      float gapRight = step(0.001, borderRight) * u_borderGap;\n      float gapTop = step(0.001, borderTop) * u_borderGap;\n      float gapBottom = step(0.001, borderBottom) * u_borderGap;\n      vec2 gapSize = vec2(gapLeft + gapRight, gapTop + gapBottom);\n\n      v_outerSize = (u_dimensions + gapSize + extraSize) * 0.5;\n      v_innerSize = v_outerSize - borderSize * 0.5;\n\n      // Use sign() to avoid branching\n      vec2 borderDiff = vec2(borderRight - borderLeft, borderBottom - borderTop);\n      vec2 signDiff = sign(borderDiff);\n      borderDiff = abs(borderDiff);\n\n      vec2 gapDiff = vec2(gapRight - gapLeft, gapBottom - gapTop);\n      vec2 signGapDiff = sign(gapDiff);\n      gapDiff = abs(gapDiff);\n\n      v_outerBorderUv = -signDiff * borderDiff * u_borderAlign * 0.5 - signGapDiff * gapDiff * 0.5;\n      v_innerBorderUv = v_outerBorderUv + signDiff * borderDiff * 0.5;\n\n      vec2 edgeOffsetExtra = step(u_dimensions * 0.5, v_outerSize) * edge * (extraSize + u_borderGap);\n      vec2 borderEdge = edgeOffsetExtra;\n\n      vec2 vertexPos = (a_position + edge + borderEdge) * u_pixelRatio;\n      gl_Position = vec4(vertexPos.x * screenSpace.x - 1.0, -sign(screenSpace.y) * (vertexPos.y * -abs(screenSpace.y)) + 1.0, 0.0, 1.0);\n\n      v_color = a_color;\n      v_nodeCoords = a_nodeCoords + (screenSpace + borderEdge) / (u_dimensions);\n      v_textureCoords = a_textureCoords + (screenSpace + borderEdge) / (u_dimensions);\n\n      v_halfDimensions = u_dimensions * 0.5;\n    }\n  ",
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform vec2 u_resolution;\n    uniform float u_pixelRatio;\n    uniform float u_alpha;\n\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n\n    uniform vec4 u_borderWidth;\n    uniform vec4 u_borderColor;\n    uniform float u_borderGap;\n\n    varying vec4 v_color;\n    varying vec2 v_nodeCoords;\n    varying vec2 v_textureCoords;\n\n    varying vec2 v_innerSize;\n    varying vec2 v_outerSize;\n    varying vec2 v_outerBorderUv;\n    varying vec2 v_innerBorderUv;\n    varying vec2 v_halfDimensions;\n    varying float v_edgeWidth;\n\n    float box(vec2 p, vec2 s) {\n      vec2 q = abs(p) - s;\n      return (min(max(q.x, q.y), 0.0) + length(max(q, 0.0)));\n    }\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec4 resultColor = vec4(0.0);\n      vec2 boxUv = v_nodeCoords.xy * u_dimensions - v_halfDimensions;\n\n      float nodeDist = box(boxUv, v_halfDimensions - v_edgeWidth);\n      float nodeAlpha = 1.0 - smoothstep(-0.5 * v_edgeWidth, 0.5 * v_edgeWidth, nodeDist);\n      resultColor = mix(resultColor, color, nodeAlpha);\n\n      float outerDist = box(boxUv + v_outerBorderUv, v_outerSize - v_edgeWidth);\n      float innerDist = box(boxUv + v_innerBorderUv, v_innerSize - v_edgeWidth);\n\n      float borderDist = max(-innerDist, outerDist);\n      float borderAlpha = (1.0 - smoothstep(-0.5 * v_edgeWidth, 0.5 * v_edgeWidth, borderDist)) * u_borderColor.a;\n\n      resultColor = mix(resultColor, vec4(u_borderColor.rgb, 1.0), borderAlpha);\n\n      gl_FragColor = resultColor * u_alpha;\n    }\n  "
}, sa = {
	props: Jt.props,
	update() {
		let e = this.props;
		this.uniform2f("u_pos", e.x, e.y), this.uniform2f("u_size", e.w * .5, e.h * .5), this.uniform4fa("u_radius", oe(e.radius, e.w, e.h));
	},
	getCacheMarkers(e) {
		return `radiusArray:${Array.isArray(e.radius)}`;
	},
	fragment: "\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision mediump float;\n    # endif\n\n    uniform float u_alpha;\n    uniform float u_pixelRatio;\n    uniform vec2 u_dimensions;\n    uniform sampler2D u_texture;\n\n    uniform vec2 u_size;\n    uniform vec2 u_pos;\n\n    uniform vec4 u_radius;\n\n    uniform vec4 u_color;\n    varying vec4 v_color;\n    varying vec2 v_textureCoords;\n\n    void main() {\n      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;\n      vec2 p = (v_textureCoords.xy * u_dimensions.xy - u_pos) - u_size;\n      vec4 r = u_radius;\n      float sx = step(0.0, p.x);\n      float sy = step(0.0, p.y);\n      r.xy = mix(r.xw, r.yz, sx);\n      r.x = mix(r.x, r.y, sy);\n      p = abs(p) - u_size + r.x;\n      float dist = min(max(p.x, p.y), 0.0) + length(max(p, 0.0)) - r.x + 2.0;\n      float roundedAlpha = 1.0 - smoothstep(0.0, u_pixelRatio, dist);\n      gl_FragColor = mix(color, vec4(0.0), min(color.a, roundedAlpha));\n    }\n  "
}, ca = {
	props: Qt.props,
	update() {
		let e = this.props;
		this.uniform1f("u_angle", e.angle - Math.PI / 180 * 90), this.uniform1fv("u_stops", new Float32Array(e.stops));
		let t = [];
		for (let n = 0; n < e.colors.length; n++) {
			let r = I(e.colors[n]);
			t.push(r[0], r[1], r[2], r[3]);
		}
		this.uniform4fv("u_colors", new Float32Array(t));
	},
	getCacheMarkers(e) {
		return `colors:${e.colors.length}`;
	},
	fragment(e, t) {
		return `
    # ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    # else
    precision mediump float;
    # endif

    #define PI 3.14159265359
    #define MAX_STOPS ${t.colors.length}
    #define LAST_STOP ${t.colors.length - 1}

    uniform float u_alpha;
    uniform vec2 u_dimensions;

    uniform sampler2D u_texture;

    uniform float u_angle;
    uniform float u_stops[MAX_STOPS];
    uniform vec4 u_colors[MAX_STOPS];

    varying vec4 v_color;
    varying vec2 v_textureCoords;

    vec2 calcPoint(float d, float angle) {
      return d * vec2(cos(angle), sin(angle)) + (u_dimensions * 0.5);
    }

    vec4 getGradientColor(float dist) {
      dist = clamp(dist, 0.0, 1.0);
      vec4 color = u_colors[0];
      for(int i = 0; i < LAST_STOP; i++) {
        float t = smoothstep(u_stops[i], u_stops[i + 1], dist);
        color = mix(color, mix(u_colors[i], u_colors[i + 1], t), step(u_stops[i], dist));
      }
      return color;
    }

    void main() {
      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;
      float a = u_angle;
      float lineDist = abs(u_dimensions.x * cos(a)) + abs(u_dimensions.y * sin(a));
      vec2 f = calcPoint(lineDist * 0.5, a);
      vec2 t = calcPoint(lineDist * 0.5, a + PI);
      // Scale to avoid mediump float overflow on platforms without highp
      float s = max(u_dimensions.x, u_dimensions.y);
      vec2 gradVec = (t - f) / s;
      float dist = dot((v_textureCoords.xy * u_dimensions - f) / s, gradVec) / dot(gradVec, gradVec);
      vec4 colorOut = getGradientColor(dist);
      vec3 blendedRGB = mix(color.rgb, colorOut.rgb, clamp(colorOut.a, 0.0, 1.0));
      gl_FragColor = vec4(blendedRGB, color.a);
    }
  `;
	}
}, la = {
	props: $t.props,
	update(e) {
		let t = this.props;
		this.uniform2f("u_projection", t.pivot[0] * e.w, t.pivot[1] * e.h), this.uniform2f("u_size", t.w, t.h), this.uniform1fv("u_stops", new Float32Array(t.stops));
		let n = [];
		for (let e = 0; e < t.colors.length; e++) {
			let r = I(t.colors[e]);
			n.push(r[0], r[1], r[2], r[3]);
		}
		this.uniform4fv("u_colors", new Float32Array(n));
	},
	getCacheMarkers(e) {
		return `colors:${e.colors.length}`;
	},
	fragment(e, t) {
		return `
      # ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      # else
      precision mediump float;
      # endif

      #define MAX_STOPS ${t.colors.length}
      #define LAST_STOP ${t.colors.length - 1}

      uniform float u_alpha;
      uniform vec2 u_dimensions;

      uniform sampler2D u_texture;

      uniform vec2 u_projection;
      uniform vec2 u_size;

      uniform float u_stops[MAX_STOPS];
      uniform vec4 u_colors[MAX_STOPS];

      varying vec4 v_color;
      varying vec2 v_textureCoords;
      varying vec2 v_nodeCoords;

      vec4 getGradientColor(float dist) {
        dist = clamp(dist, 0.0, 1.0);
        vec4 color = u_colors[0];
        for(int i = 0; i < LAST_STOP; i++) {
          float t = smoothstep(u_stops[i], u_stops[i + 1], dist);
          color = mix(color, mix(u_colors[i], u_colors[i + 1], t), step(u_stops[i], dist));
        }
        return color;
      }

      void main() {
        vec4 color = texture2D(u_texture, v_textureCoords) * v_color;
        vec2 point = v_nodeCoords.xy * u_dimensions;
        float dist = length((point - u_projection) / u_size);

        vec4 colorOut = getGradientColor(dist);
        vec3 blendedRGB = mix(color.rgb, colorOut.rgb, clamp(colorOut.a, 0.0, 1.0));
        gl_FragColor = vec4(blendedRGB, color.a);
      }
    `;
	}
}, ua = /* @__PURE__ */ t({
	Border: () => oa,
	Default: () => en,
	HolePunch: () => sa,
	LinearGradient: () => ca,
	RadialGradient: () => la,
	Rounded: () => ea,
	RoundedWithBorder: () => ta,
	RoundedWithBorderAndShadow: () => na,
	RoundedWithShadow: () => aa,
	Shadow: () => ia,
	WebGlShaderNode: () => tn
}), da = /* @__PURE__ */ t({
	calculateFontMetrics: () => Ra,
	canRenderFont: () => ba,
	getFontFamilies: () => Ea,
	getFontMetrics: () => Ma,
	getMeasureFont: () => Ia,
	init: () => Da,
	isFontLoaded: () => ka,
	loadFont: () => Sa,
	measureText: () => Pa,
	preloadFont: () => Ca,
	processFontMetrics: () => Na,
	requestLoad: () => wa,
	setMeasureFont: () => Fa,
	stopWaitingForFont: () => ja,
	type: () => Oa,
	waitingForFont: () => Aa
}), fa = {}, pa = /* @__PURE__ */ new Map(), ma = /* @__PURE__ */ new Map(), ha = Object.create(null), ga = /* @__PURE__ */ new Map(), _a = /* @__PURE__ */ new Map(), va = !1, ya, ba = () => !0, xa = (e, t, n) => {
	n ||= Cn, ga.set(e, {
		fontFamily: e,
		fontFace: t,
		metrics: n
	});
}, Sa = async (e, t) => {
	let { fontFamily: n, fontUrl: r, metrics: i } = t;
	if (ga.has(n) !== !0) {
		if (r == null || r === "") throw Error(`Font URL must be provided for canvas font: ${n}`);
		_a.set(n, {
			fontUrl: r,
			metrics: i
		});
	}
}, Ca = async (e, t) => {
	await Sa(e, t), await Ta(e, t.fontFamily);
}, wa = (e, t) => {
	_a.has(t) === !0 && ga.has(t) === !1 && pa.has(t) === !1 && Ta(e, t).catch((e) => {
		console.error(`Failed to load font: ${t}`, e);
	});
}, Ta = (e, t) => {
	if (ga.has(t) === !0) return Promise.resolve();
	let n = pa.get(t);
	if (n !== void 0) return n;
	let r = _a.get(t);
	if (r === void 0) return Promise.reject(/* @__PURE__ */ Error(`Canvas font not registered: ${t}`));
	let { fontUrl: i, metrics: a } = r, o = ha[t] ||= [], s = e.platform.loadFontFace(t, i).then((e) => {
		xa(t, e ?? void 0, a), pa.delete(t);
		for (let e in o) o[e].invalidateLayout();
		delete ha[t];
	}).catch((e) => {
		throw pa.delete(t), console.error(`Failed to load font: ${t}`, e), e;
	});
	return pa.set(t, s), s;
}, Ea = () => fa, Da = (e, t) => {
	if (va !== !0) {
		if (e === void 0) throw Error("Canvas context is not provided for font handler initialization");
		ya = t || e, xa("sans-serif", void 0, {
			ascender: 800,
			descender: -200,
			lineGap: 200,
			unitsPerEm: 1e3
		}), va = !0;
	}
}, Oa = "canvas", ka = (e) => ga.has(e), Aa = (e, t) => {
	ha[e] !== void 0 && (ha[e][t.id] = t);
}, ja = (e, t) => {
	ha[e] !== void 0 && delete ha[e][t.id];
}, Ma = (e, t) => {
	let n = ma.get(La(e, t));
	if (n !== void 0) return n;
	let r = ga.get(e), i;
	return i = r === void 0 ? Cn : r.metrics, i === void 0 && (i = Ra(e)), Na(e, t, i);
}, Na = (e, t, n) => {
	let r = wn(n, t);
	return ma.set(La(e, t), r), r;
}, Pa = (e, t, n) => n === 0 ? ya.measureText(e).width : yn(e) === !1 ? ya.measureText(e).width + n * e.length : e.split("").reduce((e, t) => yn(t) === !0 ? e : e + ya.measureText(t).width + n, 0), Fa = (e) => ya.font !== e && (ya.font = e, !0), Ia = () => ya.font;
function La(e, t) {
	return `${e}-${t}-${ka(e)}`;
}
function Ra(e) {
	let t = ya.measureText("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz");
	console.warn(`Font metrics not provided for Canvas Web font ${e}. Using fallback values. It is HIGHLY recommended you use the latest version of the Lightning 3 \`msdf-generator\` tool to extract the default metrics for the font and provide them in the Canvas Web font definition.`);
	let n = t.fontBoundingBoxAscent ?? t.actualBoundingBoxAscent ?? 0, r = t.fontBoundingBoxDescent ?? t.actualBoundingBoxDescent ?? 0, i = (t.emHeightAscent ?? 0) + (t.emHeightDescent ?? 0);
	return i === 0 && (i = n + r), i === 0 ? Cn : {
		ascender: n,
		descender: -r,
		lineGap: i - (n + r),
		unitsPerEm: i
	};
}
// node_modules/@lightningjs/renderer/dist/src/core/lib/colorCache.js
var za = /* @__PURE__ */ new Map();
function Ba(e) {
	let t = za.get(e);
	return t === void 0 && (t = `rgba(${e >>> 24 & 255},${e >>> 16 & 255},${e >>> 8 & 255},${(e & 255) / 255})`, za.set(e, t)), t;
}
// node_modules/@lightningjs/renderer/dist/src/core/text-rendering/CanvasTextRenderer.js
var Va = "canvas", Ha = da, Ua = null, Wa = null, K = null, Ga = !1, Ka = null, qa = null, Ja = new ii(), Ya = (e, t, n, r) => {
	let i = Ja.spans;
	return (a, o, s, c) => {
		let l = Ja.spanCount, u = a.length;
		if (c === void 0 || c < 0 || l === 0 || u === 0) return Fa(e), Pa(a, o, s);
		let d = 0, f = 0, p = ki(i, l, c, 0);
		for (let e = 1; e <= u; e++) {
			let m = p;
			if (e < u && (m = ki(i, l, c + e, p)), e === u || m !== p) {
				let c = i[p];
				Fa(Oi(c, t, n, r)), d += Pa(a.substring(f, e), o, s), c.strokeWidth > 0 && (d += c.strokeWidth * 2), f = e, p = m;
			}
		}
		return d;
	};
}, Xa = (e, t, n, r, i, a) => {
	if (Ja.spanCount === 0) return a;
	let o = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a[0].length === 0) continue;
		let s = t(a[0], n, r, a[5]);
		a[1] = s, s > o && (o = s);
	}
	if (i !== "left") for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n[3] = i === "right" ? o - n[1] : (o - n[1]) / 2;
	}
	return o > 0 ? o : a;
}, Za = (e) => {
	Ua = e;
	let t = Ua.options.devicePhysicalPixelRatio;
	Wa = Ua.platform.createOffscreenCanvas(), Wa === null ? (Ga = !1, Wa = Ua.platform.createCanvas(), Ka = Ua.platform.createCanvas()) : (Ga = !0, Ka = Ua.platform.createOffscreenCanvas()), K = Wa.getContext("2d"), K.setTransform(t, 0, 0, t, 0, 0), K.textRendering = "optimizeSpeed", qa = Ka.getContext("2d"), qa.setTransform(t, 0, 0, t, 0, 0), qa.textRendering = "optimizeSpeed", Ka.width = 1, Ka.height = 1, Da(K, qa);
}, Qa = ({ canvasW: e, canvasH: t, baseFont: n, fontStyle: r, fontSize: i, fontFamily: a, color: o, letterSpacing: s, richText: c, lines: l, lineAmount: u, metrics: d, padLeft: f, padTop: p, strokePad: m }) => {
	let h;
	if (Ga ? h = Wa : (h = Ua.platform.createCanvas(), K = h.getContext("2d")), h.width = e, h.height = t, K.fillStyle = "white", K.font = n, Fa(n), K.textBaseline = "hanging", i >= 128 && (K.globalAlpha = .01, K.fillRect(0, 0, .01, .01), K.globalAlpha = 1), c === !0) {
		let e = Ja.spanCount, t = Ja.spans, c = Ba(o), h = 0, g = n, _ = c, v = "rgba(0,0,0,0)", y = 0, b = 0, x = 0;
		K.fillStyle = _, K.shadowColor = v, K.shadowOffsetX = 0, K.shadowOffsetY = 0, K.shadowBlur = 0;
		let S = "", C = 0;
		m > 0 && (K.lineJoin = "round", K.miterLimit = 2);
		let w = d.ascender, T = Ai(i), E = Math.ceil(w) + ji(i), D = Math.round(Ni(w));
		for (let n = 0; n < u; n++) {
			let o = l[n], u = o[0], d = u.length, w = Math.ceil(o[3]) + f + m, O = Math.ceil(o[4]) + p + m, k = o[5];
			for (; h < e - 1 && k >= t[h].end;) h++;
			let A = 0, j = h;
			for (let n = 1; n <= d; n++) {
				let o = j;
				if (n < d) {
					for (; o < e - 1 && k + n >= t[o].end;) o++;
					h = o;
				}
				if (n === d || o !== j) {
					let e = t[j], l = Oi(e, r, i, a);
					l !== g && (K.font = l, Fa(l), g = l);
					let d = e.color === 0 ? c : Ba(e.color);
					d !== _ && (K.fillStyle = d, _ = d);
					let f = e.shadowColor !== 0, p = f ? Ba(e.shadowColor) : "rgba(0,0,0,0)";
					p !== v && (K.shadowColor = p, v = p);
					let m = f ? e.shadowOffsetX : 0;
					m !== y && (K.shadowOffsetX = m, y = m);
					let h = f ? e.shadowOffsetY : 0;
					h !== b && (K.shadowOffsetY = h, b = h);
					let k = f ? e.shadowBlur : 0;
					k !== x && (K.shadowBlur = k, x = k);
					let M = e.strokeWidth > 0 && e.strokeColor !== 0, N = e.strokeWidth * 2;
					if (M) {
						let t = Ba(e.strokeColor);
						t !== S && (K.strokeStyle = t, S = t), N !== C && (K.lineWidth = N, C = N);
					}
					let P = w;
					if (s === 0) {
						let e = u.substring(A, n);
						M && K.strokeText(e, w, O), K.fillText(e, w, O), w += Pa(e, a, 0) + (M ? N : 0);
					} else {
						for (let e = A; e < n; e++) {
							let t = u.charAt(e);
							yn(t) === !1 && (M && K.strokeText(t, w, O), K.fillText(t, w, O)), w += Pa(t, a, s);
						}
						M && (w += N);
					}
					if (e.underline === !0 || e.strikethrough === !0) {
						let t = w - P;
						t > 0 && (e.underline === !0 && K.fillRect(P, O + E, t, T), e.strikethrough === !0 && K.fillRect(P, O + D, t, T));
					}
					A = n, j = o;
				}
			}
		}
		Fa(n);
	} else for (let e = 0; e < u; e++) {
		let t = l[e], n = t[0], r = Math.ceil(t[3]) + f + m, i = Math.ceil(t[4]) + p + m;
		if (s === 0) K.fillText(n, r, i);
		else {
			let e = n.length;
			for (let t = 0; t < e; t++) {
				let e = n.charAt(t);
				yn(e) !== !0 && (K.fillText(e, r, i), r += Pa(e, a, s));
			}
		}
	}
	return h.width <= 0 || h.height <= 0 ? null : Ga ? (h instanceof OffscreenCanvas, h.transferToImageBitmap()) : (h instanceof HTMLCanvasElement, h);
}, $a = {
	type: Va,
	font: Ha,
	renderText: (e) => {
		let { text: t, fontFamily: n, fontStyle: r, fontSize: i, textAlign: a, maxLines: o, lineHeight: s, letterSpacing: c, overflowSuffix: l, maxWidth: u, maxHeight: d, wordBreak: f, richText: p, color: m } = e, h = t;
		p === !0 && (xi(t, Ja), h = Ja.stripped);
		let g = `${r} ${i}px Unknown, ${n}`;
		qa.font = g, qa.textBaseline = "hanging";
		let _ = Ma(n, i), v = p === !0 ? Ya(g, r, i, n) : Pa, [y, b, x, S, C, w, T] = Tn(v, _, h, a, n, s, l, f, c, o, u, d), E = y.length, D = p === !0 ? Xa(y, v, n, c, a, w) : w, O = T, k = 0, A = 0, j = 0, M = 0;
		if (p === !0 && Ja.spanCount > 0) {
			let e = Pi(Ja.spans, Ja.spanCount);
			k = Math.ceil(e.left), A = Math.ceil(e.top), j = Math.ceil(e.right), M = Math.ceil(e.bottom), D += k + j, O += A + M;
		}
		let N = D, P = O;
		Fa(g);
		let F = p === !0 ? Ei(Ja.spans, Ja.spanCount) : 0, I = F, L = P + F * 2, ee = {
			canvasW: Math.ceil(N + +(F > 0)),
			canvasH: Math.ceil(L + +(F > 0)),
			baseFont: g,
			fontStyle: r,
			fontSize: i,
			fontFamily: n,
			color: m,
			letterSpacing: c,
			richText: p,
			lines: y,
			lineAmount: E,
			metrics: _,
			padLeft: k,
			padTop: A,
			strokePad: I
		}, te = p ? t : null;
		return {
			type: Va,
			width: N,
			height: L,
			remainingLines: b,
			hasRemainingText: x,
			renderSource: () => {
				try {
					return te !== null && xi(te, Ja), Qa(ee);
				} catch (e) {
					return console.warn("CanvasTextRenderer: failed to render text node", e), null;
				}
			}
		};
	},
	renderQuads: () => {},
	init: Za,
	clearCache: () => {},
	getCacheKey: bn
}, eo = "webgl", to = { webgl: Mr }, no = {
	Sdf: $i,
	Canvas: $a
}, ro = { webgl: ua }, io = () => eo, ao = () => {
	let e = To.stage, t = io(r.get("renderMode", "webgl")), n = r.get("fonts", []);
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		if (gn(i.type) === "sdf") {
			if (t === "canvas") {
				console.warn(`Blits: Skipping SDF font "${i.family}" because SDF fonts are not supported with renderMode "canvas".`);
				continue;
			}
			e.loadFont("sdf", {
				fontFamily: i.family,
				atlasUrl: i.png || i.file && i.file.replace(/\.[^.]+$/, `.${i.type}.png`),
				atlasDataUrl: i.json || i.file && i.file.replace(/\.[^.]+$/, `.${i.type}.json`)
			});
		} else e.loadFont("canvas", {
			fontFamily: i.family,
			fontUrl: i.file
		});
	}
};
// node_modules/@lightningjs/blits/src/engines/L3/shaderLoader.js
function oo(e, t, n, r, i, a, o, s, c, l) {
	e.registerShaderType("rounded", t), e.registerShaderType("border", n), e.registerShaderType("shadow", r), e.registerShaderType("roundedWithBorder", i), e.registerShaderType("roundedWithShadow", a), e.registerShaderType("roundedWithBorderAndShadow", o), e.registerShaderType("holePunch", s), e.registerShaderType("radialGradient", c), e.registerShaderType("linearGradient", l);
}
var so = () => {
	let e = To.stage, { Rounded: t, Border: n, Shadow: i, RoundedWithBorder: a, RoundedWithShadow: o, RoundedWithBorderAndShadow: s, HolePunch: c, RadialGradient: l, LinearGradient: u } = ro[io(r.get("renderMode", "webgl"))];
	oo(e.shManager, t, n, i, a, o, s, c, l, u);
	let d = r.get("shaders", []), f = d.length;
	for (let t = 0; t < f; t++) e.shManager.registerShaderType(d[t].name, d[t].type);
}, co = /* @__PURE__ */ new Map(), lo = !1, uo = globalThis, fo = () => {
	let e = uo.window, t = uo.self || e || uo;
	return uo.speechSynthesis || t && t.speechSynthesis || e && e.speechSynthesis;
}, po = () => {
	let e = uo.window;
	return uo.SpeechSynthesisUtterance || e && e.SpeechSynthesisUtterance;
}, mo = (e) => {
	let t = co.get(e);
	t !== void 0 && (t.timer !== null && (clearTimeout(t.timer), t.timer = null), co.delete(e));
}, ho = (e) => {
	let t = fo(), n = co.get(e);
	n != null && (n.timer !== null && (clearTimeout(n.timer), n.timer = null), t ? (t.pause(), setTimeout(() => {
		let n = co.get(e);
		n && (n.ignoreResume = !0, t.resume());
	}, 0), co.has(e) === !0 && (n.timer = setTimeout(() => {
		co.has(e) === !0 && ho(e);
	}, 5e3))) : mo(e));
}, go = {
	lang: "en-US",
	pitch: 1,
	rate: 1,
	voice: null,
	volume: 1
}, _o = () => {
	let e = fo();
	!e || typeof e.getVoices != "function" ? lo = !1 : (go.voice = e.getVoices()[0] || null, lo = !0);
}, vo = (e = 2e3, t = 100) => new Promise((n) => {
	let r = fo();
	if (!r) {
		c.debug("SpeechSynthesis - syn unavailable"), n();
		return;
	}
	if (!r.speaking && !r.pending) {
		c.debug("SpeechSynthesis - ready immediately"), n();
		return;
	}
	c.debug("SpeechSynthesis - waiting for ready state...");
	let i = Date.now(), a = setInterval(() => {
		let t = Date.now() - i;
		!r.speaking && !r.pending ? (c.debug(`SpeechSynthesis - ready after ${t}ms`), clearInterval(a), n()) : t >= e && (c.debug(`SpeechSynthesis - timeout after ${t}ms, forcing ready`, {
			speaking: r.speaking,
			pending: r.pending
		}), clearInterval(a), n());
	}, t);
}), yo = async (e) => {
	let t = fo();
	if (!e || !e.message) return Promise.reject({ error: "Missing message" });
	let n = e.id;
	if (n == null) return Promise.reject({ error: "Missing id" });
	co.has(n) && mo(n), await vo();
	let r = po();
	if (r === void 0) return Promise.reject({ error: "unavailable" });
	let i = new r(e.message);
	return i.lang = e.lang || go.lang, i.pitch = e.pitch || go.pitch, i.rate = e.rate || go.rate, i.voice = e.voice || go.voice, i.volume = e.volume || go.volume, co.set(n, {
		utterance: i,
		timer: null,
		ignoreResume: !1
	}), new Promise((r, a) => {
		i.onend = (e) => {
			mo(n), r(e);
		}, i.onerror = (e) => {
			c.warn("SpeechSynthesisUtterance error:", e), mo(n), r();
		}, e.enableUtteranceKeepAlive === !0 && (i.onstart = () => {
			co.has(n) && ho(n);
		}, i.onresume = () => {
			let e = co.get(n);
			e && (e.ignoreResume === !0 ? e.ignoreResume = !1 : ho(n));
		});
		try {
			t.speak(i);
		} catch (e) {
			mo(n), a(e);
		}
	});
}, bo = {
	speak(e) {
		return fo() === void 0 ? (c.error("speechSynthesis web API not available"), Promise.reject({ error: "unavailable" })) : (lo === !1 && _o(), yo(e));
	},
	cancel() {
		let e = fo();
		if (e !== void 0) {
			for (let e of co.keys()) mo(e);
			try {
				e.cancel();
			} catch (e) {
				c.error("Error cancelling speech synthesis:", e);
			}
			co.clear();
		}
	}
}, xo = globalThis, So = (e) => {
	if (e !== void 0) return (t, n = {}) => {
		let r = new e(t, n);
		return "keyCode" in n && r.keyCode !== n.keyCode && Object.defineProperty(r, "keyCode", { get: () => n.keyCode }), r;
	};
}, Co = () => {
	let e = xo.window, t = xo.document || e && e.document, n = xo.self || e || xo, r = xo.navigator || e && e.navigator || n && n.navigator, i = xo.KeyboardEvent || e && e.KeyboardEvent, a;
	try {
		a = e && e.localStorage || xo.localStorage;
	} catch {
		a = void 0;
	}
	let o = So(i);
	return {
		input: t,
		viewport: e,
		dispatchEvent: t && t.dispatchEvent ? t.dispatchEvent.bind(t) : void 0,
		localStorage: a,
		getCookie: () => t && t.cookie || "",
		setCookie: (e) => {
			t !== void 0 && (t.cookie = e);
		},
		historyBack: () => {
			e && e.history && e.history.back && e.history.back();
		},
		screenHeight: e && e.innerHeight,
		hardwareConcurrency: r && r.hardwareConcurrency,
		userAgent: r && r.userAgent,
		KeyboardEvent: i,
		isKeyboardEvent: i === void 0 ? void 0 : (e) => e instanceof i,
		createKeyboardEvent: o,
		announcer: bo,
		now: xo.performance && xo.performance.now !== void 0 ? xo.performance.now.bind(xo.performance) : Date.now
	};
}, q = Co(), wo = (e) => {
	let t = Co(), n = e(t) || {};
	return q = {
		...t,
		...n
	}, q.KeyboardEvent = q.KeyboardEvent || t.KeyboardEvent, q.isKeyboardEvent = n.isKeyboardEvent || (q.KeyboardEvent === void 0 ? t.isKeyboardEvent : (e) => e instanceof q.KeyboardEvent), q.createKeyboardEvent = n.createKeyboardEvent || So(q.KeyboardEvent) || t.createKeyboardEvent, q.getCookie = q.getCookie || t.getCookie, q.setCookie = q.setCookie || t.setCookie, q.historyBack = q.historyBack || t.historyBack, q.announcer = q.announcer || t.announcer, q.now = q.now || t.now, q;
}, To = {}, Eo = (e, t = eo) => {
	t !== null && "renderMode" in e && e.renderMode !== t && c.warn(`renderMode "${e.renderMode}" passed to Blits.Launch is ignored: this build was compiled with renderMode "${t}" locked in via the Blits Vite plugin (blits.renderMode in vite.config.js), and the "${e.renderMode}" backend is not included in this bundle.`);
}, Do = (e) => to[io("renderMode" in e ? e.renderMode : "webgl")], Oo = (e) => {
	if (io("renderMode" in e ? e.renderMode : "webgl") === "canvas") return [no.Canvas];
	let { hasSdfFont: t, hasCanvasFont: n } = _n(e.fonts);
	return t === !0 && n === !0 ? [no.Sdf, no.Canvas] : t === !0 ? [no.Sdf] : [no.Canvas];
}, ko = (e) => {
	let t = {
		max: 200,
		target: .8,
		cleanupInterval: 5e3,
		baseline: 25,
		strict: !1,
		..."gpuMemory" in e ? e.gpuMemory : {}
	};
	return {
		criticalThreshold: t.max * 1024 * 1024,
		targetThresholdLevel: t.target,
		cleanupInterval: t.cleanupInterval,
		baselineMemoryAllocation: t.baseline * 1024 * 1024,
		doNotExceedCriticalThreshold: t.strict
	};
}, Ao = (e, t = {}) => {
	Eo(t);
	let n = t.platform ? t.platform.screenHeight : q.screenHeight, r = t.platform ? t.platform.hardwareConcurrency : q.hardwareConcurrency;
	return To = new Wt({
		appWidth: t.w || 1920,
		appHeight: t.h || 1080,
		fpsUpdateInterval: t.fpsInterval || 1e3,
		devicePhysicalPixelRatio: mn[t.renderQuality] || t.renderQuality || 1,
		deviceLogicalPixelRatio: t.pixelRatio || pn[t.screenResolution] || pn[n] || 1,
		numImageWorkers: "webWorkersLimit" in t ? t.webWorkersLimit : Math.min(r || 2, 2),
		clearColor: t.canvasColor && g.normalize(t.canvasColor) || 0,
		inspector: t.inspector === !0 ? dn : void 0,
		boundsMargin: t.viewportMargin || 0,
		renderEngine: Do(t),
		fontEngines: Oo(t),
		canvas: t.canvas,
		textureProcessingTimeLimit: t.textureProcessingTimeLimit,
		textureMemory: ko(t),
		createImageBitmapSupport: "auto",
		targetFPS: "maxFPS" in t ? t.maxFPS : 0,
		platform: t.rendererPlatform || null,
		...t.advanced || {}
	}, e), so(), ao(), To;
}, jo = (e) => typeof e == "object" && !!e && "transition" in e, Mo = (e) => e.transition.duration === 0, No = (e) => typeof e == "string" && e.startsWith("{") && e.endsWith("}"), Po = (e) => typeof e == "string" && e.startsWith("[") && e.endsWith("]"), Fo = (e) => JSON.parse(e.replace(/'/g, "\"").replace(/([\w-_]+)\s*:/g, "\"$1\":")), Io = (e, t = {}, n = !1) => {
	let r = n === !0 ? "border-" : "";
	if (isNaN(e) === !1) t[r + "w"] = e;
	else if (Array.isArray(e) === !0) t[r + "w"] = e;
	else if (Po(e) === !0) t[r + "w"] = JSON.parse(e);
	else if (typeof e == "object" || No(e) === !0) {
		e = typeof e == "string" ? Fo(e) : e;
		for (let n in e) t[r + n] = e[n];
	}
}, Lo = (e, t = {}, n = !1) => {
	let r = n === !0 ? "shadow-" : "";
	if (Array.isArray(e) === !0) t[r + "projection"] = e;
	else if (Po(e) === !0) t[r + "projection"] = JSON.parse(e);
	else if (typeof e == "object" || No(e) === !0) {
		e = typeof e == "string" ? Fo(e) : e;
		for (let n in e) t[r + n] = e[n];
	}
}, Ro = (e, t = {}) => {
	if (isNaN(e) === !1) t.radius = e;
	else if (Array.isArray(e) === !0) t.radius = e;
	else if (Po(e) === !0) t.radius = JSON.parse(e);
	else if (typeof e == "object" || No(e) === !0) {
		e = typeof e == "string" ? Fo(e) : e;
		for (let n in e) t[n] = e[n];
	}
}, zo = {
	createElementProps(e) {
		let { border: t, shadow: n, rounded: r } = e, i = {}, a = r !== void 0, o = t !== void 0;
		return t !== void 0 && Io(t, i, a || n !== void 0), n !== void 0 && Lo(n, i, a || o), a === !0 && Ro(r, i), i;
	},
	createElementShader(e) {
		let { border: t, shadow: n, rounded: r } = e, i = this.createElementProps(e), a = n !== void 0, o = t !== void 0, s = r !== void 0;
		return o === !0 && a === !0 ? To.createShader("roundedWithBorderAndShadow", i) : s === !0 ? o === !0 ? To.createShader("roundedWithBorder", i) : a === !0 ? To.createShader("roundedWithShadow", i) : To.createShader("rounded", i) : s === !1 && o === !0 ? To.createShader("border", i) : To.createShader("shadow", i);
	},
	parseProp(e) {
		return typeof e == "number" ? e : typeof e == "string" ? g.normalize(e, e) : Array.isArray(e) === !0 ? e.map((e) => this.parseProp(e)) : e;
	},
	parseProps(e) {
		typeof e == "string" && (e = Fo(e));
		let t = Object.keys(e), n = t.length;
		for (let r = 0; r < n; r++) {
			let n = t[r];
			n !== "type" && (e[n] = this.parseProp(e[n]));
		}
		return e;
	}
};
// node_modules/@lightningjs/blits/src/engines/L3/spriteTexture.js
function Bo(e, t, n) {
	let r = e.props.raw.image;
	if (r == null || t == null || t.createTexture === void 0) return null;
	(n.spriteTexture === void 0 || n.spriteTexture === null || n.currentSrc !== r) && (n.spriteTexture = t.createTexture("ImageTexture", { src: r }), n.currentSrc = r, n.subTextures = null, n.currentMap = null);
	let i = e.props.raw.map;
	n.currentMap !== i && (n.currentMap = i, n.subTextures = null);
	let a = e.props.raw.frame, o = null;
	if (i != null && a != null && (i.frames != null && i.frames !== void 0 && a in i.frames ? o = Object.assign({}, i.defaults || {}, i.frames[a]) : a in i && (o = i[a])), o == null && typeof a == "object" && a && (o = a), o != null) {
		let e = typeof a == "object" ? JSON.stringify(a) : String(a);
		n.subTextures ||= /* @__PURE__ */ new Map();
		let r = n.subTextures.get(e);
		if (r !== void 0) return r;
		let i = t.createTexture("SubTexture", {
			texture: n.spriteTexture,
			x: o.x,
			y: o.y,
			w: o.w,
			h: o.h
		});
		return n.subTextures.set(e, i), i;
	}
	return n.spriteTexture;
}
// node_modules/@lightningjs/blits/src/engines/L3/element.js
var Vo = /* @__PURE__ */ new WeakMap(), Ho = /* @__PURE__ */ new WeakMap(), Uo = /* @__PURE__ */ new WeakMap(), Wo = /* @__PURE__ */ new WeakSet(), Go = (e) => {
	Wo.has(e) !== !0 && (Wo.add(e), Promise.resolve().then(() => {
		Wo.delete(e), e.eol !== !0 && e.triggerLayout(e.props);
	}));
}, Ko = (e, t, n = !1) => {
	let r = Uo.get(e), i = r === void 0 ? void 0 : r.layout, a = Ho.get(t);
	if (i !== a) {
		if (i !== void 0) {
			let t = i.layoutChildren, n = t.lastIndexOf(e);
			n !== -1 && t.splice(n, 1), e.node.off(r.event, r.onLoaded), Uo.delete(e);
		}
		if (a !== void 0) {
			a.layoutChildren.push(e);
			let t = () => {
				e.eol !== !0 && a.eol !== !0 && a.triggerLayout(a.props);
			}, n = e.props.raw.__textnode === !0 ? "textCalculated" : "loaded";
			Uo.set(e, {
				layout: a,
				event: n,
				onLoaded: t
			}), e.node.on(n, t);
		}
		i !== void 0 && i.eol !== !0 && (n === !0 ? Go(i) : i.triggerLayout(i.props));
	}
}, qo = (e) => typeof e == "object" && e ? JSON.stringify(e) : e, Jo = (e, t) => {
	if (e === void 0) return {
		start: 0,
		end: 0,
		oppositeStart: 0,
		oppositeEnd: 0
	};
	if (typeof e == "number") return {
		start: e,
		end: e,
		oppositeStart: e,
		oppositeEnd: e
	};
	if (No(e) === !0 && (e = Fo(e)), typeof e == "object") {
		let { top: n = void 0, right: r = void 0, bottom: i = void 0, left: a = void 0, x: o = 0, y: s = 0 } = e;
		return t === "vertical" ? {
			start: n === void 0 ? s : n,
			end: i === void 0 ? s : i,
			oppositeStart: a === void 0 ? o : a,
			oppositeEnd: r === void 0 ? o : r
		} : {
			start: a === void 0 ? o : a,
			end: r === void 0 ? o : r,
			oppositeStart: n === void 0 ? s : n,
			oppositeEnd: i === void 0 ? s : i
		};
	}
	return {
		start: 0,
		end: 0,
		oppositeStart: 0,
		oppositeEnd: 0
	};
}, Yo = function(e) {
	let t = this.node.w, n = this.node.h, r = e.direction === "vertical" ? "y" : "x", i = e.direction === "vertical" ? "x" : "y", a = e.direction === "vertical" ? "mountX" : "mountY", o = e.direction === "vertical" ? "h" : "w", s = e.direction === "vertical" ? "w" : "h", c = Jo(e.padding, e.direction), l = c.start, u = this.layoutChildren, d = u.length, f = 0, p = e.gap || 0;
	for (let e = 0; e < d; e++) {
		let t = u[e];
		if (t === void 0 || t.props.raw.show === !1) continue;
		let n = t.node;
		n[r] = l, n[i] = c.oppositeStart, l += o === "w" ? n.w + (n.w === +("text" in n) ? 0 : p) : "text" in n ? n.w > 1 ? n.h + p : 0 : n.h === 0 ? 0 : n.h + p, f = Math.max(f, n[s] + c.oppositeStart + c.oppositeEnd);
	}
	this.node[o] = l - p + c.end, this.node[s] = f;
	let m = {
		start: 0,
		end: 1,
		center: .5
	}[e["align-items"] || "start"];
	if (m !== 0) for (let e = 0; e < d; e++) {
		let t = u[e];
		if (t === void 0) continue;
		let n = t.node;
		n[i] = f * m, n[a] = m;
	}
	e["@updated"] !== void 0 & (this.node.w !== t || this.node.h !== n) && e["@updated"]({
		w: this.node.w,
		h: this.node.h
	}, this);
	let h = Uo.get(this), g = h === void 0 ? void 0 : h.layout;
	g !== void 0 && g.eol !== !0 && g.triggerLayout(g.props);
}, Xo = function(e, t) {
	return typeof e == "string" && e.indexOf("%") === e.length - 1 ? this.element.config.parent && (this.element.config.parent.node[t] || 0) * (parseFloat(e) / 100) || 0 : e;
}, Zo = (e) => {
	if (typeof e != "object" || !e) return e;
	if (e.constructor === Object) {
		if ("value" in e) return e.value;
		if ("transition" in e) return Zo(e.transition);
	}
	return e;
}, Qo = {
	top: "colorTop",
	bottom: "colorBottom",
	left: "colorLeft",
	right: "colorRight"
}, $o = (e, t, n) => {
	let r = e.props.textureOptions || e.element.node && e.element.node.textureOptions || {};
	r[t] = n, e.props.textureOptions = r;
}, es = null, ts = null, ns = {
	set parent(e) {
		this.props.parent = e === "root" ? To.root : e.node;
	},
	set rotation(e) {
		this.props.rotation = Math.PI / 180 * e;
	},
	set rich(e) {
		this.props.richText = e;
	},
	set w(e) {
		let t = Xo.call(this, e, "w");
		this.props.w = t, this.___wrapper === !0 && this.element.component.eol !== !0 && this.element.component[n.holder] !== void 0 && this.element.component[n.holder].set("w", t);
	},
	set h(e) {
		let t = Xo.call(this, e, "h");
		this.props.h = t, this.___wrapper === !0 && this.element.component.eol !== !0 && this.element.component[n.holder] !== void 0 && this.element.component[n.holder].set("h", t);
	},
	set x(e) {
		this.props.x = Xo.call(this, e, "w");
	},
	set y(e) {
		this.props.y = Xo.call(this, e, "h");
	},
	set z(e) {
		this.props.zIndex = e;
	},
	set zIndex(e) {
		this.props.zIndex = e;
	},
	set color(e) {
		typeof e == "number" ? this.props.color = e : typeof e == "string" && e.startsWith("{") === !1 ? this.props.color = g.normalize(e) : (typeof e == "object" || No(e) === !0 && (e = Fo(e))) && (this.props.color = 0, Object.entries(e).forEach((e) => {
			this.props[Qo[e[0]]] = g.normalize(e[1]);
		}));
	},
	set src(e) {
		typeof e == "object" || No(e) === !0 && (e = Fo(e)) ? (this.props.src = e.src, this.props.imageType = e.type, "keepAlive" in e && $o(this, "preventCleanup", e.keepAlive === !0)) : this.props.src = e, this.raw.color === void 0 && (this.props.color = this.props.src ? 0xffffffff : 0), !("w" in this.raw) && !("h" in this.raw) && (this.props.autosize = !0);
	},
	set texture(e) {
		this.props.texture = e, this.raw.color === void 0 && e == null ? this.props.color = 0 : this.raw.color === void 0 && (this.props.color = 0xffffffff);
	},
	set image(e) {
		this.raw.image = e, this.element[n.isSprite] === !0 && this.element.node && this.element._scheduleNativeSpriteSync();
	},
	set map(e) {
		this.raw.map = e, this.element[n.isSprite] === !0 && this.element.node && this.element._scheduleNativeSpriteSync();
	},
	set frame(e) {
		this.raw.frame = e, this.element[n.isSprite] === !0 && this.element.node && this.element._scheduleNativeSpriteSync();
	},
	set fit(e) {
		let t = {};
		e === "cover" || e === "contain" ? $o(this, "resizeMode", { type: e }) : (typeof e == "object" || No(e) === !0 && (e = Fo(e))) && (t.type = e.type || "cover", typeof e.position == "number" && (t.clipY = t.clipX = e.position), typeof e.position == "object" && (t.clipX = "x" in e.position ? e.position.x : null, t.clipY = "y" in e.position ? e.position.y : null), $o(this, "resizeMode", t));
	},
	set rtt(e) {
		this.props.rtt = e, this.raw.color === void 0 && (this.props.color = e === !0 ? 0xffffffff : 0);
	},
	set mount(e) {
		typeof e == "object" || No(e) === !0 && (e = Fo(e)) ? ("x" in e && (this.props.mountX = e.x), "y" in e && (this.props.mountY = e.y)) : (this.props.mountX = e, this.props.mountY = e);
	},
	set pivot(e) {
		typeof e == "object" || No(e) === !0 && (e = Fo(e)) ? ("x" in e && (this.props.pivotX = e.x), "y" in e && (this.props.pivotY = e.y)) : (this.props.pivotX = e, this.props.pivotY = e);
	},
	set scale(e) {
		typeof e == "object" || No(e) === !0 && (e = Fo(e)) ? ("x" in e && (this.props.scaleX = e.x), "y" in e && (this.props.scaleY = e.y)) : (this.props.scaleX = e, this.props.scaleY = e);
	},
	set show(e) {
		e ? this.props.alpha = this.raw.alpha === void 0 ? 1 : this.raw.alpha : this.props.alpha = 0;
	},
	set alpha(e) {
		(this.raw.show === void 0 || this.raw.show == 1) && (this.props.alpha = e);
	},
	set rounded(e) {
		this.props.rounded = e, this.element.node !== void 0 && this.elementShader === !0 && (Array.isArray(e) === !1 && (typeof e == "object" || No(e) === !0 && (e = Fo(e))) ? this.element.node.props.shader.props = e : (Po(e) === !0 && (e = JSON.parse(e)), this.element.node.props.shader.props.radius = e));
	},
	set border(e) {
		if (this.props.border = e, this.element.node !== void 0 && this.elementShader === !0 && (typeof e == "object" || No(e) === !0)) {
			e = zo.parseProps(e);
			let t = this.element.node.props.shader.shaderKey.startsWith("rounded") ? "border-" : "";
			for (let n in e) this.element.node.props.shader.props[t + n] = e[n];
		}
	},
	set shadow(e) {
		if (this.props.shadow = e, this.element.node !== void 0 && this.elementShader === !0 && (typeof e == "object" || No(e) === !0)) {
			e = zo.parseProps(e);
			let t = this.element.node.props.shader.shaderKey.startsWith("rounded") ? "shadow-" : "";
			for (let n in e) this.element.node.props.shader.props[t + n] = e[n];
		}
	},
	set shader(e) {
		let t = e;
		(typeof e == "object" || No(e) === !0 && (e = Fo(e))) && (t = e.type, e = zo.parseProps(e));
		let n = this.element.node === void 0 ? this.props : this.element.node;
		if (typeof e == "string") n.shader = To.createShader(t);
		else if (typeof e == "object") {
			if (n.shader !== void 0 && t === n.shader.shaderKey) {
				n.shader.props = e;
				return;
			}
			n.shader = To.createShader(t, e);
		} else n.shader = To.createShader("DefaultShader");
	},
	set clipping(e) {
		this.props.clipping = e;
	},
	set clipradius(e) {
		this.props.clipRadius = e;
	},
	set overflow(e) {
		this.props.clipping = !e;
	},
	set font(e) {
		this.props.fontFamily = e;
	},
	set size(e) {
		this.props.fontSize = e;
	},
	set maxwidth(e) {
		this.props.maxWidth = e, this.manualTextContain !== !0 && (this.props.contain === "height" ? this.props.contain = "both" : this.props.contain = "width");
	},
	set maxheight(e) {
		this.props.maxHeight = e, this.manualTextContain !== !0 && (this.props.contain === "width" ? this.props.contain = "both" : this.props.contain = "height");
	},
	set maxlines(e) {
		this.props.maxLines = e;
	},
	set textoverflow(e) {
		this.props.overflowSuffix = e === !1 ? " " : e === !0 ? void 0 : e;
	},
	set letterspacing(e) {
		this.props.letterSpacing = e || 1;
	},
	set lineheight(e) {
		this.props.lineHeight = e;
	},
	set contain(e) {
		this.props.contain = e, this.manualTextContain = !0;
	},
	set align(e) {
		this.props.textAlign = e;
	},
	set content(e) {
		this.props.text = "" + e;
	},
	set placement(e) {
		let t, n;
		typeof e == "object" || No(e) === !0 && (e = Fo(e)) ? ("x" in e && (t = e.x), "y" in e && (n = e.y)) : e === "center" || e === "right" ? t = e : n = e, t === "center" ? (this.x = "50%", this.props.mountX = .5) : t === "right" && (this.x = "100%", this.props.mountX = 1), n === "middle" ? (this.y = "50%", this.props.mountY = .5) : n === "bottom" && (this.y = "100%", this.props.mountY = 1);
	},
	set "inspector-data"(e) {
		ts !== !1 && (typeof e == "object" || No(e) === !0 && (e = Fo(e))) && (this.props.data = e);
	},
	set interactive(e) {
		this.props.interactive = e;
	}
}, rs = Object.keys(ns), is = {
	populate(e) {
		e.node = this.config.node, e[n.isSlot] === !0 && (this[n.isSlot] = !0), e[n.isSprite] === !0 && (this[n.isSprite] = !0, this._spriteState = {
			spriteTexture: null,
			currentSrc: null,
			_loadedCb: null,
			_failedCb: null,
			_syncScheduled: !1,
			lastTexture: null,
			lastImage: null,
			lastMap: null,
			lastFrameKey: void 0
		}), this.props.element = this, this.props.parent = e.parent || this.config.parent, delete e.parent, this.props.raw = e, this.props.elementShader = !1;
		let t = Object.keys(e), r = t.length;
		e.shader === void 0 && (e.rounded !== void 0 || e.border !== void 0 || e.shadow !== void 0) && (this.props.elementShader = !0, this.props.props.shader = zo.createElementShader(e));
		for (let n = 0; n < r; n++) {
			let r = t[n], i = e[r];
			i !== void 0 && (this.props[r] = Zo(i));
		}
		this.props.props.color === void 0 && !("__textnode" in e) && (this.props.props.color = 0);
		let i = e.__textnode;
		this.node = i === !0 ? To.createTextNode({
			...es,
			...this.props.props
		}) : To.createNode(this.props.props), this.props.holder === !0 && Vo.set(this.node, this.component), this[n.isSprite] === !0 ? this._syncNativeSprite() : (e["@loaded"] !== void 0 && typeof e["@loaded"] == "function" && this.node.on("loaded", (t, { type: n, dimensions: r }) => {
			e["@loaded"]({
				w: r.w,
				h: r.h,
				type: n
			}, this);
		}), e["@error"] !== void 0 && typeof e["@error"] == "function" && this.node.on("failed", (t, n) => {
			e["@error"](n, this);
		})), e.__layout === !0 && (this.layoutChildren = [], Ho.set(this.node, this), this.triggerLayout = Yo.bind(this)), Ko(this, this.props.props.parent);
		let a = Uo.get(this), o = a === void 0 ? void 0 : a.layout;
		o !== void 0 && o.triggerLayout(o.props);
	},
	setInspectorMetadata(e) {
		this.eol !== !0 && ts === !0 && this.props.props !== void 0 && this.props.props !== null && (this.props.data === void 0 && (this.props.data = {}), this.props.props.data === void 0 && (this.props.props.data = {}), Object.assign(this.props.data, e), Object.assign(this.props.props.data, e), this.node !== void 0 && this.node !== null && (this.node.data = { ...this.props.props.data }));
	},
	_scheduleNativeSpriteSync() {
		if (this[n.isSprite] !== !0 || !this.node || this.eol === !0) return;
		let e = this._spriteState;
		e !== void 0 && e._syncScheduled !== !0 && (e._syncScheduled = !0, queueMicrotask(() => {
			e._syncScheduled = !1, this.eol !== !0 && this.node && this._syncNativeSprite();
		}));
	},
	_syncNativeSprite() {
		if (this[n.isSprite] !== !0 || !this.node) return;
		let e = this._spriteState;
		if (e === void 0) return;
		let t = this.props.raw, r = t.image, i = t.map, a = qo(t.frame);
		if (e.lastTexture != null && r === e.lastImage && i === e.lastMap && a === e.lastFrameKey) return;
		let o = r !== e.lastImage;
		e.lastImage = r, e.lastMap = i, e.lastFrameKey = a;
		let s = Bo(this, To, e);
		if (s === e.lastTexture || (e.lastTexture = s, this.set("texture", s), o !== !0)) return;
		let c = e._loadedCb, l = e._failedCb;
		e._loadedCb = t["@loaded"] && typeof t["@loaded"] == "function" ? (e) => {
			let n = e?.dimensions, r = e?.w ?? e?.width ?? n?.width ?? n?.w, i = e?.h ?? e?.height ?? n?.height ?? n?.h;
			t["@loaded"]({
				w: r,
				h: i
			}, this);
		} : null, e._failedCb = t["@error"] && typeof t["@error"] == "function" ? (e) => t["@error"](e, this) : null, e.spriteTexture && (c && e.spriteTexture.off("loaded", c), l && e.spriteTexture.off("failed", l), e._loadedCb && e.spriteTexture.on("loaded", e._loadedCb), e._failedCb && e.spriteTexture.on("failed", e._failedCb));
	},
	set(e, t) {
		if (this.eol === !0 || t === void 0 || this.props.raw[e] === t) return;
		if (this.props.raw[e] = t, e === "color" && typeof t == "number") {
			this.node.color === t && (this.node.colorTop = t, this.node.colorBottom = t, this.node.colorLeft = t, this.node.colorRight = t), this.node.color = t;
			return;
		}
		this.props.props = {}, this.props[e] = Zo(t);
		let n = Object.keys(this.props.props);
		if (n.length === 1) {
			if (jo(t) === !0 && Mo(t) === !1) return this.animate(n[0], this.props.props[n[0]], t.transition);
			this.node[n[0]] = this.props.props[n[0]];
		} else for (let e = 0; e < n.length; e++) jo(t) === !0 && Mo(t) === !1 ? this.animate(n[e], this.props.props[n[e]], t.transition) : this.node[n[e]] = this.props.props[n[e]];
		e === "parent" && Ko(this, this.props.props.parent);
		let r = Uo.get(this), i = r === void 0 ? void 0 : r.layout;
		i !== void 0 && i.eol !== !0 && i.triggerLayout(i.props);
	},
	animate(e, t, n) {
		this.eol !== !0 && (this.debounceTimeouts[e] !== void 0 && (clearTimeout(this.debounceTimeouts[e]), c.debug(`Cleared debounce timeout for property "${e}"`)), this.debounceTimeouts[e] = setTimeout(() => {
			delete this.debounceTimeouts[e], this._executeAnimation(e, t, n);
		}, 0));
	},
	_executeAnimation(e, t, n) {
		let r = this.scheduledTransitions[e] === void 0 ? void 0 : this.scheduledTransitions[e].f.state;
		if (r !== void 0 && (r === "scheduled" || r === "running") && this.scheduledTransitions[e].f.stop(r !== "running"), this.node[e] === t) return;
		let i = {};
		i[e] = t;
		let a = this.node.animate(i, {
			duration: typeof n == "object" && "duration" in n ? n.duration : 300,
			easing: typeof n == "object" && "easing" in n ? n.easing : "ease",
			delay: typeof n == "object" && "delay" in n ? n.delay : 0
		}), o = this.node[e];
		if (this.scheduledTransitions[e] = {
			v: i[e],
			f: a
		}, ts === !0 && this.setInspectorMetadata({ "blits-isTransitioning": !0 }), n.start !== void 0 && typeof n.start == "function" && a.once("animating", () => {
			this.eol !== !0 && n.start.call(this.component, this, e, o);
		}), Uo.has(this) && a.on("tick", () => {
			if (this.eol === !0 || !this.config) return;
			let e = Uo.get(this), t = e === void 0 ? void 0 : e.layout;
			t !== void 0 && t.eol !== !0 && t.triggerLayout(t.props);
		}), n.progress !== void 0 && typeof n.progress == "function") {
			let t = 0;
			a.on("tick", (r, { progress: i }) => {
				this.eol !== !0 && this.config && (n.progress.call(this.component, this, e, i, t), t = i);
			});
		}
		a.once("stopped", () => {
			this.eol !== !0 && (this.scheduledTransitions[e] === void 0 || this.scheduledTransitions[e].canceled !== !0) && (n.end && typeof n.end == "function" && n.end.call(this.component, this, e, this.node[e]), delete this.scheduledTransitions[e], ts === !0 && this.setInspectorMetadata({ "blits-isTransitioning": Object.keys(this.scheduledTransitions).length > 0 }));
		}), a.start();
	},
	destroy() {
		if (this.eol === !0 || (this.eol = !0, this.node === null)) return;
		if (Ko(this, void 0, !0), Ho.delete(this.node), this.layoutChildren !== void 0 && (this.layoutChildren.length = 0), c.debug("Deleting Node", this.nodeId), this[n.isSprite] === !0 && this._spriteState) {
			let e = this._spriteState;
			e.spriteTexture && (e._loadedCb && e.spriteTexture.off("loaded", e._loadedCb), e._failedCb && e.spriteTexture.off("failed", e._failedCb)), e.subTextures && e.subTextures.clear(), this._spriteState = null;
		}
		let e = Object.keys(this.debounceTimeouts);
		for (let t = 0; t < e.length; t++) clearTimeout(this.debounceTimeouts[e[t]]);
		this.debounceTimeouts = null;
		let t = Object.keys(this.scheduledTransitions);
		for (let e = 0; e < t.length; e++) {
			let n = this.scheduledTransitions[t[e]];
			n !== void 0 && (n.canceled = !0, n.f !== void 0 && n.f.stop());
		}
		this.scheduledTransitions = {}, this.component = null, delete this.component, this.config = null, delete this.config, this.props.raw = {}, this.props.element = null, this.props.props = null, this.props = {}, delete this.props, this.triggerLayout = null, delete this.triggerLayout, this.forComponent = null, delete this.forComponent, this.node.destroy(), this.node = void 0;
	},
	get nodeId() {
		return this.node && this.node.id;
	},
	get ref() {
		return this.props.ref || null;
	},
	get parent() {
		return this.node && this.node.parent;
	},
	get children() {
		let e = this.component[n.getChildren](), t = [], r = e.length;
		for (let i = 0; i < r; i++) {
			let r = e[i];
			r !== void 0 && r.parent === (this[n.isSlot] ? this.node.children[0] : this.node) && t.push(r);
		}
		return t;
	}
}, as = (e, t) => (es === null && (es = {
	fontSize: 32,
	fontFamily: r.get("defaultFont", "sans-serif")
}), ts === null && (ts = r.get("inspector", !1)), Object.assign(Object.create(is), {
	eol: !1,
	props: Object.assign(Object.create(ns), { props: {} }),
	scheduledTransitions: {},
	debounceTimeouts: {},
	config: e,
	component: t
})), J, os;
function ss(e = { children: [] }, t = !1) {
	let n = {
		renderCode: [
			"const elms = []",
			`const validAttributes = ${JSON.stringify(rs)}`,
			"const elementConfigs = []",
			"const forloops = []",
			"const props = []",
			"const created = []",
			"const effects = {}",
			"const skips = []",
			"let componentType",
			"let rootComponent = component",
			"let propData",
			"let slotComponent",
			"let inSlot = false",
			"let slotChildCounter = 0",
			"let cmps = []"
		],
		effectsCode: [],
		cleanupCode: [
			"rootComponent = null",
			"propData = null",
			"slotComponent = null",
			"parent = null"
		],
		context: {
			props: [],
			components: this.components
		}
	};
	J = -1, os = t, os === !0 && n.renderCode.push("\n      function propInComponent(prop, kind=\"dynamic\") {\n        const property = prop.includes('.') ? prop.split('.')[0] : prop\n        if (kind === 'reactive' || prop.includes('.') === false) {\n          if (property in component === false) {\n            Log.warn('Property ' +  property + ' was accessed during render but is not defined on instance')\n          }\n        } else {\n          const nestedKeys = prop.split('.')\n          let base = component\n          for(let i =0; i<nestedKeys.length;i++){\n            if (base[nestedKeys[i]] === undefined) {\n              Log.warn('Property ' +  nestedKeys.slice(0,i+1).join('.') + ' was accessed during render but is not defined on instance')\n            }\n            base = base[nestedKeys[i]]\n          }\n        }\n      }\n    "), ps.call(n, e), n.renderCode.push(`
    return { elms, cleanup: () => {
      ${n.cleanupCode.join("\n")}
      component = null
      cmps.length = 0
      elms.length = 0
      components.length = 0
      elementConfigs.length = 0
      forloops.length = 0
      props.length = 0
      skips.length = 0
    }, skips}
  `);
	let r = n.renderCode.join("\n");
	return {
		render: Function("parent", "component", "context", "components", "effect", "getRaw", "Log", r),
		effects: n.effectsCode.map((e) => Function("component", "elms", "context", "components", "rootComponent", "skips", "effect", e)),
		context: n.context,
		usesHoverState: r.includes(".$isHovered")
	};
}
var cs = function(e, t = !1) {
	if (t) {
		let t = e.replace(/'[^']*'|"[^"]*"/g, ""), n = /^\s*\$\$?\w+/.test(t), r = /\+/.test(t);
		if (!n && !r) return !1;
		e = t;
	}
	let n = e.match(/\$\$?\w+(\.\w+)?/g);
	if (n !== null) {
		let e = /\$shader/;
		return n.filter((t) => !e.test(t));
	}
	return !1;
}, ls = function(e, t, n = !1, r = "dynamic") {
	let i = cs(e, n);
	if (i !== !1) for (let e = 0; e < i.length; e++) {
		let n = i[e];
		r === "reactive" && n.includes(".") && (n = n.split(".")[0]), t.push(`propInComponent('${n.replace("$", "")}', '${r}')`);
	}
}, us = function(e, t = !1, n = {
	key: !1,
	component: "component.",
	forceEffect: !1,
	forloop: !1
}) {
	let r = n.forceEffect ? this.effectsCode : this.renderCode;
	t && r.push(`parent = ${t}`), "key" in e && (n.key = ms(e.key, n.component));
	let i = n.key ? `elms[${J}][${n.key}]` : `elms[${J}]`;
	n.key && r.push(`
      if(elms[${J}] === undefined) {
        elms[${J}] = {}
      }
    `), r.push(`elementConfigs[${J}] = {}`), J === 0 && r.push(`elementConfigs[${J}]['___wrapper'] = true `), n.forloop && r.push(`if(${i} === undefined) {`), r.push(`
    ${i} = this.element({parent: parent || 'root'}, inSlot === true ? slotComponent : component)
  `), n.forloop && r.push("}");
	let a = e.children;
	if (delete e.children, e[Symbol.for("componentType")] === "Slot" && r.push(`elementConfigs[${J}][Symbol.for('isSlot')] = true`), e[Symbol.for("componentType")] === "Sprite" && r.push(`elementConfigs[${J}][Symbol.for('isSprite')] = true`), n.holder && (r.push(`elementConfigs[${J}]['holder'] = true`), r.push(`elementConfigs[${J}]['interactive'] = cmps[${J}].needsInteractive`)), Object.keys(e).forEach((t) => {
		if (t === "slot" && r.push(`
        elementConfigs[${J}]['parent'] = slotComponent[Symbol.for('slots')] !== undefined && Array.isArray(slotComponent[Symbol.for('slots')]) === true && slotComponent[Symbol.for('slots')].filter(slot => slot.ref === '${e.slot}').shift() || parent
      `), t === "key" || n.holder === !0 && (t === "ref" || t === ":ref") || t === "inspector-data" && !os) return;
		let a = e[t];
		vs(t) ? (n.holder ? this.effectsCode.push(`
        if(typeof skips === 'undefined' || (typeof skips[${J}] === 'undefined' ||
          skips[${J}].indexOf('${t.substring(1)}') === -1))
          ${i}.set('${t.substring(1)}', ${ms(e[t], n.component)})
        `) : this.effectsCode.push(`
            ${i}.set('${t.substring(1)}', ${ms(e[t], n.component)})
          `), os === !0 && n.component !== "scope." && a.includes("$") && ls(a, r, t === ":content", "reactive"), r.push(`elementConfigs[${J}]['${t.substring(1)}'] = ${ms(a, n.component)}`)) : (os === !0 && n.component !== "scope." && a.includes("$") && ls(a, r, t === "content"), r.push(`elementConfigs[${J}]['${t}'] = ${hs(a, t, n.component)}`));
	}), e[Symbol.for("tagContent")] !== void 0) {
		let t = e[Symbol.for("tagContent")];
		if (/\{\{\s*.+?\s*\}\}/.test(t) === !1) r.push(`elementConfigs[${J}]['content'] = '${t}'`);
		else {
			let e = _s(t, n.component);
			r.push(`elementConfigs[${J}]['content'] = ${e}`), /\{\{\s*(?=[^}]*\$).+?\s*\}\}/.test(t) === !0 && this.effectsCode.push(`
          ${i}.set('content', ${e})
        `);
		}
	}
	n.holder === !0 && r.push(`
    skips[${J}] = []
    if(typeof cmps[${J}] !== 'undefined' && cmps[${J}][Symbol.for('config')].props !== undefined) {
      // attributes that are a prop should be removed from element config (even if it's a know element prop)
      let props = cmps[${J}][Symbol.for('config')].props
      if(Array.isArray(props) === false) props = Object.keys(cmps[${J}][Symbol.for('config')].props)
      for(let k = 0; k < props.length; k++) {
        const key = props[k]
        if(validAttributes.indexOf(key) !== -1) continue
        delete elementConfigs[${J}][key]
        skips[${J}].push(key)
      }
    }
    `), n.forloop && r.push(`if(${i}.nodeId === undefined) {`), r.push(`${i}.populate(elementConfigs[${J}])`), r.push("\n    if(inSlot === true) {\n      slotChildCounter -= 1\n    }\n  "), n.forloop && r.push("}"), a && ps.call(this, { children: a }, `${i}`, n);
}, ds = function(e, t = !1, n = {
	key: !1,
	component: "component.",
	forceEffect: !1,
	holder: !1,
	forloop: !1
}) {
	let r = n.forceEffect ? this.effectsCode : this.renderCode;
	if ("is" in e || ":is" in e) {
		let t = ":is" in e ? ms(e[":is"], n.component) : hs(e.is, "is", n.component);
		r.push(`
      componentType = ${t} || '${e[Symbol.for("componentType")]}'
      cmps[${J}] = typeof componentType === 'function'
        ? componentType
        : (context.components && context.components[componentType]) || components[componentType]
      if (!cmps[${J}]) {
        throw new Error('Component "${e[Symbol.for("componentType")]}" not found')
      }
    `);
	} else r.push(`
    cmps[${J}] =
      (context.components && context.components['${e[Symbol.for("componentType")]}']) || components['${e[Symbol.for("componentType")]}']
  `);
	r.push(`if (cmps[${J}].prepare !== undefined) cmps[${J}].prepare()`), this.cleanupCode.push(`
    cmps[${J}] = null
  `), "key" in e && (n.key = ms(e.key, n.component));
	let i = e.children;
	delete e.children;
	let a = J;
	us.call(this, e, t, {
		...n,
		holder: !0
	}), t = n.key ? `elms[${a}][${n.key}]` : `elms[${a}]`, J++;
	let o = n.key ? `elms[${J}][${n.key}]` : `elms[${J}]`;
	if (n.key && r.push(`
      if(elms[${J}] === undefined) {
        elms[${J}] = {}
      }
    `), t && r.push(`parent = ${t};`), r.push(`props[${J}] = {}`), this.cleanupCode.push(`props[${J}] = null`), n.forloop && r.push(`if(${o} === undefined) {`), Object.keys(e).forEach((t) => {
		vs(t) ? (this.effectsCode.push(`
        ${o}[Symbol.for('props')]['${t.substring(1)}'] = ${ms(e[t], n.component)}`), r.push(`
        propData = ${ms(e[t], n.component)}
        if (Array.isArray(propData) === true) {
          propData = getRaw(propData).slice(0)
        }
        props[${J}]['${t.substring(1)}'] = propData`)) : r.push(`props[${J}]['${t}'] = ${hs(e[t], t, n.component)}`);
	}), r.push(`
    componentType = props[${J}]['is'] || '${e[Symbol.for("componentType")]}'

    components[${J}]
    if(typeof componentType === 'string') {
      components[${J}] = context.components && context.components[componentType] || components[componentType]
      if(!components[${J}]) {
        throw new Error('Component "${e[Symbol.for("componentType")]}" not found')
      }
    } else if(typeof componentType === 'function' && componentType[Symbol.for('isComponent')] === true) {
      components[${J}] = componentType
    }

    ${o} = components[${J}].call(null, {props: props[${J}]}, ${t}, component)

    if (${o}[Symbol.for('slots')][0]) {
      parent = ${o}[Symbol.for('slots')][0]
      slotComponent = ${o}
      inSlot = true
    } else {
      parent = ${o}[Symbol.for('children')][0]
    }
  `), os === !0) {
		let t = e[Symbol.for("componentType")], i = n.key ? `elms[${a}][${n.key}]` : `elms[${a}]`, o = `typeof componentType === 'string'
      ? componentType
      : (componentType?.[Symbol.for('componentType')] || '${t}')`;
		r.push(`
      if (${i} !== undefined && typeof ${i}.setInspectorMetadata === 'function') {
        ${i}.setInspectorMetadata({ 'blits-componentType': ${o} })
      }
    `);
	}
	this.cleanupCode.push(`components[${J}] = null`), n.forloop && r.push("}"), i && (n.forloop || r.push(`
        if(inSlot === true) {
          slotChildCounter = ${i.length}  + 1
        }
      `), J++, us.call(this, { children: i }, !1, { ...n })), n.forloop || r.push("\n      if (inSlot === true && slotChildCounter === 0) {\n        inSlot = false\n      }\n    ");
}, fs = function(e, t) {
	let n = e[":for"];
	delete e[":for"];
	let r = e.range || e[":range"] || "{}";
	delete e.range, delete e[":range"];
	let i = e.key, a = J, o = ms(i, "scope."), s = !(e.$shallow && e.$shallow.toLowerCase() === "false");
	delete e.$shallow, delete e.key;
	let c = /(.+)\s+in\s+(.+)/gi.exec(n), [l, u] = c[1].replace("(", "").replace(")", "").split(/\s*,\s*/), d = RegExp(`(scope\\.(?!${l}\\.|${u}|key)([\\w$]+))`, "gi"), f = {
		renderCode: [],
		effectsCode: [],
		cleanupCode: [],
		context: {
			props: [],
			components: this.components
		}
	};
	if (t && f.renderCode.push(`parent = ${t}`), u !== void 0) {
		let e = RegExp(`\\$${u}(?!['\\w])`).exec(i);
		Array.isArray(e) && f.renderCode.push(`console.warn(" Using '${u}' in the key, like key=${i},  is not recommended")`);
	}
	let p = "ref" in e;
	f.renderCode.push(`
    created[${a}] = []
    effects[${a}] = []

    let from${a}
    let to${a}

    forloops[${a}] = (collection = [], elms, created) => {
      ${p ? "rootComponent && rootComponent[Symbol.for('invalidateSelectCache')]()" : ""}
      const rawCollection = getRaw(collection)
      const keys = new Set()
      let l = rawCollection.length

      const range = ${ms(r, "component?.")} || {}
      from${a} = range['from'] || 0
      to${a} = 'to' in range ? range['to'] : rawCollection.length

      while(l--) {
        const ${l} = rawCollection[l]
  `), f.cleanupCode.push(`
    created[${a}].length = 0
  `), u !== void 0 && f.renderCode.push(`
        const ${u} = l
    `), f.renderCode.push(`
        if(l < to${a} && l >= from${a}) {
          keys.add('' +  ${ms(i, "") || "l"})
        }
      }

  `);
	let m = f.renderCode.length;
	f.renderCode.push(`
      created.length = 0
      const length = rawCollection.length

      component !== null && component[Symbol.for('removeEffects')](effects[${a}])

      const effectsToRemove = new Set(effects[${a}])
      if (effectsToRemove.size > 0) {
        const componentEffects = component?.[Symbol.for('effects')] || []
        let writeIndex = 0
        for (let readIndex = 0; readIndex < componentEffects.length; readIndex++) {
          if (!effectsToRemove.has(componentEffects[readIndex])) {
            componentEffects[writeIndex++] = componentEffects[readIndex]
          }
        }
        componentEffects.length = writeIndex
      }

      effects[${a}].length = 0
      for(let __index = 0; __index < length; __index++) {
        if(__index < from${a} || __index >= to${a}) continue
        let scope = Object.create(component)
        parent = ${t}
        scope['${l}'] = rawCollection[__index]
  `), u !== "" && f.renderCode.push(`
        scope['${u}'] = __index
    `), f.renderCode.push(`
        scope['key'] = '' + ${o || "__index"}
  `), "ref" in e && e.ref.indexOf("$") === -1 && (f.renderCode.push(`
        scope['__ref'] = '${e.ref}' + __index
    `), e.ref = "$__ref"), f.renderCode.push("\n        created.push(scope.key)\n  "), e[Symbol.for("componentType")] === "Element" || e[Symbol.for("componentType")] === "Slot" || e[Symbol.for("componentType")] === "Text" || e[Symbol.for("componentType")] === "Sprite" || e[Symbol.for("componentType")] === "Layout" ? (e[Symbol.for("componentType")] === "Text" && (e.__textnode = "true"), e[Symbol.for("componentType")] === "Layout" && (e.__layout = "true"), us.call(f, e, t, {
		key: "scope.key",
		component: "scope.",
		forceEffect: !1,
		forloop: !0
	})) : ds.call(f, e, !1, {
		key: "scope.key",
		component: "scope.",
		forceEffect: !1,
		forloop: !0
	});
	let h = f.effectsCode.filter((e) => [...e.matchAll(d)].length === 0), g = f.effectsCode.filter((e) => [...e.matchAll(d)].length !== 0);
	s === !1 && f.renderCode.push("\n      scope = Object.assign(collection[__index], scope)\n  "), h.forEach((e, t) => {
		let n = e.indexOf(`scope.${t}`) > -1 ? `'${ms(c[2], "")}'` : null;
		e.indexOf("Symbol.for('props')") === -1 ? f.renderCode.push(`
        let eff${t} = () => {
          ${e}
        }
        effect(eff${t}, ${n})
        effects[${a}].push(eff${t})
        component[Symbol.for('effects')].push(eff${t})
      `) : f.renderCode.push(`
        ${e}
      `);
	}), f.renderCode.push("\n    }\n    return effects\n  }");
	let _ = [];
	_.push("\n      let i = created.length\n\n      while (i--) {\n        if (keys.has(created[i]) === false) {\n          const key = created[i]\n  ");
	let v = J;
	for (let e = a; e <= v; e++) e == a ? _.push(`
        elms[${e}][key] && elms[${e}][key].destroy()
        elms[${e}][key] = null
        delete elms[${e}][key]
    `) : _.push(`
        if (elms[${e}][key] && elms[${e}][key].$componentId !== undefined) {
          elms[${e}][key] && elms[${e}][key].destroy()
        }
        elms[${e}][key] = null
        delete elms[${e}][key]
      `);
	_.push("\n      }\n    }\n  "), f.renderCode.splice(m, 0, ..._);
	let y = `${ms(c[2], "")}`;
	y && y.includes(".") && (y = y.match(/[^.]+$/)[0]);
	let b = [...r.matchAll(/\$([^,} ]+)/g)].map((e) => `'${e[1]}'`);
	f.renderCode.push(`
    let eff${a} = () => {
      forloops[${a}](${hs(c[2], ":for")}, elms, created[${a}])
    }

    component[Symbol.for('effects')].push(eff${a})

    effect(eff${a}, ['${y}', ${b.join(",")}])
  `), f.cleanupCode.push(`
    eff${a} = null
    // call loop with empty array
    forloops[${a}]([], elms, created[${a}])
    forloops[${a}] = null
  `), g.forEach((e, t) => {
		let n = [...e.matchAll(d)], r = n.length, i = [];
		for (; r--;) {
			let t = n[r], a = `component.${t[2]}`;
			i.indexOf(a) === -1 && i.push(a), t[2] !== l && (e = e.substring(0, t.index) + a + e.substring(t.index + t[1].length));
		}
		f.renderCode.push(`
      let eff${a}_${t} = () => {
        void ${i.join(", ")}
        for(let __index = 0; __index < ${ms(c[2])}.length; __index++) {
          if(__index < from${a} || __index >= to${a}) continue
          const scope = {}
          scope['${u}'] = __index
          scope['${l}'] = ${ms(c[2])}[__index]
          scope['key'] = ${o || "__index"}
    `), f.cleanupCode.push(`eff${a}_${t} = null`), f.renderCode.push(`
          ${e}
        }
      }
      component[Symbol.for('effects')].push(eff${a}_${t})
      effect(eff${a}_${t})
    `);
	}), this.renderCode.push(f.renderCode.join("\n")), this.cleanupCode.push(f.cleanupCode.join("\n"));
}, ps = function(e, t = !1, n = {}) {
	e.children && e.children.forEach((e) => {
		J++, Object.keys(e).indexOf(":for") > -1 ? fs.call(this, e, t) : e[Symbol.for("componentType")] === "Element" || e[Symbol.for("componentType")] === "Slot" || e[Symbol.for("componentType")] === "Text" || e[Symbol.for("componentType")] === "Layout" || e[Symbol.for("componentType")] === "Sprite" ? (e[Symbol.for("componentType")] === "Text" && (e.__textnode = "true"), e[Symbol.for("componentType")] === "Layout" && (e.__layout = "true"), us.call(this, e, t, n)) : ds.call(this, e, t, n);
	});
}, ms = (e, t = "component.") => {
	if (e === void 0) return e;
	let n = /('.*?')+/gi, r = /\$(\$(?=\$)|\$?)/g, i = e.matchAll(n), a = [], o = 0;
	for (let t of i) a.push(t[0]), e = e.replace(t[0], `[@@REPLACEMENT${o}@@]`), o++;
	return e = e.replace(r, (e, n) => {
		if (n === "") return t;
		if (n === "$") return t + "$";
	}), a.forEach((t, n) => {
		e = e.replace(`[@@REPLACEMENT${n}@@]`, t);
	}), e;
}, hs = (e = "", t = !1, n = "component.") => {
	let r = /\$\w+/gi, i;
	if (t === "content") i = e.startsWith("$") ? `${n}${e.replace("$", "")}` : `'${ys(e.replace(/\\\\/g, "__DOUBLE_BACKSLASH__").replace(/(^|[^\\])'/g, "$1\\'").replace(/__DOUBLE_BACKSLASH__/g, "\\\\"), n)}'`;
	else if (t !== "color" && /[^0-9%\s.eE]/.test(e) === !1 && !isNaN(parseFloat(e))) {
		if (i = parseFloat(e), e.endsWith("%")) {
			let e = {
				w: "w",
				width: "w",
				x: "w",
				h: "h",
				height: "h",
				y: "h"
			}[t];
			e && (i = `parent.node.${e} * (${i} / 100)`);
		}
	} else if (e.toLowerCase() === "true") i = !0;
	else if (e.toLowerCase() === "false") i = !1;
	else if (t.startsWith("@") && e) {
		let t = e.trim();
		if (/^\$?\w+$/.test(t)) {
			let e = n.slice(0, -1);
			i = `${e}['${t.replace("$", "")}'] && ${e}['${t.replace("$", "")}'].bind(${e})`;
		} else i = ms(t, n);
	} else if (e.startsWith("$")) i = `${n}${e.replace("$", "")}`;
	else if (r.exec(e)) {
		let t = e.match(/\w+\s*:\s*(?:[^\s,}]+|".*?"|'.*?')/g);
		if (i = {}, t) for (let e = 0; e < t.length; e++) {
			let r = t[e].split(/\s*:\s*/);
			r && bs(r[0], r[1], n, i);
		}
		return xs(i);
	} else i = `"${e}"`;
	return i;
};
function gs(e) {
	return e.replace(/(\\*)'/g, (e, t) => t.length % 2 == 1 ? e : t + "\\'");
}
var _s = (e = "", t = "component.") => {
	let n = gs(e), r = [...n.matchAll(/\{\{\s*.+?\s*\}\}/g)];
	if (r.length > 0) {
		let i = n.startsWith("{{"), a = n.endsWith("}}");
		for (let i of r) {
			let { 0: r, index: a } = i, o = a === 0, s = e[a + r.length] === void 0, c = r, l = /\$(\$(?=\$)|\$?)/g;
			[...c.matchAll(l)].length > 0 && (c = c.replace(l, (e, n) => {
				if (n === "") return t;
				if (n === "$") return t + "$";
			})), c = c.replace("{{", "(").replace("}}", ")"), o === !1 && (c = `"+${c}`), s === !1 && (c = `${c}+"`), n = n.replace(r, c);
		}
		i === !1 && (n = "\"" + n), a === !1 && (n += "\"");
	}
	return n;
}, vs = (e) => e.startsWith(":"), ys = (e, t) => {
	let n = [...e.matchAll(/\{\{\s*(\$\S+)\s*\}\}/g)];
	if (n.length) for (let [r, i] of n) e = e.replace(r, `${i.replace("$", `'+${t}`)}+'`);
	return e;
}, bs = (e, t, n, r) => {
	r[e] = t.startsWith("$") ? `${n}${t.replace("$", "")}` : t;
}, xs = (e) => {
	let t = [];
	return Object.keys(e).forEach((n) => {
		t.push(`${n}: ${e[n]}`);
	}), ` { ${t.join(", ")} }`;
}, Ss = {}, Cs = 0, ws = (e) => `BlitsComponent::${e}_${Ss[e] = (Ss[e] || 0) + 1}`, Ts = () => ++Cs, Es = {}, Ds = (e, t, n, r = []) => {
	Es[t] && Es[t][e] && Es[t][e].apply(n, r);
}, Os = (e, t, r) => {
	let i = n[e];
	Es[t] && Es[t][i] && Es[t][i].apply(r);
}, ks = (e = {}, t) => {
	Es[t] = {}, [...Object.keys(e), ...Object.getOwnPropertySymbols(e)].forEach((n) => {
		typeof e[n] == "function" && (Es[t][n] = e[n]);
	});
}, As = null, js = null, Ms = 0, Ns = 0, Ps = () => {
	Ns++;
}, Fs = () => {
	Ns > 0 && Ns--;
}, Is = /* @__PURE__ */ new WeakMap(), Ls = /* @__PURE__ */ new WeakMap(), Rs = /* @__PURE__ */ new WeakMap(), zs = /* @__PURE__ */ new Map(), Bs = null, Vs = (e) => {
	for (let t of e.keys()) {
		let n = e.get(t);
		e.delete(t), Ls.has(t) === !0 && t(n);
	}
}, Hs = function(e) {
	if (Bs !== null) return e.call(this);
	let t = zs.size === 0 ? zs : /* @__PURE__ */ new Map();
	Bs = t;
	let n, r, i = !1;
	try {
		n = e.call(this);
	} catch (e) {
		r = e, i = !0;
	} finally {
		Bs = null;
	}
	try {
		Vs(t);
	} catch (e) {
		if (i === !1) throw e;
	} finally {
		t.clear();
	}
	if (i === !0) throw r;
	return n;
}, Us = (e, t) => {
	if (e.computed === !0) return e;
	let n = Rs.get(e);
	return n === void 0 && (n = (n) => Ys(e, t, n), Rs.set(e, n)), n;
}, Ws = (e, t, r) => {
	let i, a = "dirty", o = !1, s = (e) => {
		a !== "disposed" && (a !== "dirty" || o !== !0 && e === !0) && (a = "dirty", o = e, Js(t, r, e));
	};
	return s.computed = !0, s.dispose = () => {
		i = void 0, a = "disposed";
	}, t[n.effects] !== void 0 && t[n.effects].push(s), () => {
		if (a === "disposed") return;
		if (As !== null && qs(t, r, !0), a === "clean") return i;
		let n = As, o = js, c = Ns, l = Ms;
		Ms = 0;
		try {
			return Gs(s), As = s, js = null, Ns = 0, i = e.call(t), a = "clean", i;
		} catch (e) {
			throw a = "failed", e;
		} finally {
			let e = Ls.get(s);
			e !== void 0 && (e.length = Ms), Ms = l, As = n, js = o, Ns = c;
		}
	};
}, Gs = (e, t) => {
	let n = Ls.get(e);
	if (n !== void 0) {
		for (let t = 0; t < n.length; t++) {
			let r = n[t];
			r.delete(e), e.computed === !0 && r.computedCount--;
		}
		t === !0 && (n.length = 0);
	}
}, Ks = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t], r = Rs.get(n);
		r !== void 0 && (Gs(r, !0), Ls.delete(r), Rs.delete(n)), Gs(n, !0), Ls.delete(n), n.computed === !0 && n.dispose();
	}
}, qs = (e, t, n) => {
	if (As !== null) {
		if (Ns > 0) return;
		if (Array.isArray(js) === !0) {
			if (js.includes(t) === !1) return;
		} else if (js !== null && t !== js) return;
		let r = n === !0 ? Us(As, js) : As, i = Is.get(e);
		i === void 0 && (i = /* @__PURE__ */ new Map(), Is.set(e, i));
		let a = i.get(t);
		if (a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a)), a.has(r) === !1) {
			let e = Ls.get(r);
			e === void 0 && (e = [], Ls.set(r, e)), a.add(r), r.computed === !0 ? (e[Ms++] = a, a.computedCount = a.computedCount === void 0 ? 1 : a.computedCount + 1) : e.push(a);
		}
	}
}, Js = (e, t, n = !1) => {
	if (Ns > 0) return;
	let r = Is.get(e);
	if (r === void 0) return;
	let i = r.get(t);
	if (i !== void 0 && Bs === null && (i.computedCount === void 0 || i.computedCount === 0)) for (let e of i) e.computed !== !0 && e(n);
	else if (i !== void 0) {
		let e = Bs, t = e;
		t === null && (t = zs.size === 0 ? zs : /* @__PURE__ */ new Map()), Bs = t;
		try {
			for (let e of i) if (e.computed === !0) e(n);
			else {
				let r = Rs.get(e), i = r === void 0 ? e : r;
				(n === !0 || t.has(i) === !1) && t.set(i, n);
			}
			e === null && (Bs = null, Vs(t));
		} finally {
			Bs = e, e === null && t.clear();
		}
	}
}, Ys = (e, t = null, n) => {
	let r = As, i = js;
	As = e, js = t;
	try {
		e(n);
	} finally {
		As = r, js = i;
	}
}, Xs = (e, t) => {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	let n = e.length;
	for (; n--;) {
		let r = e[n], i = t[n];
		if (Array.isArray(r) && Array.isArray(i)) {
			if (Xs(r, i) === !1) return !1;
		} else if (typeof r == "object" && r && typeof i == "object" && i) {
			if (Xs(Object.entries(r), Object.entries(i)) === !1) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}, Zs = [
	"push",
	"pop",
	"shift",
	"unshift",
	"splice",
	"sort"
], Qs = /* @__PURE__ */ new WeakMap(), $s = (e) => {
	let t = e && e[n.raw];
	return t ? $s(t) : e;
}, ec = (e, t = null, r) => {
	if (typeof e == "object" && Array.isArray(e) === !1 && Object.getPrototypeOf(e) !== Object.prototype) return e;
	let i = Qs.get(e);
	if (i !== void 0) return i;
	let a = new Proxy(e, {
		get(i, a, o) {
			return a === n.isProxy ? !0 : a === n.raw ? e : Array.isArray(i) === !0 ? typeof i[a] == "object" && i[a] !== null ? (Array.isArray(i[a]) === !0 && qs(i, a), ec($s(i[a]), i, a)) : Zs.indexOf(a) === -1 ? a === "length" ? (t === null && qs(i, "length"), e.length) : Reflect.get(i, a, o) : function(...e) {
				let n = i.length;
				Ps();
				let o;
				try {
					o = i[a].apply(this, e);
				} finally {
					Fs();
				}
				return t === null && i.length !== n && Js(i, "length"), Js(t, r), o;
			} : typeof i[a] == "object" && i[a] !== null ? (qs(i, a), ec($s(i[a]), i, a)) : (qs(i, a), Reflect.get(i, a, o));
		},
		set(e, n, i, a) {
			let o = $s(e[n]), s = $s(i), c = !0, l = !1;
			return Array.isArray(s) === !0 && Array.isArray(o) === !0 ? l = Xs(o, s) : o === s && (l = !0), l === !1 && (typeof i == "object" && (Array.isArray(i) === !0 ? i = $s(i).slice(0) : i !== null && e[n] !== null && e[n] !== void 0 && Array.isArray(e) === !1 && Object.getPrototypeOf(i) === Object.prototype && (i = Object.assign(a[n], i), l = !0)), c = Reflect.set(e, n, i, a)), c === !0 && l === !1 && (Array.isArray(e) === !0 && n in e && Js(t, r, !0), Js(e, n, !0)), c;
		}
	});
	return Qs.set(e, a), a;
}, tc = (e) => (Object.keys(e).forEach((t) => {
	let n = e[t];
	if (e[t] !== null && typeof e[t] == "object") {
		if (Object.getPrototypeOf(e[t]) === Object.prototype) tc(e[t]);
		else if (Array.isArray(e[t]) === !0) for (let n = 0; n < Zs.length; n++) e[t][Zs[n]] = function(r) {
			Array.prototype[Zs[n]].call(this, r), Js(e, t);
		};
	}
	Object.defineProperty(e, t, {
		enumerable: !0,
		configurable: !0,
		get() {
			return qs(e, t), n;
		},
		set(r) {
			n !== r && (typeof r == "object" && r && Object.getPrototypeOf(r) === Object.prototype && tc(r), n = r, Js(e, t));
		}
	});
}), e), nc = typeof Proxy < "u", rc = (e, t = "Proxy") => (nc === !1 && (t = "defineProperty"), t === "defineProperty" ? tc(e) : ec(e)), ic = null, ac = [
	"init",
	"ready",
	"focus",
	"unfocus",
	"hover",
	"unhover",
	"destroy",
	"attach",
	"detach",
	"enter",
	"exit"
], oc = {
	previous: null,
	current: null,
	get state() {
		return this.current;
	},
	set state(e) {
		if (ac.indexOf(e) > -1 && e !== this.current || e === "refocus") {
			if (c.debug(`Setting lifecycle state from ${this.current} to ${e} for ${this.component.$componentId}`), this.previous = this.current, this.current = e, e === "refocus") return;
			Os(e, this.component[n.identifier], this.component), Ds(e, this.component[n.identifier], this.component), (e === "focus" || e === "unfocus") && ic === null && (ic = r.get("inspector", !1)), e === "hover" && (this.component[n.state].$isHovered = !0), e === "unhover" && (this.component[n.state].$isHovered = !1), e === "focus" && (this.component[n.state].$hasFocus = !0, ic === !0 && this.component[n.holder] && typeof this.component[n.holder].setInspectorMetadata == "function" && this.component[n.holder].setInspectorMetadata({ "blits-hasFocus": !0 })), e === "unfocus" && (this.component[n.state].$hasFocus = !1, ic === !0 && this.component[n.holder] && typeof this.component[n.holder].setInspectorMetadata == "function" && this.component[n.holder].setInspectorMetadata({ "blits-hasFocus": !1 }));
		}
	}
}, sc = {
	w: (e) => ({ appWidth: e }),
	h: (e) => ({ appHeight: e }),
	screenResolution: (e) => ({ deviceLogicalPixelRatio: typeof e == "string" ? pn[e] ?? 1 : e }),
	renderQuality: (e) => ({ devicePhysicalPixelRatio: mn[e] ?? e ?? 1 }),
	canvasColor: (e) => ({ clearColor: Number(g.normalize(e ?? "", "0x00000000")) }),
	fpsInterval: (e) => ({ fpsUpdateInterval: e }),
	pixelRatio: (e) => ({ deviceLogicalPixelRatio: e }),
	viewportMargin: (e) => ({ boundsMargin: e }),
	maxFPS: (e) => ({ targetFPS: e })
}, cc = {
	Element: as,
	Launch: Ao,
	updateSetting: (e, t) => {
		let n = To;
		n && typeof n.setOptions == "function" && n.setOptions(sc[e](t));
	}
};
globalThis.performance;
// node_modules/@lightningjs/blits/src/launch.js
var lc = {}, uc = {}, dc = (e, t, n) => {
	let i = !1;
	n !== void 0 && "platform" in n && (typeof n.platform == "function" ? n.platform = wo(n.platform) : ("rendererPlatform" in n || (n.rendererPlatform = n.platform), delete n.platform, i = !0)), r.set(n), l(), i === !0 && c.warn("Passing a renderer platform via settings.platform is deprecated. Use settings.rendererPlatform instead."), c.info("Blits version:", "2.17.1"), c.info("Renderer version:", "3.14.0"), uc.element = cc.Element, lc = cc.Launch(t, n);
	let a = e();
	a.quit = () => {
		c.info("Closing App"), a.destroy(), a = null, lc = null;
	};
}, fc = {
	before: {
		prop: "alpha",
		value: 0
	},
	in: {
		prop: "alpha",
		value: 1,
		duration: 200
	},
	out: {
		prop: "alpha",
		value: 0,
		duration: 100
	}
}, pc = (e, t = "") => {
	e ||= "/";
	let [n, ...r] = e.split("|");
	if (t !== "") {
		let n = r.find((e) => e.startsWith(t + "="));
		e = n === void 0 ? "/" : n.slice(t.length + 1);
	} else e = n;
	let [i = "", a = ""] = e.replace(/^#/, "").split("?");
	return {
		path: i,
		queryParams: new URLSearchParams(a),
		hash: e
	};
}, mc = (e, t = "") => {
	let n = (e || "").replace(/^#/, ""), r = (location.hash || "").replace(/^#/, ""), i = r ? r.split("|").filter(Boolean) : [], a = "/", o = {};
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (e === 0) {
			a = t;
			continue;
		}
		let n = t.indexOf("=");
		if (n > 0) {
			let e = t.slice(0, n), r = t.slice(n + 1);
			r && (o[e] = r);
		} else t && (a = t);
	}
	t === "" ? a = n || "/" : n ? o[t] = n : delete o[t];
	let s = a || "/";
	for (let [e, t] of Object.entries(o)) s += `|${e}=${t}`;
	location.hash = s;
}, hc = (e) => e.replace(/^\/+|\/+$/g, "").toLowerCase(), gc = (e) => typeof e == "object" && !!e, _c = (e) => typeof e == "string", vc = (e) => {
	if (!e) return {};
	let t = {}, n = [...e.entries()];
	for (let e = 0; e < n.length; e++) t[n[e][0]] = n[e][1];
	return t;
}, yc = {
	inHistory: !0,
	keepAlive: !1,
	passFocus: !0,
	reuseComponent: !1
}, bc = (e, t, n, r) => {
	let i = {
		...yc,
		...e.options
	};
	if (gc(n)) {
		let e = Object.keys(n);
		for (let t = 0; t < e.length; t++) {
			let r = e[t];
			r !== "keepAlive" && (i[r] = n[r]);
		}
	}
	return {
		hash: t.hash,
		path: e.path,
		component: e.component,
		transition: "transition" in e ? e.transition : fc,
		options: i,
		announce: e.announce || !1,
		hooks: e.hooks || {},
		data: {
			...e.data,
			...r,
			...t.queryParams
		},
		params: t.params || {},
		meta: e.meta || {}
	};
}, xc = ({ hash: e, path: t, queryParams: n }, r = [], i = {}, a = {}) => {
	let o = t.replace(/^\/+|\/+$/g, ""), s = hc(t), c = {
		hash: e,
		queryParams: vc(n),
		path: t
	}, l = !1, u = 0;
	for (; !l && u < r.length;) {
		let e = r[u], t = hc(e.path);
		if (hc(t) === s) l = bc(e, c, i, a);
		else if (t.indexOf(":") > -1) {
			let n = [...t.matchAll(/:([^\s/]+)/gi)], r = t;
			n.reverse().forEach((e) => {
				r = r.substring(0, e.index) + "([^\\s/]+)" + r.substring(e.index + e[0].length);
			}), r = "^" + r;
			let s = o.match(RegExp(`${r}`, "i"));
			s && (c.params = n.reverse().reduce((e, t, n) => (e[t[1]] = s[n + 1], e), {}), l = bc(e, c, i, a));
		} else if (t.endsWith("*")) {
			let n = new RegExp(t.replace(/\/?\*/, "/?([^\\s]*)"), "i"), r = s.match(n);
			r && (c.params = {}, r[1] && (c.params.path = r[1]), l = bc(e, c, i, a));
		}
		u++;
	}
	return l;
}, Sc = (e, t) => e !== null && t !== null && e.hash === t.hash, Cc = (e) => e[0][n.parent] === void 0 ? e : (e.unshift(e[0][n.parent]), Cc(e)), wc = (e, t) => {
	let r = e;
	for (; r != null;) {
		if (r.eol === !0) return !1;
		if (t !== void 0 && r === t) return !0;
		r = r[n.parent];
	}
	return t === void 0;
}, Tc = !1, Ec = 0, Dc = [], Oc = !1, kc = null, Ac = null, jc = { enableUtteranceKeepAlive: !/android/i.test(q.userAgent || "") }, Mc = () => {
	let e = q.announcer;
	if (e && typeof e.speak == "function") return e;
}, Nc = () => {
	let e = Mc();
	e && typeof e.cancel == "function" && e.cancel();
}, Pc = {
	then() {},
	done() {},
	cancel() {},
	remove() {},
	stop() {}
}, Fc = () => {
	Tc = !0;
}, Ic = () => {
	Tc = !1;
}, Lc = (e) => {
	Tc = !!e;
}, Rc = (e, t = "off", n = {}) => Tc === !1 ? Pc : Bc(e, t, !1, n), zc = (e) => Tc === !1 ? Pc : Bc(void 0, void 0, e), Bc = (e, t, n = !1, r = {}) => {
	let i = Ec++, a, o = !1, s = new Promise((e) => {
		a = e;
	}), l = (e) => {
		o !== !0 && (o = !0, a(e));
	};
	return s.remove = s.cancel = () => {
		let t = Dc.findIndex((e) => e.id === i);
		t === -1 ? i === kc && Ac !== null && (Gc(), kc = null, Vc = null, Oc = !1, Hc()) : Dc.splice(t, 1), c.debug(`Announcer - removed from queue: "${e}" (id: ${i})`), l("canceled");
	}, s.stop = () => {
		i === kc && (Nc(), Oc = !1, l("interrupted"));
	}, n === !1 ? t === "assertive" ? Dc.unshift({
		message: e,
		resolveFn: l,
		id: i,
		options: r
	}) : Dc.push({
		message: e,
		resolveFn: l,
		id: i,
		options: r
	}) : Dc.push({
		delay: n,
		resolveFn: l,
		id: i
	}), c.debug(`Announcer - added to queue: "${e}" (id: ${i})`), setTimeout(() => {
		Hc();
	}, 100), s;
}, Vc = null, Hc = async () => {
	if (Oc === !0 || Dc.length === 0) return;
	Oc = !0;
	let { message: e, resolveFn: t, delay: n, id: r, options: i = {} } = Dc.shift();
	kc = r, Vc = t, n ? setTimeout(() => {
		Oc = !1, kc = null, Vc = null, t("finished"), Hc();
	}, n) : (Ac !== null && clearTimeout(Ac), Ac = setTimeout(() => {
		c.debug(`Announcer - speaking: "${e}" (id: ${r})`);
		let n = Mc();
		n === void 0 ? (kc = null, Vc = null, Oc = !1, t("unavailable"), Hc()) : (n.speak({
			message: e,
			id: r,
			...jc,
			...i
		}).then(() => {
			c.debug(`Announcer - finished speaking: "${e}" (id: ${r})`), kc = null, Vc = null, Oc = !1, t("finished"), Hc();
		}).catch((n) => {
			r === kc && (kc = null, Vc = null, Oc = !1), c.debug(`Announcer - error ("${n.error}") while speaking: "${e}" (id: ${r})`), t(n.error), Hc();
		}), Ac = null);
	}, 300));
}, Uc = (e, t = {}) => Rc(e, "polite", t), Wc = (e, t = {}) => Rc(e, "assertive", t), Gc = () => {
	Ac !== null && (clearTimeout(Ac), Ac = null);
}, Kc = {
	speak: Rc,
	polite: Uc,
	assertive: Wc,
	stop: () => {
		Gc(), Nc();
		let e = Vc;
		kc = null, Vc = null, Oc = !1, e !== null && e("interrupted");
	},
	enable: Fc,
	disable: Ic,
	toggle: Lc,
	clear: () => {
		for (Gc(); Dc.length > 0;) {
			let e = Dc.shift();
			e.resolveFn && (c.debug(`Announcer - clearing queued item: "${e.message}" (id: ${e.id})`), e.resolveFn("cleared"));
		}
		kc = null, Vc = null, Oc = !1;
	},
	pause: zc,
	configure: (e = {}) => {
		jc = {
			...jc,
			...e
		};
	}
}, qc = {}, Jc = rc({
	path: "",
	navigating: !1,
	data: null,
	params: null,
	hash: "",
	backNavigation: !0
}, r.get("reactivityMode"), !0), Yc = /* @__PURE__ */ new Set(), Xc = null, Zc = 0, Qc = () => {
	Zc++ === 0 && (Jc.navigating = !0);
}, $c = () => {
	Zc--, Zc === 0 && (Jc.navigating = !1);
}, el = /* @__PURE__ */ new Map(), tl = (e = "") => (el.has(e) || el.set(e, {
	overrideOptions: {},
	navigationData: {},
	navigatingBack: !1,
	navigatingBackTo: void 0,
	previousFocus: void 0,
	preventHashChangeNavigation: !1
}), el.get(e)), nl = (e = "") => {
	el.delete(e);
}, rl = async function() {
	let e = tl(this.name);
	if (e.preventHashChangeNavigation === !1 && this[n.parent][n.routes] && this[n.parent][n.routes].length !== 0) {
		Qc();
		try {
			await il.call(this, e);
		} finally {
			$c();
		}
	}
}, il = async function(e) {
	this.history === void 0 && (this.history = []), Kc.stop(), Kc.clear();
	let t = pc(location.hash, this.name), r = xc(t, this[n.parent][n.routes], e.overrideOptions, e.navigationData);
	if (r === !1) {
		c.error(`Route ${t.hash} not found`);
		let e = this[n.parent][n.routerHooks];
		e && typeof e.error == "function" && e.error.call(this[n.parent], `Route ${t.hash} not found`);
		return;
	}
	if (this.currentRoute !== void 0 && Sc(r, this.currentRoute)) return;
	let i = !1;
	this.previousRoute = this.currentRoute, this.currentRoute = r;
	let a = this.currentRoute.path;
	if (await ol.call(this, this[n.parent][n.routerHooks], "beforeEach", this[n.parent], r, this.previousRoute, a, e) === !1 || await ol.call(this, r.hooks, "before", this[n.parent], r, this.previousRoute, a, e) === !1) {
		e.preventHashChangeNavigation = !1;
		return;
	}
	this.previousRoute && this.previousRoute.options && this.previousRoute.options.inHistory === !0 && e.navigatingBack === !1 && this.history.push(this.previousRoute), typeof r.transition == "function" && (r.transition = r.transition(this.previousRoute, r));
	let o, s, l;
	e.navigatingBack === !0 && e.navigatingBackTo !== void 0 && (s = e.navigatingBackTo.view, l = e.navigatingBackTo.focus, e.navigatingBackTo = null);
	let u = {
		...this[n.props],
		...r.params,
		...r.data
	};
	if (this.previousRoute && r.options.reuseComponent === !0 && r.options.keepAlive !== !0 && r.component === this.previousRoute.component) {
		i = !0, s = this[n.children][this[n.children].length - 1];
		for (let e in u) s[n.props][e] = u[e];
	}
	if (r.announce && (typeof r.announce == "string" ? Kc.speak(r.announce) : Kc.speak(r.announce.message, r.announce.politeness)), Jc.path = r.path, Jc.params = Object.keys(r.params).length === 0 ? null : r.params, Jc.hash = r.hash, Jc.data = null, Jc.data = r.data || {}, s === void 0) {
		r.component.prepare !== void 0 && r.component.prepare();
		let e = r.component.needsInteractive ?? !0;
		o = uc.element({ parent: this[n.children][0] }), o.populate({
			holder: !0,
			interactive: e
		}), o.set("w", "100%"), o.set("h", "100%"), s = await sl.call(this, r, o, u);
	} else {
		o = s[n.holder];
		let e = !1;
		if (r.transition.before) {
			if (Array.isArray(r.transition.before)) {
				for (let t = 0; t < r.transition.before.length; t++) if (r.transition.before[t].prop === "alpha") {
					e = !0;
					break;
				}
			} else r.transition.before.prop === "alpha" && (e = !0);
		}
		e === !1 && o.set("alpha", 1);
	}
	i === !1 && this[n.children].push(s), e.previousFocus = Cl.get();
	let d = this[n.children];
	this.activeView = d[d.length - 1], r.options.passFocus !== !1 && (wc(l, s) ? l.$focus() : s.$focus()), r.transition.before && await ll(r.transition.before, o, !1);
	let f = !1;
	if (this.previousRoute && i === !1) {
		f = !0;
		let t = this[n.children].splice(1, 1).pop();
		if (t) {
			ll(this.previousRoute.transition.out, t[n.holder], !0);
			let r = e.overrideOptions && typeof e.overrideOptions == "object" && e.overrideOptions.keepAlive !== void 0 ? e.overrideOptions.keepAlive : this.previousRoute.options && this.previousRoute.options.keepAlive, i = !1;
			if (e.navigatingBack === !1 && r === !0 && this.previousRoute && this.previousRoute.options && this.previousRoute.options.inHistory === !0) {
				let n = this.history[this.history.length - 1];
				n !== void 0 && (n.view = t, n.focus = e.previousFocus, i = !0);
			}
			(this.previousRoute.options && (r !== !0 || e.navigatingBack === !0) || !i) && (t.destroy(), t = null), e.previousFocus = null;
		}
	}
	r.transition.in && await ll(r.transition.in, o, f), await cl(this[n.parent][n.routerHooks], "afterEach", this[n.parent], r, this.previousRoute), await cl(r.hooks, "after", this[n.parent], r, this.previousRoute), e.overrideOptions = {}, e.navigationData = {}, e.navigatingBack = !1, e.preventHashChangeNavigation = !1;
}, al = (e, t, n = !0) => n === !0 ? new Promise((n) => {
	let r = t.end;
	t.end = (...e) => {
		r && r(e), r = null, n();
	}, e === void 0 ? n() : e.set(t.prop, { transition: t });
}) : (e !== void 0 && e.set(t.prop, t.value), !0), ol = async function(e, t, n, r, i, a, o) {
	let s;
	if (e && e[t]) {
		try {
			if (s = await e[t].call(n, r, i), _c(s)) return this.currentRoute = i, ul(s, {}, {}, this.name), !1;
		} catch (e) {
			return c.error(`Error or Rejected Promise in "${t}" Hook`, e), this.currentRoute = i, this.history.length > 0 && (o.preventHashChangeNavigation = !0, q.historyBack(), o.navigatingBack = !1), !1;
		}
		if (gc(s) === !0 && s.path !== a) return this.currentRoute = i, ul(s.path, s.data, s.options, this.name), !1;
		if (s === !1) return this.currentRoute = i, this.history.length > 0 && (o.preventHashChangeNavigation = !0, q.historyBack(), o.navigatingBack = !1), !1;
	}
}, sl = async function(e, t, n) {
	let r = await e.component({ props: n }, t, this);
	return r[Symbol.toStringTag] === "Module" && (r.default && typeof r.default == "function" ? r = r.default({ props: n }, t, this) : c.error("Dynamic import doesn't have a default export or default is not a function")), typeof r == "function" && (r = r({ props: n }, t, this)), r;
}, cl = async function(e, t, n, r, i) {
	if (e && e[t]) try {
		await e[t].call(n, r, i);
	} catch (e) {
		c.error(`Error or Rejected Promise in "${t}" Hook`, e);
	}
}, ll = async (e, t, n) => {
	if (Array.isArray(e)) for (let r = 0; r < e.length; r++) r === e.length - 1 ? await al(t, e[r], n) : al(t, e[r], n);
	else await al(t, e, n);
}, ul = (e, t = {}, n = {}, r = "") => {
	let i = tl(r);
	i.navigationData = t, i.overrideOptions = n, mc(e, r);
}, dl = (e, t, n = {}, r = {}) => {
	let i = tl(e.name);
	i.navigationData = n, i.overrideOptions = r, mc(t, e.name);
}, fl = (e) => {
	for (let t of Yc) if (t !== e && t.name === e.name) {
		let t = e.name === "" ? "the default name" : `"${e.name}"`;
		c.warn(`Multiple RouterViews use ${t}. Each RouterView must have a unique and stable "name" prop to ensure correct routing behavior.`);
		break;
	}
	Yc.add(e), Xc = Yc.size === 1 ? e : null;
}, pl = (e) => {
	Yc.delete(e), Xc = Yc.size === 1 ? Yc.values().next().value : null, nl(e.name);
}, ml = (e) => {
	for (let t of Yc) if (t.name === e) return t;
	return null;
}, hl = () => Xc, gl = function(e = 1) {
	if (this.history === void 0) return;
	e < 1 && (e = 1), e > this.history.length && (e = this.history.length);
	let t = tl(this.name);
	for (let t = 1; t < e; t++) {
		let e = this.history.pop();
		e.view !== void 0 && e.view !== null && (e.view.destroy(), e.focus = null);
	}
	let r = this.history.pop();
	if (r && this.currentRoute !== r) return t.navigatingBack = !0, t.navigatingBackTo = r, dl(this, r.hash, r.data, r.options), !0;
	let i = this.currentRoute && this.currentRoute.options.backtrack || !1;
	if (i === !1) return !1;
	let a = /(\/:?[\w%\s-]+)$/, o = this.currentRoute.path, s = o.split("/").length;
	if (s <= 1) return !1;
	for (; s--;) {
		if (!a.test(o)) return !1;
		o = o.replace(a, "");
		let e = xc(pc(o), this[n.parent][n.routes], t.overrideOptions, t.navigationData);
		if (e && i) return dl(this, e.path, e.data, e.options), !0;
	}
	return !1;
}, _l = {
	navigate: rl,
	to: ul,
	back: gl
}, vl = null, yl = [], bl, xl = /* @__PURE__ */ new Map(), Sl = (e) => {
	for (let [t, n] of xl) n.component === e && xl.delete(t);
}, Cl = {
	_hold: !1,
	set hold(e) {
		this._hold = e;
	},
	get hold() {
		return this._hold;
	},
	get() {
		return vl;
	},
	set(e, t) {
		if (e === void 0 || wc(e) === !1 || (clearTimeout(bl), e === vl)) return;
		if (vl === null && (yl = Cc([e])), vl !== null) {
			if (yl[yl.length - 1] === e[n.parent]) yl.push(e);
			else {
				let t = Cc([e]), r = yl.length;
				for (; r-- && !(t.indexOf(yl[r]) > -1);) {
					let e = yl[r][n.state];
					(e === void 0 || e.$hasFocus !== !1) && (yl[r][n.lifecycle].state = "unfocus");
				}
				yl = t;
			}
		}
		let i = 0;
		for (; i < yl.length - 1;) yl[i][n.lifecycle].state = "focus", i++;
		bl = setTimeout(() => e.eol !== !0 && Tl(e, t), this.hold === !0 ? r.get("holdTimeout", 50) : 0);
	},
	input(e, t) {
		if (Jc.navigating === !0 || vl === null) return;
		let r = wl(vl, e);
		if (r === null) return;
		let i = r[n.inputEvents], a;
		i[e] ? a = i[e].call(r, t) : i.any && (a = i.any.call(r, t)), a !== void 0 && xl.set(t.keyCode, {
			callback: a,
			component: r
		});
	}
}, wl = (e, t) => e[n.inputEvents] && (typeof e[n.inputEvents][t] == "function" || typeof e[n.inputEvents].any == "function") ? e : e[n.parent] === void 0 ? null : wl(e[n.parent], t), Tl = (e, t) => {
	if (c.info("\nFocus chain:\n", yl.map((e, t) => "	".repeat(t) + "↳ " + e.$componentId).join("\n")), vl = e, e[n.lifecycle].state = "focus", q.isKeyboardEvent && q.isKeyboardEvent(t) && q.dispatchEvent) {
		let e = q.createKeyboardEvent ? q.createKeyboardEvent("keydown", t) : t;
		e[n.internalEvent] = !0, q.dispatchEvent(e);
	}
}, El = /* @__PURE__ */ new Map(), Dl = /* @__PURE__ */ new Map();
function Ol(e) {
	return e && typeof e == "object" && e[n.isProxy] === !0;
}
function kl(e) {
	if (typeof e != "object" || !e) return e;
	let t = Ol(e) ? $s(e) : e, n = Array.isArray(t) ? [] : {};
	for (let e of Object.keys(t)) {
		let r = t[e];
		n[e] = r && typeof r == "object" ? kl(r) : r;
	}
	return n;
}
var Al = {
	registerListener(e, t, n, r = 0) {
		let i = El.get(t);
		i === void 0 && (i = /* @__PURE__ */ new Map(), El.set(t, i));
		let a = i.get(e);
		a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(e, a)), a.add({
			cb: n,
			priority: r
		}), Dl.delete(t);
	},
	deregisterListener(e, t) {
		let n = El.get(t);
		n !== void 0 && n.has(e) && (n.delete(e), El.set(t, n), Dl.delete(t));
	},
	executeListeners(e, t, n) {
		n === !1 && (t = kl(t));
		let r = El.get(e);
		if (r === void 0 || r.size === 0) return !0;
		if (Dl.has(e) === !1) {
			let t = [];
			for (let [e, n] of r) for (let r of n) t.push({
				...r,
				component: e
			});
			t.sort((e, t) => t.priority - e.priority), Dl.set(e, t);
		}
		let i = Dl.get(e);
		for (let e = 0; e < i.length; e++) {
			let { cb: n, component: r } = i[e];
			if (n.call(r, t) === !1) return !1;
		}
		return !0;
	},
	removeListeners(e) {
		for (let [t, n] of El) n.has(e) && (n.delete(e), Dl.delete(t), n.size === 0 && El.delete(t));
	}
}, jl = {}, Ml = (e) => {
	jl = e;
}, Nl = /* @__PURE__ */ new WeakMap(), Pl = {
	$batch: {
		value: Hs,
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$focus: {
		value: function(e) {
			this[n.lifecycle].state === "focus" && (this[n.lifecycle].state = "refocus"), Cl.set(this, e);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$input: {
		value: function(e) {
			if (e == null || q.isKeyboardEvent && q.isKeyboardEvent(e) === !1) return !1;
			let t = jl[e.keyCode] || e.keyCode, r = wl(this, t);
			if (r === null) return !1;
			let i = r[n.inputEvents] || {}, a;
			return i[t] ? a = i[t].call(r, e) : i.any && (a = i.any.call(r, e)), a !== void 0 && e.keyCode && xl.set(e.keyCode, {
				callback: a,
				component: r
			}), !0;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	unfocus: {
		value: function() {
			this[n.state].$hasFocus = !1, this[n.lifecycle].state = "unfocus";
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	destroy: {
		value: function() {
			this.eol = !0, Nl.delete(this), Sl(this), this[n.lifecycle].state = "destroy", Ks(this[n.effects]), this.$hasFocus === !0 && this[n.parent].$focus();
			for (let e in this[n.state]) Array.isArray(this[n.state][e]) && (this[n.state][e] = []);
			this.$clearTimeouts(), this.$clearIntervals(), this.$clearDebounces(), Al.removeListeners(this);
			let e = this[n.rendererEventListeners].length;
			if (e > 0) for (let t = 0; t < e; t++) {
				let e = this[n.rendererEventListeners][t];
				lc.off(e.event, e.cb);
			}
			this[n.rendererEventListeners] = null, Fl(this[n.children]), this[n.children].length = 0, this[n.state] = {}, this[n.props] = {}, this[n.computedKeys] = null, this[n.lifecycle] = {}, this[n.effects].length = 0, this[n.parent] = null, this[n.rootParent] = null, this[n.wrapper] = null, this[n.originalState] = null, this[n.slots].length = 0, delete this[n.computedKeys], delete this[n.parent], delete this[n.rootParent], delete this[n.wrapper], delete this[n.originalState], delete this[n.children], delete this[n.slots], delete this[n.id], delete this.ref, delete this[n.state].$hasFocus, this[n.holder].destroy(), this[n.holder] = null, delete this[n.holder], this[n.cleanup](), delete this[n.cleanup], delete this[n.effects], c.debug(`Destroyed component ${this.$componentId}`), delete this.$componentId;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	[n.removeEffects]: {
		value: function(e = []) {
			Ks(e);
		},
		writable: !1,
		enumerable: !1,
		configurable: !1
	},
	$select: {
		value: function(e) {
			if (this.eol === !0) return;
			let t = Nl.get(this);
			if (t !== void 0 && t.has(e) === !0) {
				let n = t.get(e);
				if (n !== void 0 && n.eol !== !0) return n;
				t.delete(e);
			}
			for (let r of this[n.children]) if (r != null) {
				if (Array.isArray(r)) {
					let n = r.find((t) => t.ref === e);
					if (n !== void 0) return t === void 0 && (t = /* @__PURE__ */ new Map(), Nl.set(this, t)), t.set(e, n), n;
				} else if (Object.getPrototypeOf(r) === Object.prototype) {
					let n = Object.values(r).find((t) => t.ref === e);
					if (n !== void 0) return t === void 0 && (t = /* @__PURE__ */ new Map(), Nl.set(this, t)), t.set(e, n), n;
				} else if (r.ref === e) return t === void 0 && (t = /* @__PURE__ */ new Map(), Nl.set(this, t)), t.set(e, r), r;
			}
			return null;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	[n.invalidateSelectCache]: {
		value: function() {
			Nl.delete(this);
		},
		writable: !1,
		enumerable: !1,
		configurable: !1
	},
	$trigger: {
		value: function(e) {
			let t = this[n.originalState];
			if (e.indexOf(".") > -1) {
				let n = e.split(".");
				e = n.pop(n);
				for (let e = 0; e < n.length; e++) t = t[n[e]];
			}
			Js(t, e, !0);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	}
}, Fl = function(e) {
	for (let t = 0; t < e.length; t++) e[t] && (e[t].destroy && typeof e[t].destroy == "function" ? e[t].destroy() : Object.getPrototypeOf(e[t]) === Object.prototype && Fl(Object.values(e[t])), e[t] = null);
	e.length = 0;
}, Il = {
	$setTimeout: {
		value: function(e, t, ...r) {
			if (this.eol === !0) return;
			let i = setTimeout(() => {
				this.$clearTimeout(i), e.apply(null, r);
			}, t, r);
			return this[n.timeouts].push(i), i;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearTimeout: {
		value: function(e) {
			let t = this[n.timeouts].indexOf(e);
			t > -1 && (this[n.timeouts].splice(t, 1), clearTimeout(e));
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearTimeouts: {
		value: function() {
			for (let e = 0; e < this[n.timeouts].length; e++) clearTimeout(this[n.timeouts][e]);
			this[n.timeouts] = [];
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$setInterval: {
		value: function(e, t, ...r) {
			if (this.eol === !0) return;
			let i = setInterval(() => e.apply(null, r), t, r);
			return this[n.intervals].push(i), i;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearInterval: {
		value: function(e) {
			let t = this[n.intervals].indexOf(e);
			t > -1 && (this[n.intervals].splice(t, 1), clearInterval(e));
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearIntervals: {
		value: function() {
			for (let e = 0; e < this[n.intervals].length; e++) clearInterval(this[n.intervals][e]);
			this[n.intervals] = [];
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$debounce: {
		value: function(e, t, r, ...i) {
			if (this.eol === !0) return;
			let a = this[n.debounces].get(e);
			a !== void 0 && (this.$clearTimeout(a), this[n.debounces].delete(e));
			let o = setTimeout(() => {
				this[n.debounces].delete(e), this.$clearTimeout(o), t.apply(this, i);
			}, r);
			return this[n.timeouts].push(o), this[n.debounces].set(e, o), o;
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearDebounce: {
		value: function(e) {
			let t = this[n.debounces].get(e);
			t !== void 0 && (this.$clearTimeout(t), this[n.debounces].delete(e));
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearDebounces: {
		value: function() {
			let e = Array.from(this[n.debounces].values());
			for (let t = 0; t < e.length; t++) this.$clearTimeout(e[t]);
			this[n.debounces].clear();
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$nextTick: {
		value: function(e, ...t) {
			if (this.eol !== !0) return this.$setTimeout(e, 0, ...t);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	}
}, Ll = {
	$emit: {
		value: function(e, t, n = !0) {
			if (this.eol !== !0) return Al.executeListeners(e, t, n);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$listen: {
		value: function(e, t, n = 0) {
			this.eol !== !0 && Al.registerListener(this, e, t, n);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$unlisten: {
		value: function(e) {
			Al.deregisterListener(this, e);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$clearListeners: {
		value: function() {
			Al.removeListeners(this);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	}
}, Rl = /* @__PURE__ */ new WeakMap(), zl = (e, t = "") => e != null && Array.isArray(e.history) && (t === "" || e.name === t), Bl = (e, t = "") => {
	if (e == null) return null;
	let r = e[n.children];
	if (Array.isArray(r) === !1) return null;
	for (let e = 0; e < r.length; e++) {
		let n = r[e];
		if (zl(n, t)) return n;
		let i = Bl(n, t);
		if (i !== null) return i;
	}
	return null;
}, Vl = (e, t = "") => {
	let r = e;
	for (; r != null;) {
		if (zl(r, t)) return r;
		r = r[n.parent];
	}
	return Bl(e, t);
}, Hl = (e, t) => {
	if (t !== void 0) {
		let n = ml(t);
		if (n !== null) return n;
		let r = Vl(e, t);
		if (r !== null) return r;
		let i = ml("");
		if (i !== null) return c.warn(`RouterView "${t}" was not found. Navigation is falling back to the default RouterView.`), i;
		let a = Vl(e);
		return a !== null && c.warn(`RouterView "${t}" was not found. Navigation is falling back to the default RouterView.`), a;
	}
	let n = hl();
	if (n !== null) return n;
	let r = ml("");
	return r === null ? Vl(e) : r;
}, Ul = (e, t) => {
	let r = Hl(e, t);
	if (r !== null && r[n.parent] !== void 0 && r[n.parent][n.routes] !== void 0) return r[n.parent][n.routes];
	if (e[n.routes] !== void 0) return e[n.routes];
	if (e[n.parent] !== void 0 && e[n.parent][n.routes] !== void 0) return e[n.parent][n.routes];
}, Wl = (e, t) => {
	let n = Rl.get(e);
	n === void 0 && (n = /* @__PURE__ */ new Map(), Rl.set(e, n));
	let r = t === void 0 ? "" : t, i = n.get(r);
	if (i !== void 0) return i;
	let a = Gl(e, t);
	return n.set(r, a), a;
}, Gl = (e, t) => ({
	to(n, r = {}, i = {}) {
		let a = Hl(e, t);
		return a !== null && (dl(a, n, r, i), !0);
	},
	back(n = 1) {
		let r = Hl(e, t);
		return r !== null && gl.call(r, n);
	},
	get(t) {
		return Wl(e, t);
	},
	get backNavigation() {
		return Jc.backNavigation !== !1;
	},
	set backNavigation(e) {
		Jc.backNavigation = e !== !1;
	},
	get currentRoute() {
		let n = Hl(e, t);
		return n === null ? qc : n.currentRoute;
	},
	get routes() {
		return Ul(e, t);
	},
	get navigating() {
		return Jc.navigating;
	},
	get history() {
		let n = Hl(e, t);
		return n === null ? [] : n.history.slice();
	},
	state: Jc
}), Kl = { $router: {
	get() {
		return Wl(this);
	},
	enumerable: !0,
	configurable: !1
} }, ql = { $announcer: {
	value: Kc,
	writable: !1,
	enumerable: !0,
	configurable: !1
} }, Jl = {
	$size: {
		value: function(e = {
			w: 0,
			h: 0
		}) {
			this[n.holder].set("w", e.w || 0), this[n.holder].set("h", e.h || 0);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	$parent: {
		get: function() {
			return this[n.parent];
		},
		enumerable: !0,
		configurable: !1
	},
	$id: {
		get: function() {
			return this[n.id];
		},
		enumerable: !0,
		configurable: !1
	},
	[n.renderer]: {
		value: () => lc,
		writable: !1,
		enumerable: !0,
		configurable: !1
	},
	[n.getChildren]: {
		value() {
			let e = this[n.rootParent] || this[n.parent];
			return (this[n.children] || []).concat(e && e[n.getChildren]().map((e) => Object.getPrototypeOf(e) === Object.prototype ? Object.values(e).map((e) => (e.forComponent = e[Symbol.for("config")] && e[Symbol.for("config")][n.parent].component, e)) : e).flat().filter((e) => {
				if (e && e.component) return e.component && e.component.$componentId === this.$componentId || e.forComponent && e.forComponent.$componentId === this.$componentId;
			}) || []);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	}
}, Yl = [
	"keymap",
	"debugLevel",
	"inputThrottle",
	"announcerOptions",
	"enableMouse",
	"mouseMoveThrottle"
], Xl = [
	"w",
	"h",
	"screenResolution",
	"renderQuality",
	"pixelRatio",
	"canvasColor",
	"viewportMargin",
	"maxFPS",
	"fpsInterval"
], Zl = [...Yl, ...Xl], Ql = { $settings: {
	value: {
		get(e, t) {
			return r.get(e, t);
		},
		set(e, t) {
			Zl.indexOf(e) === -1 ? c.warn(`Setting "${e}" can not be changed at runtime`) : (r.set(e, t), Xl.indexOf(e) !== -1 && cc.updateSetting(e, t));
		}
	},
	writable: !1,
	enumerable: !0,
	configurable: !1
} }, $l = {
	...Ll,
	...Kl,
	...ql,
	...Ql,
	$reactive: {
		value: function(e) {
			return rc(e, r.get("reactivityMode"), !0);
		},
		writable: !1,
		enumerable: !0,
		configurable: !1
	}
}, eu = Object.defineProperties({ [n.launched]: !1 }, {
	...Pl,
	...Il,
	...$l,
	...Jl
}), tu = (e) => {
	c.warn("Defining props as an Array has been deprecated and will stop working in future versions. Please use the new notation instead (an object with key values pairs).", e);
	let t = {}, n = e.length;
	for (let r = 0; r < n; r++) {
		let n = e[r];
		if (typeof n == "string") t[n] = void 0;
		else {
			c.error("Defining props as an array of objects is no longer supported. Please use the new format: an object with key-value pairs.");
			break;
		}
	}
	return t;
}, nu = (e, t = {}) => {
	Array.isArray(t) === !0 && (t = tu(t)), "ref" in t || (t.ref = void 0);
	let r = Object.keys(t);
	e[n.propKeys] = r;
	for (let i = 0; i < r.length; i++) {
		let a = r[i], o = t[a];
		Object.defineProperty(e, a, {
			get() {
				if (this[n.props] !== void 0) return a in this[n.props] ? this[n.props][a] : o;
			},
			set(e) {
				c.warn(`Warning! Avoid mutating props directly (prop "${a}" in component "${this.componentId}")`), this[n.props][a] = e;
			}
		});
	}
}, ru = (e, t) => {
	e[n.methodKeys] = [];
	for (let r in t) e[n.propKeys] && e[n.propKeys].indexOf(r) > -1 ? c.error(`${r} already exists as a prop`) : (typeof t[r] != "function" && c.warn(`${r} is not a function`), e[n.methodKeys].push(r), e[r] = t[r]);
}, iu = (e, t = () => {}) => {
	Object.defineProperty(e, n.stateKeys, {
		value: [],
		enumerable: !1,
		configurable: !1,
		writable: !1
	});
	let r = Object.keys(t.apply(e) || {});
	r.indexOf("$hasFocus") > -1 ? c.warn("State `$hasFocus` already exists as a built-in Component variable (to indicate whether the component currently has focus). Avoid using your own `$hasFocus` key in the Component state") : r.push("$hasFocus"), r.push(["$isHovered"]);
	let i = r.length;
	for (let t = 0; t < i; t++) {
		let i = r[t];
		e[n.propKeys] !== void 0 && e[n.propKeys].indexOf(i) > -1 && c.error(`State ${i} already exists as a prop`), e[n.methodKeys] !== void 0 && e[n.methodKeys].indexOf(i) > -1 && c.error(`State ${i} already exists as a method`), e[n.stateKeys].push(i), Object.defineProperty(e, i, {
			get() {
				return this[n.state][i];
			},
			set(e) {
				this[n.state][i] = e;
			}
		});
	}
}, au = (e, t) => {
	e[n.computedKeys] = [];
	for (let r in t) e[n.stateKeys] && e[n.stateKeys].indexOf(r) > -1 ? c.error(`${r} already exists as a state variable`) : e[n.propKeys] && e[n.propKeys].indexOf(r) > -1 ? c.error(`${r} already exists as a prop`) : e[n.methodKeys] && e[n.methodKeys].indexOf(r) > -1 ? c.error(`${r} already exists as a method`) : (typeof t[r] != "function" && c.warn(`${r} is not a function`), e[n.computedKeys].push(r), Object.defineProperty(e, r, { get() {
		let e = Ws(t[r], this, r);
		return Object.defineProperty(this, r, { get: e }), e();
	} }));
}, ou = (e, t) => {
	e[n.inputEvents] = [], Object.keys(t).forEach((r) => {
		typeof t[r] != "function" && c.warn(`${t[r]} is not a function`), e[n.inputEvents][r] = t[r];
	});
}, su = (e, t) => {
	let r = t;
	Array.isArray(t) === !1 && (e[n.routerHooks] = t.hooks, r = t.routes, t.backNavigation !== void 0 && (Jc.backNavigation = t.backNavigation !== !1)), e[n.routes] = [];
	let i = r.length;
	for (let t = 0; t < i; t++) e[n.routes][t] = r[t], e[n.routes][t].options = {
		inHistory: !0,
		...r[t].options
	};
}, cu = (e, t) => {
	e[n.watchKeys] = [], e[n.watchers] = {};
	for (let r in t) typeof t[r] != "function" && console.warn(`${r} is not a function`), e[n.watchKeys].push(r), e[n.watchers][r] = function(e, n) {
		t[r].call(this, e, n);
	};
}, lu = 0;
function uu(e, t) {
	e[n.identifier] = ++lu, ks(t.hooks, e[n.identifier]), nu(e, t.props), t.methods && ru(e, t.methods), iu(e, t.state), t.computed && au(e, t.computed), t.watch && cu(e, t.watch);
	let r = t.router === void 0 ? t.routes : t.router;
	return r !== void 0 && su(e, r), t.input && ou(e, t.input), e;
}
// node_modules/@lightningjs/blits/src/components/Circle.js
var du = () => bu("Circle", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = [];
			return c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].color = t.bgColor, c[0].w = t.size, c[0].h = t.size, c[0].rounded = t.radius, s[0].populate(c[0]), {
				elms: s,
				cleanup: () => {
					e = null, t = null, f.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, d.length = 0;
				},
				skips: d
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bgColor);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("w", e.size);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("h", e.size);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("rounded", e.radius);
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: {
		size: 40,
		bgColor: "white"
	},
	computed: { radius() {
		return this.size / 2;
	} }
}), fu = () => bu("RouterView", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = [];
			return c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].w = +e.node.w, c[0].h = +e.node.h, s[0].populate(c[0]), {
				elms: s,
				cleanup: () => {
					e = null, t = null, f.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, d.length = 0;
				},
				skips: d
			};
		},
		effects: [],
		context: {},
		usesHoverState: !1
	},
	props: {
		name: "",
		active: !0
	},
	state() {
		return {
			activeView: null,
			history: []
		};
	},
	watch: { active(e, t) {
		e === !0 && t === !1 && _l.navigate.apply(this);
	} },
	hooks: {
		async ready() {
			fl(this);
			let e = this[n.parent];
			e && e[n.routerHooks] && e[n.routerHooks].init && await e[n.routerHooks].init.apply(e), this.hashchangeHandler = () => _l.navigate.apply(this), this.active === !0 && _l.navigate.apply(this);
			let t = q.viewport;
			t !== void 0 && (this.hashchangeViewport = t, t.addEventListener("hashchange", this.hashchangeHandler));
		},
		destroy() {
			pl(this), this.hashchangeViewport !== void 0 && (this.hashchangeViewport.removeEventListener("hashchange", this.hashchangeHandler, !1), this.hashchangeViewport = void 0);
		},
		focus() {
			this.active && this.activeView && Cl.get() === this && this.activeView.$focus();
		}
	},
	input: { back(e) {
		let t = this[n.parent];
		Jc.backNavigation === !1 ? t && t.$input && t.$input(e) : _l.back.call(this) === !1 && t && t.$focus && t.$focus(e);
	} }
}), pu = () => ({
	Circle: du(),
	RouterView: fu()
}), mu = { log: {
	name: "log",
	plugin() {
		return s("App");
	}
} }, hu = (e, t = "", n = {}) => {
	let r;
	if (typeof t == "object" ? n = t : r = t, typeof e == "function") {
		if (r === void 0 || r === "") throw Error("Error registering plugin: name is required for plugin");
		mu[r] = {
			plugin: e,
			options: n
		};
	} else e.plugin && hu(e.plugin, r || e.name, n);
}, gu, _u = !1, vu = (e) => {
	throw Error(`Parameter ${e} is required`);
}, yu = /* @__PURE__ */ new WeakMap(), bu = (e = vu("name"), t = vu("config")) => {
	let i, a = function(i, a, o, s) {
		this.$componentId = ws(e), this[n.effects] = [], this[n.effects] = [], this[n.lifecycle] = Object.assign(Object.create(oc), {
			component: this,
			previous: null,
			current: null
		}), this[n.parent] = o, this[n.rootParent] = s, this[n.holder] = a, a !== void 0 && a.node !== void 0 && yu.set(a.node, this), this[n.id] = Ts(), this[n.props] = rc(i.props || {}, r.get("reactivityMode")), this[n.timeouts] = [], this[n.intervals] = [], this[n.debounces] = /* @__PURE__ */ new Map(), this[n.originalState] = t.state && typeof t.state == "function" && t.state.apply(this) || {}, this[n.originalState].$hasFocus = !1, this[n.originalState].$isHovered = !1, this[n.state] = rc(this[n.originalState], r.get("reactivityMode")), this[n.lifecycle].state = "init";
		let { elms: l, cleanup: u, skips: d } = t.code.render.apply(uc, [
			a,
			this,
			t,
			gu,
			Ys,
			$s,
			c
		]) || {
			elms: [],
			cleanup: () => {}
		};
		if (this[n.children] = l, this[n.cleanup] = u, this[n.wrapper] = this[n.children][0], this[n.slots] = this[n.children].filter((e) => e[n.isSlot]), this[n.rendererEventListeners] = [], this[n.holder] !== void 0 && r.get("inspector", !1) && this[n.holder].setInspectorMetadata({ "blits-hasFocus": !1 }), e === "App" && r.get("inspector", !1) && this.$setTimeout(() => {
			let e = this[n.wrapper], t = () => {
				e.setInspectorMetadata({ "blits-renderState": "idle" });
			}, r = () => {
				e.setInspectorMetadata({ "blits-renderState": "active" });
			};
			lc.on("idle", t), lc.on("active", r), this[n.rendererEventListeners].push({
				event: "idle",
				cb: t
			}), this[n.rendererEventListeners].push({
				event: "active",
				cb: r
			});
		}), t.hooks) {
			if (t.hooks.frameTick) {
				let e = (e, t) => Ds("frameTick", this[n.identifier], this, [t]);
				lc.on("frameTick", e), this[n.rendererEventListeners].push({
					event: "frameTick",
					cb: e
				});
			}
			if (t.hooks.idle) {
				let e = () => {
					Ds("idle", this[n.identifier], this, [!0]);
				}, t = () => {
					Ds("idle", this[n.identifier], this, [!1]);
				};
				lc.on("idle", e), lc.on("active", t), this[n.rendererEventListeners].push({
					event: "idle",
					cb: e
				}), this[n.rendererEventListeners].push({
					event: "active",
					cb: t
				});
			}
			if (t.hooks.fpsUpdate) {
				let e = (e, t) => {
					Ds("fpsUpdate", this[n.identifier], this, [t.fps, t.frameCount]);
				};
				lc.on("fpsUpdate", e), this[n.rendererEventListeners].push({
					event: "fpsUpdate",
					cb: e
				});
			}
			t.hooks.attach && this[n.wrapper].node.on("inBounds", () => {
				this[n.lifecycle].state = "attach";
			}), t.hooks.detach && this[n.wrapper].node.on("outOfBounds", (e, { previous: t }) => {
				t > 0 && (this[n.lifecycle].state = "detach");
			}), t.hooks.enter && this[n.wrapper].node.on("inViewport", () => {
				this[n.lifecycle].state = "enter";
			}), t.hooks.exit && this[n.wrapper].node.on("outOfBounds", () => {
				this[n.lifecycle].state = "exit";
			});
		}
		let f = t.code.effects;
		for (let e = 0; e < f.length; e++) {
			let r = () => {
				f[e](this, this[n.children], t, gu, s, d, Ys);
			};
			this[n.effects].push(r), Ys(r);
		}
		if (this[n.watchers]) {
			let e = Object.keys(this[n.watchers]), t = e.length;
			for (let r = 0; r < t; r++) {
				let t = this, i = e[r], a = i;
				if (i.indexOf(".") > -1) {
					let e = i.split(".");
					i = e.pop();
					for (let n = 0; n < e.length; n++) t = t[e[n]];
				}
				let o = t[i], s = (e = !1) => {
					let r = t[i];
					(o !== r || e === !0) && (this[n.watchers][a].apply(this, [r, o]), o = r);
				};
				this[n.effects].push(s), Ys(s);
			}
		}
		return this[n.lifecycle].state = "ready", this;
	}, o = (r = {}, s, l, u) => {
		if (eu[n.launched] === !1) {
			let e = Object.defineProperties({}, $l), t = Object.keys(mu), r = t.length, i = {};
			for (let n = 0; n < r; n++) {
				let r = t[n], a = `$${r}`;
				a in eu && c.warn(`"${r}" (this.${a}) already exists as a property or plugin on the Base Component. You may be overwriting built-in functionality. Proceed with care!`);
				let o = mu[r];
				i[a] = {
					value: Object.defineProperties(o.plugin.call(e, o.options), $l),
					writable: !1,
					enumerable: !0,
					configurable: !0
				};
			}
			Object.defineProperties(eu, i);
			for (let e in i) Object.defineProperties(eu[e], i), delete eu[e][e];
			gu = pu(), eu[n.launched] = !0;
		}
		return i === void 0 && (c.debug(`Setting up ${e} component`), i = uu(Object.create(eu), t)), o.prepare !== void 0 && o.prepare(), a.call(Object.create(i), r, s, l, u);
	};
	return t.code === void 0 && (o.prepare = () => {
		c.debug(`Generating code for ${e} component`), t.code = ss.call(t, _(t.template, e), _u), o.needsInteractive = o.needsInteractive || !!t.code.usesHoverState, o.prepare = void 0;
	}), o[Symbol.for("config")] = t, o[Symbol.for("componentType")] = e, o[n.isComponent] = !0, o.needsInteractive = t.hooks && !!(t.hooks.hover || t.hooks.unhover) || t.input && (typeof t.input.enter == "function" || typeof t.input.any == "function") || !!(t.code && t.code.usesHoverState), o;
}, xu = null, Su = [], Cu = {
	get() {
		return xu;
	},
	set(e) {
		if (e === void 0 || e.eol === !0 || e === xu) return;
		if (xu === null && (Su = Cc([e])), xu !== null) {
			if (Su[Su.length - 1] === e.$parent) Su.push(e);
			else {
				let t = Cc([e]), r = Su.length;
				for (; r-- && !(t.indexOf(Su[r]) > -1);) Su[r].eol !== !0 && (Su[r][n.lifecycle].state = "unhover");
				Su = t;
			}
		}
		let t = 0;
		for (; t < Su.length - 1;) Su[t].eol !== !0 && (Su[t][n.lifecycle].state = "hover"), t++;
		wu(e);
	},
	clear() {
		if (xu !== null) {
			for (let e = 0; e < Su.length; e++) Su[e].eol !== !0 && (Su[e][n.lifecycle].state = "unhover");
			xu = null, Su = [];
		}
	}
}, wu = (e) => {
	c.info("\nHover chain:\n", Su.map((e, t) => "	".repeat(t) + "↳ " + e.$componentId).join("\n")), xu = e, e[n.lifecycle].state = "hover";
};
// node_modules/@lightningjs/blits/src/application.js
r.onRuntimeSettingChange = (e, t) => {
	e === "keymap" ? Fu() : e === "inputThrottle" ? Mu = t : e === "mouseMoveThrottle" ? Nu = t : e === "announcerOptions" && Tu && Tu.$announcer && t && typeof t == "object" ? Tu.$announcer.configure(t) : e === "enableMouse" && (Pu = t, Eu !== null && Du !== null && (t === !0 && Ou === !1 ? (Eu.addEventListener("mousemove", ku), Eu.addEventListener("click", Au), Du.addEventListener("resize", ju), Du.addEventListener("scroll", ju), Ou = !0) : t === !1 && Ou === !0 && (Eu.removeEventListener("mousemove", ku), Eu.removeEventListener("click", Au), Du.removeEventListener("resize", ju), Du.removeEventListener("scroll", ju), Ou = !1, Cu.clear())));
};
var Tu = null, Eu = null, Du = null, Ou = !1, ku = null, Au = null, ju = null, Mu = 0, Nu = 100, Pu = !1, Fu = () => {
	Ml({
		...fn,
		...r.get("keymap", {})
	});
}, Iu = {
	Component: bu,
	Application: (e) => {
		e.hooks = e.hooks || {};
		let t, i, a, o, s, c, l, u, d = 0, f = null;
		return e.hooks[n.destroy] = function() {
			clearTimeout(u), Cl.hold = !1, typeof c == "function" && (c(), c = void 0), typeof l == "function" && (l(), l = void 0, Cu.clear());
		}, e.hooks[n.init] = function() {
			Tu = this, this.$announcer.toggle(r.get("announcer", !1));
			let e = r.get("announcerOptions", null);
			e && typeof e == "object" && this.$announcer.configure(e), Fu(), Mu = r.get("inputThrottle", 0), Nu = r.get("mouseMoveThrottle", 100), Pu = r.get("enableMouse", !1);
			let { createKeyboardEvent: p, input: m, isKeyboardEvent: h, now: g = Date.now, viewport: _ } = q;
			Eu = m, Du = _, t = async (e) => {
				let t = g(), r = jl[e.keyCode] || e.keyCode, i = f === r;
				if (f = r, Mu === 0 || e[n.internalEvent] === !0 || i === !1) return await v.call(this, e, r);
				t - d < Mu || (d = t, await v.call(this, e, r));
			};
			let v = async function(e, t) {
				this[n.inputEvents] !== void 0 && this[n.inputEvents].intercept !== void 0 && (e = await this[n.inputEvents].intercept.call(this, e), h && h(e) === !1) || (Cl.input(t, e), Pu === !0 && (Cu.clear(), b = void 0), clearTimeout(u), u = setTimeout(() => {
					Cl.hold = !0;
				}, r.get("holdTimeout", 50)));
			};
			i = (e) => {
				clearTimeout(u), Cl.hold = !1;
				let t = xl.get(e.keyCode);
				t !== void 0 && (xl.delete(e.keyCode), t.component.eol !== !0 && typeof t.callback == "function" && t.callback());
			};
			let y = 0, b, x, S = null;
			s = () => {
				lc.canvas !== void 0 && (S = lc.canvas.getBoundingClientRect());
			}, a = (e) => {
				if (e.timeStamp - y < Nu || (y = e.timeStamp, this.$emit("mouse::move", e), S === null && lc.canvas != null && s(), S === null)) return;
				let t = lc.stage;
				if (t == null) return;
				let n = e.clientX - S.left, r = e.clientY - S.top, i = t.getNodeFromPosition({
					x: n,
					y: r
				});
				i === null ? (x = void 0, b = null, Cu.clear()) : i !== b && (b = i, x = yu.get(b), x === void 0 ? Cu.clear() : Cu.set(x));
			}, o = () => {
				if (x === void 0 || x.eol === !0 || p === void 0) return;
				let e = p("keydown", {
					key: "Enter",
					code: "Enter",
					keyCode: 13,
					bubbles: !0,
					cancelable: !0,
					composed: !0
				});
				x.$focus(), x.$input(e);
			}, m !== void 0 && (m.addEventListener("keydown", t), m.addEventListener("keyup", i), c = () => {
				m.removeEventListener("keydown", t), m.removeEventListener("keyup", i);
			}), ku = a, Au = o, ju = s, Pu === !0 && m !== void 0 && _ !== void 0 && (s(), m.addEventListener("mousemove", a), m.addEventListener("click", o), _.addEventListener("resize", s), _.addEventListener("scroll", s), Ou = !0, l = () => {
				m.removeEventListener("mousemove", a), m.removeEventListener("click", o), _.removeEventListener("resize", s), _.removeEventListener("scroll", s);
			}), Promise.resolve().then(() => Cl.set(this));
		}, bu("App", e);
	},
	Launch: dc,
	Plugin: hu
}, Lu = Iu.Component("Poster", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = [];
			return c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].x = { transition: {
				value: t.left,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, c[0].y = 0, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].w = { transition: {
				value: t.big ? 587 : 220,
				duration: 320,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, c[1].h = 330, c[1].rounded = 16, c[1].color = "0x1c1c24ff", s[1].populate(c[1]), e = s[1], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].w = 220, c[2].h = 330, c[2].src = t.item.poster, c[2].rounded = 16, s[2].populate(c[2]), e = s[1], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].show = !!(t.big && t.item.still), c[3].w = 587, c[3].h = 330, c[3].src = t.item.still, c[3].rounded = 16, s[3].populate(c[3]), e = s[1], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].show = !!t.big, c[4].w = 587, c[4].h = 330, c[4].src = t.pic, c[4].rounded = 16, c[4].alpha = { transition: {
				value: +!!t.pic,
				duration: 320
			} }, s[4].populate(c[4]), e = s[1], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].show = !!t.big, c[5].w = 587, c[5].h = 150, c[5].y = 180, c[5].rounded = 16, c[5].color = "{top: '0x00000000', bottom: '0x000000c0'}", s[5].populate(c[5]), e = s[1], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].show = !!(t.open && t.logo), c[6].x = 20, c[6].y = 310 - t.logoH, c[6].w = t.logoW, c[6].h = t.logoH, c[6].src = t.logo, c[6]["@loaded"] = t.logoLoaded && t.logoLoaded.bind(t), s[6].populate(c[6]), e = s[1], c[7] = {}, s[7] = this.element({ parent: e || "root" }, t), c[7].show = !(!t.big || t.open && t.logo), c[7].content = t.item.title, c[7].size = 36, c[7].x = 20, c[7].y = 262, c[7].maxwidth = 540, c[7].maxlines = 1, c[7].font = "lumio", c[7].color = "0xffffffff", c[7].__textnode = !0, s[7].populate(c[7]), e = s[1], c[8] = {}, s[8] = this.element({ parent: e || "root" }, t), c[8].x = 14, c[8].y = 314, c[8].w = 192, c[8].h = 6, c[8].rounded = 3, c[8].color = "0xffffff55", c[8].alpha = +(t.item.progress > 0 && !t.big), s[8].populate(c[8]), e = s[1], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].x = 14, c[9].y = 314, c[9].w = Math.round(192 * t.item.progress), c[9].h = 6, c[9].rounded = 3, c[9].color = "0xffffffff", c[9].alpha = +(t.item.progress > 0 && !t.big), s[9].populate(c[9]), e = s[1], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].show = !(!t.item.imdb && !t.item.rt || t.big), c[10].x = 10, c[10].y = 10, c[10].w = t.item.imdb && t.item.rt ? 162 : 84, c[10].h = 30, c[10].rounded = 9, c[10].color = "0x000000b8", s[10].populate(c[10]), e = s[10], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].show = !!t.item.imdb, c[11].x = 5, c[11].y = 5, c[11].w = 40, c[11].h = 20, c[11].rounded = 5, c[11].color = "0xf5c518ff", s[11].populate(c[11]), e = s[10], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].show = !!t.item.imdb, c[12].content = "IMDb", c[12].x = 9, c[12].y = 7, c[12].size = 13, c[12].font = "lumio", c[12].color = "0x000000ff", c[12].__textnode = !0, s[12].populate(c[12]), e = s[10], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].show = !!t.item.imdb, c[13].content = t.item.imdb, c[13].x = 50, c[13].y = 4, c[13].size = 19, c[13].font = "lumio", c[13].color = "0xffffffff", c[13].__textnode = !0, s[13].populate(c[13]), e = s[10], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].show = !!t.item.rt, c[14].x = t.item.imdb ? 92 : 8, c[14].y = 8, c[14].w = 14, c[14].h = 14, c[14].rounded = 7, c[14].color = t.item.rtFresh ? "0xfa320aff" : "0x3bb54aff", s[14].populate(c[14]), e = s[10], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].show = !!t.item.rt, c[15].content = t.item.rt, c[15].x = t.item.imdb ? 110 : 26, c[15].y = 4, c[15].size = 19, c[15].font = "lumio", c[15].color = "0xffffffff", c[15].__textnode = !0, s[15].populate(c[15]), e = s[1], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].show = !!t.focused, c[16].w = t.big ? 587 : 220, c[16].h = 330, c[16].rounded = 16, c[16].color = "0x00000001", c[16].border = "{w: 5, color: '0xffffffff'}", s[16].populate(c[16]), e = s[0], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].show = !!t.item.rank, c[17].content = t.item.rank, c[17].x = (t.item.rank || "").length > 1 ? -140 : -118, c[17].y = 130, c[17].size = (t.item.rank || "").length > 1 ? 150 : 210, c[17].font = "lumio", c[17].color = t.item.rankColor || "0xe50914ff", c[17].alpha = .55, c[17].__textnode = !0, s[17].populate(c[17]), e = s[0], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].show = !!t.item.rank, c[18].content = t.item.rank, c[18].x = (t.item.rank || "").length > 1 ? -146 : -124, c[18].y = 124, c[18].size = (t.item.rank || "").length > 1 ? 150 : 210, c[18].font = "lumio", c[18].color = "0xffffffd0", c[18].__textnode = !0, s[18].populate(c[18]), e = s[0], c[19] = {}, s[19] = this.element({ parent: e || "root" }, t), c[19].alpha = t.open && t.bare ? 0 : 1, c[19].content = t.item.title, c[19].size = t.big && !t.bare ? 30 : 25, c[19].y = 346, c[19].maxwidth = t.big ? 560 : 220, c[19].maxlines = 1, c[19].color = t.focused ? "0xffffffff" : "0xdcdce6ff", c[19].font = "lumio", c[19].__textnode = !0, s[19].populate(c[19]), e = s[0], c[20] = {}, s[20] = this.element({ parent: e || "root" }, t), c[20].alpha = +!t.big, c[20].content = t.item.year, c[20].size = 21, c[20].y = 380, c[20].color = "0xb4b4c4ff", c[20].font = "lumio", c[20].__textnode = !0, s[20].populate(c[20]), {
				elms: s,
				cleanup: () => {
					e = null, t = null, f.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, d.length = 0;
				},
				skips: d
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("x", { transition: {
					value: e.left,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("w", { transition: {
					value: e.big ? 587 : 220,
					duration: 320,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("src", e.item.poster);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.big, e.item?.still), t[3].set("show", !!(e.big && e.item.still));
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.item.still);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("show", !!e.big);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("src", e.pic);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("alpha", { transition: {
					value: +!!e.pic,
					duration: 320
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("show", !!e.big);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.open, e.logo), t[6].set("show", !!(e.open && e.logo));
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("y", 310 - e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("w", e.logoW);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("h", e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("src", e.logo);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.big, e.open, e.logo), t[7].set("show", !(!e.big || e.open && e.logo));
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("content", e.item.title);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.progress, e.big), t[8].set("alpha", +(e.item.progress > 0 && !e.big));
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("w", Math.round(192 * e.item.progress));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.progress, e.big), t[9].set("alpha", +(e.item.progress > 0 && !e.big));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.imdb, e.item?.rt, e.big), t[10].set("show", !(!e.item.imdb && !e.item.rt || e.big));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.imdb, e.item?.rt), t[10].set("w", e.item.imdb && e.item.rt ? 162 : 84);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("show", !!e.item.imdb);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("show", !!e.item.imdb);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("show", !!e.item.imdb);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("content", e.item.imdb);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("show", !!e.item.rt);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("x", e.item.imdb ? 92 : 8);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("color", e.item.rtFresh ? "0xfa320aff" : "0x3bb54aff");
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("show", !!e.item.rt);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("content", e.item.rt);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("x", e.item.imdb ? 110 : 26);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("show", !!e.focused);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("w", e.big ? 587 : 220);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("show", !!e.item.rank);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("content", e.item.rank);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("x", (e.item.rank || "").length > 1 ? -140 : -118);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("size", (e.item.rank || "").length > 1 ? 150 : 210);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("color", e.item.rankColor || "0xe50914ff");
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("show", !!e.item.rank);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("content", e.item.rank);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("x", (e.item.rank || "").length > 1 ? -146 : -124);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("size", (e.item.rank || "").length > 1 ? 150 : 210);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.open, e.bare), t[19].set("alpha", e.open && e.bare ? 0 : 1);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("content", e.item.title);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.big, e.bare), t[19].set("size", e.big && !e.bare ? 30 : 25);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("maxwidth", e.big ? 560 : 220);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("color", e.focused ? "0xffffffff" : "0xdcdce6ff");
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("alpha", +!e.big);
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("content", e.item.year);
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"item",
		"left",
		"focused",
		"open",
		"wide",
		"logo",
		"bare",
		"info",
		"frame"
	],
	state() {
		return {
			logoW: 320,
			logoH: 90
		};
	},
	computed: {
		big() {
			return this.open, this.frame, !!(this.open || this.frame);
		},
		pic() {
			this.wide, this.item && this.item.still, this.frame, this.open;
			let e = this.wide, t = this.item.still, n = this.frame;
			return (this.open || n) && (e || n && t) || "";
		}
	},
	methods: { logoLoaded(e) {
		if (!e || !e.w || !e.h) return;
		let t = Math.min(350 / e.w, 90 / e.h);
		this.logoW = Math.round(e.w * t), this.logoH = Math.round(e.h * t);
	} }
}), Ru = (e) => {
	try {
		return (0, eval)(e);
	} catch {
		return;
	}
}, Y = new Proxy({}, { get: (e, t) => Ru(String(t)) }), zu = [
	["home", "home"],
	["livetv", "livetv"],
	["soccer", "soccer"],
	["search", "search"],
	["library", "library"],
	["settings", null]
];
function Bu(e) {
	e === "home" || (window.LumioFast && window.LumioFast.hide(), window.LumioTV && window.LumioTV.focusTab && window.LumioTV.focusTab(e)), location.hash = "#/" + e;
}
var X = (e) => {
	let t = Y.T;
	return typeof t == "function" ? t(e) : e;
};
function Vu() {
	let e = getComputedStyle(document.documentElement);
	return {
		bg: (e.getPropertyValue("--bg") || "#0B0B10").trim() || "#0B0B10",
		accent: (e.getPropertyValue("--accent") || "#E11D48").trim() || "#E11D48",
		onAccent: (e.getPropertyValue("--on-accent") || "#ffffff").trim() || "#ffffff"
	};
}
var Hu = () => Y.IMG || "https://image.tmdb.org/t/p/", Uu = {}, Wu = (e, t) => {
	let n = String(e).replace("#", ""), r = parseInt(n.length === 3 ? n.split("").map((e) => e + e).join("") : n.slice(0, 6), 16);
	return `rgba(${r >> 16 & 255},${r >> 8 & 255},${r & 255},${t})`;
};
function Gu() {
	let e = Y.S || {}, t = Y.BG_THEMES || [], n = Y.bgThemeKey || ((e) => e), r = t.find((t) => t[0] === n(e.bgTheme)) || t[0];
	if (r && r[7] && Y.scenePath) return Y.scenePath(r[0], !1, !!e.amoled);
	if (!r || !r[6] || !r[6].length) return "";
	let i = Vu().accent, a = !!e.amoled, o = r[0] + "|" + i + "|" + a;
	if (o in Uu) return Uu[o];
	try {
		let e = document.createElement("canvas");
		e.width = 480, e.height = 270;
		let t = e.getContext("2d");
		t.fillStyle = a ? "#000000" : r[3], t.fillRect(0, 0, 480, 270);
		let n = Math.hypot(480, 270);
		for (let [e, o, s, c, l] of r[6]) {
			let r = o * 480, u = s * 270, d = n * c * .7, f = e === "accent" ? i : e, p = t.createRadialGradient(r, u, 0, r, u, d);
			p.addColorStop(0, Wu(f, l * (a ? .75 : 1))), p.addColorStop(1, Wu(f, 0)), t.fillStyle = p, t.fillRect(0, 0, 480, 270);
		}
		return Uu[o] = e.toDataURL("image/png");
	} catch {
		return Uu[o] = "";
	}
}
var Ku = (e) => e.poster_path ? Hu() + "w342" + e.poster_path : "", qu = (e, t = "w1280") => e.backdrop_path ? Hu() + t + e.backdrop_path : "", Ju = (e) => Y.titleOf ? Y.titleOf(e) : e.title || e.name || "", Yu = (e) => String(e.release_date || e.first_air_date || "").slice(0, 4), Xu = (e) => {
	try {
		return Y.metaLine ? Y.metaLine(e) : Yu(e);
	} catch {
		return Yu(e);
	}
}, Zu = (e, t) => t ? (e % t + t) % t : 0;
function Qu(e, t, n) {
	let r = e.media_type || t;
	return {
		k: r + "-" + e.id,
		type: r,
		id: e.id,
		title: Ju(e),
		year: Yu(e),
		meta: Xu(Object.assign({ media_type: r }, e)),
		vote: e.vote_average ? e.vote_average.toFixed(1) : "",
		overview: e.overview || "",
		poster: Ku(e),
		backdrop: qu(e),
		still: qu(e, "w780"),
		raw: e,
		progress: n || 0,
		imdb: "",
		rt: "",
		rtFresh: !0,
		rank: "",
		rankColor: ""
	};
}
var $u = (e, t) => !!e && !!t && e.type === t.type && e.id === t.id;
async function ed() {
	let e = Y.api, [t, n, r, i, a, o, s, c, l] = await Promise.all([
		e.trending(),
		e.list("movie", "popular"),
		e.list("tv", "popular"),
		e.list("movie", "now_playing"),
		e.list("tv", "on_the_air"),
		e.list("movie", "top_rated"),
		e.list("tv", "top_rated"),
		e.trending("movie", "week").catch(() => []),
		e.trending("tv", "week").catch(() => [])
	]);
	return {
		hero: t.filter((e) => e.backdrop_path).slice(0, 8).map((e) => {
			let t = Qu(e);
			return t.big = Y.heroSrc ? Y.heroSrc(e, !0) : qu(e, "original"), t;
		}),
		rows: [
			["Continue Watching", (Y.LIB || []).filter(Y.isContinue || (() => !1)).map((e) => Qu({
				id: e.id,
				media_type: e.type,
				title: e.title,
				poster_path: e.poster
			}, e.type, Y.progressOf ? Y.progressOf(e) : 0))],
			["Trending Movies This Week", (c.length ? c : t.filter((e) => e.media_type === "movie")).map((e) => Qu(e, "movie"))],
			["Trending Series This Week", (l.length ? l : t.filter((e) => e.media_type === "tv")).map((e) => Qu(e, "tv"))],
			["Popular Movies", n.map((e) => Qu(e, "movie"))],
			["Popular Shows", r.map((e) => Qu(e, "tv"))],
			["In Theaters", i.map((e) => Qu(e, "movie"))],
			["Airing Now", a.map((e) => Qu(e, "tv"))],
			["Top Rated Movies", o.map((e) => Qu(e, "movie"))],
			["Top Rated Shows", s.map((e) => Qu(e, "tv"))]
		].filter(([, e]) => e.length).map(([e, t]) => ({
			title: X(e),
			items: t.slice(0, 20),
			cont: e === "Continue Watching",
			loop: e !== "Continue Watching"
		}))
	};
}
async function td(e) {
	try {
		let t = Y.logoPath ? await Y.logoPath(e.type, e.id) : null;
		return t ? Hu() + "w500" + t : "";
	} catch {
		return "";
	}
}
async function nd(e) {
	try {
		return await Y.api.details(e.type, e.id);
	} catch {
		return null;
	}
}
var Z = /* @__PURE__ */ new Map(), rd = (e) => {
	try {
		return Promise.resolve(e.toDataURL("image/png"));
	} catch {
		return Promise.resolve("");
	}
}, id = { chevR: "M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" }, ad = /* @__PURE__ */ new Set(["chevR", "back"]);
function od(e, t = 64, n = "#ffffff", r = !0) {
	let i = r && (Y.S || {}).lang === "ar" && ad.has(e), a = [
		"i",
		e,
		t,
		n,
		i
	].join(":");
	if (Z.has(a)) return Z.get(a);
	let o = (Y.P || {})[e] || id[e], s = document.createElement("canvas");
	s.width = s.height = t;
	let c = s.getContext("2d");
	i && (c.translate(t, 0), c.scale(-1, 1)), o && (c.scale(t / 24, t / 24), c.fillStyle = n, c.fill(new Path2D(o)));
	let l = rd(s);
	return Z.set(a, l), l;
}
function sd(e = 96) {
	let t = Y.activeProfile ? Y.activeProfile() : null, n = [
		"a",
		t && t.id,
		t && t.avatar,
		t && t.avatarUrl,
		e
	].join(":");
	if (Z.has(n)) return Z.get(n);
	let r = new Promise((n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d"), a = () => rd(r).then(n), o = t && (t.avatarUrl || (Y.avatarSrc ? Y.avatarSrc(t.avatar, "png") : null));
		if (o) {
			let t = new Image();
			t.crossOrigin = "anonymous", t.onload = () => {
				try {
					i.drawImage(t, 0, 0, e, e);
				} catch {}
				a();
			}, t.onerror = a, t.src = o;
			return;
		}
		let s = Y.AVATAR_MAP || {}, c = t && s[t.avatar] || (Y.AVATARS_ANIMATED || [])[0] || [
			"",
			"🙂",
			"#3A2D8F",
			"#120B3D"
		], l = i.createLinearGradient(0, 0, e, e);
		l.addColorStop(0, c[2]), l.addColorStop(1, c[3]), i.fillStyle = l, i.fillRect(0, 0, e, e), i.font = Math.round(e * .56) + "px sans-serif", i.textAlign = "center", i.textBaseline = "middle", i.fillText(c[1], e / 2, e / 2 + e * .04), a();
	});
	return Z.set(n, r), r;
}
async function cd(e) {
	let [t, n] = await Promise.all([Cd([e]).catch(() => [e]), Y.ageRating ? Y.ageRating(e.type, e.id).catch(() => null) : null]), r = t[0] || e;
	return [
		String(e.meta || "").replace(/\s*•\s*/g, " · "),
		r.imdb ? "IMDb " + r.imdb : "",
		r.rt ? "🍅 " + r.rt : "",
		n && n.label ? n.label : ""
	].filter(Boolean).join(" · ");
}
async function ld(e, t) {
	let n = Hu() + "w300" + e;
	if (t && Y.WHITE_INK && Y.WHITE_INK.has(t) && Y.whiteInk) return {
		url: await Y.whiteInk(n).catch(() => n),
		plate: !1
	};
	let r = Y.logoLook ? await Y.logoLook(e).catch(() => "color") : "color";
	if (r !== "white") return {
		url: n,
		plate: r === "plate"
	};
	let i = ["w", e].join(":");
	return Z.has(i) || Z.set(i, new Promise((e) => {
		let t = new Image();
		t.crossOrigin = "anonymous", t.onload = () => {
			try {
				let n = document.createElement("canvas");
				n.width = t.width, n.height = t.height;
				let r = n.getContext("2d");
				r.drawImage(t, 0, 0), r.globalCompositeOperation = "source-in", r.fillStyle = "#ffffff", r.fillRect(0, 0, n.width, n.height), e(n.toDataURL("image/png"));
			} catch {
				e(n);
			}
		}, t.onerror = () => e(n), t.src = n;
	})), {
		url: await Z.get(i),
		plate: !1
	};
}
function ud(e, t, n, r) {
	let i = Promise.race([td(e).catch(() => ""), new Promise((e) => setTimeout(() => e(""), 1500))]), a = async (a) => {
		if (!a || !t()) return;
		let o = await i;
		t() && (n({
			open: !0,
			wide: a.replace("/w1280/", "/w780/"),
			logo: o || "",
			about: e.overview || ""
		}), cd(e).then((e) => {
			t() && e && n({ info: e });
		}), window.LumioFast && window.LumioFast.trailerFor(e, t, r));
	};
	e.backdrop ? a(e.backdrop) : nd(e).then((e) => a(e ? qu(e) : "")).catch(() => {});
}
var dd = {
	d_1960: {
		font: "700 {s}px cursive",
		fill: ["#FFF3B0"],
		shadow: [
			3,
			3,
			0,
			"#FF2E93"
		]
	},
	d_1970: {
		font: "italic 900 {s}px Georgia, serif",
		fill: [
			"#FFE08A",
			"#F4A261",
			"#E76F51"
		],
		shadow: [
			3,
			3,
			0,
			"#3A1606"
		]
	},
	d_1980: {
		font: "italic 900 {s}px lumio, sans-serif",
		fill: [
			"#7DF9FF",
			"#ffffff",
			"#FF4FD8"
		],
		shadow: [
			0,
			0,
			8,
			"#FF2E93"
		]
	},
	d_1990: {
		font: "700 {s}px ui-monospace, monospace",
		fill: ["#ffffff"],
		shadow: [
			4,
			0,
			0,
			"#EE4266"
		]
	},
	d_2000: {
		font: "800 {s}px lumio, sans-serif",
		fill: [
			"#ffffff",
			"#B8C4D6",
			"#ffffff",
			"#8A9BB5"
		],
		shadow: [
			0,
			3,
			4,
			"#0A2346"
		]
	},
	d_2010: {
		font: "300 {s}px lumio, sans-serif",
		fill: ["#ffffff"],
		shadow: [
			0,
			2,
			8,
			"rgba(0,0,0,.4)"
		]
	},
	d_2020: {
		font: "700 {s}px lumio, sans-serif",
		fill: [
			"#7DF9FF",
			"#C084FC",
			"#F9A8D4"
		],
		shadow: [
			0,
			2,
			5,
			"#07263A"
		],
		across: !0
	}
};
function fd(e, t, n) {
	let r = [
		"d",
		e,
		t,
		n
	].join(":");
	if (Z.has(r)) return Z.get(r);
	let i = dd[e] || dd.d_2010, a = document.createElement("canvas"), o = a.getContext("2d"), s = i.font.replace("{s}", 62);
	o.font = s;
	let c = Math.ceil(o.measureText(t).width) + 24, l = 62 + (n ? 30 : 16);
	a.width = c * 2, a.height = l * 2, o.scale(2, 2), o.font = s, o.textBaseline = "top";
	let [u, d, f, p] = i.shadow;
	o.shadowOffsetX = u, o.shadowOffsetY = d, o.shadowBlur = f, o.shadowColor = p;
	let m = i.across ? o.createLinearGradient(4, 0, c - 8, 0) : o.createLinearGradient(0, 4, 0, 66);
	i.fill.forEach((e, t) => m.addColorStop(i.fill.length > 1 ? t / (i.fill.length - 1) : 0, e)), o.fillStyle = m, o.fillText(t, 4, 4), n && (o.shadowColor = "rgba(0,0,0,.5)", o.shadowOffsetX = 0, o.shadowOffsetY = 1, o.shadowBlur = 3, o.font = "700 20px lumio, sans-serif", o.fillStyle = "rgba(255,255,255,.85)", o.fillText(n, 6, 68));
	let h = rd(a);
	return Z.set(r, h), h;
}
function pd(e, t = 96) {
	let n = [
		"e",
		e,
		t
	].join(":");
	if (Z.has(n)) return Z.get(n);
	let r = document.createElement("canvas");
	r.width = r.height = t;
	let i = r.getContext("2d");
	i.font = Math.round(t * .8) + "px sans-serif", i.textAlign = "center", i.textBaseline = "middle", i.fillText(e, t / 2, t / 2 + t * .05);
	let a = rd(r);
	return Z.set(n, a), a;
}
var md = import.meta.url.replace(/tv\/fast\/[^/]*$/, "") + "marks/", hd = (e) => md + e + ".webp", gd = (e, t, n) => Object.assign({
	k: e + ":" + t.key,
	kind: e,
	key: t.key,
	href: "#/catalog/" + e + "/" + t.key,
	grad: {
		top: t.c1 || "#333344",
		bottom: t.c2 || "#111118"
	},
	pic: "",
	logo: "",
	emoji: "",
	sub: "",
	logoOnly: !1
}, n);
async function _d() {
	return [
		["Streaming Services", (await Promise.resolve(Y.loadServices ? Y.loadServices() : []).catch(() => []) || []).filter((e) => e.logo).map((e) => gd("service", e, {
			name: e.name,
			sub: X("Streaming now"),
			logo: Hu() + "w154" + e.logo,
			svc: e
		}))],
		["Discover", (Y.DISCOVER || []).map((e) => gd("discover", e, {
			name: X(e.name),
			sub: X(e.sub || ""),
			art: ["discover", e.key],
			emoji: hd(e.key),
			cat: ["discover", e.key]
		}))],
		["Franchises", (Y.FRANCHISES || []).map((e) => gd("franchise", e, {
			name: X(e.name),
			sub: X("Every saga, film by film"),
			art: ["tile", e.key],
			cat: ["franchise", e.key]
		}))],
		["Genres", (Y.GENRES || []).map((e) => gd("genre", e, {
			name: X(e.name),
			sub: X("Something for every mood"),
			art: ["genres", e.key],
			emoji: hd(e.key),
			cat: ["genre", e.key]
		}))],
		["Production Studios", (Y.STUDIOS || []).map((e) => gd("studio", e, {
			name: e.name,
			logoOnly: !0,
			art: ["logo", e.key],
			cat: ["studio", e.key]
		}))],
		["Decades", (Y.DECADES || []).map((e) => gd("decade", e, {
			name: X(e.label),
			sub: X("Movies from every era"),
			art: ["decades", e.key],
			emoji: hd(e.key),
			cat: ["decade", e.key]
		}))]
	].filter(([, e]) => e.length).map(([e, t]) => ({
		title: X(e),
		items: t,
		tiles: !0
	}));
}
async function vd(e, t) {
	let n = {};
	t(await Promise.all(e.items.map(async (e) => {
		let t = Object.assign({}, e, { k: e.k + "+" });
		try {
			if (e.em && (t.emoji = await pd(e.em)), e.kind === "franchise" && Y.franchiseLogo) {
				let n = await Y.franchiseLogo(e.key).catch(() => null);
				if (n) {
					let r = n.startsWith("/") ? Hu() + "w300" + n : n;
					t.nameLogo = Y.WHITE_INK && Y.WHITE_INK.has(e.key) && Y.whiteInk ? await Y.whiteInk(r).catch(() => r) : r;
				}
			}
			if (e.dec && (t.label = await fd(e.key, e.name, e.sub)), e.svc) {
				let n = e.svc, r = Y.SHOWCASE || {}, i = n.key + "|" + Y.serviceQuery(n);
				t.shows = (await (r[i] || (r[i] = Y.serviceTop10(n).then((e) => Y.showcaseMix(e.tv.items, e.movie.items)))).catch(() => []) || []).map((e) => ({
					pic: Hu() + "w780" + e.backdrop_path,
					title: X("Now") + ": " + Ju(e)
				}));
			}
			if (e.art) {
				let [r, i] = e.art;
				if (r === "tile" || r === "logo") {
					let e = Y.tileArt ? await Y.tileArt(i) : null;
					e && (r === "logo" ? t.logo = (await ld(e, i)).url : t.pic = Hu() + "w780" + e);
				} else {
					n[r] = n[r] || (Y.rowArt ? Y.rowArt(r) : Promise.resolve({}));
					let e = (await n[r])[i];
					e && (t.pic = Hu() + "w780" + e);
				}
			}
		} catch {}
		return t;
	})));
}
async function yd(e, t, n = "w500") {
	let r = [];
	if (e === "service") {
		let e = (await Promise.resolve(Y.loadServices ? Y.loadServices() : []).catch(() => []) || []).find((e) => e.key === t);
		if (e) {
			let t = Y.SHOWCASE || {}, n = e.key + "|" + Y.serviceQuery(e);
			r = await (t[n] || (t[n] = Y.serviceTop10(e).then((e) => Y.showcaseMix(e.tv.items, e.movie.items)))).catch(() => []);
		}
	} else Y.catPicks && (r = await Y.catPicks(e, t).catch(() => []));
	return (r || []).filter((e) => e.backdrop_path).map((e) => ({
		pic: Hu() + n + e.backdrop_path,
		title: X("Now") + ": " + Ju(e)
	}));
}
async function bd(e, t) {
	let n = Y.catalogInfo ? Y.catalogInfo(e, t) : null;
	if (!n) return null;
	let r = X, i = (Y.S || {}).lang === "ar";
	if (n.service) {
		let e = (await Promise.resolve(Y.loadServices()).catch(() => []) || []).find((e) => e.key === t) || n.service, r = Y.serviceQuery(e);
		Object.assign(n, {
			service: e,
			mq: r,
			tq: r
		});
	}
	let a = n.service || n.studio ? n.title : r(n.title), o = n.studio ? `${r("Films from")} ${n.title}` : n.decade ? i ? `${r("The best films of the")} ${r(n.title)}` : `The best films of the ${n.title}` : n.service ? `${r("Streaming now on")} ${n.title}` : n.genre ? i ? `أفضل عناوين ${r(n.title)}` : n.sub : r(n.sub || ""), s = (n.sorts || Y.SORTS || []).map((e) => ({
		k: e[0],
		label: r(e[1]),
		raw: e
	})), c = n.mq != null && n.tq != null ? [{
		k: "movie",
		label: r("Movies")
	}, {
		k: "tv",
		label: r("Shows")
	}] : [], l = Promise.resolve("");
	n.row && Y.rowArt && e !== "discover" ? l = Y.rowArt(n.row).then((e) => e && e[t] ? Hu() + "w1280" + e[t] : "").catch(() => "") : n.franchise && Y.tileArt && (l = Y.tileArt(n.franchise.key).then((e) => e ? Hu() + "w1280" + e : "").catch(() => ""));
	let u = Promise.resolve("");
	return n.service && n.service.logo ? u = Promise.resolve(Hu() + "w300" + n.service.logo) : n.studio && Y.tileArt ? u = Y.tileArt(n.studio.key).then((e) => e ? ld(e, n.studio.key).then((e) => e.url) : "").catch(() => "") : n.franchise && Y.franchiseLogo && (u = Y.franchiseLogo(n.franchise.key).then(async (e) => {
		if (!e) return "";
		let t = e.startsWith("/") ? Hu() + "w500" + e : e;
		return Y.WHITE_INK && Y.WHITE_INK.has(n.franchise.key) && Y.whiteInk ? Y.whiteInk(t).catch(() => t) : t;
	}).catch(() => "")), {
		logoIsName: !!n.franchise,
		kind: e,
		key: t,
		info: n,
		title: a,
		sub: o,
		types: c,
		sorts: n.sortable ? s : [],
		allSorts: n.sorts || Y.SORTS,
		type: n.mq == null ? "tv" : "movie",
		pic: l,
		logo: u,
		grad: {
			top: n.c1 || "#333344",
			bottom: n.c2 || "#0b0b10"
		},
		emoji: !n.genre && !n.service && n.emoji ? n.emoji : ""
	};
}
async function xd(e, t, n, r) {
	return (await Y.catalogPage(e.kind, e.key, e.info, e.allSorts, t, n, r) || []).filter((e) => e.poster_path).map((e) => Qu(e, e.media_type || t));
}
function Sd(e, t) {
	let n = e.info.service, r = Y.serviceQuery(n), i = Y.SORTS || [], a = [
		"top-movie",
		"top-tv",
		"new-movie",
		"new-tv",
		"pop-movie",
		"pop-tv"
	], o = {
		new: {
			movie: "Newest movies on",
			tv: "Newest series on"
		},
		pop: {
			movie: "Popular movies on",
			tv: "Popular series on"
		}
	}, s = (e, r, i, o) => t(a.indexOf(e), {
		title: X(r) + " " + n.name,
		loop: !o,
		items: i.filter((e) => e.poster_path).slice(0, o ? 10 : 20).map((t, r) => Object.assign(Qu(t, t.media_type || e.split("-")[1]), o ? {
			rank: String(r + 1),
			rankColor: n.c1
		} : {}))
	});
	Y.serviceTop10 && Y.serviceTop10(n).then((e) => ["movie", "tv"].forEach((t) => s("top-" + t, Y.top10Label(t, e[t].source), e[t].items, !0))).catch(() => {});
	let c = {
		new: i.find((e) => e[0] === "new"),
		pop: i.find((e) => e[0] === "popular")
	};
	for (let e of ["new", "pop"]) for (let t of ["movie", "tv"]) Y.api.discover(t, r, t === "movie" ? c[e][2] : c[e][3], 1).catch(() => []).then((n) => s(e + "-" + t, o[e][t], n, !1));
}
async function Cd(e) {
	if (!Y.scoresFor || !e.length) return e;
	let t = e.map((e) => Y.scoreKey(e.type, e.id)), n = await Y.scoresFor(t).catch(() => ({}));
	return e.map((e, r) => wd(e, n[t[r]]));
}
function wd(e, t) {
	if (!t) return e;
	let n = typeof t.rt == "number" ? Math.round(Math.min(100, Math.max(0, t.rt))) : null;
	return Object.assign({}, e, {
		imdb: typeof t.imdb == "number" && t.imdb > 0 ? t.imdb.toFixed(1) : "",
		rt: n == null ? "" : n + "%",
		rtFresh: n == null || n >= 60
	});
}
function Td(e, t) {
	let n = !1, r = e.map((e) => {
		let r = !e.kind && !e.imdb && !e.rt && t[Y.scoreKey(e.type, e.id)];
		if (!r) return e;
		n = !0;
		let i = wd(e, r);
		return i.k += "*", i;
	});
	return n ? r : null;
}
function Ed() {
	let e = Y.S || {}, t = [], n = [
		["#2563EB", "#0B1E45"],
		["#9333EA", "#2A0B45"],
		["#0D9488", "#052A26"],
		["#EA580C", "#3A1505"]
	], r = e.favs || [], i = e.recents || [];
	return r.length && t.push({
		k: "my:fav",
		scene: "tv_fav",
		group: "",
		label: X("Favourites"),
		em: "❤️",
		c1: "#E11D48",
		c2: "#3A0614",
		count: String(r.length)
	}), i.length && t.push({
		k: "my:recent",
		scene: "tv_recent",
		group: "",
		label: X("Recently watched"),
		em: "🕘",
		c1: "#0E7490",
		c2: "#071A2E",
		count: String(i.length)
	}), (e.iptv || []).forEach((e, r) => t.push({
		k: "src:" + e.id,
		scene: "tv_playlist",
		group: X("My playlists"),
		label: e.name,
		em: e.kind === "xtream" ? "🔐" : "📃",
		c1: n[r % 4][0],
		c2: n[r % 4][1],
		count: ""
	})), t.push({
		k: "add",
		group: X("My playlists"),
		label: X("Add a TV subscription"),
		em: "➕",
		c1: "#2A2A34",
		c2: "#15151B",
		count: X("Playlist link or login")
	}), (Y.TV_COUNTRIES || []).forEach((e) => t.push({
		k: "free:" + e.key,
		scene: "tv_" + e.key,
		group: X("Countries"),
		label: X(e.name),
		em: e.emoji,
		c1: e.c1,
		c2: e.c2,
		count: ""
	})), (Y.TV_CATS || []).forEach((e) => t.push({
		k: "free:" + e.key,
		scene: "tv_" + e.key,
		group: X("Categories"),
		label: X(e.name),
		em: e.emoji,
		c1: e.c1,
		c2: e.c2,
		count: ""
	})), t;
}
async function Dd(e) {
	let t = Y.S || {}, [n, r] = [e.slice(0, e.indexOf(":")), e.slice(e.indexOf(":") + 1)], i = [];
	if (n === "my") i = ((r === "fav" ? t.favs : t.recents) || []).map(Y.savedToCh);
	else if (n === "free") {
		let e = [...Y.TV_COUNTRIES || [], ...Y.TV_CATS || []].find((e) => e.key === r);
		i = e ? await Y.freeChannels(e) : [];
	} else if (n === "src") {
		let e = (t.iptv || []).find((e) => e.id === r);
		i = e ? await Y.sourceChannels(e) : [];
	}
	let a = Y.cleanName || ((e) => e), o = i.map((e, t) => {
		let n = a(e.name), r = Y.chNote ? Y.chNote(e.name) : "";
		return {
			k: t + ":" + e.url,
			i: t,
			name: n,
			logo: e.logo || "",
			groups: e.groups || [],
			sub: [e.groups && e.groups[0], r].filter(Boolean).map((e) => X(e)).join(" · "),
			ini: n.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 3).toUpperCase()
		};
	}), s = {};
	o.forEach((e) => e.groups.forEach((e) => {
		s[e] = (s[e] || 0) + 1;
	}));
	let c = Object.entries(s).sort((e, t) => t[1] - e[1]).slice(0, 30).map((e) => e[0]);
	return {
		raw: i,
		chans: o,
		groups: c
	};
}
function Od(e) {
	let t = Y.S;
	!t || bf(e).length < 2 || (t.recentSearches = Sf(t.recentSearches, e, Date.now()), Y.saveSettings());
}
function kd(e) {
	let t = Y.S;
	t && (t.recentSearches = Cf(t.recentSearches, e), Y.saveSettings());
}
function Ad() {
	let e = Y.S;
	e && (e.recentSearches = [], Y.saveSettings());
}
var jd = (e) => bf(e) ? Tf((Y.S || {}).recentSearches, e) : wf((Y.S || {}).recentSearches);
async function Md() {
	let e = (await Y.api.trending("all", "week").catch(() => []) || []).filter((e) => e.poster_path && (e.media_type === "movie" || e.media_type === "tv")).slice(0, 10).map((e) => Qu(e, e.media_type));
	return e.length ? {
		title: X("Trending this week"),
		items: e
	} : null;
}
async function Nd(e) {
	return (await Y.api.search(e).catch(() => []) || []).filter((e) => e.poster_path && (e.media_type === "movie" || e.media_type === "tv")).map((e) => Qu(e, e.media_type));
}
function Pd(e) {
	return [[...e ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي" : "abcdefghijklmnopqrstuvwxyz"].map((e) => ({
		k: e,
		label: e,
		ch: e
	})), [..."0123456789"].map((e) => ({
		k: e,
		label: e,
		ch: e
	})).concat([
		{
			k: "space",
			label: X("Space"),
			ch: " "
		},
		{
			k: "del",
			label: "⌫",
			del: !0
		},
		{
			k: "clear",
			label: X("Clear"),
			clear: !0
		},
		{
			k: "abc",
			label: e ? "ABC" : "عربي",
			swap: !0
		}
	])];
}
var Fd = [
	["watchlist", "My List"],
	["continue", "Continue watching"],
	["upcoming", "Coming up"],
	["history", "History"]
], Id = () => Fd.map(([e, t]) => ({
	k: e,
	label: X(t)
})), Ld = (e, t) => Qu({
	id: e.id,
	media_type: e.type,
	title: e.title,
	name: e.title,
	poster_path: e.poster,
	backdrop_path: e.backdrop || null
}, e.type, t);
function Rd(e) {
	return (Y.libShelf ? Y.libShelf(e) : []).filter((e) => e.poster).map((t) => Ld(t, e === "watchlist" ? 0 : Y.progressOf(t)));
}
async function zd() {
	let e = /* @__PURE__ */ new Date(), t = `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, n = Y.upCandidates(Y.LIB || []), r = [];
	for (let e = 0; e < n.length; e += 5) {
		let i = await Promise.all(n.slice(e, e + 5).map((e) => Y.upNext(e.type, e.id).then((n) => Y.upItem(e, n, t), () => null)));
		r.push(...i.filter(Boolean));
	}
	return Y.upGroups(r, t).map((e) => ({
		title: X(e.bucket),
		items: e.items.filter((e) => e.poster).map((e) => Object.assign(Ld(e, 0), { year: [e.season == null ? "" : `S${e.season} E${e.episode}`, e.date].filter(Boolean).join(" · ") }))
	})).filter((e) => e.items.length);
}
function Bd(e, t) {
	let n = [
		"m",
		e,
		t || ""
	].join(":");
	if (Z.has(n)) return Z.get(n);
	let r = document.createElement("canvas"), i = r.getContext("2d");
	r.width = 448, r.height = 252, i.fillStyle = t || e, i.fillRect(0, 0, 448, 252), t && (i.beginPath(), i.moveTo(0, 0), i.lineTo(448 * .56, 0), i.lineTo(197.12, 252), i.lineTo(0, 252), i.closePath(), i.fillStyle = e, i.fill());
	let a = i.createLinearGradient(0, 0, 0, 252);
	a.addColorStop(0, "rgba(255,255,255,.06)"), a.addColorStop(1, "rgba(0,0,0,.28)"), i.fillStyle = a, i.fillRect(0, 0, 448, 252);
	let o = rd(r);
	return Z.set(n, o), o;
}
var Vd = (e) => (Y.S || {}).lang === "ar" ? e.ar : e.name, Hd = (e) => e.short || e.name, Ud = (e) => String(e.short || e.name || "").replace(/[^\p{L}\p{N}]/gu, "").slice(0, 3).toUpperCase(), Wd = () => Y.soccerMatches().catch(() => []);
function Gd(e) {
	let t = (Y.LEAGUES || []).filter((t) => e.some((e) => e.league.key === t.key));
	return t.length > 1 ? [{
		key: "",
		label: X("All competitions")
	}, ...t.map((e) => ({
		key: e.key,
		label: Vd(e)
	}))] : [];
}
async function Kd(e, t) {
	let n = e.filter((e) => !t || e.league.key === t), r = (Y.S || {}).teams || [], i = new Set(r.map((e) => String(e.id))), a = await pd("⭐", 40), o = async (e) => {
		let t = e.upcoming || e.home.score == null ? Y.kickoff(e.start) : `${e.home.score} - ${e.away.score}`, n = e.live ? X("Live now") : e.finished ? `${e.detail || "FT"} · ${Y.dayLabel(e.start)}` : `${Y.dayLabel(e.start)} ${Y.kickoff(e.start)}`;
		return {
			k: "m" + e.id,
			kind: "match",
			m: e,
			bg: await Bd(Y.teamColor(e.home.color, e.home.id), Y.teamColor(e.away.color, e.away.id)),
			crestA: e.home.logo || "",
			crestB: e.away.logo || "",
			iniA: Ud(e.home),
			iniB: Ud(e.away),
			mid: t,
			live: e.live ? e.clock || e.detail || X("LIVE") : "",
			name: `${Hd(e.home)} ${X("vs")} ${Hd(e.away)}`,
			star: i.has(e.home.id) || i.has(e.away.id) ? a : "",
			when: `${n} · ${Vd(e.league)}`
		};
	}, s = async (t) => {
		let n = String(t.id), r = e.filter((e) => (e.home.id === n || e.away.id === n) && !e.finished).sort((e, t) => e.start - t.start)[0], i = r && (r.home.id === n ? r.away : r.home), a = r ? r.live ? `${X("Live now")} ${r.home.score}-${r.away.score}` : `${Y.dayLabel(r.start)} ${Y.kickoff(r.start)} · ${X("vs")} ${Hd(i)}` : X("No matches in the next few days");
		return {
			k: "t" + n,
			kind: "team",
			tm: t,
			bg: await Bd(Y.teamColor(t.color, t.id)),
			crest: t.logo || "",
			iniA: Ud(t),
			live: r && r.live ? r.clock || X("LIVE") : "",
			name: t.name,
			when: a
		};
	}, c = {
		k: "add",
		kind: "add",
		plus: await od("plus", 88),
		name: X("Add"),
		when: X(r.length ? "Follow another team" : "Follow a team for reminders")
	}, l = Y.soccerRows(n).map(([e, t]) => ({
		k: e,
		title: X(e),
		list: t.slice(0, 40)
	})), u = [
		...l.slice(0, 2),
		{
			k: "My teams",
			title: X("My teams"),
			teams: r
		},
		...l.slice(2)
	];
	return Promise.all(u.map(async (e) => ({
		k: e.k,
		title: e.title,
		items: e.teams ? [...await Promise.all(e.teams.map(s)), c] : await Promise.all(e.list.map(o))
	})));
}
function qd(e, t = 26, n = "#ffffff", r = 500) {
	let i = [
		"t",
		e,
		t,
		n,
		r
	].join(":");
	if (Z.has(i)) return Z.get(i);
	let a = document.createElement("canvas"), o = a.getContext("2d"), s = `${r} ${t * 2}px lumio, "Noto Sans Arabic", "Samsung One Arabic", sans-serif`;
	o.font = s, a.width = Math.ceil(o.measureText(e).width) + 8, a.height = Math.ceil(t * 1.4 * 2), o.font = s, o.fillStyle = n, o.textBaseline = "middle", o.fillText(e, 4, a.height / 2);
	let c = a.width / 2, l = a.height / 2, u = rd(a).then((e) => ({
		src: e,
		w: c,
		h: l
	}));
	return Z.set(i, u), u;
}
var Jd = (e, t, n) => {
	let r = parseInt(String(e).slice(1, 7), 16) || 0, i = parseInt(t.slice(1), 16);
	return `rgb(${[
		16,
		8,
		0
	].map((e) => Math.round((r >> e & 255) * (1 - n) + (i >> e & 255) * n)).join(",")})`;
}, Yd = (e, t) => `${e} ${t}px lumio, "Noto Sans Arabic", "Samsung One Arabic", sans-serif`;
function Xd({ tint: e = "#2EE6D6", label: t, sub: n = "", left: r = "", progress: i = 0, h: a = 81 }) {
	let o = [
		"pill",
		e,
		t,
		n,
		r,
		Math.round(i * 100),
		a
	].join(":");
	if (Z.has(o)) return Z.get(o);
	let s = document.createElement("canvas"), c = s.getContext("2d"), l = (Y.inkOn ? Y.inkOn(e) : "#000000") || "#000000", u = a - 21;
	c.font = Yd(800, 54);
	let d = c.measureText(t).width / 2;
	c.font = Yd(700, 40);
	let f = n ? c.measureText(n).width / 2 : 0;
	c.font = Yd(700, 38);
	let p = r ? c.measureText(r).width / 2 : 0, m = Math.ceil(10 + u + 15 + d + (n ? 12 + f : 0) + (r ? 15 + p + 30 : 0) + 30);
	s.width = m * 2, s.height = a * 2, c.scale(2, 2);
	let h = c.createLinearGradient(0, 0, 0, a);
	h.addColorStop(0, e), h.addColorStop(1, Jd(e, "#000000", .2)), lf(c, 0, 0, m, a, a / 2), c.fillStyle = h, c.fill();
	let g = 10 + u / 2, _ = a / 2;
	c.beginPath(), c.arc(g, _, u / 2, 0, Math.PI * 2), c.fillStyle = "#0B0B0F", c.fill(), i > 0 && (c.lineWidth = 4.5, c.strokeStyle = "rgba(255,255,255,.18)", c.beginPath(), c.arc(g, _, u / 2 - 4, 0, Math.PI * 2), c.stroke(), c.strokeStyle = e, c.lineCap = "round", c.beginPath(), c.arc(g, _, u / 2 - 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, Math.max(.03, i))), c.stroke());
	let v = u * .2;
	c.beginPath(), c.moveTo(g - v * .75, _ - v), c.lineTo(g + v * 1.05, _), c.lineTo(g - v * .75, _ + v), c.closePath(), c.fillStyle = "#ffffff", c.fill();
	let y = 10 + u + 15;
	c.textBaseline = "middle", c.fillStyle = l, c.font = Yd(800, 27), c.fillText(t, y, _ + 1), y += d, n && (y += 12, c.globalAlpha = .62, c.font = Yd(700, 20), c.fillText(n, y, _ + 1), c.globalAlpha = 1, y += f), r && (y += 15, lf(c, y, _ - 16, p + 30, 32, 16), c.globalAlpha = .14, c.fill(), c.globalAlpha = 1, c.font = Yd(700, 19), c.fillText(r, y + 15, _ + 1));
	let b = rd(s).then((e) => ({
		src: e,
		w: m,
		h: a
	}));
	return Z.set(o, b), b;
}
async function Zd(e, t, n, r = !1, i = 81) {
	let a = [
		"glass",
		e,
		t,
		n,
		r,
		i
	].join(":");
	if (Z.has(a)) return Z.get(a);
	let o = (async () => {
		let a = document.createElement("canvas"), o = a.getContext("2d");
		o.font = Yd(700, 52);
		let s = o.measureText(n).width / 2, c = Math.ceil((e ? 72 : 30) + s + 30);
		if (a.width = c * 2, a.height = i * 2, o.scale(2, 2), lf(o, 1, 1, c - 2, i - 2, (i - 2) / 2), o.fillStyle = r ? "rgba(255,201,77,.14)" : "rgba(255,255,255,.09)", o.fill(), o.lineWidth = 2, o.strokeStyle = r ? t : "rgba(255,255,255,.16)", o.stroke(), e) {
			let n = await od(e, 72, t), r = await new Promise((e) => {
				let t = new Image();
				t.onload = () => e(t), t.onerror = () => e(null), t.src = n;
			});
			r && o.drawImage(r, 24, (i - 36) / 2, 36, 36);
		}
		return o.textBaseline = "middle", o.fillStyle = "#ffffff", o.font = Yd(700, 26), o.fillText(n, e ? 72 : 30, i / 2 + 1), {
			src: await rd(a).then((e) => e),
			w: c,
			h: i
		};
	})();
	return Z.set(a, o), o;
}
async function Qd(e, t = 76, n = 1100, r = 2, i = "#ffffff") {
	let a = [
		"serif",
		e,
		t,
		n,
		r,
		i
	].join(":");
	if (Z.has(a)) return Z.get(a);
	let o = (async () => {
		let a = /[\u0600-\u06FF]/.test(e) ? `800 ${t}px lumio, "Noto Sans Arabic", sans-serif` : `italic 700 ${t}px "Lumio F playfair", Georgia, serif`;
		try {
			await document.fonts.load(a, e);
		} catch {}
		let o = document.createElement("canvas"), s = o.getContext("2d"), c = a.replace(`${t}px`, `${t * 2}px`);
		s.font = c;
		let l = e.split(/\s+/), u = [], d = "";
		for (let e of l) {
			let t = d ? d + " " + e : e;
			s.measureText(t).width / 2 > n && d ? (u.push(d), d = e) : d = t;
		}
		if (d && u.push(d), u.length > r) {
			u.length = r;
			let e = u[r - 1];
			for (; e && s.measureText(e + "…").width / 2 > n;) e = e.slice(0, -1);
			u[r - 1] = e.trimEnd() + "…";
		}
		let f = Math.round(t * 1.08), p = Math.ceil(Math.max(...u.map((e) => s.measureText(e).width / 2)) + 12), m = f * u.length + Math.round(t * .3);
		return o.width = p * 2, o.height = m * 2, s.font = c, s.fillStyle = i, s.textBaseline = "alphabetic", s.shadowColor = "rgba(0,0,0,.45)", s.shadowBlur = 36, u.forEach((e, n) => s.fillText(e, 8, (f * (n + 1) - Math.round(t * .12)) * 2)), {
			src: await rd(o),
			w: p,
			h: m
		};
	})();
	return Z.set(a, o), o;
}
async function $d(e, t = "#2EE6D6") {
	try {
		let n = e && Y.artTint ? await Y.artTint(e) : null;
		return n ? Y.themed ? Y.themed(n) : n : t;
	} catch {
		return t;
	}
}
var ef = [
	"ar",
	"en",
	"fr",
	"es",
	"de",
	"tr",
	"it",
	"pt",
	"hi",
	"ur",
	"fa",
	"ru",
	"ja",
	"ko",
	"zh"
], tf = (e) => {
	try {
		return new Intl.DisplayNames(["en"], { type: "language" }).of(e);
	} catch {
		return e;
	}
}, nf = {
	listX: 1150,
	listW: 680,
	listTop: 230,
	chipsY: 150,
	leftX: 96,
	prevY: 230,
	prevW: 960,
	prevH: 540,
	tileY: 860,
	tileW: 225,
	tileH: 140,
	tileGap: 20
}, rf = [
	["Watching|group", "#2DD4BF"],
	["Look", "#F472B6"],
	["Sources & Live TV", "#FBBF24"],
	["Account", "#A78BFA"]
], af = (e) => X(e) === e ? e.split("|")[0] : X(e);
async function of() {
	let e = Y.S || {}, t = Y.SET_PAGES || {}, [n, r, i, a] = rf.map((e) => e[1]), o = await od("chevR", 36, "#8a8a9a"), s = async (e, t) => e ? qd(e, 22, t ? "#FFD48A" : "#9a9aaa", t ? 600 : 500) : null, c = async (e, t, n, r, i, a, c) => ({
		kind: "link",
		k: e,
		title: X(t),
		sub: i ? X(i) : "",
		tint: r,
		icon: await od(n, 40, r),
		chev: o,
		right: await s(a, c),
		warn: !!c,
		h: i ? 96 : 84
	}), l = (e) => ({
		kind: "label",
		text: af(rf[e][0]),
		tint: rf[e][1],
		grp: e,
		h: 62
	}), u = (() => {
		try {
			return new Intl.DisplayNames([e.lang === "ar" ? "ar" : "en"], { type: "language" }).of(e.subLang || "ar");
		} catch {
			return e.subLang;
		}
	})(), d = Y.srcSummary ? Y.srcSummary() : {
		text: "",
		warn: !1
	}, f = [{
		kind: "ticket",
		k: "me",
		src: await ff(nf.listW, 214),
		tint: i,
		h: 230
	}];
	f.push(l(0), {
		kind: "step",
		k: "subScale",
		title: X("Subtitle size"),
		tint: n,
		icon: await od("subs", 40, n),
		value: Math.round((e.subScale || 1) * 100) + "%",
		h: 84
	}, await c("playback", t.playback[0], "subs", n, "Player, subtitles and skipping", u)), f.push(l(1), await c("appearance", "Appearance", "palette", r, "Background, colour, font and app icon", X(((Y.BG_THEMES || []).find((t) => t[0] === (Y.bgThemeKey || ((e) => e))(e.bgTheme)) || [, ""])[1])), await c("language", t.language[0], "lang", r, "", e.lang === "ar" ? "العربية" : "English")), f.push(l(2), await c("addons", t.addons[0], "ext", i, "Where titles play from", d.text, d.warn), await c("playlists", "Live TV playlists", "livetv", i, "Your TV subscription's channels", (e.iptv || []).length ? `${e.iptv.length} ${X("playlists")}` : ""), await c("content", t.content[0], "movie", i, "What's popular where you are", Y.regionName ? Y.regionName(e.region) : e.region)), f.push(l(3), await c("profiles", "Profiles", "user", a, "Switch or add a profile", ""), await c("account", t.account[0], "user", a, "Email, sign out and delete account", ""), await c("party", t.party[0], "group", a, "", ""), await c("about", t.about[0], "info", a, "Version and this TV", "")), Y.SESSION && f.push(await c("signout", "Sign out", "logout", "#8a8a9a", "", ""));
	let p = gf(f, nf.listTop + 10, nf.listX, nf.listW), m = await Promise.all([
		[
			"autoNext",
			"playC",
			n,
			"Auto-play",
			"Next episode starts"
		],
		[
			"skip",
			"ffwd",
			n,
			"Skip button",
			e.skipIntro === "auto" ? "Skips by itself" : "Intro and recap"
		],
		[
			"amoled",
			"moon",
			a,
			"Pure black",
			"No glow, true black"
		],
		[
			"subBg",
			"subs",
			i,
			"Subtitle box",
			"Behind subtitles"
		]
	].map(async ([t, n, r, i, a], o) => {
		let s = t === "skip" ? e.skipIntro !== "off" : !!e[t];
		return {
			k: t,
			on: s,
			tint: r,
			x: nf.leftX + o * (nf.tileW + nf.tileGap),
			src: await mf(n, r, X(i), X(s ? a : "Off"), s),
			key: t + s + (t === "skip" ? e.skipIntro : "") + e.lang + sf()
		};
	})), h = nf.listX, g = await Promise.all(rf.map(async ([e, t], n) => ({
		g: n,
		tint: t,
		pic: await qd(af(e), 22, "#ffffff", 700),
		picDim: await qd(af(e), 22, "#9a9aaa", 700)
	})));
	return g.forEach((e) => {
		e.w = Math.round(e.pic.w) + 54, e.x = h, h += e.w + 12;
	}), Object.assign(p, {
		tiles: m,
		chips: g,
		preview: await pf(nf.prevW, nf.prevH),
		glow: sf()
	});
}
var sf = () => {
	let e = Y.S || {};
	return !!e.neonGlow && !e.amoled;
}, cf = (e) => new Promise((t) => {
	if (!e) return t(null);
	let n = new Image();
	n.crossOrigin = "anonymous", n.onload = () => t(n), n.onerror = () => t(null), n.src = e;
}), lf = (e, t, n, r, i, a) => {
	e.beginPath(), e.moveTo(t + a, n), e.arcTo(t + r, n, t + r, n + i, a), e.arcTo(t + r, n + i, t, n + i, a), e.arcTo(t, n + i, t, n, a), e.arcTo(t, n, t + r, n, a), e.closePath();
}, uf = (e, t) => `${e} ${t}px lumio, "Noto Sans Arabic", "Samsung One Arabic", sans-serif`, df = (e) => e.split("").join(" ");
async function ff(e, t) {
	let n = Y.S || {}, r = (Y.activeProfile ? Y.activeProfile() : null) || { name: "" }, i = n.lang === "ar", a = Y.SESSION && Y.dropSeat ? await Y.dropSeat().catch(() => null) : null, o = [
		"tk",
		e,
		t,
		r.id,
		r.name,
		r.avatar,
		r.avatarUrl,
		a && a.seat_no,
		a && a.ends_at,
		a && a.drop_name,
		n.lang
	].join(":");
	if (Z.has(o)) return Z.get(o);
	let s = (async () => {
		let [n, o] = await Promise.all([sd(136).then(cf), cf("drop/mark.png")]), s = document.createElement("canvas");
		s.width = e, s.height = t;
		let c = s.getContext("2d"), l = Math.round(t * .5), u = e - l, d = i ? l : 0, f = (e) => i ? d + u - e : e, p = (e) => i ? e === "left" ? "right" : e === "right" ? "left" : e : e;
		lf(c, 0, 0, e, t, 16), c.save(), c.clip();
		let m = c.createLinearGradient(0, 0, e, t);
		m.addColorStop(0, "#f7eedc"), m.addColorStop(1, "#e9dcc3"), c.fillStyle = m, c.fillRect(0, 0, e, t);
		let h = c.createLinearGradient(0, 0, 0, t);
		h.addColorStop(0, "#a4323d"), h.addColorStop(1, "#7c1c24"), c.fillStyle = h, c.fillRect(i ? 0 : u, 0, l, t);
		let g = i ? l : u;
		c.fillStyle = "rgba(255,255,255,.75)";
		for (let e = 4; e < t; e += 16) c.fillRect(g - 1, e, 3, 9);
		c.restore(), o && (c.fillStyle = "#000", lf(c, f(22) - (i ? 36 : 0), 18, 36, 36, 9), c.fill(), c.drawImage(o, f(22) - (i ? 36 : 0) + 6, 24, 24, 24)), c.textBaseline = "middle", c.fillStyle = "#1b1511", c.font = uf(500, 16), c.textAlign = p("left"), c.fillText(df("LUMIO"), f(68), 37), a && a.drop_name && (c.fillStyle = "#b0141f", c.font = uf(700, 17), c.textAlign = p("right"), c.fillText(a.drop_name, f(u - 22), 37)), n && (c.save(), lf(c, f(22) - (i ? 68 : 0), 74, 68, 68, 17), c.clip(), c.drawImage(n, f(22) - (i ? 68 : 0), 74, 68, 68), c.restore()), c.fillStyle = "#1b1511", c.font = uf(800, 32), c.textAlign = p("left"), c.fillText(r.name || "", f(108), 96, u - 330), c.fillStyle = "#6b5a48", c.font = uf(700, 18), c.fillText(a ? X("Premium membership") : Y.SESSION && Y.SESSION.email || X("Not signed in"), f(108), 126, u - 330), c.fillStyle = "#b0141f", c.font = uf(700, 18), c.textAlign = p("right"), c.fillText(X("Switch profile"), f(u - 22), 110), c.fillStyle = "#b9a98f";
		for (let e = 22; e < u - 22; e += 12) c.fillRect(f(e) - (i ? 7 : 0), t - 46, 7, 1.5);
		let _ = a ? String(a.seat_no).padStart(4, "0") : "", v = a ? Math.max(0, Math.floor((Date.parse(a.ends_at) - Date.now()) / 864e5)) : 0;
		c.fillStyle = "#6b5a48", c.font = uf(500, 17), c.textAlign = p("left"), c.fillText(a ? `${X("Seat")} ${_} · ` + (i ? `باقي ${v} يوم` : `${v} days left`) : X("Not a member yet"), f(22), t - 22), c.save(), c.translate((i ? 0 : u) + l / 2, t / 2), c.rotate((i ? -90 : 90) * Math.PI / 180), c.textAlign = "center", c.fillStyle = "#fff", c.font = uf(800, i ? 28 : 22), c.fillText(a ? i ? X("PREMIUM") : df(df("PREMIUM")) : "LUMIO", 0, _ ? -10 : 0), _ && (c.globalAlpha = .85, c.font = uf(500, 14), c.fillText(`${X("No.")} ${_}`, 0, 18)), c.restore(), c.globalCompositeOperation = "destination-out";
		for (let e of [0, t]) c.beginPath(), c.arc(g, e, 13, 0, Math.PI * 2), c.fill();
		return rd(s);
	})();
	return Z.set(o, s), s;
}
async function pf(e, t) {
	let n = Y.S || {}, r = [
		"pv",
		e,
		t,
		n.subScale,
		n.subBg,
		n.lang
	].join(":");
	if (Z.has(r)) return Z.get(r);
	let i = (async () => {
		let r = await cf("settings-preview.webp"), i = document.createElement("canvas");
		i.width = e, i.height = t;
		let a = i.getContext("2d");
		if (a.fillStyle = "#000", a.fillRect(0, 0, e, t), r) {
			let n = Math.max(e / r.width, t / r.height);
			a.drawImage(r, (e - r.width * n) / 2, (t - r.height * n) / 2, r.width * n, r.height * n);
		}
		let o = a.createLinearGradient(0, t * .55, 0, t);
		o.addColorStop(0, "rgba(0,0,0,0)"), o.addColorStop(1, "rgba(0,0,0,.55)"), a.fillStyle = o, a.fillRect(0, 0, e, t);
		let s = n.lang === "ar", c = X("Live preview");
		a.font = uf(600, 18);
		let l = a.measureText(c).width + 44;
		a.fillStyle = "rgba(0,0,0,.55)", lf(a, s ? e - 16 - l : 16, 16, l, 34, 17), a.fill(), a.fillStyle = Vu().accent, a.beginPath(), a.arc(s ? e - 16 - 18 : 34, 33, 5, 0, Math.PI * 2), a.fill(), a.fillStyle = "#fff", a.textBaseline = "middle", a.textAlign = s ? "right" : "left", a.fillText(c, s ? e - 16 - 30 : 46, 34);
		let u = X("Hell answers to me! For I am DOOM!"), d = Math.round(27 * (n.subScale || 1));
		a.font = uf(600, d), a.textAlign = "center";
		let f = a.measureText(u).width, p = t - 40 - d / 2;
		n.subBg === !1 ? (a.shadowColor = "#000", a.shadowBlur = 8) : (a.fillStyle = "rgba(0,0,0,.72)", lf(a, e / 2 - f / 2 - 10, p - d * .7, f + 20, d * 1.4, 6), a.fill()), a.fillStyle = "#fff", a.fillText(u, e / 2, p);
		try {
			return i.toDataURL("image/jpeg", .86);
		} catch {
			return "";
		}
	})();
	return Z.set(r, i), i;
}
function mf(e, t, n, r, i) {
	let a = nf.tileW, o = nf.tileH, s = sf() && i, c = [
		"tl",
		e,
		t,
		n,
		r,
		i,
		s
	].join(":");
	if (Z.has(c)) return Z.get(c);
	let l = document.createElement("canvas");
	l.width = a, l.height = o;
	let u = l.getContext("2d"), d = (Y.S || {}).lang === "ar";
	lf(u, 1, 1, a - 2, o - 2, 24), u.fillStyle = s ? Wu(t, .12) : "rgba(255,255,255,.05)", u.fill(), u.lineWidth = 1.5, u.strokeStyle = s ? Wu(t, .5) : "rgba(255,255,255,.07)", u.stroke();
	let f = (Y.P || {})[e];
	f && (u.save(), u.translate(d ? a - 20 - 34 : 20, 22), u.scale(34 / 24, 34 / 24), u.fillStyle = i ? t : "#6e6e80", u.fill(new Path2D(f)), u.restore());
	let p = d ? 20 : a - 20 - 62;
	lf(u, p, 22, 62, 36, 18), u.fillStyle = i ? t : "rgba(255,255,255,.18)", u.fill(), u.fillStyle = "#fff", u.beginPath(), u.arc(i === d ? p + 18 : p + 62 - 18, 40, 13, 0, Math.PI * 2), u.fill(), u.textBaseline = "middle", u.textAlign = d ? "right" : "left";
	let m = d ? a - 20 : 20;
	u.fillStyle = i ? "#fff" : "#9a9aaa", u.font = uf(700, 22), u.fillText(n, m, o - 50, a - 40), u.fillStyle = s ? t : i ? "rgba(255,255,255,.62)" : "rgba(255,255,255,.4)", u.font = uf(500, 16), u.fillText(r, m, o - 22, a - 40);
	let h = rd(l);
	return Z.set(c, h), h;
}
async function hf(e) {
	let t = Y.S || {}, n = Y.SET_PAGES || {}, r = (e, t) => ({
		kind: "label",
		text: X(e).toUpperCase(),
		h: 62
	}), i = (e, n, r) => ({
		kind: "chips",
		k: e,
		title: X(n),
		sub: X(r),
		val: t[e] || "off",
		h: 150,
		opts: [
			"off",
			"button",
			"auto"
		].map((e) => ({
			v: e,
			label: X({
				off: "Off",
				button: "Button",
				auto: "Auto"
			}[e])
		}))
	}), a = (e, n, r) => ({
		kind: "switch",
		k: e,
		title: X(n),
		sub: r ? X(r) : "",
		on: !!t[e],
		h: r ? 96 : 80
	}), o = [{
		kind: "title",
		text: X((n[e] || [e])[0]),
		h: 84,
		back: await od("back", 40, "#ffffff")
	}];
	if (e === "language") o.push({
		kind: "chips",
		k: "lang",
		title: X("App language"),
		sub: X("Movie and show titles always stay in English"),
		val: t.lang === "ar" ? "ar" : "en",
		h: 150,
		opts: [{
			v: "en",
			label: "English"
		}, {
			v: "ar",
			label: "",
			pic: await qd("العربية", 25, "#ffffff"),
			picOn: await qd("العربية", 25, "#000000")
		}]
	});
	else if (e === "playback") {
		o.push(r("Skipping"), i("skipIntro", "Skip intros", "Opening titles and theme songs"), i("skipRecap", "Skip recaps", "“Previously on…” at the start of episodes"), i("skipCredits", "Skip credits", "Shows “Next Episode” on series"), a("skipNudity", "Auto-skip nudity scenes", "Skips scenes in filter files you import, and scenes you mark yourself in the player under Scenes"), r("Player"), a("autoNext", "Auto-play next episode"), {
			kind: "step",
			k: "subScale",
			title: X("Subtitle size"),
			value: Math.round((t.subScale || 1) * 100) + "%",
			h: 80
		});
		let e = String(t.subLang || "ar").slice(0, 3).toLowerCase(), n = ef.includes(e) ? ef : [e, ...ef];
		o.push({
			kind: "chips",
			k: "subLang",
			title: X("Preferred subtitle language"),
			sub: "",
			val: e,
			h: 128,
			opts: n.map((e) => ({
				v: e,
				label: tf(e)
			}))
		});
	} else if (e === "about") {
		let e = ((document.querySelector("script[src*=\"app.js\"]") || { getAttribute: () => "" }).getAttribute("src") || "").split("v=")[1] || "", t = (getComputedStyle(document.documentElement).getPropertyValue("--z") || "").trim() || 1, n = (e) => e === "lumio.fasthome" ? localStorage.getItem(e) !== "0" : localStorage.getItem(e) === "1";
		o.push({
			kind: "info",
			title: "Lumio for Samsung TV",
			sub: `${X("Version")} ${e}`,
			icon: await od("info", 40, "#64748B"),
			h: 92
		}, {
			kind: "info",
			title: X("This TV"),
			sub: `${navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 110)} · ${innerWidth}×${innerHeight} · ${t}×`,
			h: 92
		}, r("Speed"), {
			kind: "switch",
			k: "lumio.fasthome",
			store: !0,
			title: X("Fast home"),
			sub: X("Home drawn straight on the TV’s graphics chip (Lightning) instead of as a web page"),
			on: n("lumio.fasthome"),
			h: 96
		}, {
			kind: "switch",
			k: "lumio.speedmeter",
			store: !0,
			title: X("Speed meter"),
			sub: X("Frames a second and how long a remote press takes, in the top corner"),
			on: n("lumio.speedmeter"),
			h: 96
		});
	}
	return gf(o);
}
function gf(e, t = 130, n = 96, r = 1728) {
	let i = t, a = [], o = null;
	return e.forEach((e, t) => {
		let s = e.kind !== "title" && e.kind !== "label" && e.kind !== "profile" && e.kind !== "ticket";
		s && !o && (o = {
			k: "c" + t,
			y: i,
			h: 0,
			x: n,
			w: r
		}, a.push(o), i += 8), !s && o && (o.h = i - o.y + 8, i += 8, o = null), e.y = i, e.i = t, e.x = n, e.w = r, e.k = e.k || e.kind + t, i += e.h;
	}), o && (o.h = i - o.y + 8), {
		items: e,
		cards: a,
		bottom: i + (o ? 8 : 0)
	};
}
function _f(e, t) {
	let n = Y.S;
	if (n) {
		if (e === "lumio.fasthome" || e === "lumio.speedmeter") {
			try {
				localStorage.setItem(e, t ? "1" : "0");
			} catch {}
			e === "lumio.speedmeter" && location.reload();
		} else if (e === "lang") {
			if (n.lang === t) return;
			n.lang = t, Y.saveSettings(), setTimeout(() => location.reload(), 300);
		} else if (e === "skip") {
			let e = t ? "button" : "off";
			n.skipIntro = e, n.skipRecap = e, Y.saveSettings();
		} else n[e] = t, Y.saveSettings();
	}
}
async function vf(e, t) {
	let n = await Y.api.details(e, t), r = Y.libEntry(e, t), i = Y.isContinue(r) ? r : null, a = (n.seasons || []).filter((e) => e.season_number > 0), o = i && i.season || a[0] && a[0].season_number || 1, s = n.runtime || (n.episode_run_time || [])[0], c = e === "tv" ? i ? i.season : o : null, l = e === "tv" ? i ? i.episode : 1 : null, u = i ? e === "tv" ? `${X(i.next && !Y.resuming(i) ? "Play" : "Resume")} S${i.season} E${i.episode}` : X("Resume") : e === "tv" ? `${X("Play")} S${o} E1` : X("Play"), d = i && Y.resuming(i) ? Y.minutesLeft(i.pos, i.dur) : null, f = Y.pickLogo(n.images && n.images.logos), p = [
		Y.yearsOf(n.release_date || n.first_air_date, e === "tv" ? n.last_air_date : null, n.status === "Ended" || n.status === "Canceled"),
		e === "movie" && s ? `${Math.floor(s / 60) ? Math.floor(s / 60) + "h " : ""}${s % 60}m` : "",
		e === "tv" ? Y.seasonsText(a.length) : ""
	].filter(Boolean), [m] = await Cd([{
		k: e + "-" + t,
		type: e,
		id: t
	}]).catch(() => [{}]);
	return {
		type: e,
		id: t,
		d: n,
		name: Ju(n),
		tagline: n.tagline || "",
		overview: n.overview || "",
		hero: Y.heroSrc ? Y.heroSrc(n, !0) : qu(n, "original"),
		poster: n.poster_path ? Hu() + "w500" + n.poster_path : "",
		logo: f ? Hu() + "w500" + f : "",
		badges: p,
		vote: n.vote_average ? n.vote_average.toFixed(1) : "",
		imdb: m.imdb || "",
		rt: m.rt || "",
		rtFresh: m.rtFresh !== !1,
		genres: (n.genres || []).map((e) => e.name).join(" · "),
		play: u + (d ? ` · ${d} ${X("min left")}` : ""),
		ps: c,
		pe: l,
		inList: !!(r && r.watch),
		trailer: Y.bestTrailer(n.videos) || "",
		pill: {
			label: X(i && (e !== "tv" || !i.next || Y.resuming(i)) ? "Resume" : "Play"),
			sub: e === "tv" ? `S${c} · E${l}` : "",
			left: d ? `${d} ${X("min left")}` : "",
			progress: i && Y.resuming(i) && i.dur ? Math.min(1, i.pos / i.dur) : 0
		},
		posterPath: n.poster_path || "",
		seasons: a.map((e) => {
			let t = Y.seasonName(e.name, Y.titleOf(n));
			return {
				n: e.season_number,
				name: t.length > 30 ? t.slice(0, 29).trim() + "…" : t
			};
		}),
		season: o,
		cast: yf((n.credits && n.credits.cast || []).slice(0, 30))
	};
}
var yf = (e) => e.map((e) => ({
	id: e.id,
	name: e.name,
	role: Y.roleName(e.character),
	character: e.character || "",
	episodes: e.episodes || 0,
	pic: e.profile_path ? Hu() + "w342" + e.profile_path : ""
})), bf = (e) => String(e || "").trim().replace(/\s+/g, " "), xf = (e) => bf(e).toLowerCase();
function Sf(e, t, n) {
	let r = bf(t);
	return r.length < 2 ? e || [] : [{
		q: r,
		at: n
	}].concat((e || []).filter((e) => xf(e.q) !== xf(r))).slice(0, 20);
}
var Cf = (e, t) => (e || []).filter((e) => xf(e.q) !== xf(t)), wf = (e) => (e || []).slice().sort((e, t) => t.at - e.at).slice(0, 10);
function Tf(e, t) {
	let n = xf(t);
	if (!n) return [];
	let r = wf(e).concat((e || []).slice().sort((e, t) => t.at - e.at).slice(10)).filter((e) => xf(e.q) !== n && xf(e.q).includes(n));
	return r.filter((e) => xf(e.q).startsWith(n)).concat(r.filter((e) => !xf(e.q).startsWith(n))).slice(0, 3);
}
function Ef(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = (e || []).filter((e) => e && e.release_date && e.release_date <= t && !r.has(e.id) && r.add(e.id)).sort((e, t) => e.release_date < t.release_date ? -1 : +(e.release_date > t.release_date)).map((e) => ({
		...e,
		media_type: "movie"
	}));
	return i.length < 2 || !i.some((e) => e.id !== n) ? [] : i;
}
async function Df(e) {
	if (!e || !e.belongs_to_collection) return null;
	let t = await Y.api.collection(e.belongs_to_collection.id).catch(() => null), n = Ef(t && t.parts, (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), e.id);
	return n.length ? {
		title: t && t.name || e.belongs_to_collection.name || "",
		list: n.map((t) => ({
			id: t.id,
			title: Ju(t),
			year: Yu(t),
			poster: Ku(t),
			here: t.id === e.id
		}))
	} : null;
}
var Of = (e, t) => Y.ageRating ? Y.ageRating(e, t).then((e) => e && e.label || "").catch(() => "") : Promise.resolve("");
async function kf(e, t) {
	let n = await Y.api.season(e, t).catch(() => []), r = Y.S || {}, i = Y.libEntry("tv", e);
	return n.map((e) => {
		let t = !!(i && i.season === e.season_number && i.episode === e.episode_number), n = t ? Y.progressOf(i) : 0, a = (i && i.eps || []).includes(`${e.season_number}:${e.episode_number}`), o = r.antiSpoiler && !a && !(t && n > 0), s = Y.epRating(e), c = t && !a ? Y.minutesLeft(i.pos, i.dur) : null, l = [
			Y.prettyDate(e.air_date),
			e.runtime ? e.runtime + "m" : "",
			s ? s + "/10" : ""
		].filter(Boolean).join(" · ");
		return {
			k: e.season_number + ":" + e.episode_number,
			sn: e.season_number,
			en: e.episode_number,
			title: `${e.episode_number}. ${e.name || `${X("Episode")} ${e.episode_number}`}`,
			sub: l,
			still: o || !e.still_path ? "" : Hu() + "w300" + e.still_path,
			hidden: !!o,
			seen: a,
			cur: t,
			p: a ? 0 : n,
			left: c ? `${c} ${X("min left")}` : ""
		};
	});
}
function Af(e) {
	Y.updateLib(e.type, e.id, (t) => Object.assign(t || {
		type: e.type,
		id: e.id,
		title: e.name,
		poster: e.d.poster_path,
		backdrop: e.d.backdrop_path,
		pos: 0,
		dur: 0
	}, t && t.watch ? { watch: !1 } : {
		watch: !0,
		noUp: !1
	}));
	let t = !!(Y.libEntry(e.type, e.id) || {}).watch;
	return Y.toast && Y.toast(t ? "Added to Watchlist" : "Removed from Watchlist"), t;
}
// src/slot.js
function jf(e) {
	if (!e) return null;
	let t = {};
	for (let n in e) {
		let r = e[n];
		typeof r == "object" && r || (t[n] = r);
	}
	return t;
}
// src/Row.js
var Mf = 244, Nf = {
	k: "",
	title: "",
	poster: ""
}, Pf = Iu.Component("Row", {
	components: { Poster: Lu },
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].y = t.top, l[0].alpha = { transition: {
				value: +!t.above,
				duration: 220
			} }, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].content = t.title, l[1].size = 34, l[1].x = 96, l[1].y = 0, l[1].font = "lumio", l[1].color = "0xffffffff", l[1].__textnode = !0, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].y = 60, l[2].x = { transition: {
				value: t.offset,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], f[3] = [], p[3] = [];
			let x, S;
			u[3] = (i = [], o, s) => {
				let u = a(i), f = /* @__PURE__ */ new Set(), C = u.length, w = {};
				for (x = w.from || 0, S = ("to" in w) ? w.to : u.length; C--;) {
					let e = u[C];
					C < S && C >= x && f.add("" + e.k);
				}
				let T = s.length;
				for (; T--;) if (f.has(s[T]) === !1) {
					let e = s[T];
					o[3][e] && o[3][e].destroy(), o[3][e] = null, delete o[3][e], o[4][e] && o[4][e].$componentId !== void 0 && o[4][e] && o[4][e].destroy(), o[4][e] = null, delete o[4][e];
				}
				s.length = 0;
				let E = u.length;
				t !== null && t[Symbol.for("removeEffects")](p[3]);
				let D = new Set(p[3]);
				if (D.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) D.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[3].length = 0;
				for (let i = 0; i < E; i++) {
					if (i < x || i >= S) continue;
					let f = Object.create(t);
					if (e = o[2], f.item = u[i], f.index = i, f.key = "" + f.item.k, s.push(f.key), b[3] = n.components && n.components.Poster || r.Poster, b[3].prepare !== void 0 && b[3].prepare(), o[3] === void 0 && (o[3] = {}), l[3] = {}, o[3][f.key] === void 0 && (o[3][f.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[3].holder = !0, l[3].interactive = b[3].needsInteractive, l[3].item = f.item, l[3].left = f.index * f.step + (f.item.rank ? 120 : 0) + (f.open && f.active && f.index > f.col ? 400 : 0), l[3].focused = f.active && f.index === f.col, l[3].open = f.open && f.active && f.index === f.col, l[3].wide = f.active && f.index === f.col ? f.wide : "", l[3].logo = f.active && f.index === f.col ? f.logo : "", l[3].info = f.active && f.index === f.col ? f.info : "", m[3] = [], b[3] !== void 0 && b[3][Symbol.for("config")].props !== void 0) {
						let e = b[3][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[3][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[3][n], m[3].push(n));
						}
					}
					if (o[3][f.key].nodeId === void 0 && (o[3][f.key].populate(l[3]), v === !0 && --y), o[4] === void 0 && (o[4] = {}), e = o[3][f.key], d[4] = {}, o[4][f.key] === void 0) {
						if (g = f.item, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].item = g, g = f.index * f.step + (f.item.rank ? 120 : 0) + (f.open && f.active && f.index > f.col ? 400 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].left = g, g = f.active && f.index === f.col, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].focused = g, g = f.open && f.active && f.index === f.col, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].open = g, g = f.active && f.index === f.col ? f.wide : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].wide = g, g = f.active && f.index === f.col ? f.logo : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].logo = g, g = f.active && f.index === f.col ? f.info : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].info = g, h = d[4].is || "Poster", r[4], typeof h == "string") {
							if (r[4] = n.components && n.components[h] || r[h], !r[4]) throw Error("Component \"Poster\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[4] = h);
						o[4][f.key] = r[4].call(null, { props: d[4] }, o[3][f.key], t), o[4][f.key][Symbol.for("slots")][0] ? (e = o[4][f.key][Symbol.for("slots")][0], _ = o[4][f.key], v = !0) : e = o[4][f.key][Symbol.for("children")][0];
					}
				}
				return p;
			};
			let C = () => {
				u[3](t.flat, s, f[3]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["flat"]);
			let w = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("item") === -1) && s[3][n.key].set("item", n.item);
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.col, t.active, t.open, t.step);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("left") === -1) && s[3][n.key].set("left", n.index * t.step + (n.item.rank ? 120 : 0) + (t.open && t.active && n.index > t.col ? 400 : 0));
				}
			};
			t[Symbol.for("effects")].push(T), i(T);
			let E = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("focused") === -1) && s[3][n.key].set("focused", t.active && n.index === t.col);
				}
			};
			t[Symbol.for("effects")].push(E), i(E);
			let D = () => {
				lumioRead(t.col, t.active, t.open);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("open") === -1) && s[3][n.key].set("open", t.open && t.active && n.index === t.col);
				}
			};
			t[Symbol.for("effects")].push(D), i(D);
			let O = () => {
				lumioRead(t.wide, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("wide") === -1) && s[3][n.key].set("wide", t.active && n.index === t.col ? t.wide : "");
				}
			};
			t[Symbol.for("effects")].push(O), i(O);
			let k = () => {
				lumioRead(t.logo, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("logo") === -1) && s[3][n.key].set("logo", t.active && n.index === t.col ? t.logo : "");
				}
			};
			t[Symbol.for("effects")].push(k), i(k);
			let A = () => {
				lumioRead(t.info, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("info") === -1) && s[3][n.key].set("info", t.active && n.index === t.col ? t.info : "");
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].item = n.item;
				}
			};
			t[Symbol.for("effects")].push(j), i(j);
			let M = () => {
				lumioRead(t.col, t.active, t.open, t.step);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].left = n.index * t.step + (n.item.rank ? 120 : 0) + (t.open && t.active && n.index > t.col ? 400 : 0);
				}
			};
			t[Symbol.for("effects")].push(M), i(M);
			let N = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].focused = t.active && n.index === t.col;
				}
			};
			t[Symbol.for("effects")].push(N), i(N);
			let P = () => {
				lumioRead(t.col, t.active, t.open);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].open = t.open && t.active && n.index === t.col;
				}
			};
			t[Symbol.for("effects")].push(P), i(P);
			let F = () => {
				lumioRead(t.wide, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].wide = t.active && n.index === t.col ? t.wide : "";
				}
			};
			t[Symbol.for("effects")].push(F), i(F);
			let I = () => {
				lumioRead(t.logo, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].logo = t.active && n.index === t.col ? t.logo : "";
				}
			};
			t[Symbol.for("effects")].push(I), i(I);
			let L = () => {
				lumioRead(t.info, t.col, t.active);
				for (let e = 0; e < t.flat.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.flat[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].info = t.active && n.index === t.col ? t.info : "";
				}
			};
			if (t[Symbol.for("effects")].push(L), i(L), e = s[0], l[5] = {}, s[5] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[5].show = !!t.loop, l[5].y = 60, l[5].x = 96, s[5].populate(l[5]), v === !0 && --y, e = s[5], l[6] = {}, s[6] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[6].x = { transition: {
				value: t.slide + (t.active ? 611 : 244),
				duration: t.slideMs,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[6].populate(l[6]), v === !0 && --y, b[7] = n.components && n.components.Poster || r.Poster, b[7].prepare !== void 0 && b[7].prepare(), e = s[6], l[7] = {}, s[7] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[7].holder = !0, l[7].interactive = b[7].needsInteractive, l[7].show = !!t.s1, l[7].item = t.s1 || t.none, l[7].left = 0, l[7].focused = !1, m[7] = [], b[7] !== void 0 && b[7][Symbol.for("config")].props !== void 0) {
				let e = b[7][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[7][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[7][n], m[7].push(n));
				}
			}
			if (s[7].populate(l[7]), v === !0 && --y, e = s[7], d[8] = {}, g = !!t.s1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[8].show = g, g = t.s1 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[8].item = g, d[8].left = 0, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[8].focused = g, h = d[8].is || "Poster", r[8], typeof h == "string") {
				if (r[8] = n.components && n.components[h] || r[h], !r[8]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[8] = h);
			if (s[8] = r[8].call(null, { props: d[8] }, s[7], t), s[8][Symbol.for("slots")][0] ? (e = s[8][Symbol.for("slots")][0], _ = s[8], v = !0) : e = s[8][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[9] = n.components && n.components.Poster || r.Poster, b[9].prepare !== void 0 && b[9].prepare(), e = s[6], l[9] = {}, s[9] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[9].holder = !0, l[9].interactive = b[9].needsInteractive, l[9].show = !!t.s2, l[9].item = t.s2 || t.none, l[9].left = 244, l[9].focused = !1, m[9] = [], b[9] !== void 0 && b[9][Symbol.for("config")].props !== void 0) {
				let e = b[9][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[9][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[9][n], m[9].push(n));
				}
			}
			if (s[9].populate(l[9]), v === !0 && --y, e = s[9], d[10] = {}, g = !!t.s2, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[10].show = g, g = t.s2 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[10].item = g, d[10].left = 244, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[10].focused = g, h = d[10].is || "Poster", r[10], typeof h == "string") {
				if (r[10] = n.components && n.components[h] || r[h], !r[10]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[10] = h);
			if (s[10] = r[10].call(null, { props: d[10] }, s[9], t), s[10][Symbol.for("slots")][0] ? (e = s[10][Symbol.for("slots")][0], _ = s[10], v = !0) : e = s[10][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[11] = n.components && n.components.Poster || r.Poster, b[11].prepare !== void 0 && b[11].prepare(), e = s[6], l[11] = {}, s[11] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[11].holder = !0, l[11].interactive = b[11].needsInteractive, l[11].show = !!t.s3, l[11].item = t.s3 || t.none, l[11].left = 488, l[11].focused = !1, m[11] = [], b[11] !== void 0 && b[11][Symbol.for("config")].props !== void 0) {
				let e = b[11][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[11][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[11][n], m[11].push(n));
				}
			}
			if (s[11].populate(l[11]), v === !0 && --y, e = s[11], d[12] = {}, g = !!t.s3, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].show = g, g = t.s3 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].item = g, d[12].left = 488, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].focused = g, h = d[12].is || "Poster", r[12], typeof h == "string") {
				if (r[12] = n.components && n.components[h] || r[h], !r[12]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[12] = h);
			if (s[12] = r[12].call(null, { props: d[12] }, s[11], t), s[12][Symbol.for("slots")][0] ? (e = s[12][Symbol.for("slots")][0], _ = s[12], v = !0) : e = s[12][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[13] = n.components && n.components.Poster || r.Poster, b[13].prepare !== void 0 && b[13].prepare(), e = s[6], l[13] = {}, s[13] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[13].holder = !0, l[13].interactive = b[13].needsInteractive, l[13].show = !!t.s4, l[13].item = t.s4 || t.none, l[13].left = 732, l[13].focused = !1, m[13] = [], b[13] !== void 0 && b[13][Symbol.for("config")].props !== void 0) {
				let e = b[13][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[13][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[13][n], m[13].push(n));
				}
			}
			if (s[13].populate(l[13]), v === !0 && --y, e = s[13], d[14] = {}, g = !!t.s4, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[14].show = g, g = t.s4 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[14].item = g, d[14].left = 732, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[14].focused = g, h = d[14].is || "Poster", r[14], typeof h == "string") {
				if (r[14] = n.components && n.components[h] || r[h], !r[14]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[14] = h);
			if (s[14] = r[14].call(null, { props: d[14] }, s[13], t), s[14][Symbol.for("slots")][0] ? (e = s[14][Symbol.for("slots")][0], _ = s[14], v = !0) : e = s[14][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[15] = n.components && n.components.Poster || r.Poster, b[15].prepare !== void 0 && b[15].prepare(), e = s[6], l[15] = {}, s[15] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[15].holder = !0, l[15].interactive = b[15].needsInteractive, l[15].show = !!t.s5, l[15].item = t.s5 || t.none, l[15].left = 976, l[15].focused = !1, m[15] = [], b[15] !== void 0 && b[15][Symbol.for("config")].props !== void 0) {
				let e = b[15][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[15][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[15][n], m[15].push(n));
				}
			}
			if (s[15].populate(l[15]), v === !0 && --y, e = s[15], d[16] = {}, g = !!t.s5, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[16].show = g, g = t.s5 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[16].item = g, d[16].left = 976, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[16].focused = g, h = d[16].is || "Poster", r[16], typeof h == "string") {
				if (r[16] = n.components && n.components[h] || r[h], !r[16]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[16] = h);
			if (s[16] = r[16].call(null, { props: d[16] }, s[15], t), s[16][Symbol.for("slots")][0] ? (e = s[16][Symbol.for("slots")][0], _ = s[16], v = !0) : e = s[16][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[17] = n.components && n.components.Poster || r.Poster, b[17].prepare !== void 0 && b[17].prepare(), e = s[6], l[17] = {}, s[17] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[17].holder = !0, l[17].interactive = b[17].needsInteractive, l[17].show = !!t.s6, l[17].item = t.s6 || t.none, l[17].left = 1220, l[17].focused = !1, m[17] = [], b[17] !== void 0 && b[17][Symbol.for("config")].props !== void 0) {
				let e = b[17][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[17][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[17][n], m[17].push(n));
				}
			}
			if (s[17].populate(l[17]), v === !0 && --y, e = s[17], d[18] = {}, g = !!t.s6, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[18].show = g, g = t.s6 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[18].item = g, d[18].left = 1220, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[18].focused = g, h = d[18].is || "Poster", r[18], typeof h == "string") {
				if (r[18] = n.components && n.components[h] || r[h], !r[18]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[18] = h);
			if (s[18] = r[18].call(null, { props: d[18] }, s[17], t), s[18][Symbol.for("slots")][0] ? (e = s[18][Symbol.for("slots")][0], _ = s[18], v = !0) : e = s[18][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[19] = n.components && n.components.Poster || r.Poster, b[19].prepare !== void 0 && b[19].prepare(), e = s[6], l[19] = {}, s[19] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[19].holder = !0, l[19].interactive = b[19].needsInteractive, l[19].show = !!t.s7, l[19].item = t.s7 || t.none, l[19].left = 1464, l[19].focused = !1, m[19] = [], b[19] !== void 0 && b[19][Symbol.for("config")].props !== void 0) {
				let e = b[19][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[19][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[19][n], m[19].push(n));
				}
			}
			if (s[19].populate(l[19]), v === !0 && --y, e = s[19], d[20] = {}, g = !!t.s7, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[20].show = g, g = t.s7 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[20].item = g, d[20].left = 1464, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[20].focused = g, h = d[20].is || "Poster", r[20], typeof h == "string") {
				if (r[20] = n.components && n.components[h] || r[h], !r[20]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[20] = h);
			if (s[20] = r[20].call(null, { props: d[20] }, s[19], t), s[20][Symbol.for("slots")][0] ? (e = s[20][Symbol.for("slots")][0], _ = s[20], v = !0) : e = s[20][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[21] = n.components && n.components.Poster || r.Poster, b[21].prepare !== void 0 && b[21].prepare(), e = s[6], l[21] = {}, s[21] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[21].holder = !0, l[21].interactive = b[21].needsInteractive, l[21].show = !!t.s8, l[21].item = t.s8 || t.none, l[21].left = 1708, l[21].focused = !1, m[21] = [], b[21] !== void 0 && b[21][Symbol.for("config")].props !== void 0) {
				let e = b[21][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[21][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[21][n], m[21].push(n));
				}
			}
			if (s[21].populate(l[21]), v === !0 && --y, e = s[21], d[22] = {}, g = !!t.s8, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[22].show = g, g = t.s8 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[22].item = g, d[22].left = 1708, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[22].focused = g, h = d[22].is || "Poster", r[22], typeof h == "string") {
				if (r[22] = n.components && n.components[h] || r[h], !r[22]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[22] = h);
			if (s[22] = r[22].call(null, { props: d[22] }, s[21], t), s[22][Symbol.for("slots")][0] ? (e = s[22][Symbol.for("slots")][0], _ = s[22], v = !0) : e = s[22][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[23] = n.components && n.components.Poster || r.Poster, b[23].prepare !== void 0 && b[23].prepare(), e = s[6], l[23] = {}, s[23] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[23].holder = !0, l[23].interactive = b[23].needsInteractive, l[23].show = !!t.s9, l[23].item = t.s9 || t.none, l[23].left = 1952, l[23].focused = !1, m[23] = [], b[23] !== void 0 && b[23][Symbol.for("config")].props !== void 0) {
				let e = b[23][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[23][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[23][n], m[23].push(n));
				}
			}
			if (s[23].populate(l[23]), v === !0 && --y, e = s[23], d[24] = {}, g = !!t.s9, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].show = g, g = t.s9 || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].item = g, d[24].left = 1952, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].focused = g, h = d[24].is || "Poster", r[24], typeof h == "string") {
				if (r[24] = n.components && n.components[h] || r[h], !r[24]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[24] = h);
			if (s[24] = r[24].call(null, { props: d[24] }, s[23], t), s[24][Symbol.for("slots")][0] ? (e = s[24][Symbol.for("slots")][0], _ = s[24], v = !0) : e = s[24][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), b[25] = n.components && n.components.Poster || r.Poster, b[25].prepare !== void 0 && b[25].prepare(), e = s[5], l[25] = {}, s[25] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[25].holder = !0, l[25].interactive = b[25].needsInteractive, l[25].show = !!t.cur, l[25].item = t.cur || t.none, l[25].left = 0, l[25].focused = !!t.active, l[25].frame = !!t.active, l[25].open = !!(t.open && t.active), l[25].wide = t.active ? t.wide : "", l[25].logo = t.active ? t.logo : "", l[25].info = t.active ? t.info : "", m[25] = [], b[25] !== void 0 && b[25][Symbol.for("config")].props !== void 0) {
				let e = b[25][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(b[25][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[25][n], m[25].push(n));
				}
			}
			if (s[25].populate(l[25]), v === !0 && --y, e = s[25], d[26] = {}, g = !!t.cur, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].show = g, g = t.cur || t.none, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].item = g, d[26].left = 0, g = !!t.active, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].focused = g, g = !!t.active, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].frame = g, g = !!(t.open && t.active), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].open = g, g = t.active ? t.wide : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].wide = g, g = t.active ? t.logo : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].logo = g, g = t.active ? t.info : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].info = g, h = d[26].is || "Poster", r[26], typeof h == "string") {
				if (r[26] = n.components && n.components[h] || r[h], !r[26]) throw Error("Component \"Poster\" not found");
			} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[26] = h);
			return s[26] = r[26].call(null, { props: d[26] }, s[25], t), s[26][Symbol.for("slots")][0] ? (e = s[26][Symbol.for("slots")][0], _ = s[26], v = !0) : e = s[26][Symbol.for("children")][0], v === !0 && y === 0 && (v = !1), {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[3].length = 0, b[3] = null, d[4] = null, r[4] = null, C = null, u[3]([], s, f[3]), u[3] = null, w = null, T = null, E = null, D = null, O = null, k = null, A = null, j = null, M = null, N = null, P = null, F = null, I = null, L = null, b[7] = null, d[8] = null, r[8] = null, b[9] = null, d[10] = null, r[10] = null, b[11] = null, d[12] = null, r[12] = null, b[13] = null, d[14] = null, r[14] = null, b[15] = null, d[16] = null, r[16] = null, b[17] = null, d[18] = null, r[18] = null, b[19] = null, d[20] = null, r[20] = null, b[21] = null, d[22] = null, r[22] = null, b[23] = null, d[24] = null, r[24] = null, b[25] = null, d[26] = null, r[26] = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("y", e.top);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("alpha", { transition: {
					value: +!e.above,
					duration: 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("x", { transition: {
					value: e.offset,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("show", !!e.loop);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.slide, e.active, e.slideMs), t[6].set("x", { transition: {
					value: e.slide + (e.active ? 611 : 244),
					duration: e.slideMs,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[7] === void 0 || a[7].indexOf("show") === -1) && t[7].set("show", !!e.s1);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s1, e.none), (a === void 0 || a[7] === void 0 || a[7].indexOf("item") === -1) && t[7].set("item", e.s1 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[7] === void 0 || a[7].indexOf("focused") === -1) && t[7].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[8][Symbol.for("props")].show = !!e.s1;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s1, e.none), t[8][Symbol.for("props")].item = e.s1 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[8][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[9] === void 0 || a[9].indexOf("show") === -1) && t[9].set("show", !!e.s2);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s2, e.none), (a === void 0 || a[9] === void 0 || a[9].indexOf("item") === -1) && t[9].set("item", e.s2 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[9] === void 0 || a[9].indexOf("focused") === -1) && t[9].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[10][Symbol.for("props")].show = !!e.s2;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s2, e.none), t[10][Symbol.for("props")].item = e.s2 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[10][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[11] === void 0 || a[11].indexOf("show") === -1) && t[11].set("show", !!e.s3);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s3, e.none), (a === void 0 || a[11] === void 0 || a[11].indexOf("item") === -1) && t[11].set("item", e.s3 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[11] === void 0 || a[11].indexOf("focused") === -1) && t[11].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[12][Symbol.for("props")].show = !!e.s3;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s3, e.none), t[12][Symbol.for("props")].item = e.s3 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[12][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[13] === void 0 || a[13].indexOf("show") === -1) && t[13].set("show", !!e.s4);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s4, e.none), (a === void 0 || a[13] === void 0 || a[13].indexOf("item") === -1) && t[13].set("item", e.s4 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[13] === void 0 || a[13].indexOf("focused") === -1) && t[13].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[14][Symbol.for("props")].show = !!e.s4;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s4, e.none), t[14][Symbol.for("props")].item = e.s4 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[14][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[15] === void 0 || a[15].indexOf("show") === -1) && t[15].set("show", !!e.s5);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s5, e.none), (a === void 0 || a[15] === void 0 || a[15].indexOf("item") === -1) && t[15].set("item", e.s5 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[15] === void 0 || a[15].indexOf("focused") === -1) && t[15].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[16][Symbol.for("props")].show = !!e.s5;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s5, e.none), t[16][Symbol.for("props")].item = e.s5 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[16][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[17] === void 0 || a[17].indexOf("show") === -1) && t[17].set("show", !!e.s6);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s6, e.none), (a === void 0 || a[17] === void 0 || a[17].indexOf("item") === -1) && t[17].set("item", e.s6 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[17] === void 0 || a[17].indexOf("focused") === -1) && t[17].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[18][Symbol.for("props")].show = !!e.s6;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s6, e.none), t[18][Symbol.for("props")].item = e.s6 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[18][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[19] === void 0 || a[19].indexOf("show") === -1) && t[19].set("show", !!e.s7);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s7, e.none), (a === void 0 || a[19] === void 0 || a[19].indexOf("item") === -1) && t[19].set("item", e.s7 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[19] === void 0 || a[19].indexOf("focused") === -1) && t[19].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[20][Symbol.for("props")].show = !!e.s7;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s7, e.none), t[20][Symbol.for("props")].item = e.s7 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[20][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[21] === void 0 || a[21].indexOf("show") === -1) && t[21].set("show", !!e.s8);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s8, e.none), (a === void 0 || a[21] === void 0 || a[21].indexOf("item") === -1) && t[21].set("item", e.s8 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[21] === void 0 || a[21].indexOf("focused") === -1) && t[21].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[22][Symbol.for("props")].show = !!e.s8;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s8, e.none), t[22][Symbol.for("props")].item = e.s8 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[22][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[23] === void 0 || a[23].indexOf("show") === -1) && t[23].set("show", !!e.s9);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s9, e.none), (a === void 0 || a[23] === void 0 || a[23].indexOf("item") === -1) && t[23].set("item", e.s9 || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[23] === void 0 || a[23].indexOf("focused") === -1) && t[23].set("focused", !1);
			},
			function(e, t, n, r, i, a, o) {
				t[24][Symbol.for("props")].show = !!e.s9;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.s9, e.none), t[24][Symbol.for("props")].item = e.s9 || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[24][Symbol.for("props")].focused = !1;
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[25] === void 0 || a[25].indexOf("show") === -1) && t[25].set("show", !!e.cur);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.cur, e.none), (a === void 0 || a[25] === void 0 || a[25].indexOf("item") === -1) && t[25].set("item", e.cur || e.none);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[25] === void 0 || a[25].indexOf("focused") === -1) && t[25].set("focused", !!e.active);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[25] === void 0 || a[25].indexOf("frame") === -1) && t[25].set("frame", !!e.active);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.open, e.active), (a === void 0 || a[25] === void 0 || a[25].indexOf("open") === -1) && t[25].set("open", !!(e.open && e.active));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.wide), (a === void 0 || a[25] === void 0 || a[25].indexOf("wide") === -1) && t[25].set("wide", e.active ? e.wide : "");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.logo), (a === void 0 || a[25] === void 0 || a[25].indexOf("logo") === -1) && t[25].set("logo", e.active ? e.logo : "");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.info), (a === void 0 || a[25] === void 0 || a[25].indexOf("info") === -1) && t[25].set("info", e.active ? e.info : "");
			},
			function(e, t, n, r, i, a, o) {
				t[26][Symbol.for("props")].show = !!e.cur;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.cur, e.none), t[26][Symbol.for("props")].item = e.cur || e.none;
			},
			function(e, t, n, r, i, a, o) {
				t[26][Symbol.for("props")].focused = !!e.active;
			},
			function(e, t, n, r, i, a, o) {
				t[26][Symbol.for("props")].frame = !!e.active;
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.open, e.active), t[26][Symbol.for("props")].open = !!(e.open && e.active);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.wide), t[26][Symbol.for("props")].wide = e.active ? e.wide : "";
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.logo), t[26][Symbol.for("props")].logo = e.active ? e.logo : "";
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.active, e.info), t[26][Symbol.for("props")].info = e.active ? e.info : "";
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"title",
		"items",
		"top",
		"above",
		"active",
		"col",
		"open",
		"wide",
		"logo",
		"info",
		"loop"
	],
	state() {
		return {
			slide: 0,
			slideMs: 0,
			slideT: 0,
			none: Nf
		};
	},
	watch: { col(e, t) {
		this.loop && typeof t == "number" && e !== t && (this.slideMs = 0, this.slide = (e - t) * 244, clearTimeout(this.slideT), this.slideT = setTimeout(() => {
			this.slideMs = 320, this.slide = 0;
		}, 20));
	} },
	methods: { at(e) {
		let t = this.items.length;
		return this.loop && t ? jf(this.items[Zu(this.col + e, t)]) : null;
	} },
	computed: {
		step() {
			return this.items && this.items.length, this.items.length && this.items[0].rank ? 364 : Mf;
		},
		offset() {
			return this.col, this.items && this.items.length, this.step, 96 - Math.max(0, Math.min(this.col, this.items.length - 1)) * this.step;
		},
		flat() {
			return this.loop, this.items, this.loop ? [] : this.items;
		},
		cur() {
			return this.at(0);
		},
		s1() {
			return this.at(1);
		},
		s2() {
			return this.at(2);
		},
		s3() {
			return this.at(3);
		},
		s4() {
			return this.at(4);
		},
		s5() {
			return this.at(5);
		},
		s6() {
			return this.at(6);
		},
		s7() {
			return this.at(7);
		},
		s8() {
			return this.at(8);
		},
		s9() {
			return this.at(9);
		}
	}
}), Ff = /* @__PURE__ */ new Map(), If = Iu.Component("Tile", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = [];
			return c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].x = { transition: {
				value: t.left,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, c[0].y = 0, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].w = 400, c[1].h = 225, c[1].rounded = 18, c[1].color = t.item.grad, s[1].populate(c[1]), e = s[1], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].w = 400, c[2].h = 225, c[2].rounded = 18, c[2].src = t.item.pic, c[2].alpha = .92, s[2].populate(c[2]), e = s[1], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].show = !!t.picA, c[3].w = 400, c[3].h = 225, c[3].rounded = 18, c[3].src = t.picA, c[3].alpha = { transition: {
				value: +!!t.showA,
				duration: 700
			} }, s[3].populate(c[3]), e = s[1], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].show = !!t.picB, c[4].w = 400, c[4].h = 225, c[4].rounded = 18, c[4].src = t.picB, c[4].alpha = { transition: {
				value: +!t.showA,
				duration: 700
			} }, s[4].populate(c[4]), e = s[1], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].show = t.live, c[5].w = 400, c[5].h = 120, c[5].y = 105, c[5].rounded = 18, c[5].color = "{top: '0x00000000', bottom: '0x000000b0'}", s[5].populate(c[5]), e = s[1], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].show = t.live, c[6].x = 16, c[6].y = 216, c[6].w = { transition: {
				value: t.line,
				duration: t.line ? 4200 : 0,
				easing: "linear"
			} }, c[6].h = 4, c[6].rounded = 2, c[6].color = "0xffffffcc", s[6].populate(c[6]), e = s[1], c[7] = {}, s[7] = this.element({ parent: e || "root" }, t), c[7].show = !!(t.item.pic || t.live), c[7].w = 400, c[7].h = 140, c[7].y = 85, c[7].rounded = 18, c[7].color = "{top: '0x00000000', bottom: '0x000000c0'}", s[7].populate(c[7]), e = s[1], c[8] = {}, s[8] = this.element({ parent: e || "root" }, t), c[8].show = !(!t.item.logo || t.live), c[8].x = 200 - t.lw / 2, c[8].y = 112 - t.lh / 2, c[8].w = t.lw, c[8].h = t.lh, c[8].src = t.item.logo, c[8]["@loaded"] = t.fit && t.fit.bind(t), s[8].populate(c[8]), e = s[1], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].show = !!(t.item.logoOnly && t.item.logo && t.live), c[9].x = 22, c[9].y = 20, c[9].w = t.cw, c[9].h = t.ch, c[9].src = t.item.logo, s[9].populate(c[9]), e = s[1], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].show = !!t.item.nameLogo, c[10].x = 22, c[10].y = 20, c[10].w = t.nw, c[10].h = t.nh, c[10].src = t.item.nameLogo, c[10]["@loaded"] = t.nameFit && t.nameFit.bind(t), s[10].populate(c[10]), e = s[1], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].show = !!(t.item.logo && t.live && !t.item.logoOnly), c[11].x = 16, c[11].y = 18, c[11].w = 60, c[11].h = 60, c[11].rounded = 14, c[11].src = t.item.logo, s[11].populate(c[11]), e = s[1], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].show = !!t.item.emoji, c[12].x = 6, c[12].y = 4, c[12].w = 124, c[12].h = 124, c[12].src = t.item.emoji, s[12].populate(c[12]), e = s[1], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].show = !(!t.now && (t.item.nameLogo || !t.item.name) || t.item.logoOnly && !t.live), c[13].content = t.now || t.item.name, c[13].x = 20, c[13].y = 166, c[13].size = 30, c[13].maxwidth = 360, c[13].maxlines = 1, c[13].font = "lumio", c[13].color = "0xffffffff", c[13].__textnode = !0, s[13].populate(c[13]), e = s[1], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].show = !(t.item.logoOnly && !t.live || !t.line2), c[14].content = t.line2, c[14].x = 20, c[14].y = 200, c[14].size = 18, c[14].maxwidth = 360, c[14].maxlines = 1, c[14].font = "lumio", c[14].color = "0xffffffc8", c[14].__textnode = !0, s[14].populate(c[14]), e = s[1], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].show = !!t.focused, c[15].w = 400, c[15].h = 225, c[15].clipping = !0, s[15].populate(c[15]), e = s[15], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].x = { transition: {
				value: t.sheen,
				duration: t.sheen < 0 ? 0 : 1100
			} }, c[16].y = "-60", c[16].w = 70, c[16].h = 345, c[16].rotation = .35, c[16].color = "{left: '0xffffff00', right: '0xffffff26'}", s[16].populate(c[16]), e = s[1], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].show = !!t.focused, c[17].w = 400, c[17].h = 225, c[17].rounded = 18, c[17].color = "0x00000001", c[17].border = "{w: 5, color: '0xffffffff'}", s[17].populate(c[17]), {
				elms: s,
				cleanup: () => {
					e = null, t = null, f.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, d.length = 0;
				},
				skips: d
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("x", { transition: {
					value: e.left,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("color", e.item.grad);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("src", e.item.pic);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("show", !!e.picA);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.picA);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("alpha", { transition: {
					value: +!!e.showA,
					duration: 700
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("show", !!e.picB);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("src", e.picB);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("alpha", { transition: {
					value: +!e.showA,
					duration: 700
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("show", e.live);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("show", e.live);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("w", { transition: {
					value: e.line,
					duration: e.line ? 4200 : 0,
					easing: "linear"
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.pic, e.live), t[7].set("show", !!(e.item.pic || e.live));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.logo, e.live), t[8].set("show", !(!e.item.logo || e.live));
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("x", 200 - e.lw / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("y", 112 - e.lh / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("w", e.lw);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("h", e.lh);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("src", e.item.logo);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.logoOnly, e.item?.logo, e.live), t[9].set("show", !!(e.item.logoOnly && e.item.logo && e.live));
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("w", e.cw);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("h", e.ch);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("src", e.item.logo);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("show", !!e.item.nameLogo);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("w", e.nw);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("h", e.nh);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("src", e.item.nameLogo);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.logo, e.live, e.item?.logoOnly), t[11].set("show", !!(e.item.logo && e.live && !e.item.logoOnly));
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("src", e.item.logo);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("show", !!e.item.emoji);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("src", e.item.emoji);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.now, e.item?.nameLogo, e.item?.name, e.item?.logoOnly, e.live), t[13].set("show", !(!e.now && (e.item.nameLogo || !e.item.name) || e.item.logoOnly && !e.live));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.now, e.item?.name), t[13].set("content", e.now || e.item.name);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.logoOnly, e.live, e.line2), t[14].set("show", !(e.item.logoOnly && !e.live || !e.line2));
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("content", e.line2);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("show", !!e.focused);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("x", { transition: {
					value: e.sheen,
					duration: e.sheen < 0 ? 0 : 1100
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("show", !!e.focused);
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"item",
		"left",
		"focused"
	],
	state() {
		return {
			lw: 220,
			lh: 90,
			nw: 2,
			nh: 2,
			sheen: -200,
			sheenJob: 0,
			picA: "",
			picB: "",
			showA: !0,
			now: "",
			line: 0,
			turn: 0
		};
	},
	computed: {
		live() {
			return this.picA, this.picB, !!(this.picA || this.picB);
		},
		line2() {
			return this.live, this.item && this.item.nameLogo, this.item && this.item.name, this.item && this.item.sub, this.live && !this.item.nameLogo ? this.item.name : this.item.sub;
		},
		cw() {
			return this.lw, this.lh, Math.round(this.lw * Math.min(110 / this.lw, 40 / this.lh));
		},
		ch() {
			return this.lh, this.lw, Math.round(this.lh * Math.min(110 / this.lw, 40 / this.lh));
		}
	},
	watch: { focused(e) {
		if (this.$clearInterval(this.sheenJob), !e) return;
		let t = () => {
			this.sheen = -200, this.$setTimeout(() => {
				this.sheen = 520;
			}, 40);
		};
		t(), this.sheenJob = this.$setInterval(t, 3600);
	} },
	hooks: { ready() {
		if (this.item.cat) {
			this.$setTimeout(() => this.start(), 1200 + Math.round(this.left / 424) % 5 * 900);
			return;
		}
		let e = this.item.shows || [];
		e.length && (this.picA = e[0].pic, this.now = e[0].title, e.length < 2 || this.run(e, 1));
	} },
	methods: {
		run(e, t) {
			this.$clearInterval(this.turn);
			let n = () => {
				this.line = 0, this.$setTimeout(() => {
					this.line = 368;
				}, 40);
			}, r = () => {
				if (window.LumioFast && window.LumioFast.asleep) return;
				let r = e[t % e.length];
				t++, this.showA ? this.picB = r.pic : this.picA = r.pic, this.showA = !this.showA, this.now = r.title, n();
			};
			t === 0 ? r() : n(), this.turn = this.$setInterval(r, 4200);
		},
		async start() {
			let e = this.item.cat.join("/");
			Ff.has(e) || Ff.set(e, yd(this.item.cat[0], this.item.cat[1]).catch(() => []));
			let t = await Ff.get(e);
			t.length && this.run(t, 0);
		},
		nameFit(e) {
			if (!e || !e.w || !e.h) return;
			let t = Math.min(240 / e.w, 70 / e.h);
			this.nw = Math.round(e.w * t), this.nh = Math.round(e.h * t);
		},
		fit(e) {
			if (!e || !e.w || !e.h) return;
			let t = Math.min(260 / e.w, 110 / e.h);
			this.lw = Math.round(e.w * t), this.lh = Math.round(e.h * t);
		}
	}
}), Lf = 424, Rf = Iu.Component("TileRow", {
	components: { Tile: If },
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].y = t.top, l[0].alpha = { transition: {
				value: +!t.above,
				duration: 220
			} }, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].content = t.title, l[1].size = 34, l[1].x = 96, l[1].y = 0, l[1].font = "lumio", l[1].color = "0xffffffff", l[1].__textnode = !0, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].y = 60, l[2].x = { transition: {
				value: t.offset,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], f[3] = [], p[3] = [];
			let x, S;
			u[3] = (o = [], s, u) => {
				let f = a(o), C = /* @__PURE__ */ new Set(), w = f.length, T = {};
				for (x = T.from || 0, S = ("to" in T) ? T.to : f.length; w--;) {
					let e = f[w];
					w < S && w >= x && C.add("" + e.k);
				}
				let E = u.length;
				for (; E--;) if (C.has(u[E]) === !1) {
					let e = u[E];
					s[3][e] && s[3][e].destroy(), s[3][e] = null, delete s[3][e], s[4][e] && s[4][e].$componentId !== void 0 && s[4][e] && s[4][e].destroy(), s[4][e] = null, delete s[4][e];
				}
				u.length = 0;
				let D = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[3]);
				let O = new Set(p[3]);
				if (O.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) O.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[3].length = 0;
				for (let o = 0; o < D; o++) {
					if (o < x || o >= S) continue;
					let C = Object.create(t);
					if (e = s[2], C.item = f[o], C.index = o, C.key = "" + C.item.k, u.push(C.key), b[3] = n.components && n.components.Tile || r.Tile, b[3].prepare !== void 0 && b[3].prepare(), s[3] === void 0 && (s[3] = {}), l[3] = {}, s[3][C.key] === void 0 && (s[3][C.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[3].holder = !0, l[3].interactive = b[3].needsInteractive, l[3].item = C.item, l[3].left = C.index * 424, l[3].focused = C.active && C.index === C.col, m[3] = [], b[3] !== void 0 && b[3][Symbol.for("config")].props !== void 0) {
						let e = b[3][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[3][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[3][n], m[3].push(n));
						}
					}
					if (s[3][C.key].nodeId === void 0 && (s[3][C.key].populate(l[3]), v === !0 && --y), s[4] === void 0 && (s[4] = {}), e = s[3][C.key], d[4] = {}, s[4][C.key] === void 0) {
						if (g = C.item, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].item = g, g = C.index * 424, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].left = g, g = C.active && C.index === C.col, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].focused = g, h = d[4].is || "Tile", r[4], typeof h == "string") {
							if (r[4] = n.components && n.components[h] || r[h], !r[4]) throw Error("Component \"Tile\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[4] = h);
						s[4][C.key] = r[4].call(null, { props: d[4] }, s[3][C.key], t), s[4][C.key][Symbol.for("slots")][0] ? (e = s[4][C.key][Symbol.for("slots")][0], _ = s[4][C.key], v = !0) : e = s[4][C.key][Symbol.for("children")][0];
					}
					let w = () => {
						(m === void 0 || m[3] === void 0 || m[3].indexOf("left") === -1) && s[3][C.key].set("left", C.index * 424);
					};
					i(w, null), p[3].push(w), t[Symbol.for("effects")].push(w), s[4][C.key][Symbol.for("props")].left = C.index * 424;
				}
				return p;
			};
			let C = () => {
				u[3](t.items, s, f[3]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["items"]);
			let w = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("item") === -1) && s[3][n.key].set("item", n.item);
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("focused") === -1) && s[3][n.key].set("focused", t.active && n.index === t.col);
				}
			};
			t[Symbol.for("effects")].push(T), i(T);
			let E = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].item = n.item;
				}
			};
			t[Symbol.for("effects")].push(E), i(E);
			let D = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].focused = t.active && n.index === t.col;
				}
			};
			return t[Symbol.for("effects")].push(D), i(D), {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[3].length = 0, b[3] = null, d[4] = null, r[4] = null, C = null, u[3]([], s, f[3]), u[3] = null, w = null, T = null, E = null, D = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("y", e.top);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("alpha", { transition: {
					value: +!e.above,
					duration: 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("x", { transition: {
					value: e.offset,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"title",
		"items",
		"top",
		"above",
		"active",
		"col"
	],
	computed: { offset() {
		return this.col, this.items && this.items.length, 96 - Math.max(0, Math.min(this.col, this.items.length - 1)) * Lf;
	} }
}), zf = 490, Bf = 330, Vf = 190, Hf = 900, Uf = {
	shown: null,
	restT: 0,
	openT: 0,
	tabT: 0
}, Wf = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, Gf = Iu.Component("Home", {
	components: {
		Row: Pf,
		TileRow: Rf
	},
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].w = 1920, l[0].h = 1080, l[0].color = t.bg, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].show = !!t.themePic, l[1].w = 1920, l[1].h = 1080, l[1].src = t.themePic, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].w = 1920, l[2].h = 1080, l[2].alpha = { transition: {
				value: t.zone === "rows" ? 0 : 1,
				duration: 450
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], l[3] = {}, s[3] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[3].w = 1920, l[3].h = 1080, l[3].src = t.bgA, l[3].alpha = { transition: {
				value: t.showA ? t.dim : 0,
				duration: 450
			} }, s[3].populate(l[3]), v === !0 && --y, e = s[2], l[4] = {}, s[4] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[4].w = 1920, l[4].h = 1080, l[4].src = t.bgB, l[4].alpha = { transition: {
				value: t.showA ? 0 : t.dim,
				duration: 450
			} }, s[4].populate(l[4]), v === !0 && --y, e = s[2], l[5] = {}, s[5] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[5].w = 1500, l[5].h = 1080, l[5].color = t.shadeLeft, s[5].populate(l[5]), v === !0 && --y, e = s[2], l[6] = {}, s[6] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[6].y = 360, l[6].w = 1920, l[6].h = 720, l[6].color = t.shadeBottom, s[6].populate(l[6]), v === !0 && --y, e = s[0], l[7] = {}, s[7] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[7].w = 1920, l[7].h = 260, l[7].color = "{top: '0x000000a0', bottom: '0x00000000'}", s[7].populate(l[7]), v === !0 && --y, e = s[0], l[8] = {}, s[8] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[8].x = 96, l[8].y = { transition: {
				value: t.zone === "rows" ? -230 : 0,
				duration: 320,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, l[8].alpha = { transition: {
				value: t.zone === "rows" ? 0 : 1,
				duration: 220
			} }, s[8].populate(l[8]), v === !0 && --y, e = s[8], l[9] = {}, s[9] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[9].y = 330, l[9].src = t.logo, l[9].w = t.logoW, l[9].h = t.logoH, l[9].alpha = { transition: {
				value: +!!t.logo,
				duration: 250
			} }, l[9]["@loaded"] = t.logoLoaded && t.logoLoaded.bind(t), s[9].populate(l[9]), v === !0 && --y, e = s[8], l[10] = {}, s[10] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[10].show = !t.logo && !!t.nameP.src, l[10].x = "-6", l[10].y = 500 - t.nameP.h, l[10].w = t.nameP.w, l[10].h = t.nameP.h, l[10].src = t.nameP.src, s[10].populate(l[10]), v === !0 && --y, e = s[8], l[11] = {}, s[11] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[11].content = t.meta, l[11].y = 532, l[11].size = 30, l[11].font = "lumio", l[11].color = "0xf0f0f6ff", l[11]["@loaded"] = t.metaLoaded && t.metaLoaded.bind(t), l[11].__textnode = !0, s[11].populate(l[11]), v === !0 && --y, e = s[8], l[12] = {}, s[12] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[12].show = !!t.vote, l[12].x = t.metaW + 30, l[12].y = 532, s[12].populate(l[12]), v === !0 && --y, e = s[12], l[13] = {}, s[13] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[13].y = 2, l[13].w = 30, l[13].h = 30, l[13].src = t.icStar, s[13].populate(l[13]), v === !0 && --y, e = s[12], l[14] = {}, s[14] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[14].content = t.vote, l[14].x = 38, l[14].size = 30, l[14].font = "lumio", l[14].color = "0xf5c518ff", l[14].__textnode = !0, s[14].populate(l[14]), v === !0 && --y, e = s[8], l[15] = {}, s[15] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[15].content = t.story, l[15].y = 584, l[15].size = 27, l[15].lineheight = 40, l[15].maxwidth = 980, l[15].maxlines = 3, l[15].font = "lumio", l[15].color = "0xe2e2eaff", l[15].__textnode = !0, s[15].populate(l[15]), v === !0 && --y, e = s[8], l[16] = {}, s[16] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[16].y = 730, l[16].alpha = { transition: {
				value: t.zone === "rows" ? 0 : 1,
				duration: 200
			} }, s[16].populate(l[16]), v === !0 && --y, e = s[16], l[17] = {}, s[17] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[17].w = t.pill.w, l[17].h = t.pill.h, l[17].src = t.pill.src, l[17].scale = { transition: {
				value: t.zone === "hero" && t.hb === 0 ? 1.06 : 1,
				duration: 80
			} }, s[17].populate(l[17]), v === !0 && --y, e = s[16], l[18] = {}, s[18] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[18].show = t.zone === "hero" && t.hb === 0, l[18].x = "-7", l[18].y = "-7", l[18].w = t.pill.w + 14, l[18].h = t.pill.h + 14, l[18].rounded = (t.pill.h + 14) / 2, l[18].color = "0x00000001", l[18].border = {
				w: 4,
				color: t.tint
			}, s[18].populate(l[18]), v === !0 && --y, e = s[16], f[19] = [], p[19] = [];
			let x, S;
			u[19] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (x = d.from || 0, S = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < S && u >= x && c.add("" + e.key);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[19][e] && r[19][e].destroy(), r[19][e] = null, delete r[19][e], r[20][e] && r[20][e].$componentId !== void 0 && r[20][e] && r[20][e].destroy(), r[20][e] = null, delete r[20][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[19]);
				let h = new Set(p[19]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[19].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < x || n >= S) continue;
					let a = Object.create(t);
					e = r[16], a.g = s[n], a.i = n, a.key = "" + a.g.key, o.push(a.key), e = r[16], r[19] === void 0 && (r[19] = {}), l[19] = {}, r[19][a.key] === void 0 && (r[19][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[19].x = a.g.x, l[19].w = a.g.w, l[19].h = a.g.h, l[19].src = a.g.src, l[19].scale = { transition: {
						value: a.zone === "hero" && a.hb === a.g.at ? 1.06 : 1,
						duration: 80
					} }, r[19][a.key].nodeId === void 0 && (r[19][a.key].populate(l[19]), v === !0 && --y), e = r[19][a.key], r[20] === void 0 && (r[20] = {}), l[20] = {}, r[20][a.key] === void 0 && (r[20][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[20].show = a.zone === "hero" && a.hb === a.g.at, l[20].x = "-6", l[20].y = "-6", l[20].w = a.g.w + 12, l[20].h = a.g.h + 12, l[20].rounded = (a.g.h + 12) / 2, l[20].color = "0x00000001", l[20].border = {
						w: 4,
						color: a.tint
					}, r[20][a.key].nodeId === void 0 && (r[20][a.key].populate(l[20]), v === !0 && --y);
					let c = () => {
						r[19][a.key].set("x", a.g.x);
					};
					i(c, null), p[19].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[19][a.key].set("w", a.g.w);
					};
					i(u, null), p[19].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[19][a.key].set("h", a.g.h);
					};
					i(d, null), p[19].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[19][a.key].set("src", a.g.src);
					};
					i(f, null), p[19].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[20][a.key].set("w", a.g.w + 12);
					};
					i(m, null), p[19].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[20][a.key].set("h", a.g.h + 12);
					};
					i(h, null), p[19].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[20][a.key].set("rounded", (a.g.h + 12) / 2);
					};
					i(g, null), p[19].push(g), t[Symbol.for("effects")].push(g);
				}
				return p;
			};
			let C = () => {
				u[19](t.glass, s, f[19]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["glass"]);
			let w = () => {
				lumioRead(t.hb, t.zone);
				for (let e = 0; e < t.glass.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.g = t.glass[e], n.key = n.g.key, s[19][n.key].set("scale", { transition: {
						value: t.zone === "hero" && t.hb === n.g.at ? 1.06 : 1,
						duration: 80
					} });
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.hb, t.zone);
				for (let e = 0; e < t.glass.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.g = t.glass[e], n.key = n.g.key, s[20][n.key].set("show", t.zone === "hero" && t.hb === n.g.at);
				}
			};
			t[Symbol.for("effects")].push(T), i(T);
			let E = () => {
				lumioRead(t.tint);
				for (let e = 0; e < t.glass.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.g = t.glass[e], n.key = n.g.key, s[20][n.key].set("border", {
						w: 4,
						color: t.tint
					});
				}
			};
			t[Symbol.for("effects")].push(E), i(E), e = s[16], f[21] = [], p[21] = [];
			let D, O;
			u[21] = (n = [], r, i) => {
				let o = a(n), s = /* @__PURE__ */ new Set(), c = o.length, u = {};
				for (D = u.from || 0, O = ("to" in u) ? u.to : o.length; c--;) {
					let e = o[c];
					c < O && c >= D && s.add("" + e);
				}
				let d = i.length;
				for (; d--;) if (s.has(i[d]) === !1) {
					let e = i[d];
					r[21][e] && r[21][e].destroy(), r[21][e] = null, delete r[21][e];
				}
				i.length = 0;
				let f = o.length;
				t !== null && t[Symbol.for("removeEffects")](p[21]);
				let m = new Set(p[21]);
				if (m.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) m.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[21].length = 0;
				for (let n = 0; n < f; n++) {
					if (n < D || n >= O) continue;
					let a = Object.create(t);
					e = r[16], a.d = o[n], a.i = n, a.key = "" + a.d, i.push(a.key), e = r[16], r[21] === void 0 && (r[21] = {}), l[21] = {}, r[21][a.key] === void 0 && (r[21][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[21].y = 110, l[21].x = a.i * 22 + (a.i > a.hi ? 22 : 0), l[21].w = a.i === a.hi ? 36 : 12, l[21].h = 12, l[21].rounded = 6, l[21].color = a.i === a.hi ? a.tint : "0xffffff52", r[21][a.key].nodeId === void 0 && (r[21][a.key].populate(l[21]), v === !0 && --y);
				}
				return p;
			};
			let k = () => {
				u[21](t.dots, s, f[21]);
			};
			t[Symbol.for("effects")].push(k), i(k, ["dots"]);
			let A = () => {
				lumioRead(t.hi);
				for (let e = 0; e < t.dots.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.d = t.dots[e], n.key = n.d, s[21][n.key].set("x", n.i * 22 + (n.i > t.hi ? 22 : 0));
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.hi);
				for (let e = 0; e < t.dots.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.d = t.dots[e], n.key = n.d, s[21][n.key].set("w", n.i === t.hi ? 36 : 12);
				}
			};
			t[Symbol.for("effects")].push(j), i(j);
			let M = () => {
				lumioRead(t.tint, t.hi);
				for (let e = 0; e < t.dots.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.d = t.dots[e], n.key = n.d, s[21][n.key].set("color", n.i === t.hi ? t.tint : "0xffffff52");
				}
			};
			t[Symbol.for("effects")].push(M), i(M), e = s[0], l[22] = {}, s[22] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[22].y = { transition: {
				value: t.rowsY,
				duration: 200,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[22].populate(l[22]), v === !0 && --y, e = s[22], f[23] = [], p[23] = [];
			let N, P;
			u[23] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (N = C.from || 0, P = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < P && S >= N && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[23][e] && s[23][e].destroy(), s[23][e] = null, delete s[23][e], s[24][e] && s[24][e].$componentId !== void 0 && s[24][e] && s[24][e].destroy(), s[24][e] = null, delete s[24][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[23]);
				let E = new Set(p[23]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[23].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < N || o >= P) continue;
					let x = Object.create(t);
					if (e = s[22], x.row = f[o], x.index = o, x.key = "" + x.row.key, u.push(x.key), b[23] = n.components && n.components.Row || r.Row, b[23].prepare !== void 0 && b[23].prepare(), s[23] === void 0 && (s[23] = {}), l[23] = {}, s[23][x.key] === void 0 && (s[23][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[23].holder = !0, l[23].interactive = b[23].needsInteractive, l[23].title = x.row.title, l[23].items = x.row.items, l[23].top = x.row.top + (x.open && x.zone === "rows" && x.row.i > x.r ? 130 : 0), l[23].above = !1, l[23].active = x.zone === "rows" && x.row.i === x.r, l[23].col = x.cols[x.row.i] || 0, l[23].open = x.open, l[23].wide = x.wide, l[23].logo = x.cardLogo, l[23].info = x.cardInfo, l[23].loop = !!x.row.loop, m[23] = [], b[23] !== void 0 && b[23][Symbol.for("config")].props !== void 0) {
						let e = b[23][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[23][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[23][n], m[23].push(n));
						}
					}
					if (s[23][x.key].nodeId === void 0 && (s[23][x.key].populate(l[23]), v === !0 && --y), s[24] === void 0 && (s[24] = {}), e = s[23][x.key], d[24] = {}, s[24][x.key] === void 0) {
						if (g = x.row.title, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].title = g, g = x.row.items, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].items = g, g = x.row.top + (x.open && x.zone === "rows" && x.row.i > x.r ? 130 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].top = g, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].above = g, g = x.zone === "rows" && x.row.i === x.r, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].active = g, g = x.cols[x.row.i] || 0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].col = g, g = x.open, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].open = g, g = x.wide, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].wide = g, g = x.cardLogo, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].logo = g, g = x.cardInfo, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].info = g, g = !!x.row.loop, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[24].loop = g, h = d[24].is || "Row", r[24], typeof h == "string") {
							if (r[24] = n.components && n.components[h] || r[h], !r[24]) throw Error("Component \"Row\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[24] = h);
						s[24][x.key] = r[24].call(null, { props: d[24] }, s[23][x.key], t), s[24][x.key][Symbol.for("slots")][0] ? (e = s[24][x.key][Symbol.for("slots")][0], _ = s[24][x.key], v = !0) : e = s[24][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[23] === void 0 || m[23].indexOf("title") === -1) && s[23][x.key].set("title", x.row.title);
					};
					i(S, null), p[23].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[23] === void 0 || m[23].indexOf("items") === -1) && s[23][x.key].set("items", x.row.items);
					};
					i(C, null), p[23].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[23] === void 0 || m[23].indexOf("above") === -1) && s[23][x.key].set("above", !1);
					};
					i(w, null), p[23].push(w), t[Symbol.for("effects")].push(w);
					let T = () => {
						(m === void 0 || m[23] === void 0 || m[23].indexOf("loop") === -1) && s[23][x.key].set("loop", !!x.row.loop);
					};
					i(T, null), p[23].push(T), t[Symbol.for("effects")].push(T), s[24][x.key][Symbol.for("props")].title = x.row.title, s[24][x.key][Symbol.for("props")].items = x.row.items, s[24][x.key][Symbol.for("props")].above = !1, s[24][x.key][Symbol.for("props")].loop = !!x.row.loop;
				}
				return p;
			};
			let F = () => {
				u[23](t.posterRows, s, f[23]);
			};
			t[Symbol.for("effects")].push(F), i(F, ["posterRows"]);
			let I = () => {
				lumioRead(t.r, t.zone, t.open);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("top") === -1) && s[23][n.key].set("top", n.row.top + (t.open && t.zone === "rows" && n.row.i > t.r ? 130 : 0));
				}
			};
			t[Symbol.for("effects")].push(I), i(I);
			let L = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("active") === -1) && s[23][n.key].set("active", t.zone === "rows" && n.row.i === t.r);
				}
			};
			t[Symbol.for("effects")].push(L), i(L);
			let ee = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("col") === -1) && s[23][n.key].set("col", t.cols[n.row.i] || 0);
				}
			};
			t[Symbol.for("effects")].push(ee), i(ee);
			let te = () => {
				lumioRead(t.open);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("open") === -1) && s[23][n.key].set("open", t.open);
				}
			};
			t[Symbol.for("effects")].push(te), i(te);
			let R = () => {
				lumioRead(t.wide);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("wide") === -1) && s[23][n.key].set("wide", t.wide);
				}
			};
			t[Symbol.for("effects")].push(R), i(R);
			let ne = () => {
				lumioRead(t.cardLogo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("logo") === -1) && s[23][n.key].set("logo", t.cardLogo);
				}
			};
			t[Symbol.for("effects")].push(ne), i(ne);
			let re = () => {
				lumioRead(t.cardInfo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[23] === void 0 || m[23].indexOf("info") === -1) && s[23][n.key].set("info", t.cardInfo);
				}
			};
			t[Symbol.for("effects")].push(re), i(re);
			let ie = () => {
				lumioRead(t.r, t.zone, t.open);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].top = n.row.top + (t.open && t.zone === "rows" && n.row.i > t.r ? 130 : 0);
				}
			};
			t[Symbol.for("effects")].push(ie), i(ie);
			let ae = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].active = t.zone === "rows" && n.row.i === t.r;
				}
			};
			t[Symbol.for("effects")].push(ae), i(ae);
			let oe = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].col = t.cols[n.row.i] || 0;
				}
			};
			t[Symbol.for("effects")].push(oe), i(oe);
			let z = () => {
				lumioRead(t.open);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].open = t.open;
				}
			};
			t[Symbol.for("effects")].push(z), i(z);
			let se = () => {
				lumioRead(t.wide);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].wide = t.wide;
				}
			};
			t[Symbol.for("effects")].push(se), i(se);
			let ce = () => {
				lumioRead(t.cardLogo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].logo = t.cardLogo;
				}
			};
			t[Symbol.for("effects")].push(ce), i(ce);
			let le = () => {
				lumioRead(t.cardInfo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < N || e >= P) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[24][n.key][Symbol.for("props")].info = t.cardInfo;
				}
			};
			t[Symbol.for("effects")].push(le), i(le), e = s[22], f[25] = [], p[25] = [];
			let B, V;
			u[25] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (B = C.from || 0, V = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < V && S >= B && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[25][e] && s[25][e].destroy(), s[25][e] = null, delete s[25][e], s[26][e] && s[26][e].$componentId !== void 0 && s[26][e] && s[26][e].destroy(), s[26][e] = null, delete s[26][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[25]);
				let E = new Set(p[25]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[25].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < B || o >= V) continue;
					let x = Object.create(t);
					if (e = s[22], x.row = f[o], x.index = o, x.key = "" + x.row.key, u.push(x.key), b[25] = n.components && n.components.TileRow || r.TileRow, b[25].prepare !== void 0 && b[25].prepare(), s[25] === void 0 && (s[25] = {}), l[25] = {}, s[25][x.key] === void 0 && (s[25][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[25].holder = !0, l[25].interactive = b[25].needsInteractive, l[25].title = x.row.title, l[25].items = x.row.items, l[25].top = x.row.top + (x.open && x.zone === "rows" && x.row.i > x.r ? 130 : 0), l[25].above = !1, l[25].active = x.zone === "rows" && x.row.i === x.r, l[25].col = x.cols[x.row.i] || 0, m[25] = [], b[25] !== void 0 && b[25][Symbol.for("config")].props !== void 0) {
						let e = b[25][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[25][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[25][n], m[25].push(n));
						}
					}
					if (s[25][x.key].nodeId === void 0 && (s[25][x.key].populate(l[25]), v === !0 && --y), s[26] === void 0 && (s[26] = {}), e = s[25][x.key], d[26] = {}, s[26][x.key] === void 0) {
						if (g = x.row.title, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].title = g, g = x.row.items, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].items = g, g = x.row.top + (x.open && x.zone === "rows" && x.row.i > x.r ? 130 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].top = g, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].above = g, g = x.zone === "rows" && x.row.i === x.r, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].active = g, g = x.cols[x.row.i] || 0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[26].col = g, h = d[26].is || "TileRow", r[26], typeof h == "string") {
							if (r[26] = n.components && n.components[h] || r[h], !r[26]) throw Error("Component \"TileRow\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[26] = h);
						s[26][x.key] = r[26].call(null, { props: d[26] }, s[25][x.key], t), s[26][x.key][Symbol.for("slots")][0] ? (e = s[26][x.key][Symbol.for("slots")][0], _ = s[26][x.key], v = !0) : e = s[26][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[25] === void 0 || m[25].indexOf("title") === -1) && s[25][x.key].set("title", x.row.title);
					};
					i(S, null), p[25].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[25] === void 0 || m[25].indexOf("items") === -1) && s[25][x.key].set("items", x.row.items);
					};
					i(C, null), p[25].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[25] === void 0 || m[25].indexOf("above") === -1) && s[25][x.key].set("above", !1);
					};
					i(w, null), p[25].push(w), t[Symbol.for("effects")].push(w), s[26][x.key][Symbol.for("props")].title = x.row.title, s[26][x.key][Symbol.for("props")].items = x.row.items, s[26][x.key][Symbol.for("props")].above = !1;
				}
				return p;
			};
			let H = () => {
				u[25](t.cardRows, s, f[25]);
			};
			t[Symbol.for("effects")].push(H), i(H, ["cardRows"]);
			let ue = () => {
				lumioRead(t.r, t.zone, t.open);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[25] === void 0 || m[25].indexOf("top") === -1) && s[25][n.key].set("top", n.row.top + (t.open && t.zone === "rows" && n.row.i > t.r ? 130 : 0));
				}
			};
			t[Symbol.for("effects")].push(ue), i(ue);
			let U = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[25] === void 0 || m[25].indexOf("active") === -1) && s[25][n.key].set("active", t.zone === "rows" && n.row.i === t.r);
				}
			};
			t[Symbol.for("effects")].push(U), i(U);
			let de = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[25] === void 0 || m[25].indexOf("col") === -1) && s[25][n.key].set("col", t.cols[n.row.i] || 0);
				}
			};
			t[Symbol.for("effects")].push(de), i(de);
			let fe = () => {
				lumioRead(t.r, t.zone, t.open);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[26][n.key][Symbol.for("props")].top = n.row.top + (t.open && t.zone === "rows" && n.row.i > t.r ? 130 : 0);
				}
			};
			t[Symbol.for("effects")].push(fe), i(fe);
			let pe = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[26][n.key][Symbol.for("props")].active = t.zone === "rows" && n.row.i === t.r;
				}
			};
			t[Symbol.for("effects")].push(pe), i(pe);
			let W = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < B || e >= V) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[26][n.key][Symbol.for("props")].col = t.cols[n.row.i] || 0;
				}
			};
			return t[Symbol.for("effects")].push(W), i(W), e = s[0], l[27] = {}, s[27] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[27].x = 96, l[27].y = 638, l[27].alpha = { transition: {
				value: t.open && t.zone === "rows" ? 1 : 0,
				duration: 250
			} }, s[27].populate(l[27]), v === !0 && --y, e = s[27], l[28] = {}, s[28] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[28].content = t.cardInfo, l[28].size = 22, l[28].maxwidth = 600, l[28].maxlines = 1, l[28].font = "lumio", l[28].color = "0xd8d8e2ff", l[28].__textnode = !0, s[28].populate(l[28]), v === !0 && --y, e = s[27], l[29] = {}, s[29] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[29].content = t.cardAbout, l[29].y = 34, l[29].size = 21, l[29].maxwidth = 600, l[29].maxlines = 2, l[29].font = "lumio", l[29].color = "0xb4b4c4ff", l[29].__textnode = !0, s[29].populate(l[29]), v === !0 && --y, {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[19].length = 0, C = null, u[19]([], s, f[19]), u[19] = null, w = null, T = null, E = null, f[21].length = 0, k = null, u[21]([], s, f[21]), u[21] = null, A = null, j = null, M = null, f[23].length = 0, b[23] = null, d[24] = null, r[24] = null, F = null, u[23]([], s, f[23]), u[23] = null, I = null, L = null, ee = null, te = null, R = null, ne = null, re = null, ie = null, ae = null, oe = null, z = null, se = null, ce = null, le = null, f[25].length = 0, b[25] = null, d[26] = null, r[26] = null, H = null, u[25]([], s, f[25]), u[25] = null, ue = null, U = null, de = null, fe = null, pe = null, W = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("show", !!e.themePic);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("src", e.themePic);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("alpha", { transition: {
					value: e.zone === "rows" ? 0 : 1,
					duration: 450
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.bgA);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.showA, e.dim), t[3].set("alpha", { transition: {
					value: e.showA ? e.dim : 0,
					duration: 450
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("src", e.bgB);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.showA, e.dim), t[4].set("alpha", { transition: {
					value: e.showA ? 0 : e.dim,
					duration: 450
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("color", e.shadeLeft);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("color", e.shadeBottom);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("y", { transition: {
					value: e.zone === "rows" ? -230 : 0,
					duration: 320,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("alpha", { transition: {
					value: e.zone === "rows" ? 0 : 1,
					duration: 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("src", e.logo);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("w", e.logoW);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("h", e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("alpha", { transition: {
					value: +!!e.logo,
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.logo, e.nameP?.src), t[10].set("show", !e.logo && !!e.nameP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("y", 500 - e.nameP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("w", e.nameP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("h", e.nameP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("src", e.nameP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("content", e.meta);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("show", !!e.vote);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("x", e.metaW + 30);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("src", e.icStar);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("content", e.vote);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("content", e.story);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("alpha", { transition: {
					value: e.zone === "rows" ? 0 : 1,
					duration: 200
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("w", e.pill.w);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("h", e.pill.h);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("src", e.pill.src);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.hb), t[17].set("scale", { transition: {
					value: e.zone === "hero" && e.hb === 0 ? 1.06 : 1,
					duration: 80
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.hb), t[18].set("show", e.zone === "hero" && e.hb === 0);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("w", e.pill.w + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("h", e.pill.h + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("rounded", (e.pill.h + 14) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("border", {
					w: 4,
					color: e.tint
				});
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("y", { transition: {
					value: e.rowsY,
					duration: 200,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.open, e.zone), t[27].set("alpha", { transition: {
					value: e.open && e.zone === "rows" ? 1 : 0,
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("content", e.cardInfo);
			},
			function(e, t, n, r, i, a, o) {
				t[29].set("content", e.cardAbout);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t } = Vu();
		return {
			bg: e,
			accent: t,
			themePic: Gu(),
			shadeLeft: {
				left: Wf(e, "f0"),
				right: Wf(e, "00")
			},
			shadeBottom: {
				top: Wf(e, "00"),
				bottom: Wf(e, "ff")
			},
			lampTop: Wf(t, "80"),
			zone: "hero",
			mi: 0,
			hb: 0,
			r: 0,
			cols: [],
			hi: 0,
			hero: [],
			rows: [],
			posterRows: [],
			cardRows: [],
			dots: [],
			menu: [],
			bgA: "",
			bgB: "",
			showA: !0,
			dim: 1,
			logo: "",
			logoW: 640,
			logoH: 170,
			title: "",
			meta: "",
			vote: "",
			metaW: 0,
			story: "",
			icStar: "",
			open: !1,
			wide: "",
			cardLogo: "",
			cardInfo: "",
			cardAbout: "",
			lampPic: "",
			tint: t,
			pill: {
				src: "",
				w: 220,
				h: 81
			},
			glass: [],
			nameP: {
				src: "",
				w: 0,
				h: 0
			}
		};
	},
	computed: {
		rowsY() {
			this.rows, this.r, this.zone;
			let e = this.rows[this.r];
			return this.zone === "rows" ? Vf - (e ? e.top : 0) : Hf;
		},
		lampGlow() {
			return this.lampTop, {
				top: this.lampTop,
				bottom: "#00000000"
			};
		},
		lampAt() {
			return this.zone, this.mi, this.zone === "menu" ? this.mi : 0;
		}
	},
	watch: {
		zone(e) {
			window.LumioFast && window.LumioFast.page === "home" && (window.LumioFast.nav(e !== "rows"), e === "rows" && window.LumioFast.enchantOff());
		},
		hb(e) {
			e === 0 && window.LumioFast && window.LumioFast.enchantCast();
		},
		rowsY() {
			this.fx();
		},
		cols() {
			this.fx();
		},
		rows() {
			this.fx();
		},
		open() {
			this.fx();
		}
	},
	hooks: { async init() {
		window.LumioFast && (window.LumioFast.home = this), addEventListener("lumio:scores", (e) => this.rows.forEach((t) => {
			let n = t.tiles ? null : Td(t.items, e.detail);
			n && this.lay(this.rows.map((e) => e.title === t.title && !e.tiles ? Object.assign({}, e, { items: n }) : e));
		})), od("star", 64, "#F5C518").then((e) => this.icStar = e);
		let { hero: e, rows: t } = await ed();
		this.hero = e, this.dots = e.map((e) => e.k), this.lay(t), this.scoreRows(t), _d().then((e) => {
			if (!e.length) return;
			let t = this.rows[0] && this.rows[0].cont ? 1 : 0, n = this.rows.slice();
			n.splice(t, 0, ...e);
			let r = this.zone === "rows" && this.rows[this.r] ? this.rows[this.r].title : null;
			this.lay(n), r && (this.r = Math.max(0, this.rows.findIndex((e) => e.title === r))), e.forEach((e) => vd(e, (t) => {
				this.lay(this.rows.map((n) => n.title === e.title ? Object.assign({}, n, { items: t }) : n));
			}));
		}), this.slide(0), this.$setInterval(() => {
			this.zone === "menu" && window.LumioFast && window.LumioFast.active && window.LumioFast.page === "home" && !window.LumioFast.asleep && this.slide((this.hi + 1) % this.hero.length);
		}, 7e3);
	} },
	methods: {
		retheme() {
			let { bg: e, accent: t } = Vu(), n = Gu();
			n !== this.themePic && (this.themePic = n), e !== this.bg && Object.assign(this, {
				bg: e,
				shadeLeft: {
					left: Wf(e, "f0"),
					right: Wf(e, "00")
				},
				shadeBottom: {
					top: Wf(e, "00"),
					bottom: Wf(e, "ff")
				}
			}), t !== this.accent && Object.assign(this, {
				accent: t,
				lampTop: Wf(t, "80")
			});
		},
		fx() {
			if (!window.LumioFast || !window.LumioFast.tileScenes || window.LumioFast.page !== "home") return;
			let e = [];
			this.rows.forEach((t) => {
				if (!t.tiles) return;
				let n = this.rowsY + t.top + 60 + (this.open && this.zone === "rows" && t.i > this.r ? 130 : 0);
				if (n > 1080 || n + 225 < 0) return;
				let r = Math.max(0, Math.min(this.cols[t.i] || 0, t.items.length - 1));
				t.items.forEach((t, i) => {
					let a = 96 + (i - r) * 424;
					t.scene && a + 400 > 0 && a < 1920 && e.push({
						k: t.kind + ":" + t.key + (t.label ? "+" : ""),
						scene: t.scene,
						x: a,
						y: n,
						i,
						label: t.label,
						name: t.logoOnly ? "" : t.name,
						sub: t.sub
					});
				});
			}), window.LumioFast.tileScenes(e);
		},
		lay(e) {
			let t = 0, n = this.rows.map((e) => e.title), r = e.map((e, n) => {
				let r = Object.assign({}, e, {
					i: n,
					top: t,
					key: e.title + "|" + ((e.items[0] || {}).k || "")
				});
				return t += e.tiles ? Bf : zf, r;
			}), i = r.map((e) => n.includes(e.title) && this.cols[n.indexOf(e.title)] || 0);
			this.rows = r, this.cols = i, this.posterRows = r.filter((e) => !e.tiles), this.cardRows = r.filter((e) => e.tiles);
		},
		slide(e) {
			let t = this.hero[e];
			if (!t) return;
			this.hi = e, this.show(t, t.big);
			let n = this.hero[(e + 1) % this.hero.length];
			if (n) {
				let e = new Image();
				e.src = n.big;
			}
		},
		show(e, t, n) {
			Uf.shown = e, t && (this.showA ? this.bgB = t : this.bgA = t, this.showA = !this.showA), n || (this.title = e.title, this.meta = e.meta, this.vote = e.vote, this.story = e.overview, this.logo = "", td(e).then((t) => {
				Uf.shown === e && (this.logo = t);
			}), this.buttons(e), Qd(e.title, 92, 1100, 1).then((t) => {
				Uf.shown === e && (this.nameP = t);
			}));
		},
		async buttons(e) {
			let t = Y.libEntry ? Y.libEntry(e.type, e.id) : null, n = t && Y.isContinue && Y.isContinue(t) ? t : null, r = !!(n && Y.resuming && Y.resuming(n)), i = await $d(e.raw && e.raw.poster_path, this.accent), a = r && Y.minutesLeft ? Y.minutesLeft(n.pos, n.dur) : null, o = {
				tint: i,
				label: X(r ? "Resume" : "Play"),
				sub: e.type === "tv" ? `S${n && n.season || 1} · E${n && n.episode || 1}` : "",
				left: a ? `${a} ${X("min left")}` : "",
				progress: r && n.dur ? n.pos / n.dur : 0
			}, s = await this.enchanted(e, o) || await Xd(o), c = !!(t && t.watch), l = await Promise.all([Zd(c ? "check" : "plus", c ? i : "#ffffff", X("My List"), c), Zd("info", "#ffffff", X("Details"))]);
			if (Uf.shown !== e) return;
			this.tint = i, this.pill = s;
			let u = s.w + 16;
			this.glass = l.map((e, t) => {
				let n = {
					key: t + ":" + e.w + ":" + e.src.length,
					src: e.src,
					w: e.w,
					h: e.h,
					x: u,
					at: t + 1
				};
				return u += e.w + 16, n;
			});
		},
		async enchanted(e, t) {
			let n = window.LumioFast, r = () => Uf.shown === e && this.zone !== "rows" && n && n.active && n.page === "home" && !n.asleep;
			if (!n || !Y.isHP || !Y.isHP(e.type, e.id)) return n && n.enchantOff(), null;
			let i = r() ? await n.enchant(t, {
				x: 96,
				y: 730,
				h: 81
			}, r) : 0;
			return i ? {
				src: "",
				w: i,
				h: 81
			} : null;
		},
		metaLoaded(e) {
			e && e.w && (this.metaW = e.w);
		},
		logoLoaded(e) {
			if (!e || !e.w || !e.h) return;
			let t = Math.min(640 / e.w, 170 / e.h);
			this.logoW = Math.round(e.w * t), this.logoH = Math.round(e.h * t);
		},
		hold() {
			let e = this.zone === "rows" ? this.current() : this.zone === "hero" ? this.hero[this.hi] : null;
			e && !e.kind && window.LumioFast && window.LumioFast.holdMenu(e);
		},
		async refresh() {
			let { rows: e } = await ed(), t = this.rows.filter((e) => e.tiles), n = this.rows[this.r] && this.rows[this.r].title, r = e.slice(), i = r[0] && r[0].cont ? 1 : 0;
			r.splice(i, 0, ...t), this.lay(r), this.scoreRows(e);
			let a = this.rows.findIndex((e) => e.title === n);
			this.r = a >= 0 ? a : Math.min(this.r, this.rows.length - 1);
		},
		scoreRows(e) {
			e.forEach((e) => {
				e.items.length && Cd(e.items).then((t) => {
					let n = t.map((e) => Object.assign(e, { k: e.k + "*" }));
					this.lay(this.rows.map((t) => t.title === e.title && !t.tiles ? Object.assign({}, t, { items: n }) : t));
				}).catch(() => {});
			});
		},
		current() {
			let e = this.rows[this.r], t = this.cols[this.r] || 0;
			return e && e.items[e.loop ? Zu(t, e.items.length) : t];
		},
		rested() {
			this.open = !1, this.wide = "", this.cardLogo = "", this.cardInfo = "", this.cardAbout = "", window.LumioFast && window.LumioFast.trailerOff(), clearTimeout(Uf.restT), clearTimeout(Uf.openT);
			let e = this.current();
			e && (e.kind ? (Uf.shown = e, this.logo = "", this.title = e.name, this.meta = e.sub || "", this.vote = "", this.story = "") : (this.title = e.title, this.meta = e.meta, this.vote = e.vote, this.story = e.overview, Uf.openT = setTimeout(() => {
				ud(e, () => $u(this.current(), e) && this.zone === "rows", (e) => {
					"open" in e && (this.wide = e.wide, this.cardLogo = e.logo, this.cardAbout = e.about, this.open = !0), "info" in e && (this.cardInfo = e.info);
				}, {
					x: 96,
					y: 250
				});
			}, 900), e.type === "movie" && typeof Y.prewarm == "function" && Y.prewarm(e.type, e.id, void 0, void 0, !0)));
		},
		setCol(e) {
			let t = this.cols.slice();
			t[this.r] = e, this.cols = t, this.rested();
		},
		go(e) {
			window.LumioFast.trailerOff(), /^#\/(catalog|details)\//.test(e) || window.LumioFast.hide(), location.hash = e;
		},
		openTitle(e) {
			e && this.go("#/details/" + e.type + "/" + e.id);
		},
		menuGo(e) {
			e && Bu(zu[e][0]);
		},
		moveTab(e) {
			let t = Math.max(0, Math.min(zu.length - 1, this.mi + e));
			t !== this.mi && (this.mi = t, clearTimeout(Uf.tabT), t && (Uf.tabT = setTimeout(() => {
				this.zone === "menu" && this.mi === t && this.menuGo(t);
			}, 320)));
		},
		arrive(e) {
			e ? (this.zone = "menu", this.mi = 0) : this.zone === "menu" && (this.zone = "hero"), this.$focus(), window.LumioFast && window.LumioFast.nav(this.zone !== "rows"), this.wake();
		},
		wake() {
			let e = this.hero[this.hi];
			e && this.zone !== "rows" && Uf.shown === e && Y.isHP && Y.isHP(e.type, e.id) && this.buttons(e);
		},
		toMenu() {
			this.zone = "menu", window.LumioFast.toMenu("home");
		},
		fromMenu() {
			this.zone = "hero";
		},
		toHero() {
			this.zone = "hero", this.open = !1, window.LumioFast && window.LumioFast.trailerOff(), clearTimeout(Uf.restT), clearTimeout(Uf.openT), this.slide(this.hi);
		}
	},
	input: {
		up() {
			this.zone === "rows" ? this.r > 0 ? (this.r--, this.rested()) : this.toHero() : this.zone === "hero" && this.toMenu();
		},
		down() {
			this.zone === "menu" ? (this.zone = "hero", clearTimeout(Uf.tabT)) : this.zone === "hero" ? this.rows.length && (this.zone = "rows", this.rested()) : this.r < this.rows.length - 1 && (this.r++, this.rested());
		},
		left() {
			if (this.zone === "menu") return this.moveTab(-1);
			if (this.zone === "hero") {
				this.hb > 0 ? this.hb-- : this.slide((this.hi - 1 + this.hero.length) % this.hero.length);
				return;
			}
			let e = this.cols[this.r] || 0, t = this.rows[this.r];
			(t && t.loop ? Zu(e, t.items.length) > 0 : e > 0) && this.setCol(e - 1);
		},
		right() {
			if (this.zone === "menu") return this.moveTab(1);
			if (this.zone === "hero") {
				this.hb < 2 ? this.hb++ : this.slide((this.hi + 1) % this.hero.length);
				return;
			}
			let e = this.cols[this.r] || 0, t = this.rows[this.r];
			t && (t.loop || e < t.items.length - 1) && this.setCol(e + 1);
		},
		enter() {
			if (this.zone === "menu") return this.menuGo(this.mi);
			if (this.zone === "hero") {
				let e = this.hero[this.hi];
				if (!e) return;
				this.hb === 0 && typeof Y.quickPlay == "function" ? Y.quickPlay(e.type, e.id) : this.hb === 1 ? (Af({
					type: e.type,
					id: e.id,
					name: e.title,
					d: e.raw
				}), this.buttons(e)) : this.openTitle(e);
				return;
			}
			let e = this.current();
			if (e && e.kind) return this.go(e.href);
			this.openTitle(e);
		},
		back() {
			if (this.zone === "rows") return this.toHero();
			this.zone === "menu" ? this.zone = "hero" : window.LumioTV && LumioTV.exit && LumioTV.exit();
		}
	}
}), Kf = 7, qf = 430, Jf = 640, Yf = 490, Xf = 330, Zf = 1040, Qf = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, $f = (e) => String(e).length === 1 ? 52 : 44 + Math.round(String(e).length * 15.5), ep = 0, tp = 0, np = null, rp = null, ip = Iu.Component("Catalog", {
	components: {
		Poster: Lu,
		Row: Pf,
		TileRow: Rf
	},
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].w = 1920, l[0].h = 1080, l[0].color = t.bg, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].show = !!t.themePic, l[1].w = 1920, l[1].h = 1080, l[1].src = t.themePic, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].w = 1920, l[2].h = 1080, l[2].alpha = { transition: {
				value: +(t.dim > 0),
				duration: 450
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], l[3] = {}, s[3] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[3].w = 1920, l[3].h = 1080, l[3].color = {
				top: t.c1,
				bottom: t.c2
			}, l[3].alpha = t.square ? .9 : .55, s[3].populate(l[3]), v === !0 && --y, e = s[2], l[4] = {}, s[4] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[4].show = !(!t.square || t.bgA || t.bgB), s[4].populate(l[4]), v === !0 && --y, e = s[4], l[5] = {}, s[5] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[5].x = { transition: {
				value: t.ph ? 1150 : 250,
				duration: 7e3,
				easing: "ease-in-out"
			} }, l[5].y = { transition: {
				value: t.ph ? 40 : 260,
				duration: 7e3,
				easing: "ease-in-out"
			} }, l[5].w = 760, l[5].h = 760, l[5].rounded = 380, l[5].color = "0xffffff12", s[5].populate(l[5]), v === !0 && --y, e = s[4], l[6] = {}, s[6] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[6].x = { transition: {
				value: t.ph ? 300 : 1250,
				duration: 8e3,
				easing: "ease-in-out"
			} }, l[6].y = { transition: {
				value: t.ph ? 300 : -120,
				duration: 8e3,
				easing: "ease-in-out"
			} }, l[6].w = 620, l[6].h = 620, l[6].rounded = 310, l[6].color = "0xffffff10", s[6].populate(l[6]), v === !0 && --y, e = s[4], l[7] = {}, s[7] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[7].x = { transition: {
				value: t.ph ? 820 : 520,
				duration: 9e3,
				easing: "ease-in-out"
			} }, l[7].y = { transition: {
				value: t.ph ? -200 : 120,
				duration: 9e3,
				easing: "ease-in-out"
			} }, l[7].w = 900, l[7].h = 900, l[7].rounded = 450, l[7].color = "0xffffff0c", s[7].populate(l[7]), v === !0 && --y, e = s[2], l[8] = {}, s[8] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[8].w = 1920, l[8].h = 1080, l[8].src = t.pic, l[8].alpha = { transition: {
				value: +!!t.pic,
				duration: 450
			} }, s[8].populate(l[8]), v === !0 && --y, e = s[2], l[9] = {}, s[9] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[9].show = !!t.bgA, l[9].w = 1920, l[9].h = 1080, l[9].src = t.bgA, l[9].alpha = { transition: {
				value: +!!t.bgShowA,
				duration: 900
			} }, s[9].populate(l[9]), v === !0 && --y, e = s[2], l[10] = {}, s[10] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[10].show = !!t.bgB, l[10].w = 1920, l[10].h = 1080, l[10].src = t.bgB, l[10].alpha = { transition: {
				value: +!t.bgShowA,
				duration: 900
			} }, s[10].populate(l[10]), v === !0 && --y, e = s[0], l[11] = {}, s[11] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[11].w = 1500, l[11].h = 1080, l[11].color = t.shadeLeft, l[11].alpha = t.square ? .3 : 1, s[11].populate(l[11]), v === !0 && --y, e = s[0], l[12] = {}, s[12] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[12].y = 360, l[12].w = 1920, l[12].h = 720, l[12].color = t.shadeBottom, s[12].populate(l[12]), v === !0 && --y, e = s[0], l[13] = {}, s[13] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[13].w = 1920, l[13].h = 260, l[13].color = "{top: '0x000000a0', bottom: '0x00000000'}", s[13].populate(l[13]), v === !0 && --y, e = s[0], l[14] = {}, s[14] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[14].y = { transition: {
				value: t.scrollY,
				duration: 200,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[14].populate(l[14]), v === !0 && --y, e = s[14], l[15] = {}, s[15] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[15].x = 96, l[15].alpha = t.side || t.mode === "search" ? 0 : 1, s[15].populate(l[15]), v === !0 && --y, e = s[15], l[16] = {}, s[16] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[16].show = !!(t.logo && t.square), l[16].y = { transition: {
				value: t.ph ? 140 : 156,
				duration: 2400,
				easing: "ease-in-out"
			} }, l[16].w = 132, l[16].h = 132, l[16].rounded = 30, l[16].src = t.logo, s[16].populate(l[16]), v === !0 && --y, e = s[15], l[17] = {}, s[17] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[17].show = !(!t.logo || t.square), l[17].y = t.nameLogo ? t.headY + 100 - t.logoH : 290 - t.logoH, l[17].w = t.logoW, l[17].h = t.logoH, l[17].src = t.logo, l[17]["@loaded"] = t.logoLoaded && t.logoLoaded.bind(t), s[17].populate(l[17]), v === !0 && --y, e = s[15], l[18] = {}, s[18] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[18].show = !!t.emojiPic, l[18].y = 196, l[18].w = 96, l[18].h = 96, l[18].src = t.emojiPic, s[18].populate(l[18]), v === !0 && --y, e = s[15], l[19] = {}, s[19] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[19].content = t.nameLogo ? "" : t.title, l[19].y = t.headY, l[19].size = t.mode === "catalog" ? 84 : 64, l[19].maxwidth = 1500, l[19].maxlines = 1, l[19].font = "lumio", l[19].color = t.hint ? "0xffffff70" : "0xffffffff", l[19].__textnode = !0, s[19].populate(l[19]), v === !0 && --y, e = s[15], l[20] = {}, s[20] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[20].content = t.sub, l[20].y = t.headY + 108, l[20].size = 30, l[20].maxwidth = 1400, l[20].maxlines = 1, l[20].font = "lumio", l[20].color = "0xe6e6eeff", l[20].__textnode = !0, s[20].populate(l[20]), v === !0 && --y, e = s[14], l[21] = {}, s[21] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[21].show = t.side, l[21].x = 96, l[21].y = 150, s[21].populate(l[21]), v === !0 && --y, e = s[21], l[22] = {}, s[22] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[22].y = 2, l[22].w = 22, l[22].h = 22, l[22].src = t.icBack, s[22].populate(l[22]), v === !0 && --y, e = s[21], l[23] = {}, s[23] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[23].content = t.crumb, l[23].x = 36, l[23].size = 22, l[23].font = "lumio", l[23].color = "0xffffff99", l[23].__textnode = !0, s[23].populate(l[23]), v === !0 && --y, e = s[21], l[24] = {}, s[24] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[24].show = !!t.emojiPic, l[24].y = 48, l[24].w = 64, l[24].h = 64, l[24].rounded = 32, l[24].color = "0xffffff10", s[24].populate(l[24]), v === !0 && --y, e = s[21], l[25] = {}, s[25] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[25].show = !!t.emojiPic, l[25].x = 12, l[25].y = 60, l[25].w = 40, l[25].h = 40, l[25].src = t.emojiPic, s[25].populate(l[25]), v === !0 && --y, e = s[21], l[26] = {}, s[26] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[26].x = t.emojiPic ? 80 : -4, l[26].y = 36, l[26].w = t.titleP.w, l[26].h = t.titleP.h, l[26].src = t.titleP.src, s[26].populate(l[26]), v === !0 && --y, e = s[21], l[27] = {}, s[27] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[27].show = t.count > 0, l[27].x = (t.emojiPic ? 80 : -4) + t.titleP.w + 10, l[27].y = 62, l[27].w = t.countW, l[27].h = 38, l[27].rounded = 19, l[27].color = t.tintSoft, s[27].populate(l[27]), v === !0 && --y, e = s[27], l[28] = {}, s[28] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[28].content = t.countText, l[28].x = 14, l[28].y = 6, l[28].size = 22, l[28].font = "lumio", l[28].color = t.tint, l[28].__textnode = !0, s[28].populate(l[28]), v === !0 && --y, e = s[21], l[29] = {}, s[29] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[29].y = 140, l[29].w = 10, l[29].h = 10, l[29].rounded = 5, l[29].color = t.tint, s[29].populate(l[29]), v === !0 && --y, e = s[21], l[30] = {}, s[30] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[30].content = t.sub, l[30].x = 20, l[30].y = 130, l[30].size = 21, l[30].maxwidth = 500, l[30].maxlines = 1, l[30].font = "lumio", l[30].color = "0xffffffa6", l[30].__textnode = !0, s[30].populate(l[30]), v === !0 && --y, e = s[21], l[31] = {}, s[31] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[31].y = 184, l[31].w = 510, l[31].h = t.panel.length * 82 + 12, l[31].rounded = 24, l[31].color = "0xffffff0b", l[31].border = "{w: 1, color: '0xffffff14'}", s[31].populate(l[31]), v === !0 && --y, e = s[31], f[32] = [], p[32] = [];
			let x, S;
			u[32] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (x = d.from || 0, S = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < S && u >= x && c.add("" + e.k);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[32][e] && r[32][e].destroy(), r[32][e] = null, delete r[32][e], r[33][e] && r[33][e].$componentId !== void 0 && r[33][e] && r[33][e].destroy(), r[33][e] = null, delete r[33][e], r[34][e] && r[34][e].$componentId !== void 0 && r[34][e] && r[34][e].destroy(), r[34][e] = null, delete r[34][e], r[35][e] && r[35][e].$componentId !== void 0 && r[35][e] && r[35][e].destroy(), r[35][e] = null, delete r[35][e], r[36][e] && r[36][e].$componentId !== void 0 && r[36][e] && r[36][e].destroy(), r[36][e] = null, delete r[36][e], r[37][e] && r[37][e].$componentId !== void 0 && r[37][e] && r[37][e].destroy(), r[37][e] = null, delete r[37][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[32]);
				let h = new Set(p[32]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[32].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < x || n >= S) continue;
					let a = Object.create(t);
					e = r[31], a.row = s[n], a.i = n, a.key = "" + a.row.k, o.push(a.key), e = r[31], r[32] === void 0 && (r[32] = {}), l[32] = {}, r[32][a.key] === void 0 && (r[32][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[32].x = 6, l[32].y = 6 + a.i * 82, l[32].w = 498, l[32].h = 78, l[32].rounded = 18, l[32].color = a.row.focused ? a.tintSoft : "0x00000000", r[32][a.key].nodeId === void 0 && (r[32][a.key].populate(l[32]), v === !0 && --y), e = r[32][a.key], r[33] === void 0 && (r[33] = {}), l[33] = {}, r[33][a.key] === void 0 && (r[33][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[33].show = a.row.focused, l[33].w = 498, l[33].h = 78, l[33].rounded = 18, l[33].color = "0x00000001", l[33].border = {
						w: 2,
						color: a.tint
					}, r[33][a.key].nodeId === void 0 && (r[33][a.key].populate(l[33]), v === !0 && --y), e = r[32][a.key], r[34] === void 0 && (r[34] = {}), l[34] = {}, r[34][a.key] === void 0 && (r[34][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[34].x = 16, l[34].y = 15, l[34].w = 48, l[34].h = 48, l[34].rounded = 24, l[34].color = a.tintSoft, r[34][a.key].nodeId === void 0 && (r[34][a.key].populate(l[34]), v === !0 && --y), e = r[32][a.key], r[35] === void 0 && (r[35] = {}), l[35] = {}, r[35][a.key] === void 0 && (r[35][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[35].x = 28, l[35].y = 27, l[35].w = 24, l[35].h = 24, l[35].src = a.row.ic, r[35][a.key].nodeId === void 0 && (r[35][a.key].populate(l[35]), v === !0 && --y), e = r[32][a.key], r[36] === void 0 && (r[36] = {}), l[36] = {}, r[36][a.key] === void 0 && (r[36][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[36].content = a.row.label, l[36].x = 82, l[36].y = 25, l[36].size = 25, l[36].maxwidth = 260, l[36].maxlines = 1, l[36].font = "lumio", l[36].color = a.row.on ? "0xffffffff" : "0xffffffd0", l[36].__textnode = !0, r[36][a.key].nodeId === void 0 && (r[36][a.key].populate(l[36]), v === !0 && --y), e = r[32][a.key], r[37] === void 0 && (r[37] = {}), l[37] = {}, r[37][a.key] === void 0 && (r[37][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[37].content = a.row.value, l[37].x = 470, l[37].y = 27, l[37].size = 22, l[37].mount = "{x: 1}", l[37].font = "lumio", l[37].color = "0xffffff99", l[37].__textnode = !0, r[37][a.key].nodeId === void 0 && (r[37][a.key].populate(l[37]), v === !0 && --y);
					let c = () => {
						r[32][a.key].set("y", 6 + a.i * 82);
					};
					i(c, null), p[32].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[33][a.key].set("show", a.row.focused);
					};
					i(u, null), p[32].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[35][a.key].set("src", a.row.ic);
					};
					i(d, null), p[32].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[36][a.key].set("content", a.row.label);
					};
					i(f, null), p[32].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[36][a.key].set("color", a.row.on ? "0xffffffff" : "0xffffffd0");
					};
					i(m, null), p[32].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[37][a.key].set("content", a.row.value);
					};
					i(h, null), p[32].push(h), t[Symbol.for("effects")].push(h);
				}
				return p;
			};
			let C = () => {
				u[32](t.panel, s, f[32]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["panel"]);
			let w = () => {
				lumioRead(t.tintSoft);
				for (let e = 0; e < t.panel.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.row = t.panel[e], n.key = n.row.k, s[32][n.key].set("color", n.row.focused ? t.tintSoft : "0x00000000");
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.tint);
				for (let e = 0; e < t.panel.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.row = t.panel[e], n.key = n.row.k, s[33][n.key].set("border", {
						w: 2,
						color: t.tint
					});
				}
			};
			t[Symbol.for("effects")].push(T), i(T);
			let E = () => {
				lumioRead(t.tintSoft);
				for (let e = 0; e < t.panel.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.row = t.panel[e], n.key = n.row.k, s[34][n.key].set("color", t.tintSoft);
				}
			};
			t[Symbol.for("effects")].push(E), i(E), e = s[14], l[38] = {}, s[38] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[38].show = t.mode === "search", l[38].x = 96, l[38].y = 128, s[38].populate(l[38]), v === !0 && --y, e = s[38], l[39] = {}, s[39] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[39].w = t.searchP.w, l[39].h = t.searchP.h, l[39].src = t.searchP.src, s[39].populate(l[39]), v === !0 && --y, e = s[38], l[40] = {}, s[40] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[40].y = 112, l[40].w = 1100, l[40].h = 86, l[40].rounded = 43, l[40].color = "0xffffff0d", l[40].border = {
				w: t.zone === "chips" ? 3 : 1,
				color: t.zone === "chips" ? t.accent : "0xffffff24"
			}, s[40].populate(l[40]), v === !0 && --y, e = s[40], l[41] = {}, s[41] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[41].x = 34, l[41].y = 27, l[41].w = 32, l[41].h = 32, l[41].src = t.icSearch, l[41].alpha = t.zone === "chips" ? 1 : .6, s[41].populate(l[41]), v === !0 && --y, e = s[40], l[42] = {}, s[42] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[42].content = t.q ? t.q + "▏" : t.boxHint, l[42].x = 84, l[42].y = 24, l[42].size = 32, l[42].maxwidth = 980, l[42].maxlines = 1, l[42].font = "lumio", l[42].color = t.q ? "0xffffffff" : "0xffffff70", l[42].__textnode = !0, s[42].populate(l[42]), v === !0 && --y, e = s[14], l[43] = {}, s[43] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[43].show = !t.side, l[43].x = 96, l[43].y = t.chipsY, s[43].populate(l[43]), v === !0 && --y, e = s[43], f[44] = [], p[44] = [];
			let D, O;
			u[44] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (D = d.from || 0, O = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < O && u >= D && c.add("" + e.k);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[44][e] && r[44][e].destroy(), r[44][e] = null, delete r[44][e], r[45][e] && r[45][e].$componentId !== void 0 && r[45][e] && r[45][e].destroy(), r[45][e] = null, delete r[45][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[44]);
				let h = new Set(p[44]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[44].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < D || n >= O) continue;
					let a = Object.create(t);
					e = r[43], a.ch = s[n], a.i = n, a.key = "" + a.ch.k, o.push(a.key), e = r[43], r[44] === void 0 && (r[44] = {}), l[44] = {}, r[44][a.key] === void 0 && (r[44][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[44].x = a.ch.x, l[44].y = a.ch.row * 70, l[44].w = a.ch.w, l[44].h = 56, l[44].rounded = 28, l[44].color = a.ch.focused ? "0xffffffff" : a.ch.on ? a.accent : a.mode === "search" ? "0xffffff14" : "0xffffff26", r[44][a.key].nodeId === void 0 && (r[44][a.key].populate(l[44]), v === !0 && --y), e = r[44][a.key], r[45] === void 0 && (r[45] = {}), l[45] = {}, r[45][a.key] === void 0 && (r[45][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[45].content = a.ch.label, l[45].x = a.ch.tx, l[45].y = 13, l[45].size = 26, l[45].font = "lumio", l[45].color = a.ch.focused ? "0x000000ff" : a.ch.on ? a.onAccent : "0xffffffff", l[45].__textnode = !0, r[45][a.key].nodeId === void 0 && (r[45][a.key].populate(l[45]), v === !0 && --y);
					let c = () => {
						r[44][a.key].set("x", a.ch.x);
					};
					i(c, null), p[44].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[44][a.key].set("y", a.ch.row * 70);
					};
					i(u, null), p[44].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[44][a.key].set("w", a.ch.w);
					};
					i(d, null), p[44].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[45][a.key].set("content", a.ch.label);
					};
					i(f, null), p[44].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[45][a.key].set("x", a.ch.tx);
					};
					i(m, null), p[44].push(m), t[Symbol.for("effects")].push(m);
				}
				return p;
			};
			let k = () => {
				u[44](t.chips, s, f[44]);
			};
			t[Symbol.for("effects")].push(k), i(k, ["chips"]);
			let A = () => {
				lumioRead(t.mode, t.accent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.ch = t.chips[e], n.key = n.ch.k, s[44][n.key].set("color", n.ch.focused ? "0xffffffff" : n.ch.on ? t.accent : t.mode === "search" ? "0xffffff14" : "0xffffff26");
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.onAccent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.ch = t.chips[e], n.key = n.ch.k, s[45][n.key].set("color", n.ch.focused ? "0x000000ff" : n.ch.on ? t.onAccent : "0xffffffff");
				}
			};
			t[Symbol.for("effects")].push(j), i(j), e = s[14], l[46] = {}, s[46] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[46].show = !t.rowsMode, l[46].x = t.gx, l[46].y = t.gridAt, s[46].populate(l[46]), v === !0 && --y, e = s[46], f[47] = [], p[47] = [];
			let M, N;
			u[47] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (M = C.from || 0, N = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < N && S >= M && x.add("" + e.k);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[47][e] && s[47][e].destroy(), s[47][e] = null, delete s[47][e], s[48][e] && s[48][e].$componentId !== void 0 && s[48][e] && s[48][e].destroy(), s[48][e] = null, delete s[48][e], s[49][e] && s[49][e].$componentId !== void 0 && s[49][e] && s[49][e].destroy(), s[49][e] = null, delete s[49][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[47]);
				let E = new Set(p[47]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[47].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < M || o >= N) continue;
					let x = Object.create(t);
					if (e = s[46], x.item = f[o], x.index = o, x.key = "" + x.item.k, u.push(x.key), e = s[46], s[47] === void 0 && (s[47] = {}), l[47] = {}, s[47][x.key] === void 0 && (s[47][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[47].y = Math.floor(x.index / x.per) * 430, l[47].zIndex = x.index === x.gi ? 5 : 1, s[47][x.key].nodeId === void 0 && (s[47][x.key].populate(l[47]), v === !0 && --y), b[48] = n.components && n.components.Poster || r.Poster, b[48].prepare !== void 0 && b[48].prepare(), e = s[47][x.key], s[48] === void 0 && (s[48] = {}), l[48] = {}, s[48][x.key] === void 0 && (s[48][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[48].holder = !0, l[48].interactive = b[48].needsInteractive, l[48].item = x.item, l[48].left = x.index % x.per * 244 - (x.cardOpen && x.index === x.gi && x.index % x.per >= x.per - 2 ? 367 : 0), l[48].focused = x.zone === "grid" && x.index === x.gi, l[48].open = x.cardOpen && x.zone === "grid" && x.index === x.gi, l[48].bare = !0, l[48].wide = x.index === x.gi ? x.wide : "", l[48].logo = x.index === x.gi ? x.cardLogo : "", m[48] = [], b[48] !== void 0 && b[48][Symbol.for("config")].props !== void 0) {
						let e = b[48][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[48][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[48][n], m[48].push(n));
						}
					}
					if (s[48][x.key].nodeId === void 0 && (s[48][x.key].populate(l[48]), v === !0 && --y), s[49] === void 0 && (s[49] = {}), e = s[48][x.key], d[49] = {}, s[49][x.key] === void 0) {
						if (g = x.item, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].item = g, g = x.index % x.per * 244 - (x.cardOpen && x.index === x.gi && x.index % x.per >= x.per - 2 ? 367 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].left = g, g = x.zone === "grid" && x.index === x.gi, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].focused = g, g = x.cardOpen && x.zone === "grid" && x.index === x.gi, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].open = g, g = !0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].bare = g, g = x.index === x.gi ? x.wide : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].wide = g, g = x.index === x.gi ? x.cardLogo : "", Array.isArray(g) === !0 && (g = a(g).slice(0)), d[49].logo = g, h = d[49].is || "Poster", r[49], typeof h == "string") {
							if (r[49] = n.components && n.components[h] || r[h], !r[49]) throw Error("Component \"Poster\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[49] = h);
						s[49][x.key] = r[49].call(null, { props: d[49] }, s[48][x.key], t), s[49][x.key][Symbol.for("slots")][0] ? (e = s[49][x.key][Symbol.for("slots")][0], _ = s[49][x.key], v = !0) : e = s[49][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[48] === void 0 || m[48].indexOf("bare") === -1) && s[48][x.key].set("bare", !0);
					};
					i(S, null), p[47].push(S), t[Symbol.for("effects")].push(S), s[49][x.key][Symbol.for("props")].bare = !0;
				}
				return p;
			};
			let P = () => {
				u[47](t.items, s, f[47]);
			};
			t[Symbol.for("effects")].push(P), i(P, ["items"]);
			let F = () => {
				lumioRead(t.per);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[47][n.key].set("y", Math.floor(n.index / t.per) * 430);
				}
			};
			t[Symbol.for("effects")].push(F), i(F);
			let I = () => {
				lumioRead(t.gi);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[47][n.key].set("zIndex", n.index === t.gi ? 5 : 1);
				}
			};
			t[Symbol.for("effects")].push(I), i(I);
			let L = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("item") === -1) && s[48][n.key].set("item", n.item);
				}
			};
			t[Symbol.for("effects")].push(L), i(L);
			let ee = () => {
				lumioRead(t.per, t.gi, t.cardOpen);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("left") === -1) && s[48][n.key].set("left", n.index % t.per * 244 - (t.cardOpen && n.index === t.gi && n.index % t.per >= t.per - 2 ? 367 : 0));
				}
			};
			t[Symbol.for("effects")].push(ee), i(ee);
			let te = () => {
				lumioRead(t.gi, t.zone);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("focused") === -1) && s[48][n.key].set("focused", t.zone === "grid" && n.index === t.gi);
				}
			};
			t[Symbol.for("effects")].push(te), i(te);
			let R = () => {
				lumioRead(t.gi, t.zone, t.cardOpen);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("open") === -1) && s[48][n.key].set("open", t.cardOpen && t.zone === "grid" && n.index === t.gi);
				}
			};
			t[Symbol.for("effects")].push(R), i(R);
			let ne = () => {
				lumioRead(t.wide, t.gi);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("wide") === -1) && s[48][n.key].set("wide", n.index === t.gi ? t.wide : "");
				}
			};
			t[Symbol.for("effects")].push(ne), i(ne);
			let re = () => {
				lumioRead(t.cardLogo, t.gi);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[48] === void 0 || m[48].indexOf("logo") === -1) && s[48][n.key].set("logo", n.index === t.gi ? t.cardLogo : "");
				}
			};
			t[Symbol.for("effects")].push(re), i(re);
			let ie = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].item = n.item;
				}
			};
			t[Symbol.for("effects")].push(ie), i(ie);
			let ae = () => {
				lumioRead(t.per, t.gi, t.cardOpen);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].left = n.index % t.per * 244 - (t.cardOpen && n.index === t.gi && n.index % t.per >= t.per - 2 ? 367 : 0);
				}
			};
			t[Symbol.for("effects")].push(ae), i(ae);
			let oe = () => {
				lumioRead(t.gi, t.zone);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].focused = t.zone === "grid" && n.index === t.gi;
				}
			};
			t[Symbol.for("effects")].push(oe), i(oe);
			let z = () => {
				lumioRead(t.gi, t.zone, t.cardOpen);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].open = t.cardOpen && t.zone === "grid" && n.index === t.gi;
				}
			};
			t[Symbol.for("effects")].push(z), i(z);
			let se = () => {
				lumioRead(t.wide, t.gi);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].wide = n.index === t.gi ? t.wide : "";
				}
			};
			t[Symbol.for("effects")].push(se), i(se);
			let ce = () => {
				lumioRead(t.cardLogo, t.gi);
				for (let e = 0; e < t.items.length; e++) {
					if (e < M || e >= N) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[49][n.key][Symbol.for("props")].logo = n.index === t.gi ? t.cardLogo : "";
				}
			};
			t[Symbol.for("effects")].push(ce), i(ce), e = s[46], l[50] = {}, s[50] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[50].show = !!t.empty, l[50].content = t.empty, l[50].y = 40, l[50].size = 30, l[50].maxwidth = 1500, l[50].lineheight = 46, l[50].font = "lumio", l[50].color = "0xd0d0dcff", l[50].__textnode = !0, s[50].populate(l[50]), v === !0 && --y, e = s[14], l[51] = {}, s[51] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[51].show = !!t.rowsMode, l[51].y = t.gridAt, s[51].populate(l[51]), v === !0 && --y, e = s[51], f[52] = [], p[52] = [];
			let le, B;
			u[52] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (le = C.from || 0, B = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < B && S >= le && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[52][e] && s[52][e].destroy(), s[52][e] = null, delete s[52][e], s[53][e] && s[53][e].$componentId !== void 0 && s[53][e] && s[53][e].destroy(), s[53][e] = null, delete s[53][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[52]);
				let E = new Set(p[52]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[52].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < le || o >= B) continue;
					let x = Object.create(t);
					if (e = s[51], x.row = f[o], x.index = o, x.key = "" + x.row.key, u.push(x.key), b[52] = n.components && n.components.TileRow || r.TileRow, b[52].prepare !== void 0 && b[52].prepare(), s[52] === void 0 && (s[52] = {}), l[52] = {}, s[52][x.key] === void 0 && (s[52][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[52].holder = !0, l[52].interactive = b[52].needsInteractive, l[52].title = x.row.title, l[52].items = x.row.items, l[52].top = x.row.top + (x.cardOpen && x.zone === "rows" && x.row.i > x.r ? 130 : 0), l[52].above = !1, l[52].active = x.zone === "rows" && x.row.i === x.r, l[52].col = x.cols[x.row.i] || 0, m[52] = [], b[52] !== void 0 && b[52][Symbol.for("config")].props !== void 0) {
						let e = b[52][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[52][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[52][n], m[52].push(n));
						}
					}
					if (s[52][x.key].nodeId === void 0 && (s[52][x.key].populate(l[52]), v === !0 && --y), s[53] === void 0 && (s[53] = {}), e = s[52][x.key], d[53] = {}, s[53][x.key] === void 0) {
						if (g = x.row.title, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].title = g, g = x.row.items, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].items = g, g = x.row.top + (x.cardOpen && x.zone === "rows" && x.row.i > x.r ? 130 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].top = g, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].above = g, g = x.zone === "rows" && x.row.i === x.r, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].active = g, g = x.cols[x.row.i] || 0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[53].col = g, h = d[53].is || "TileRow", r[53], typeof h == "string") {
							if (r[53] = n.components && n.components[h] || r[h], !r[53]) throw Error("Component \"TileRow\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[53] = h);
						s[53][x.key] = r[53].call(null, { props: d[53] }, s[52][x.key], t), s[53][x.key][Symbol.for("slots")][0] ? (e = s[53][x.key][Symbol.for("slots")][0], _ = s[53][x.key], v = !0) : e = s[53][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[52] === void 0 || m[52].indexOf("title") === -1) && s[52][x.key].set("title", x.row.title);
					};
					i(S, null), p[52].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[52] === void 0 || m[52].indexOf("items") === -1) && s[52][x.key].set("items", x.row.items);
					};
					i(C, null), p[52].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[52] === void 0 || m[52].indexOf("above") === -1) && s[52][x.key].set("above", !1);
					};
					i(w, null), p[52].push(w), t[Symbol.for("effects")].push(w), s[53][x.key][Symbol.for("props")].title = x.row.title, s[53][x.key][Symbol.for("props")].items = x.row.items, s[53][x.key][Symbol.for("props")].above = !1;
				}
				return p;
			};
			let V = () => {
				u[52](t.cardRows, s, f[52]);
			};
			t[Symbol.for("effects")].push(V), i(V, ["cardRows"]);
			let H = () => {
				lumioRead(t.r, t.zone, t.cardOpen);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[52] === void 0 || m[52].indexOf("top") === -1) && s[52][n.key].set("top", n.row.top + (t.cardOpen && t.zone === "rows" && n.row.i > t.r ? 130 : 0));
				}
			};
			t[Symbol.for("effects")].push(H), i(H);
			let ue = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[52] === void 0 || m[52].indexOf("active") === -1) && s[52][n.key].set("active", t.zone === "rows" && n.row.i === t.r);
				}
			};
			t[Symbol.for("effects")].push(ue), i(ue);
			let U = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, (m === void 0 || m[52] === void 0 || m[52].indexOf("col") === -1) && s[52][n.key].set("col", t.cols[n.row.i] || 0);
				}
			};
			t[Symbol.for("effects")].push(U), i(U);
			let de = () => {
				lumioRead(t.r, t.zone, t.cardOpen);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[53][n.key][Symbol.for("props")].top = n.row.top + (t.cardOpen && t.zone === "rows" && n.row.i > t.r ? 130 : 0);
				}
			};
			t[Symbol.for("effects")].push(de), i(de);
			let fe = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[53][n.key][Symbol.for("props")].active = t.zone === "rows" && n.row.i === t.r;
				}
			};
			t[Symbol.for("effects")].push(fe), i(fe);
			let pe = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.cardRows.length; e++) {
					if (e < le || e >= B) continue;
					let n = {};
					n.index = e, n.row = t.cardRows[e], n.key = n.row.key, s[53][n.key][Symbol.for("props")].col = t.cols[n.row.i] || 0;
				}
			};
			t[Symbol.for("effects")].push(pe), i(pe), e = s[51], f[54] = [], p[54] = [];
			let W, me;
			u[54] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (W = C.from || 0, me = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < me && S >= W && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[54][e] && s[54][e].destroy(), s[54][e] = null, delete s[54][e], s[55][e] && s[55][e].$componentId !== void 0 && s[55][e] && s[55][e].destroy(), s[55][e] = null, delete s[55][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[54]);
				let E = new Set(p[54]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[54].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < W || o >= me) continue;
					let x = Object.create(t);
					if (e = s[51], x.row = f[o], x.index = o, x.key = "" + x.row.key, u.push(x.key), b[54] = n.components && n.components.Row || r.Row, b[54].prepare !== void 0 && b[54].prepare(), s[54] === void 0 && (s[54] = {}), l[54] = {}, s[54][x.key] === void 0 && (s[54][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[54].holder = !0, l[54].interactive = b[54].needsInteractive, l[54].title = x.row.title, l[54].items = x.row.items, l[54].top = x.row.top + (x.cardOpen && x.zone === "rows" && x.row.i > x.r ? 130 : 0), l[54].above = !1, l[54].active = x.zone === "rows" && x.row.i === x.r, l[54].col = x.cols[x.row.i] || 0, l[54].open = x.cardOpen, l[54].wide = x.wide, l[54].logo = x.cardLogo, l[54].info = x.cardInfo, l[54].loop = !!x.row.loop, m[54] = [], b[54] !== void 0 && b[54][Symbol.for("config")].props !== void 0) {
						let e = b[54][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[54][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[54][n], m[54].push(n));
						}
					}
					if (s[54][x.key].nodeId === void 0 && (s[54][x.key].populate(l[54]), v === !0 && --y), s[55] === void 0 && (s[55] = {}), e = s[54][x.key], d[55] = {}, s[55][x.key] === void 0) {
						if (g = x.row.title, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].title = g, g = x.row.items, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].items = g, g = x.row.top + (x.cardOpen && x.zone === "rows" && x.row.i > x.r ? 130 : 0), Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].top = g, g = !1, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].above = g, g = x.zone === "rows" && x.row.i === x.r, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].active = g, g = x.cols[x.row.i] || 0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].col = g, g = x.cardOpen, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].open = g, g = x.wide, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].wide = g, g = x.cardLogo, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].logo = g, g = x.cardInfo, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].info = g, g = !!x.row.loop, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[55].loop = g, h = d[55].is || "Row", r[55], typeof h == "string") {
							if (r[55] = n.components && n.components[h] || r[h], !r[55]) throw Error("Component \"Row\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[55] = h);
						s[55][x.key] = r[55].call(null, { props: d[55] }, s[54][x.key], t), s[55][x.key][Symbol.for("slots")][0] ? (e = s[55][x.key][Symbol.for("slots")][0], _ = s[55][x.key], v = !0) : e = s[55][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[54] === void 0 || m[54].indexOf("title") === -1) && s[54][x.key].set("title", x.row.title);
					};
					i(S, null), p[54].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[54] === void 0 || m[54].indexOf("items") === -1) && s[54][x.key].set("items", x.row.items);
					};
					i(C, null), p[54].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[54] === void 0 || m[54].indexOf("above") === -1) && s[54][x.key].set("above", !1);
					};
					i(w, null), p[54].push(w), t[Symbol.for("effects")].push(w);
					let T = () => {
						(m === void 0 || m[54] === void 0 || m[54].indexOf("loop") === -1) && s[54][x.key].set("loop", !!x.row.loop);
					};
					i(T, null), p[54].push(T), t[Symbol.for("effects")].push(T), s[55][x.key][Symbol.for("props")].title = x.row.title, s[55][x.key][Symbol.for("props")].items = x.row.items, s[55][x.key][Symbol.for("props")].above = !1, s[55][x.key][Symbol.for("props")].loop = !!x.row.loop;
				}
				return p;
			};
			let he = () => {
				u[54](t.posterRows, s, f[54]);
			};
			t[Symbol.for("effects")].push(he), i(he, ["posterRows"]);
			let G = () => {
				lumioRead(t.r, t.zone, t.cardOpen);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("top") === -1) && s[54][n.key].set("top", n.row.top + (t.cardOpen && t.zone === "rows" && n.row.i > t.r ? 130 : 0));
				}
			};
			t[Symbol.for("effects")].push(G), i(G);
			let ge = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("active") === -1) && s[54][n.key].set("active", t.zone === "rows" && n.row.i === t.r);
				}
			};
			t[Symbol.for("effects")].push(ge), i(ge);
			let _e = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("col") === -1) && s[54][n.key].set("col", t.cols[n.row.i] || 0);
				}
			};
			t[Symbol.for("effects")].push(_e), i(_e);
			let ve = () => {
				lumioRead(t.cardOpen);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("open") === -1) && s[54][n.key].set("open", t.cardOpen);
				}
			};
			t[Symbol.for("effects")].push(ve), i(ve);
			let ye = () => {
				lumioRead(t.wide);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("wide") === -1) && s[54][n.key].set("wide", t.wide);
				}
			};
			t[Symbol.for("effects")].push(ye), i(ye);
			let be = () => {
				lumioRead(t.cardLogo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("logo") === -1) && s[54][n.key].set("logo", t.cardLogo);
				}
			};
			t[Symbol.for("effects")].push(be), i(be);
			let xe = () => {
				lumioRead(t.cardInfo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, (m === void 0 || m[54] === void 0 || m[54].indexOf("info") === -1) && s[54][n.key].set("info", t.cardInfo);
				}
			};
			t[Symbol.for("effects")].push(xe), i(xe);
			let Se = () => {
				lumioRead(t.r, t.zone, t.cardOpen);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].top = n.row.top + (t.cardOpen && t.zone === "rows" && n.row.i > t.r ? 130 : 0);
				}
			};
			t[Symbol.for("effects")].push(Se), i(Se);
			let Ce = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].active = t.zone === "rows" && n.row.i === t.r;
				}
			};
			t[Symbol.for("effects")].push(Ce), i(Ce);
			let we = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].col = t.cols[n.row.i] || 0;
				}
			};
			t[Symbol.for("effects")].push(we), i(we);
			let Te = () => {
				lumioRead(t.cardOpen);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].open = t.cardOpen;
				}
			};
			t[Symbol.for("effects")].push(Te), i(Te);
			let Ee = () => {
				lumioRead(t.wide);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].wide = t.wide;
				}
			};
			t[Symbol.for("effects")].push(Ee), i(Ee);
			let De = () => {
				lumioRead(t.cardLogo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].logo = t.cardLogo;
				}
			};
			t[Symbol.for("effects")].push(De), i(De);
			let Oe = () => {
				lumioRead(t.cardInfo);
				for (let e = 0; e < t.posterRows.length; e++) {
					if (e < W || e >= me) continue;
					let n = {};
					n.index = e, n.row = t.posterRows[e], n.key = n.row.key, s[55][n.key][Symbol.for("props")].info = t.cardInfo;
				}
			};
			return t[Symbol.for("effects")].push(Oe), i(Oe), e = s[0], l[56] = {}, s[56] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[56].x = t.infoX, l[56].y = t.infoY, l[56].alpha = { transition: {
				value: t.cardOpen && t.zone === "rows" ? 1 : 0,
				duration: 250
			} }, s[56].populate(l[56]), v === !0 && --y, e = s[56], l[57] = {}, s[57] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[57].content = t.cardInfo, l[57].size = 22, l[57].maxwidth = 600, l[57].maxlines = 1, l[57].font = "lumio", l[57].color = "0xd8d8e2ff", l[57].__textnode = !0, s[57].populate(l[57]), v === !0 && --y, e = s[56], l[58] = {}, s[58] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[58].content = t.cardAbout, l[58].y = 34, l[58].size = 21, l[58].maxwidth = 600, l[58].maxlines = 2, l[58].font = "lumio", l[58].color = "0xb4b4c4ff", l[58].__textnode = !0, s[58].populate(l[58]), v === !0 && --y, {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[32].length = 0, C = null, u[32]([], s, f[32]), u[32] = null, w = null, T = null, E = null, f[44].length = 0, k = null, u[44]([], s, f[44]), u[44] = null, A = null, j = null, f[47].length = 0, b[48] = null, d[49] = null, r[49] = null, P = null, u[47]([], s, f[47]), u[47] = null, F = null, I = null, L = null, ee = null, te = null, R = null, ne = null, re = null, ie = null, ae = null, oe = null, z = null, se = null, ce = null, f[52].length = 0, b[52] = null, d[53] = null, r[53] = null, V = null, u[52]([], s, f[52]), u[52] = null, H = null, ue = null, U = null, de = null, fe = null, pe = null, f[54].length = 0, b[54] = null, d[55] = null, r[55] = null, he = null, u[54]([], s, f[54]), u[54] = null, G = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("show", !!e.themePic);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("src", e.themePic);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("alpha", { transition: {
					value: +(e.dim > 0),
					duration: 450
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.c1, e.c2), t[3].set("color", {
					top: e.c1,
					bottom: e.c2
				});
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("alpha", e.square ? .9 : .55);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.square, e.bgA, e.bgB), t[4].set("show", !(!e.square || e.bgA || e.bgB));
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("x", { transition: {
					value: e.ph ? 1150 : 250,
					duration: 7e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("y", { transition: {
					value: e.ph ? 40 : 260,
					duration: 7e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("x", { transition: {
					value: e.ph ? 300 : 1250,
					duration: 8e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("y", { transition: {
					value: e.ph ? 300 : -120,
					duration: 8e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("x", { transition: {
					value: e.ph ? 820 : 520,
					duration: 9e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("y", { transition: {
					value: e.ph ? -200 : 120,
					duration: 9e3,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("src", e.pic);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("alpha", { transition: {
					value: +!!e.pic,
					duration: 450
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("show", !!e.bgA);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("src", e.bgA);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("alpha", { transition: {
					value: +!!e.bgShowA,
					duration: 900
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("show", !!e.bgB);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("src", e.bgB);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("alpha", { transition: {
					value: +!e.bgShowA,
					duration: 900
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("color", e.shadeLeft);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("alpha", e.square ? .3 : 1);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("color", e.shadeBottom);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("y", { transition: {
					value: e.scrollY,
					duration: 200,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.side, e.mode), t[15].set("alpha", e.side || e.mode === "search" ? 0 : 1);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.logo, e.square), t[16].set("show", !!(e.logo && e.square));
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("y", { transition: {
					value: e.ph ? 140 : 156,
					duration: 2400,
					easing: "ease-in-out"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("src", e.logo);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.logo, e.square), t[17].set("show", !(!e.logo || e.square));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.nameLogo, e.headY, e.logoH), t[17].set("y", e.nameLogo ? e.headY + 100 - e.logoH : 290 - e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("w", e.logoW);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("h", e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("src", e.logo);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("show", !!e.emojiPic);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("src", e.emojiPic);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.nameLogo, e.title), t[19].set("content", e.nameLogo ? "" : e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("y", e.headY);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("size", e.mode === "catalog" ? 84 : 64);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("color", e.hint ? "0xffffff70" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("content", e.sub);
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("y", e.headY + 108);
			},
			function(e, t, n, r, i, a, o) {
				t[21].set("show", e.side);
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("src", e.icBack);
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("content", e.crumb);
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("show", !!e.emojiPic);
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("show", !!e.emojiPic);
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("src", e.emojiPic);
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("x", e.emojiPic ? 80 : -4);
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("w", e.titleP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("h", e.titleP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("src", e.titleP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("show", e.count > 0);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.emojiPic, e.titleP?.w), t[27].set("x", (e.emojiPic ? 80 : -4) + e.titleP.w + 10);
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("w", e.countW);
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("color", e.tintSoft);
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("content", e.countText);
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("color", e.tint);
			},
			function(e, t, n, r, i, a, o) {
				t[29].set("color", e.tint);
			},
			function(e, t, n, r, i, a, o) {
				t[30].set("content", e.sub);
			},
			function(e, t, n, r, i, a, o) {
				t[31].set("h", e.panel.length * 82 + 12);
			},
			function(e, t, n, r, i, a, o) {
				t[38].set("show", e.mode === "search");
			},
			function(e, t, n, r, i, a, o) {
				t[39].set("w", e.searchP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[39].set("h", e.searchP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[39].set("src", e.searchP.src);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.accent), t[40].set("border", {
					w: e.zone === "chips" ? 3 : 1,
					color: e.zone === "chips" ? e.accent : "0xffffff24"
				});
			},
			function(e, t, n, r, i, a, o) {
				t[41].set("src", e.icSearch);
			},
			function(e, t, n, r, i, a, o) {
				t[41].set("alpha", e.zone === "chips" ? 1 : .6);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.q, e.boxHint), t[42].set("content", e.q ? e.q + "▏" : e.boxHint);
			},
			function(e, t, n, r, i, a, o) {
				t[42].set("color", e.q ? "0xffffffff" : "0xffffff70");
			},
			function(e, t, n, r, i, a, o) {
				t[43].set("show", !e.side);
			},
			function(e, t, n, r, i, a, o) {
				t[43].set("y", e.chipsY);
			},
			function(e, t, n, r, i, a, o) {
				t[46].set("show", !e.rowsMode);
			},
			function(e, t, n, r, i, a, o) {
				t[46].set("x", e.gx);
			},
			function(e, t, n, r, i, a, o) {
				t[46].set("y", e.gridAt);
			},
			function(e, t, n, r, i, a, o) {
				t[50].set("show", !!e.empty);
			},
			function(e, t, n, r, i, a, o) {
				t[50].set("content", e.empty);
			},
			function(e, t, n, r, i, a, o) {
				t[51].set("show", !!e.rowsMode);
			},
			function(e, t, n, r, i, a, o) {
				t[51].set("y", e.gridAt);
			},
			function(e, t, n, r, i, a, o) {
				t[56].set("x", e.infoX);
			},
			function(e, t, n, r, i, a, o) {
				t[56].set("y", e.infoY);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.cardOpen, e.zone), t[56].set("alpha", { transition: {
					value: e.cardOpen && e.zone === "rows" ? 1 : 0,
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[57].set("content", e.cardInfo);
			},
			function(e, t, n, r, i, a, o) {
				t[58].set("content", e.cardAbout);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t, onAccent: n } = Vu();
		return {
			bg: e,
			accent: t,
			onAccent: n,
			themePic: Gu(),
			shadeLeft: {
				left: Qf(e, "e6"),
				right: Qf(e, "00")
			},
			shadeBottom: {
				top: Qf(e, "00"),
				bottom: Qf(e, "ff")
			},
			c1: "#000000",
			c2: "#000000",
			pic: "",
			bgA: "",
			bgB: "",
			bgShowA: !0,
			bgTurn: 0,
			dim: 1,
			logo: "",
			nameLogo: !1,
			square: !1,
			ph: !1,
			logoW: 300,
			logoH: 100,
			emojiPic: "",
			title: "",
			sub: "",
			chips: [],
			items: [],
			rows: [],
			posterRows: [],
			cardRows: [],
			rowsMode: !1,
			empty: "",
			mode: "catalog",
			q: "",
			arabic: !1,
			libTab: "watchlist",
			hint: !1,
			headY: 306,
			chipsY: 486,
			zone: "grid",
			gi: 0,
			cr: 0,
			cc: [0, 0],
			r: 0,
			cols: [],
			side: !1,
			per: Kf,
			gx: 96,
			crumb: "",
			titleP: {
				src: "",
				w: 0,
				h: 0
			},
			count: 0,
			countText: "",
			countW: 60,
			tint: t,
			tintSoft: t + "24",
			panel: [],
			icBack: "",
			ics: {},
			searchP: {
				src: "",
				w: 0,
				h: 0
			},
			icSearch: "",
			boxHint: "",
			c: null,
			lines: [],
			cardOpen: !1,
			wide: "",
			cardLogo: "",
			cardInfo: "",
			cardAbout: "",
			infoX: 96,
			infoY: 0,
			openT: 0,
			type: "movie",
			sort: "",
			page: 0,
			loading: !1,
			end: !1,
			gridAt: Jf
		};
	},
	computed: { scrollY() {
		if (this.zone, this.rows, this.r, this.gridAt, this.gi, this.per, this.zone === "chips" || this.zone === "menu") return 0;
		if (this.zone === "rows") {
			let e = this.rows[this.r];
			return e ? Math.min(0, Zf - (this.gridAt + e.top + (e.tiles ? 300 : 470))) : 0;
		}
		return Math.min(0, Zf - (this.gridAt + (Math.floor(this.gi / this.per) + 1) * qf));
	} },
	hooks: { ready() {
		addEventListener("lumio:scores", (e) => {
			let t = Td(this.items, e.detail);
			t && (this.items = t);
			let n = !1, r = this.rows.map((t) => {
				let r = t.tiles ? null : Td(t.items, e.detail);
				return r && (n = !0), r ? Object.assign({}, t, { items: r }) : t;
			});
			n && this.layRows(r);
		}), od("back", 22, "#ffffff99").then((e) => this.icBack = e), Promise.all([
			"movie",
			"livetv",
			"sort",
			"apps",
			"bookmark",
			"play",
			"history",
			"cal"
		].map((e) => od(e, 24, "#ffffff").then((t) => [e, t]))).then((e) => this.ics = Object.fromEntries(e)), this.$setInterval(() => {
			this.ph = !this.ph;
		}, 7e3), this.$setTimeout(() => {
			this.ph = !0;
		}, 100);
	} },
	watch: {
		gi() {
			this.rest();
		},
		r() {
			this.rest();
		},
		cols() {
			this.rest();
		},
		zone(e) {
			this.rest(), this.mode !== "catalog" && window.LumioFast && window.LumioFast.page === "catalog" && window.LumioFast.nav(e === "menu" || e === "chips");
		},
		scrollY(e) {
			window.LumioFast && window.LumioFast.sceneShow(e > -120), this.fx();
		},
		rows() {
			this.fx();
		}
	},
	methods: {
		retheme() {
			let { bg: e, accent: t, onAccent: n } = Vu(), r = Gu();
			r !== this.themePic && (this.themePic = r), e !== this.bg && Object.assign(this, {
				bg: e,
				shadeLeft: {
					left: Qf(e, "e6"),
					right: Qf(e, "00")
				},
				shadeBottom: {
					top: Qf(e, "00"),
					bottom: Qf(e, "ff")
				}
			}), t !== this.accent && Object.assign(this, {
				accent: t,
				onAccent: n
			});
		},
		sideOn(e, t, n) {
			let r = /^#[0-9a-f]{6}$/i.test(n || "") ? n : this.accent;
			Object.assign(this, {
				side: !0,
				per: 5,
				gx: 690,
				gridAt: 150,
				crumb: e,
				tint: r,
				tintSoft: r + "26"
			});
			let i = ep;
			Qd(t, 64, 440, 1).then((e) => {
				i === ep && (this.titleP = e);
			});
		},
		crumbOf(e) {
			let t = e.info || {}, n = t.genre ? "Genres" : t.franchise ? "Franchises" : t.studio ? "Production Studios" : t.decade ? "Decades" : "Curated lists";
			return `${X("Search")} · ${X(n)}`;
		},
		setCount(e) {
			this.count = e, this.countText = String(e), this.countW = 28 + String(e).length * 14;
		},
		fresh(e) {
			return this.$clearInterval(this.bgTurn), Object.assign(this, {
				mode: e,
				hint: !1,
				title: "",
				sub: "",
				pic: "",
				bgA: "",
				bgB: "",
				bgShowA: !0,
				logo: "",
				nameLogo: !1,
				emojiPic: "",
				chips: [],
				items: [],
				rows: [],
				posterRows: [],
				cardRows: [],
				empty: "",
				zone: "grid",
				gi: 0,
				r: 0,
				cols: [],
				page: 0,
				end: !1,
				loading: !1,
				dim: 1,
				square: !1,
				rowsMode: !1
			}), Object.assign(this, e === "catalog" ? {
				headY: 306,
				chipsY: 486
			} : {
				headY: 160,
				chipsY: 262
			}), Object.assign(this, {
				side: !1,
				per: Kf,
				gx: 96,
				count: 0,
				panel: [],
				titleP: {
					src: "",
					w: 0,
					h: 0
				}
			}), window.LumioFast && window.LumioFast.tileScenes([], "cat"), ++ep;
		},
		async open(e, t) {
			let n = this.fresh("catalog"), r = await bd(e, t);
			if (n === ep) {
				if (!r) history.back();
				else if (this.c = r, this.lines = [], this.c1 = r.grad.top, this.c2 = r.grad.bottom, this.title = r.title, this.sub = r.sub, this.type = r.type, this.sort = r.sorts.length ? r.sorts[0].k : (r.allSorts[0] || [""])[0], this.rowsMode = !!r.info.service, this.square = !!r.info.service, r.info.service || this.sideOn(this.crumbOf(r), r.title, r.grad.top), this.gridAt = this.side ? 150 : !r.info.service && (r.types.length || r.sorts.length) ? Jf : 500, this.drawChips(), r.pic.then((e) => {
					n === ep && e && (this.pic = e);
				}), yd(e, t, "w1280").then((e) => {
					if (n !== ep || !e.length) return;
					let t = 0, r = () => {
						if (n !== ep) {
							this.$clearInterval(this.bgTurn);
							return;
						}
						if (window.LumioFast && window.LumioFast.asleep) return;
						let r = e[t++ % e.length];
						this.bgShowA ? this.bgB = r.pic : this.bgA = r.pic, this.bgShowA = !this.bgShowA;
					};
					this.$setTimeout(() => {
						n === ep && (r(), this.bgTurn = this.$setInterval(r, 4200));
					}, 2500);
				}), r.logo.then((e) => {
					n === ep && e && (this.logo = e, this.nameLogo = !!r.logoIsName);
				}), r.emoji && pd(r.emoji, 128).then((e) => {
					n === ep && (this.emojiPic = e);
				}), this.rowsMode) {
					this.zone = "rows";
					let e = [];
					Sd(r, (t, r) => {
						n === ep && (r.items.length && (e[t] = r), this.layRows(e.filter(Boolean)), Cd(r.items).then((i) => {
							n === ep && (e[t] = Object.assign({}, r, { items: i.map((e) => Object.assign(e, { k: e.k + "*" })) }), this.layRows(e.filter(Boolean)));
						}));
					});
				} else this.more();
			}
		},
		openSearch(e) {
			this.fresh("search"), this.c = null, this.c1 = this.accent, this.c2 = this.bg, this.chipsY = 356, this.gridAt = 526, this.boxHint = X("Movies, series, actors"), Qd(X("Search"), 76).then((e) => {
				this.mode === "search" && (this.searchP = e);
			}), od("search", 32).then((e) => {
				this.icSearch = e;
			}), this.zone = e ? "menu" : "chips", this.cr = 0, this.drawChips(), this.typed(0);
		},
		openLibrary(e, t) {
			this.fresh("library"), this.c = null, this.c1 = this.accent, this.c2 = this.bg, this.title = X("Library"), this.libTab = Id().some((t) => t.k === e) ? e : "watchlist", this.gridAt = 362, this.sideOn(X("Library"), (Id().find((e) => e.k === this.libTab) || {}).label || X("Library"), this.accent), this.cr = 0, this.cc = [Id().findIndex((e) => e.k === this.libTab), 0], this.zone = t ? "menu" : "chips", this.drawChips(), this.libLoad();
		},
		async libLoad() {
			let e = ep, t = this.libTab;
			if (this.items = [], this.rows = [], this.posterRows = [], this.gi = 0, this.r = 0, this.empty = "", t === "upcoming") {
				this.rowsMode = !0, this.side = !1, this.per = Kf, this.gx = 96, this.gridAt = 362, this.empty = X("Loading…");
				let n = await zd().catch(() => []);
				if (e !== ep || t !== this.libTab) return;
				this.layRows(n), this.empty = n.length ? "" : X("Nothing coming up yet");
				return;
			}
			this.rowsMode = !1;
			let n = Rd(t);
			this.items = n, this.sideOn(X("Library"), (Id().find((e) => e.k === t) || {}).label || X("Library"), this.accent), this.setCount(n.length), this.empty = n.length ? "" : t === "watchlist" ? X("Save films and shows for later") + "\n" + X("Open any title and choose My List. It waits here, and on your phone and the website.") : t === "continue" ? X("Pick up right where you stopped") + "\n" + X("Anything you start shows up here, even if you switch from your phone to the TV.") : X("Nothing here yet"), Cd(n).then((n) => {
				if (e !== ep || t !== this.libTab) return;
				let r = new Map(n.filter((e) => e.imdb || e.rt).map((e) => [e.k, Object.assign(e, { k: e.k + "*" })]));
				r.size && (this.items = this.items.map((e) => r.get(e.k) || e));
			});
		},
		typed(e) {
			this.hint = !this.q, this.title = this.q ? this.q + "▏" : X("Search movies & shows"), clearTimeout(tp), tp = setTimeout(async () => {
				let e = ep, t = this.q.trim();
				if (t.length < 2) {
					this.rowsMode = !0, this.items = [], this.empty = "", np ||= _d().then((e) => Promise.all(e.map((e) => new Promise((t) => vd(e, (n) => t(Object.assign({}, e, { items: n }))))))), rp ||= Md().catch(() => null);
					let [t, n] = await Promise.all([rp, np]), r = (t ? [t] : []).concat(n);
					e === ep && this.mode === "search" && this.q.trim().length < 2 && this.layRows(r);
					return;
				}
				window.LumioFast && window.LumioFast.tileScenes([], "cat"), this.rowsMode = !1, this.rows = [], this.posterRows = [], this.cardRows = [], this.gi = 0;
				let n = await Nd(t);
				e === ep && t === this.q.trim() && (this.items = n, this.empty = n.length ? "" : X("No results"), Cd(n).then((n) => {
					if (e !== ep || t !== this.q.trim()) return;
					let r = new Map(n.filter((e) => e.imdb || e.rt).map((e) => [e.k, Object.assign(e, { k: e.k + "*" })]));
					r.size && (this.items = this.items.map((e) => r.get(e.k) || e));
				}));
			}, e);
		},
		key(e) {
			e.swap ? (this.arabic = !this.arabic, this.drawChips()) : e.recent ? (this.q = e.recent, Od(e.recent), this.drawChips(), this.typed(0)) : e.forgetAll ? (Ad(), this.cr = Math.max(0, this.cr - 1), this.drawChips()) : (this.q = e.clear ? "" : e.del ? this.q.slice(0, -1) : (this.q + e.ch).slice(0, 60), this.drawChips(), this.typed(350));
		},
		fx() {
			if (!window.LumioFast || !window.LumioFast.tileScenes) return;
			let e = [];
			window.LumioFast.page === "catalog" && this.rowsMode && this.rows.forEach((t) => {
				if (!t.tiles) return;
				let n = this.scrollY + this.gridAt + t.top + 60;
				if (n > 1080 || n + 225 < 0) return;
				let r = Math.max(0, Math.min(this.cols[t.i] || 0, t.items.length - 1));
				t.items.forEach((t, i) => {
					let a = 96 + (i - r) * 424;
					t.scene && a + 400 > 0 && a < 1920 && e.push({
						k: t.kind + ":" + t.key + (t.label ? "+" : ""),
						scene: t.scene,
						x: a,
						y: n,
						i,
						label: t.label,
						name: t.logoOnly ? "" : t.name,
						sub: t.sub
					});
				});
			}), window.LumioFast.tileScenes(e, "cat");
		},
		toMenu() {
			this.zone = "menu", this.drawChips(), window.LumioFast.toMenu(this.mode);
		},
		fromMenu() {
			this.cr = 0, this.setZone("chips");
		},
		logoLoaded(e) {
			if (!e || !e.w || !e.h) return;
			let t = Math.min(520 / e.w, 130 / e.h);
			this.logoW = Math.round(e.w * t), this.logoH = Math.round(e.h * t);
		},
		rest() {
			if (this.cardOpen = !1, this.wide = "", this.cardLogo = "", this.cardInfo = "", this.cardAbout = "", window.LumioFast && window.LumioFast.trailerOff(), clearTimeout(this.openT), this.zone !== "grid" && this.zone !== "rows") return;
			let e = this.current();
			if (!e || e.kind) return;
			let t = ep, n = this.gi, r = this.r;
			this.openT = setTimeout(() => {
				let i = () => t === ep && $u(this.current(), e) && this.gi === n && this.r === r && (this.zone === "grid" || this.zone === "rows") && window.LumioFast.page === "catalog";
				if (!i()) return;
				let a;
				if (this.zone === "grid") {
					let e = n % this.per;
					a = {
						x: this.gx + e * 244 - (e >= this.per - 2 ? 367 : 0),
						y: this.scrollY + this.gridAt + Math.floor(n / this.per) * 430
					};
				} else {
					let t = this.rows[r];
					a = {
						x: 96 + (e.rank ? 120 : 0),
						y: this.scrollY + this.gridAt + (t ? t.top : 0) + 60
					};
				}
				ud(e, i, (e) => {
					"open" in e && (this.wide = e.wide, this.cardLogo = e.logo, this.cardAbout = e.about, this.infoX = a.x, this.infoY = a.y + 388, this.cardOpen = !0), "info" in e && (this.cardInfo = e.info);
				}, a);
			}, 900);
		},
		layRows(e) {
			let t = this.rows.map((e) => e.title), n = 0;
			this.rows = e.map((e, t) => {
				let r = Object.assign({}, e, {
					i: t,
					top: n,
					key: e.title + "|" + ((e.items[0] || {}).k || "")
				});
				return n += e.tiles ? Xf : Yf, r;
			}), this.posterRows = this.rows.filter((e) => !e.tiles), this.cardRows = this.rows.filter((e) => e.tiles), this.cols = this.rows.map((e) => t.includes(e.title) && this.cols[t.indexOf(e.title)] || 0), this.r >= this.rows.length && (this.r = Math.max(0, this.rows.length - 1));
		},
		drawChips() {
			let e = this.c, t = [];
			if (this.mode === "search") {
				t = Pd(this.arabic);
				let e = jd(this.q), n = [], r = 0;
				for (let t of e) {
					let e = $f(t.q) + 8;
					if (r + e > 1360) break;
					n.push({
						k: "r:" + t.q,
						label: t.q,
						recent: t.q
					}), r += e;
				}
				n.length && t.push(n.concat(this.q.trim() ? [] : [{
					k: "forget",
					label: X("Clear all searches"),
					forgetAll: !0
				}])), this.gridAt = this.chipsY + t.length * 70 + 30, this.cr >= t.length && (this.cr = t.length - 1);
			} else this.mode === "library" && (t = this.side ? Id().map((e) => [{
				...e,
				on: e.k === this.libTab
			}]) : [Id().map((e) => ({
				...e,
				on: e.k === this.libTab
			}))]);
			if (this.mode !== "catalog") return this.lay(t);
			if (this.side) return e.types.forEach((e) => t.push([{
				...e,
				label: e.k === "tv" ? X("Series") : e.label,
				on: e.k === this.type
			}])), e.sorts.length && t.push([{
				k: "sort",
				label: X("Sort"),
				sortRow: !0,
				value: (e.sorts.find((e) => e.k === this.sort) || e.sorts[0]).label
			}]), this.lay(t);
			e.info.service ? (this.lines = [], this.chips = []) : (e.types.length && t.push(e.types.map((e) => ({
				...e,
				on: e.k === this.type
			}))), e.sorts.length && t.push(e.sorts.map((e) => ({
				...e,
				on: e.k === this.sort
			}))), this.lay(t));
		},
		lay(e) {
			this.lines = e;
			let t = [], n = this.mode === "search" ? 8 : 14;
			if (e.forEach((e, r) => {
				let i = 0;
				e.forEach((a, o) => {
					let s = $f(a.label), c = String(a.label).length === 1, l = this.zone === "chips" && this.cr === r && Math.min(this.cc[r] || 0, e.length - 1) === o;
					t.push({
						k: [
							r,
							a.k,
							l,
							!!a.on
						].join(":"),
						label: a.label,
						x: i,
						w: s,
						tx: c ? 17 : 22,
						row: r,
						on: !!a.on,
						focused: l
					}), i += s + n;
				});
			}), this.chips = t, this.side) {
				let t = (e) => this.ics[e.sortRow ? "sort" : e.k === "movie" ? "movie" : e.k === "tv" ? "livetv" : e.k === "watchlist" ? "bookmark" : e.k === "continue" ? "play" : e.k === "history" ? "history" : e.k === "upcoming" ? "cal" : "apps"] || "";
				this.panel = e.map((e, n) => {
					let r = e[0], i = this.zone === "chips" && this.cr === n;
					return {
						k: [
							n,
							r.k,
							i,
							!!r.on,
							r.value || ""
						].join(":"),
						label: r.label,
						value: r.value || "",
						on: !!r.on || i,
						focused: i,
						ic: t(r)
					};
				});
			}
		},
		async more() {
			if (this.loading || this.end || !this.c) return;
			let e = ep, t = this.type, n = this.sort, r = this.page + 1;
			this.loading = !0;
			let i = await xd(this.c, t, n, r).catch(() => []);
			if (e !== ep || t !== this.type || n !== this.sort) return;
			this.loading = !1, this.page = r;
			let a = new Set(this.items.map((e) => e.type + e.id)), o = i.filter((e) => !a.has(e.type + e.id));
			if (this.items = this.items.concat(o), this.end = !i.length || this.c.key === "foryou" || r >= 40 || this.c.info.franchise && (this.c.info.franchise.cols.length > 0 || (this.c.info.franchise.movies || []).length > 0), this.empty = this.items.length ? "" : "Nothing here — try another type or sort.", !this.pic) {
				let e = this.items.find((e) => e.backdrop);
				e && (this.pic = e.backdrop);
			}
			Cd(o).then((r) => {
				if (e !== ep || t !== this.type || n !== this.sort) return;
				let i = new Map(r.filter((e) => e.imdb || e.rt).map((e) => [e.k, Object.assign(e, { k: e.k + "*" })]));
				i.size && (this.items = this.items.map((e) => i.get(e.k) || e));
			});
		},
		reload() {
			this.items = [], this.page = 0, this.end = !1, this.loading = !1, this.gi = 0, this.more();
		},
		go(e) {
			/^#\/(catalog|details)\//.test(e) || window.LumioFast.hide(), location.hash = e;
		},
		hold() {
			if (this.zone === "chips" && this.mode === "search") {
				let e = this.lines[this.cr] || [], t = e[Math.min(this.cc[this.cr] || 0, e.length - 1)];
				if (!t || !t.recent || typeof Y.sheet != "function") return;
				let n = () => {
					this.cc = Object.assign([], this.cc, { [this.cr]: 0 }), this.drawChips();
				};
				Y.sheet(t.recent, [{
					t: "Remove from recent",
					icon: "close",
					fn: () => {
						kd(t.recent), n();
					}
				}, {
					t: "Clear all searches",
					icon: "history",
					fn: () => {
						Ad(), this.cr = 0, n();
					}
				}]);
				return;
			}
			let e = this.zone === "grid" || this.zone === "rows" ? this.current() : null;
			e && !e.kind && window.LumioFast && window.LumioFast.holdMenu(e);
		},
		current() {
			if (this.zone === "rows") {
				let e = this.rows[this.r], t = this.cols[this.r] || 0;
				return e && e.items[e.loop ? Zu(t, e.items.length) : t];
			}
			return this.items[this.gi];
		},
		setZone(e) {
			this.zone = e, this.dim = +(e === "chips" || e === "menu"), this.drawChips();
		}
	},
	input: {
		up() {
			this.zone === "chips" ? this.cr > 0 ? (this.cr--, this.drawChips()) : this.mode !== "catalog" && this.toMenu() : this.zone === "rows" ? this.r > 0 ? this.r-- : this.lines.length && (this.cr = this.lines.length - 1, this.setZone("chips")) : this.gi >= this.per ? this.gi -= this.per : this.side && this.mode === "library" ? this.toMenu() : this.lines.length && !this.side && (this.cr = this.lines.length - 1, this.setZone("chips"));
		},
		down() {
			if (this.zone === "chips") {
				this.cr < this.lines.length - 1 ? (this.cr++, this.drawChips()) : this.side || this.setZone(this.rowsMode ? "rows" : "grid");
				return;
			}
			if (this.zone === "rows") {
				this.r < this.rows.length - 1 && this.r++;
				return;
			}
			let e = this.items.length, t = this.per;
			this.gi + t < e ? this.gi += t : Math.floor(this.gi / t) < Math.floor((e - 1) / t) && (this.gi = e - 1), Math.floor(this.gi / t) >= Math.floor((e - 1) / t) - 2 && this.more();
		},
		left() {
			if (this.zone === "chips") {
				let e = Math.min(this.cc[this.cr] || 0, this.lines[this.cr].length - 1);
				e > 0 && (this.cc = Object.assign([], this.cc, { [this.cr]: e - 1 }), this.drawChips());
			} else if (this.side && this.zone === "grid" && this.gi % this.per === 0) this.lines.length && this.setZone("chips");
			else if (this.zone === "rows") {
				let e = this.cols[this.r] || 0, t = this.rows[this.r];
				(t && t.loop ? Zu(e, t.items.length) > 0 : e > 0) && (this.cols = Object.assign([], this.cols, { [this.r]: e - 1 }));
			} else this.gi % this.per > 0 && this.gi--;
		},
		right() {
			if (this.side && this.zone === "chips") this.items.length && this.setZone("grid");
			else if (this.zone === "chips") {
				let e = Math.min(this.cc[this.cr] || 0, this.lines[this.cr].length - 1);
				e < this.lines[this.cr].length - 1 && (this.cc = Object.assign([], this.cc, { [this.cr]: e + 1 }), this.drawChips());
			} else if (this.zone === "rows") {
				let e = this.cols[this.r] || 0, t = this.rows[this.r];
				t && (t.loop || e < t.items.length - 1) && (this.cols = Object.assign([], this.cols, { [this.r]: e + 1 }));
			} else this.gi % this.per < this.per - 1 && this.gi + 1 < this.items.length && this.gi++;
		},
		enter() {
			if (this.zone === "chips") {
				let e = this.lines[this.cr] || [], t = e[Math.min(this.cc[this.cr] || 0, e.length - 1)];
				if (!t) return;
				if (this.mode === "search") return this.key(t);
				if (this.mode === "library") {
					if (t.k === this.libTab) return;
					this.libTab = t.k, history.replaceState(null, "", "#/library/" + t.k), this.side && Qd(t.label, 64, 440, 1).then((e) => {
						this.libTab === t.k && (this.titleP = e);
					}), this.drawChips(), this.libLoad();
					return;
				}
				if (t.sortRow) {
					let e = this.c.sorts, t = e.findIndex((e) => e.k === this.sort);
					return this.sort = e[(t + 1) % e.length].k, this.drawChips(), this.reload();
				}
				if (this.side ? this.c.types.some((e) => e.k === t.k) : this.c.types.length && this.cr === 0) {
					if (this.type === t.k) return;
					this.type = t.k;
				} else {
					if (this.sort === t.k) return;
					this.sort = t.k;
				}
				if (this.drawChips(), this.rowsMode) return;
				this.reload();
				return;
			}
			let e = this.current();
			if (e) {
				if (e.kind) return this.go(e.href);
				this.mode === "search" && this.q.trim().length >= 2 && Od(this.q), this.go("#/details/" + e.type + "/" + e.id);
			}
		},
		back() {
			this.mode === "catalog" ? (window.LumioFast.hide(), history.back()) : this.zone === "chips" ? this.toMenu() : (this.cr = 0, this.setZone("chips"));
		}
	}
}), ap = 72, op = 50, sp = 104, cp = 14, lp = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, up = 0, dp = 0, fp = 0, pp = Iu.Component("LiveTv", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = {}, p = [], m = [];
			c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].w = 1920, c[0].h = 1080, c[0].color = t.bg, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].w = 1920, c[1].h = 700, c[1].color = {
				top: t.glowTop,
				bottom: t.glowBottom
			}, s[1].populate(c[1]), e = s[0], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].x = { transition: {
				value: t.open ? -560 : 48,
				duration: 260,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, c[2].y = 150, c[2].w = 520, c[2].h = 900, c[2].rounded = 32, c[2].color = "0xffffff0b", c[2].border = "{w: 1, color: '0xffffff14'}", c[2].clipping = !0, s[2].populate(c[2]), e = s[2], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].y = { transition: {
				value: t.sideY,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[3].populate(c[3]), e = s[3], d[4] = [], f[4] = [];
			let h, g;
			l[4] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (h = d.from || 0, g = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < g && u >= h && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[4][e] && r[4][e].destroy(), r[4][e] = null, delete r[4][e], r[5][e] && r[5][e].$componentId !== void 0 && r[5][e] && r[5][e].destroy(), r[5][e] = null, delete r[5][e], r[6][e] && r[6][e].$componentId !== void 0 && r[6][e] && r[6][e].destroy(), r[6][e] = null, delete r[6][e], r[7][e] && r[7][e].$componentId !== void 0 && r[7][e] && r[7][e].destroy(), r[7][e] = null, delete r[7][e], r[8][e] && r[8][e].$componentId !== void 0 && r[8][e] && r[8][e].destroy(), r[8][e] = null, delete r[8][e], r[9][e] && r[9][e].$componentId !== void 0 && r[9][e] && r[9][e].destroy(), r[9][e] = null, delete r[9][e], r[10][e] && r[10][e].$componentId !== void 0 && r[10][e] && r[10][e].destroy(), r[10][e] = null, delete r[10][e], r[11][e] && r[11][e].$componentId !== void 0 && r[11][e] && r[11][e].destroy(), r[11][e] = null, delete r[11][e], r[12][e] && r[12][e].$componentId !== void 0 && r[12][e] && r[12][e].destroy(), r[12][e] = null, delete r[12][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[4]);
				let _ = new Set(f[4]);
				if (_.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) _.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[4].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < h || n >= g) continue;
					let a = Object.create(t);
					e = r[3], a.e = s[n], a.i = n, a.key = "" + a.e.key, o.push(a.key), e = r[3], r[4] === void 0 && (r[4] = {}), c[4] = {}, r[4][a.key] === void 0 && (r[4][a.key] = this.element({ parent: e || "root" }, t)), c[4].y = a.e.y, r[4][a.key].nodeId === void 0 && r[4][a.key].populate(c[4]), e = r[4][a.key], r[5] === void 0 && (r[5] = {}), c[5] = {}, r[5][a.key] === void 0 && (r[5][a.key] = this.element({ parent: e || "root" }, t)), c[5].show = !!a.e.head, c[5].x = 26, c[5].y = 25, c[5].w = 10, c[5].h = 10, c[5].rounded = 5, c[5].color = a.accent, r[5][a.key].nodeId === void 0 && r[5][a.key].populate(c[5]), e = r[4][a.key], r[6] === void 0 && (r[6] = {}), c[6] = {}, r[6][a.key] === void 0 && (r[6][a.key] = this.element({ parent: e || "root" }, t)), c[6].show = !!a.e.head, c[6].content = a.e.head, c[6].x = 46, c[6].y = 16, c[6].size = 22, c[6].font = "lumio", c[6].color = "0xffffffa6", c[6].__textnode = !0, r[6][a.key].nodeId === void 0 && r[6][a.key].populate(c[6]), e = r[4][a.key], r[7] === void 0 && (r[7] = {}), c[7] = {}, r[7][a.key] === void 0 && (r[7][a.key] = this.element({ parent: e || "root" }, t)), c[7].show = !a.e.head, c[7].x = 12, c[7].w = 496, c[7].h = 66, c[7].rounded = 18, c[7].color = a.e.focused || a.e.on ? a.accentSoft : "0x00000000", r[7][a.key].nodeId === void 0 && r[7][a.key].populate(c[7]), e = r[7][a.key], r[8] === void 0 && (r[8] = {}), c[8] = {}, r[8][a.key] === void 0 && (r[8][a.key] = this.element({ parent: e || "root" }, t)), c[8].show = a.e.focused, c[8].w = 496, c[8].h = 66, c[8].rounded = 18, c[8].color = "0x00000001", c[8].border = {
						w: 2,
						color: a.accent
					}, r[8][a.key].nodeId === void 0 && r[8][a.key].populate(c[8]), e = r[7][a.key], r[9] === void 0 && (r[9] = {}), c[9] = {}, r[9][a.key] === void 0 && (r[9][a.key] = this.element({ parent: e || "root" }, t)), c[9].x = 12, c[9].y = 11, c[9].w = 64, c[9].h = 44, c[9].rounded = 11, c[9].color = {
						left: a.e.c1,
						right: a.e.c2
					}, r[9][a.key].nodeId === void 0 && r[9][a.key].populate(c[9]), e = r[9][a.key], r[10] === void 0 && (r[10] = {}), c[10] = {}, r[10][a.key] === void 0 && (r[10][a.key] = this.element({ parent: e || "root" }, t)), c[10].x = 14, c[10].y = 4, c[10].w = 36, c[10].h = 36, c[10].src = a.e.pic, r[10][a.key].nodeId === void 0 && r[10][a.key].populate(c[10]), e = r[7][a.key], r[11] === void 0 && (r[11] = {}), c[11] = {}, r[11][a.key] === void 0 && (r[11][a.key] = this.element({ parent: e || "root" }, t)), c[11].content = a.e.label, c[11].x = 92, c[11].y = 20, c[11].size = 26, c[11].maxwidth = 300, c[11].maxlines = 1, c[11].font = "lumio", c[11].color = "0xffffffff", c[11].__textnode = !0, r[11][a.key].nodeId === void 0 && r[11][a.key].populate(c[11]), e = r[7][a.key], r[12] === void 0 && (r[12] = {}), c[12] = {}, r[12][a.key] === void 0 && (r[12][a.key] = this.element({ parent: e || "root" }, t)), c[12].content = a.e.count, c[12].x = 350, c[12].y = 24, c[12].size = 19, c[12].maxwidth = 134, c[12].maxlines = 1, c[12].align = "right", c[12].font = "lumio", c[12].color = "0xffffff99", c[12].__textnode = !0, r[12][a.key].nodeId === void 0 && r[12][a.key].populate(c[12]);
					let l = () => {
						r[4][a.key].set("y", a.e.y);
					};
					i(l, null), f[4].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[5][a.key].set("show", !!a.e.head);
					};
					i(u, null), f[4].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[6][a.key].set("show", !!a.e.head);
					};
					i(d, null), f[4].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[6][a.key].set("content", a.e.head);
					};
					i(p, null), f[4].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[7][a.key].set("show", !a.e.head);
					};
					i(m, null), f[4].push(m), t[Symbol.for("effects")].push(m);
					let _ = () => {
						r[8][a.key].set("show", a.e.focused);
					};
					i(_, null), f[4].push(_), t[Symbol.for("effects")].push(_);
					let v = () => {
						r[9][a.key].set("color", {
							left: a.e.c1,
							right: a.e.c2
						});
					};
					i(v, null), f[4].push(v), t[Symbol.for("effects")].push(v);
					let y = () => {
						r[10][a.key].set("src", a.e.pic);
					};
					i(y, null), f[4].push(y), t[Symbol.for("effects")].push(y);
					let b = () => {
						r[11][a.key].set("content", a.e.label);
					};
					i(b, null), f[4].push(b), t[Symbol.for("effects")].push(b);
					let x = () => {
						r[12][a.key].set("content", a.e.count);
					};
					i(x, null), f[4].push(x), t[Symbol.for("effects")].push(x);
				}
				return f;
			};
			let _ = () => {
				l[4](t.side, s, d[4]);
			};
			t[Symbol.for("effects")].push(_), i(_, ["side"]);
			let v = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.side.length; e++) {
					if (e < h || e >= g) continue;
					let n = {};
					n.i = e, n.e = t.side[e], n.key = n.e.key, s[5][n.key].set("color", t.accent);
				}
			};
			t[Symbol.for("effects")].push(v), i(v);
			let y = () => {
				lumioRead(t.accentSoft);
				for (let e = 0; e < t.side.length; e++) {
					if (e < h || e >= g) continue;
					let n = {};
					n.i = e, n.e = t.side[e], n.key = n.e.key, s[7][n.key].set("color", n.e.focused || n.e.on ? t.accentSoft : "0x00000000");
				}
			};
			t[Symbol.for("effects")].push(y), i(y);
			let b = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.side.length; e++) {
					if (e < h || e >= g) continue;
					let n = {};
					n.i = e, n.e = t.side[e], n.key = n.e.key, s[8][n.key].set("border", {
						w: 2,
						color: t.accent
					});
				}
			};
			t[Symbol.for("effects")].push(b), i(b), e = s[0], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].x = { transition: {
				value: t.open ? 96 : 620,
				duration: 260,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[13].populate(c[13]), e = s[13], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].y = t.open ? 60 : 160, s[14].populate(c[14]), e = s[14], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].content = t.title, c[15].size = 56, c[15].maxwidth = 1200, c[15].maxlines = 1, c[15].font = "lumio", c[15].color = "0xffffffff", c[15].__textnode = !0, s[15].populate(c[15]), e = s[14], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].content = t.count, c[16].y = 74, c[16].size = 24, c[16].font = "lumio", c[16].color = "0xb4b4c4ff", c[16].__textnode = !0, s[16].populate(c[16]), e = s[13], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].y = t.open ? 180 : 280, c[17].clipping = !0, c[17].w = t.open ? 1728 : 1240, c[17].h = 64, s[17].populate(c[17]), e = s[17], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].x = { transition: {
				value: t.chipsX,
				duration: 220
			} }, s[18].populate(c[18]), e = s[18], d[19] = [], f[19] = [];
			let x, S;
			l[19] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (x = d.from || 0, S = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < S && u >= x && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[19][e] && r[19][e].destroy(), r[19][e] = null, delete r[19][e], r[20][e] && r[20][e].$componentId !== void 0 && r[20][e] && r[20][e].destroy(), r[20][e] = null, delete r[20][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[19]);
				let h = new Set(f[19]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[19].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < x || n >= S) continue;
					let a = Object.create(t);
					e = r[18], a.g = s[n], a.i = n, a.key = "" + a.g.key, o.push(a.key), e = r[18], r[19] === void 0 && (r[19] = {}), c[19] = {}, r[19][a.key] === void 0 && (r[19][a.key] = this.element({ parent: e || "root" }, t)), c[19].x = a.g.x, c[19].w = a.g.w, c[19].h = 52, c[19].rounded = 26, c[19].color = a.g.focused ? a.accent : a.g.on ? a.accentSoft : "0xffffff14", r[19][a.key].nodeId === void 0 && r[19][a.key].populate(c[19]), e = r[19][a.key], r[20] === void 0 && (r[20] = {}), c[20] = {}, r[20][a.key] === void 0 && (r[20][a.key] = this.element({ parent: e || "root" }, t)), c[20].content = a.g.label, c[20].x = 20, c[20].y = 12, c[20].size = 23, c[20].maxwidth = 300, c[20].maxlines = 1, c[20].font = "lumio", c[20].color = a.g.focused ? a.onAccent : "0xffffffff", c[20].__textnode = !0, r[20][a.key].nodeId === void 0 && r[20][a.key].populate(c[20]);
					let l = () => {
						r[19][a.key].set("x", a.g.x);
					};
					i(l, null), f[19].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[19][a.key].set("w", a.g.w);
					};
					i(u, null), f[19].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[20][a.key].set("content", a.g.label);
					};
					i(d, null), f[19].push(d), t[Symbol.for("effects")].push(d);
				}
				return f;
			};
			let C = () => {
				l[19](t.chips, s, d[19]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["chips"]);
			let w = () => {
				lumioRead(t.accentSoft, t.accent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.g = t.chips[e], n.key = n.g.key, s[19][n.key].set("color", n.g.focused ? t.accent : n.g.on ? t.accentSoft : "0xffffff14");
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.onAccent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.g = t.chips[e], n.key = n.g.key, s[20][n.key].set("color", n.g.focused ? t.onAccent : "0xffffffff");
				}
			};
			t[Symbol.for("effects")].push(T), i(T), e = s[13], c[21] = {}, s[21] = this.element({ parent: e || "root" }, t), c[21].y = t.open ? 260 : 360, c[21].w = t.open ? 1728 : 1240, c[21].h = t.open ? 820 : 720, c[21].clipping = !0, s[21].populate(c[21]), e = s[21], c[22] = {}, s[22] = this.element({ parent: e || "root" }, t), c[22].y = { transition: {
				value: t.listY,
				duration: 200,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[22].populate(c[22]), e = s[22], d[23] = [], f[23] = [];
			let E, D;
			l[23] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (E = d.from || 0, D = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < D && u >= E && l.add("" + e.k);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[23][e] && r[23][e].destroy(), r[23][e] = null, delete r[23][e], r[24][e] && r[24][e].$componentId !== void 0 && r[24][e] && r[24][e].destroy(), r[24][e] = null, delete r[24][e], r[25][e] && r[25][e].$componentId !== void 0 && r[25][e] && r[25][e].destroy(), r[25][e] = null, delete r[25][e], r[26][e] && r[26][e].$componentId !== void 0 && r[26][e] && r[26][e].destroy(), r[26][e] = null, delete r[26][e], r[27][e] && r[27][e].$componentId !== void 0 && r[27][e] && r[27][e].destroy(), r[27][e] = null, delete r[27][e], r[28][e] && r[28][e].$componentId !== void 0 && r[28][e] && r[28][e].destroy(), r[28][e] = null, delete r[28][e], r[29][e] && r[29][e].$componentId !== void 0 && r[29][e] && r[29][e].destroy(), r[29][e] = null, delete r[29][e], r[30][e] && r[30][e].$componentId !== void 0 && r[30][e] && r[30][e].destroy(), r[30][e] = null, delete r[30][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[23]);
				let h = new Set(f[23]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[23].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < E || n >= D) continue;
					let a = Object.create(t);
					e = r[22], a.ch = s[n], a.i = n, a.key = "" + a.ch.k, o.push(a.key), e = r[22], r[23] === void 0 && (r[23] = {}), c[23] = {}, r[23][a.key] === void 0 && (r[23][a.key] = this.element({ parent: e || "root" }, t)), c[23].y = a.ch.y, c[23].w = a.open ? 1728 : 1240, c[23].h = 94, c[23].rounded = 20, c[23].color = a.ch.focused ? a.accentSoft : "0xffffff0b", r[23][a.key].nodeId === void 0 && r[23][a.key].populate(c[23]), e = r[23][a.key], r[24] === void 0 && (r[24] = {}), c[24] = {}, r[24][a.key] === void 0 && (r[24][a.key] = this.element({ parent: e || "root" }, t)), c[24].show = a.ch.focused, c[24].w = a.open ? 1728 : 1240, c[24].h = 94, c[24].rounded = 20, c[24].color = "0x00000001", c[24].border = {
						w: 2,
						color: a.accent
					}, r[24][a.key].nodeId === void 0 && r[24][a.key].populate(c[24]), e = r[23][a.key], r[25] === void 0 && (r[25] = {}), c[25] = {}, r[25][a.key] === void 0 && (r[25][a.key] = this.element({ parent: e || "root" }, t)), c[25].x = 12, c[25].y = 11, c[25].w = 128, c[25].h = 72, c[25].rounded = 14, c[25].color = "0x05050aff", c[25].border = "{w: 1, color: '0xffffff1f'}", r[25][a.key].nodeId === void 0 && r[25][a.key].populate(c[25]), e = r[25][a.key], r[26] === void 0 && (r[26] = {}), c[26] = {}, r[26][a.key] === void 0 && (r[26][a.key] = this.element({ parent: e || "root" }, t)), c[26].content = a.ch.ini, c[26].x = 0, c[26].y = 22, c[26].maxwidth = 128, c[26].align = "center", c[26].size = 26, c[26].font = "lumio", c[26].color = "0xffffffff", c[26].__textnode = !0, r[26][a.key].nodeId === void 0 && r[26][a.key].populate(c[26]), e = r[25][a.key], r[27] === void 0 && (r[27] = {}), c[27] = {}, r[27][a.key] === void 0 && (r[27][a.key] = this.element({ parent: e || "root" }, t)), c[27].x = 8, c[27].y = 6, c[27].w = 112, c[27].h = 60, c[27].src = a.ch.logo, r[27][a.key].nodeId === void 0 && r[27][a.key].populate(c[27]), e = r[23][a.key], r[28] === void 0 && (r[28] = {}), c[28] = {}, r[28][a.key] === void 0 && (r[28][a.key] = this.element({ parent: e || "root" }, t)), c[28].content = a.ch.name, c[28].x = 164, c[28].y = 18, c[28].size = 30, c[28].maxwidth = 1e3, c[28].maxlines = 1, c[28].font = "lumio", c[28].color = "0xffffffff", c[28].__textnode = !0, r[28][a.key].nodeId === void 0 && r[28][a.key].populate(c[28]), e = r[23][a.key], r[29] === void 0 && (r[29] = {}), c[29] = {}, r[29][a.key] === void 0 && (r[29][a.key] = this.element({ parent: e || "root" }, t)), c[29].content = a.ch.sub, c[29].x = 164, c[29].y = 58, c[29].size = 21, c[29].maxwidth = 1e3, c[29].maxlines = 1, c[29].font = "lumio", c[29].color = "0xffffff99", c[29].__textnode = !0, r[29][a.key].nodeId === void 0 && r[29][a.key].populate(c[29]), e = r[23][a.key], r[30] === void 0 && (r[30] = {}), c[30] = {}, r[30][a.key] === void 0 && (r[30][a.key] = this.element({ parent: e || "root" }, t)), c[30].show = !!a.ch.fav, c[30].content = "★", c[30].x = a.open ? 1676 : 1188, c[30].y = 28, c[30].size = 32, c[30].font = "lumio", c[30].color = "0xffc94dff", c[30].__textnode = !0, r[30][a.key].nodeId === void 0 && r[30][a.key].populate(c[30]);
					let l = () => {
						r[23][a.key].set("y", a.ch.y);
					};
					i(l, null), f[23].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[24][a.key].set("show", a.ch.focused);
					};
					i(u, null), f[23].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[26][a.key].set("content", a.ch.ini);
					};
					i(d, null), f[23].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[27][a.key].set("src", a.ch.logo);
					};
					i(p, null), f[23].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[28][a.key].set("content", a.ch.name);
					};
					i(m, null), f[23].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[29][a.key].set("content", a.ch.sub);
					};
					i(h, null), f[23].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[30][a.key].set("show", !!a.ch.fav);
					};
					i(g, null), f[23].push(g), t[Symbol.for("effects")].push(g);
				}
				return f;
			};
			let O = () => {
				l[23](t.rows, s, d[23]);
			};
			t[Symbol.for("effects")].push(O), i(O, ["rows"]);
			let k = () => {
				lumioRead(t.open);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.i = e, n.ch = t.rows[e], n.key = n.ch.k, s[23][n.key].set("w", t.open ? 1728 : 1240);
				}
			};
			t[Symbol.for("effects")].push(k), i(k);
			let A = () => {
				lumioRead(t.accentSoft);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.i = e, n.ch = t.rows[e], n.key = n.ch.k, s[23][n.key].set("color", n.ch.focused ? t.accentSoft : "0xffffff0b");
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.open);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.i = e, n.ch = t.rows[e], n.key = n.ch.k, s[24][n.key].set("w", t.open ? 1728 : 1240);
				}
			};
			t[Symbol.for("effects")].push(j), i(j);
			let M = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.i = e, n.ch = t.rows[e], n.key = n.ch.k, s[24][n.key].set("border", {
						w: 2,
						color: t.accent
					});
				}
			};
			t[Symbol.for("effects")].push(M), i(M);
			let N = () => {
				lumioRead(t.open);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.i = e, n.ch = t.rows[e], n.key = n.ch.k, s[30][n.key].set("x", t.open ? 1676 : 1188);
				}
			};
			return t[Symbol.for("effects")].push(N), i(N), e = s[21], c[31] = {}, s[31] = this.element({ parent: e || "root" }, t), c[31].show = !!t.note, c[31].content = t.note, c[31].y = 20, c[31].size = 28, c[31].maxwidth = 1100, c[31].font = "lumio", c[31].color = "0xb4b4c4ff", c[31].__textnode = !0, s[31].populate(c[31]), {
				elms: s,
				cleanup: () => {
					e = null, d[4].length = 0, _ = null, l[4]([], s, d[4]), l[4] = null, v = null, y = null, b = null, d[19].length = 0, C = null, l[19]([], s, d[19]), l[19] = null, w = null, T = null, d[23].length = 0, O = null, l[23]([], s, d[23]), l[23] = null, k = null, A = null, j = null, M = null, N = null, t = null, m.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, p.length = 0;
				},
				skips: p
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.glowTop, e.glowBottom), t[1].set("color", {
					top: e.glowTop,
					bottom: e.glowBottom
				});
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("x", { transition: {
					value: e.open ? -560 : 48,
					duration: 260,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("y", { transition: {
					value: e.sideY,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("x", { transition: {
					value: e.open ? 96 : 620,
					duration: 260,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("y", e.open ? 60 : 160);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("content", e.count);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("y", e.open ? 180 : 280);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("w", e.open ? 1728 : 1240);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("x", { transition: {
					value: e.chipsX,
					duration: 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[21].set("y", e.open ? 260 : 360);
			},
			function(e, t, n, r, i, a, o) {
				t[21].set("w", e.open ? 1728 : 1240);
			},
			function(e, t, n, r, i, a, o) {
				t[21].set("h", e.open ? 820 : 720);
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("y", { transition: {
					value: e.listY,
					duration: 200,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[31].set("show", !!e.note);
			},
			function(e, t, n, r, i, a, o) {
				t[31].set("content", e.note);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t, onAccent: n } = Vu();
		return {
			bg: e,
			accent: t,
			onAccent: n,
			accentSoft: lp(t, "38"),
			glowTop: lp(t, "1f"),
			glowBottom: lp(e, "00"),
			zone: "side",
			mi: 1,
			si: 0,
			ci: 0,
			gi: 0,
			group: "",
			open: !1,
			lists: [],
			side: [],
			sideY: 0,
			title: "",
			count: "",
			note: "",
			data: null,
			shown: [],
			rows: [],
			chips: [],
			chipsX: 0,
			listY: 0,
			pics: {}
		};
	},
	watch: { open(e) {
		window.LumioFast && window.LumioFast.page === "livetv" && window.LumioFast.nav(!e);
	} },
	methods: {
		toMenu() {
			this.zone = "menu", this.drawSide(), window.LumioFast.toMenu("livetv");
		},
		fromMenu() {
			this.zone = "side", this.drawSide();
		},
		arrive(e) {
			this.lists = Ed(), this.si >= this.lists.length && (this.si = 0), this.zone = e ? "menu" : "side", this.open = !1, this.lists.forEach((e) => {
				this.pics[e.em] || pd(e.em, 72).then((t) => {
					this.pics = Object.assign({}, this.pics, { [e.em]: t }), this.drawSide();
				});
			}), this.drawSide(), this.preview(0), this.$focus();
		},
		drawSide() {
			let e = 10, t = null, n = [];
			this.lists.forEach((r, i) => {
				r.group && r.group !== t && (n.push({
					key: "h:" + r.group,
					head: r.group,
					y: e
				}), e += op), t = r.group;
				let a = this.zone === "side" && i === this.si, o = this.data && this.data.k === r.k;
				n.push({
					key: [
						r.k,
						a,
						o,
						!!this.pics[r.em]
					].join("|"),
					head: "",
					y: e,
					label: r.label,
					count: String(r.count || "").length > 6 ? "" : String(r.count || ""),
					c1: r.c1,
					c2: r.c2,
					pic: this.pics[r.em] || "",
					focused: a,
					on: o
				}), r.y = e, e += ap;
			}), this.side = n;
			let r = (this.lists[this.si] || {}).y || 0;
			this.sideY = Math.min(0, 380 - r), this.fx();
		},
		fx() {
			if (!window.LumioFast || !window.LumioFast.tileScenes) return;
			let e = [];
			!this.open && window.LumioFast.page === "livetv" && this.lists.forEach((t, n) => {
				let r = 150 + this.sideY + t.y + 11;
				t.scene && r > 150 && r + 44 < 1050 && e.push({
					k: t.k,
					scene: t.scene,
					x: 72,
					y: r,
					w: 64,
					h: 44,
					r: 11,
					i: n
				});
			}), window.LumioFast.tileScenes(e, "live");
		},
		preview(e) {
			clearTimeout(dp);
			let t = this.lists[this.si];
			!t || t.k === "add" || this.data && this.data.k === t.k || (dp = setTimeout(async () => {
				let e = ++up;
				this.title = t.label, this.count = X("Loading channels…"), this.note = "", this.rows = [], this.chips = [];
				let n = await Dd(t.k).catch((e) => ({
					raw: [],
					chans: [],
					groups: [],
					err: e
				}));
				e === up && (this.data = Object.assign(n, { k: t.k }), this.group = "", this.ci = 0, this.gi = 0, this.count = n.err ? X("Couldn't load") : `${n.chans.length} ${X("channels")}`, this.filter(), this.drawSide());
			}, e));
		},
		filter() {
			let e = this.data;
			e && (e.list = this.group ? e.chans.filter((e) => e.groups.includes(this.group)) : e.chans, this.note = e.list.length ? "" : X(e.k === "my:fav" ? "Hold a channel to add it to your favourites" : "This list has no channels right now."), this.drawChips(), this.drawRows());
		},
		drawChips() {
			let e = this.data;
			if (!e || e.groups.length < 2) {
				this.chips = [];
				return;
			}
			let t = [{
				g: "",
				label: `${X("All")} ${e.chans.length}`
			}, ...e.groups.map((e) => ({
				g: e,
				label: X(e)
			}))], n = 0;
			this.chips = t.map((e, t) => {
				let r = 40 + Math.min(300, Math.round(e.label.length * 13)), i = this.zone === "groups" && t === this.gi, a = e.g === this.group, o = {
					key: [
						t,
						i,
						a
					].join("|"),
					label: e.label,
					x: n,
					w: r,
					focused: i,
					on: a
				};
				return n += r + 12, o;
			});
			let r = this.chips[this.gi];
			this.chipsX = r ? Math.min(0, 400 - r.x) : 0;
		},
		drawRows() {
			let e = this.data, t = e && e.list || [], n = new Set(((Y.S || {}).favs || []).map((e) => e.url)), r = Math.max(0, this.ci - cp), i = Math.min(t.length, this.ci + cp + 4);
			this.rows = t.slice(r, i).map((t, i) => {
				let a = r + i, o = this.zone === "list" && a === this.ci;
				return {
					key: t.k,
					k: t.k + (o ? "*" : ""),
					y: a * sp,
					name: t.name,
					sub: t.sub,
					logo: t.logo,
					ini: t.ini,
					focused: o,
					fav: n.has(e.raw[t.i].url)
				};
			}), this.listY = Math.min(0, 260 - this.ci * sp);
		},
		moveTab(e) {
			let t = Math.max(0, Math.min(zu.length - 1, this.mi + e));
			t !== this.mi && (this.mi = t, clearTimeout(fp), t !== 1 && (fp = setTimeout(() => {
				this.zone === "menu" && this.mi === t && Bu(zu[t][0]);
			}, 320)));
		},
		start() {
			let e = this.data;
			e && e.list[this.ci] && Y.playChannel && Y.playChannel(e.list.map((t) => e.raw[t.i]), this.ci);
		},
		hold() {
			this.zone === "list" && this.favourite();
		},
		goIn() {
			let e = this.lists[this.si];
			e && (e.k === "add" ? Y.addPlaylistSheet && Y.addPlaylistSheet() : !this.data || this.data.k !== e.k ? this.preview(0) : this.data.list.length && (this.zone = "list", this.open = !0, this.ci = 0, this.drawSide(), this.drawRows()));
		},
		favourite() {
			let e = this.data, t = e && e.list[this.ci];
			t && Y.toggleFav && (Y.toggleFav(e.raw[t.i], null), this.drawRows());
		}
	},
	input: {
		up() {
			this.zone === "side" ? this.si > 0 ? (this.si--, this.drawSide(), this.preview(260)) : this.toMenu() : this.zone === "list" ? this.ci > 0 ? (this.ci--, this.drawRows()) : this.chips.length && (this.zone = "groups", this.drawChips(), this.drawRows()) : this.zone === "groups" && !this.open && this.toMenu();
		},
		down() {
			if (this.zone === "menu") {
				clearTimeout(fp), this.zone = "side", this.drawSide();
				return;
			}
			if (this.zone === "side") {
				this.si < this.lists.length - 1 && (this.si++, this.drawSide(), this.preview(260));
				return;
			}
			if (this.zone === "groups") {
				this.zone = "list", this.drawChips(), this.drawRows();
				return;
			}
			let e = (this.data && this.data.list || []).length;
			this.ci < e - 1 && (this.ci++, this.drawRows());
		},
		left() {
			if (this.zone === "menu") return this.moveTab(-1);
			this.zone === "groups" ? this.gi > 0 ? (this.gi--, this.drawChips()) : (this.zone = "side", this.open = !1, this.drawChips(), this.drawSide()) : this.zone === "list" && (this.zone = "side", this.open = !1, this.drawRows(), this.drawSide());
		},
		right() {
			if (this.zone === "menu") return this.moveTab(1);
			this.zone === "groups" ? this.gi < this.chips.length - 1 && (this.gi++, this.drawChips()) : this.zone === "side" && this.goIn();
		},
		enter() {
			if (this.zone === "menu") this.mi !== 1 && Bu(zu[this.mi][0]);
			else {
				if (this.zone === "side") return this.goIn();
				if (this.zone === "groups") {
					if (!this.chips[this.gi]) return;
					let e = ["", ...this.data.groups];
					this.group = e[this.gi], this.ci = 0, this.filter();
				} else this.start();
			}
		},
		play() {
			this.zone === "list" && this.start();
		},
		red() {
			this.zone === "list" && this.favourite();
		},
		back() {
			this.zone === "list" || this.zone === "groups" ? (this.zone = "side", this.open = !1, this.drawChips(), this.drawRows(), this.drawSide()) : this.zone === "side" ? this.toMenu() : Bu("home");
		}
	}
}), mp = Iu.Component("Match", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = [];
			return c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].x = { transition: {
				value: t.left,
				duration: 260,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, c[0].y = 0, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].w = 448, c[1].h = 252, c[1].rounded = 18, c[1].color = "0xffffff14", c[1].scale = { transition: {
				value: t.focused ? 1.05 : 1,
				duration: 180
			} }, s[1].populate(c[1]), e = s[1], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].show = !!t.item.bg, c[2].w = 448, c[2].h = 252, c[2].rounded = 18, c[2].src = t.item.bg, s[2].populate(c[2]), e = s[1], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].show = !!(t.item.crestA && t.okA), c[3].x = 40, c[3].y = 74, c[3].w = 104, c[3].h = 104, c[3].src = t.item.crestA, c[3]["@error"] = t.noA && t.noA.bind(t), s[3].populate(c[3]), e = s[1], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].show = !(t.item.kind !== "match" || t.item.crestA && t.okA), c[4].content = t.item.iniA, c[4].x = 22, c[4].y = 104, c[4].size = 40, c[4].maxwidth = 140, c[4].align = "center", c[4].font = "lumio", c[4].color = "0xffffffff", c[4].__textnode = !0, s[4].populate(c[4]), e = s[1], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].show = !!(t.item.crestB && t.okB), c[5].x = 304, c[5].y = 74, c[5].w = 104, c[5].h = 104, c[5].src = t.item.crestB, c[5]["@error"] = t.noB && t.noB.bind(t), s[5].populate(c[5]), e = s[1], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].show = !(t.item.kind !== "match" || t.item.crestB && t.okB), c[6].content = t.item.iniB, c[6].x = 286, c[6].y = 104, c[6].size = 40, c[6].maxwidth = 140, c[6].align = "center", c[6].font = "lumio", c[6].color = "0xffffffff", c[6].__textnode = !0, s[6].populate(c[6]), e = s[1], c[7] = {}, s[7] = this.element({ parent: e || "root" }, t), c[7].show = !!t.item.mid, c[7].x = 224 - t.midW / 2, c[7].y = 100, c[7].w = t.midW, c[7].h = 52, c[7].rounded = 14, c[7].color = "0x0000008c", s[7].populate(c[7]), e = s[7], c[8] = {}, s[8] = this.element({ parent: e || "root" }, t), c[8].content = t.item.mid, c[8].y = 10, c[8].size = 30, c[8].maxwidth = t.midW, c[8].align = "center", c[8].font = "lumio", c[8].color = "0xffffffff", c[8].__textnode = !0, s[8].populate(c[8]), e = s[1], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].show = !!(t.item.crest && t.okA), c[9].x = 158, c[9].y = 60, c[9].w = 132, c[9].h = 132, c[9].src = t.item.crest, c[9]["@error"] = t.noA && t.noA.bind(t), s[9].populate(c[9]), e = s[1], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].show = !(t.item.kind !== "team" || t.item.crest && t.okA), c[10].content = t.item.iniA, c[10].x = 124, c[10].y = 96, c[10].size = 52, c[10].maxwidth = 200, c[10].align = "center", c[10].font = "lumio", c[10].color = "0xffffffff", c[10].__textnode = !0, s[10].populate(c[10]), e = s[1], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].show = !!t.item.plus, c[11].x = 180, c[11].y = 82, c[11].w = 88, c[11].h = 88, c[11].src = t.item.plus, c[11].alpha = .85, s[11].populate(c[11]), e = s[1], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].show = !!t.item.live, c[12].x = 12, c[12].y = 12, c[12].w = t.liveW, c[12].h = 36, c[12].rounded = 18, c[12].color = "0xe11d48ff", s[12].populate(c[12]), e = s[12], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].x = 13, c[13].y = 13, c[13].w = 10, c[13].h = 10, c[13].rounded = 5, c[13].color = "0xffffffff", c[13].alpha = { transition: {
				value: t.beat ? 1 : .3,
				duration: 600
			} }, s[13].populate(c[13]), e = s[12], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].content = t.item.live, c[14].x = 31, c[14].y = 6, c[14].size = 21, c[14].font = "lumio", c[14].color = "0xffffffff", c[14].__textnode = !0, s[14].populate(c[14]), e = s[1], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].show = !!t.focused, c[15].w = 448, c[15].h = 252, c[15].rounded = 18, c[15].color = "0x00000001", c[15].border = "{w: 5, color: '0xffffffff'}", s[15].populate(c[15]), e = s[0], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].show = !!t.item.star, c[16].y = 268, c[16].w = 30, c[16].h = 30, c[16].src = t.item.star, s[16].populate(c[16]), e = s[0], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].content = t.item.name, c[17].x = t.item.star ? 38 : 0, c[17].y = 266, c[17].size = 27, c[17].maxwidth = t.item.star ? 410 : 448, c[17].maxlines = 1, c[17].font = "lumio", c[17].color = t.focused ? "0xffffffff" : "0xffffffd8", c[17].__textnode = !0, s[17].populate(c[17]), e = s[0], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].content = t.item.when, c[18].y = 306, c[18].size = 20, c[18].maxwidth = 448, c[18].maxlines = 1, c[18].font = "lumio", c[18].color = "0x9a9aaaff", c[18].__textnode = !0, s[18].populate(c[18]), {
				elms: s,
				cleanup: () => {
					e = null, t = null, f.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, d.length = 0;
				},
				skips: d
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("x", { transition: {
					value: e.left,
					duration: 260,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("scale", { transition: {
					value: e.focused ? 1.05 : 1,
					duration: 180
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("show", !!e.item.bg);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("src", e.item.bg);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.crestA, e.okA), t[3].set("show", !!(e.item.crestA && e.okA));
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.item.crestA);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.kind, e.item?.crestA, e.okA), t[4].set("show", !(e.item.kind !== "match" || e.item.crestA && e.okA));
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("content", e.item.iniA);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.crestB, e.okB), t[5].set("show", !!(e.item.crestB && e.okB));
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("src", e.item.crestB);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.kind, e.item?.crestB, e.okB), t[6].set("show", !(e.item.kind !== "match" || e.item.crestB && e.okB));
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("content", e.item.iniB);
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("show", !!e.item.mid);
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("x", 224 - e.midW / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("w", e.midW);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("content", e.item.mid);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("maxwidth", e.midW);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.crest, e.okA), t[9].set("show", !!(e.item.crest && e.okA));
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("src", e.item.crest);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.item?.kind, e.item?.crest, e.okA), t[10].set("show", !(e.item.kind !== "team" || e.item.crest && e.okA));
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("content", e.item.iniA);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("show", !!e.item.plus);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("src", e.item.plus);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("show", !!e.item.live);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("w", e.liveW);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("alpha", { transition: {
					value: e.beat ? 1 : .3,
					duration: 600
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("content", e.item.live);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("show", !!e.focused);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("show", !!e.item.star);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("src", e.item.star);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("content", e.item.name);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("x", e.item.star ? 38 : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("maxwidth", e.item.star ? 410 : 448);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("color", e.focused ? "0xffffffff" : "0xffffffd8");
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("content", e.item.when);
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"item",
		"left",
		"focused"
	],
	state() {
		return {
			okA: !0,
			okB: !0,
			beat: !0
		};
	},
	computed: {
		midW() {
			return this.item && this.item.mid, 36 + String(this.item.mid || "").length * 17;
		},
		liveW() {
			return this.item && this.item.live, 46 + String(this.item.live || "").length * 12;
		}
	},
	hooks: { ready() {
		this.item.live && this.$setInterval(() => {
			window.LumioFast && window.LumioFast.asleep || (this.beat = !this.beat);
		}, 700);
	} },
	methods: {
		noA() {
			this.okA = !1;
		},
		noB() {
			this.okB = !1;
		}
	}
}), hp = 476, gp = Iu.Component("SoccerRow", {
	components: { Match: mp },
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].y = t.top, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].content = t.title, l[1].size = 34, l[1].x = 96, l[1].y = 0, l[1].font = "lumio", l[1].color = "0xffffffff", l[1].__textnode = !0, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].y = 58, l[2].x = { transition: {
				value: t.offset,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], f[3] = [], p[3] = [];
			let x, S;
			u[3] = (o = [], s, u) => {
				let f = a(o), C = /* @__PURE__ */ new Set(), w = f.length, T = {};
				for (x = T.from || 0, S = ("to" in T) ? T.to : f.length; w--;) {
					let e = f[w];
					w < S && w >= x && C.add("" + e.k);
				}
				let E = u.length;
				for (; E--;) if (C.has(u[E]) === !1) {
					let e = u[E];
					s[3][e] && s[3][e].destroy(), s[3][e] = null, delete s[3][e], s[4][e] && s[4][e].$componentId !== void 0 && s[4][e] && s[4][e].destroy(), s[4][e] = null, delete s[4][e];
				}
				u.length = 0;
				let D = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[3]);
				let O = new Set(p[3]);
				if (O.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) O.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[3].length = 0;
				for (let o = 0; o < D; o++) {
					if (o < x || o >= S) continue;
					let C = Object.create(t);
					if (e = s[2], C.item = f[o], C.index = o, C.key = "" + C.item.k, u.push(C.key), b[3] = n.components && n.components.Match || r.Match, b[3].prepare !== void 0 && b[3].prepare(), s[3] === void 0 && (s[3] = {}), l[3] = {}, s[3][C.key] === void 0 && (s[3][C.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[3].holder = !0, l[3].interactive = b[3].needsInteractive, l[3].item = C.item, l[3].left = C.index * 476, l[3].focused = C.active && C.index === C.col, m[3] = [], b[3] !== void 0 && b[3][Symbol.for("config")].props !== void 0) {
						let e = b[3][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[3][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[3][n], m[3].push(n));
						}
					}
					if (s[3][C.key].nodeId === void 0 && (s[3][C.key].populate(l[3]), v === !0 && --y), s[4] === void 0 && (s[4] = {}), e = s[3][C.key], d[4] = {}, s[4][C.key] === void 0) {
						if (g = C.item, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].item = g, g = C.index * 476, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].left = g, g = C.active && C.index === C.col, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[4].focused = g, h = d[4].is || "Match", r[4], typeof h == "string") {
							if (r[4] = n.components && n.components[h] || r[h], !r[4]) throw Error("Component \"Match\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[4] = h);
						s[4][C.key] = r[4].call(null, { props: d[4] }, s[3][C.key], t), s[4][C.key][Symbol.for("slots")][0] ? (e = s[4][C.key][Symbol.for("slots")][0], _ = s[4][C.key], v = !0) : e = s[4][C.key][Symbol.for("children")][0];
					}
					let w = () => {
						(m === void 0 || m[3] === void 0 || m[3].indexOf("left") === -1) && s[3][C.key].set("left", C.index * 476);
					};
					i(w, null), p[3].push(w), t[Symbol.for("effects")].push(w), s[4][C.key][Symbol.for("props")].left = C.index * 476;
				}
				return p;
			};
			let C = () => {
				u[3](t.items, s, f[3]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["items"]);
			let w = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("item") === -1) && s[3][n.key].set("item", n.item);
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, (m === void 0 || m[3] === void 0 || m[3].indexOf("focused") === -1) && s[3][n.key].set("focused", t.active && n.index === t.col);
				}
			};
			t[Symbol.for("effects")].push(T), i(T);
			let E = () => {
				lumioRead(t.item);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].item = n.item;
				}
			};
			t[Symbol.for("effects")].push(E), i(E);
			let D = () => {
				lumioRead(t.col, t.active);
				for (let e = 0; e < t.items.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.index = e, n.item = t.items[e], n.key = n.item.k, s[4][n.key][Symbol.for("props")].focused = t.active && n.index === t.col;
				}
			};
			return t[Symbol.for("effects")].push(D), i(D), {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[3].length = 0, b[3] = null, d[4] = null, r[4] = null, C = null, u[3]([], s, f[3]), u[3] = null, w = null, T = null, E = null, D = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("y", e.top);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("x", { transition: {
					value: e.offset,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: [
		"title",
		"items",
		"top",
		"active",
		"col"
	],
	computed: { offset() {
		return this.col, this.items && this.items.length, 96 - Math.max(0, Math.min(this.col, this.items.length - 1)) * hp;
	} }
}), _p = 350, vp = 420, yp = 130, bp = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, xp = 0, Sp = 0, Cp = Iu.Component("Soccer", {
	components: { SoccerRow: gp },
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].w = 1920, l[0].h = 1080, l[0].color = t.bg, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].w = 1920, l[1].h = 700, l[1].color = {
				top: t.glowTop,
				bottom: t.glowBottom
			}, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].y = { transition: {
				value: t.offset,
				duration: 320,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[2].populate(l[2]), v === !0 && --y, e = s[2], l[3] = {}, s[3] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[3].x = 90, l[3].y = 132, l[3].w = t.nameP.w, l[3].h = t.nameP.h, l[3].src = t.nameP.src, s[3].populate(l[3]), v === !0 && --y, e = s[2], l[4] = {}, s[4] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[4].show = t.liveN > 0, l[4].x = 100 + t.nameP.w, l[4].y = 176, l[4].w = t.liveW, l[4].h = 40, l[4].rounded = 20, l[4].color = "0xe11d48ff", s[4].populate(l[4]), v === !0 && --y, e = s[4], l[5] = {}, s[5] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[5].x = 16, l[5].y = 15, l[5].w = 10, l[5].h = 10, l[5].rounded = 5, l[5].color = "0xffffffff", s[5].populate(l[5]), v === !0 && --y, e = s[4], l[6] = {}, s[6] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[6].content = t.liveTxt, l[6].x = 36, l[6].y = 7, l[6].size = 23, l[6].font = "lumio", l[6].color = "0xffffffff", l[6].__textnode = !0, s[6].populate(l[6]), v === !0 && --y, e = s[2], l[7] = {}, s[7] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[7].y = 256, l[7].w = 1920, l[7].h = 60, l[7].clipping = !0, s[7].populate(l[7]), v === !0 && --y, e = s[7], l[8] = {}, s[8] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[8].x = { transition: {
				value: t.chipsX,
				duration: 220
			} }, s[8].populate(l[8]), v === !0 && --y, e = s[8], f[9] = [], p[9] = [];
			let x, S;
			u[9] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (x = d.from || 0, S = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < S && u >= x && c.add("" + e.key);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[9][e] && r[9][e].destroy(), r[9][e] = null, delete r[9][e], r[10][e] && r[10][e].$componentId !== void 0 && r[10][e] && r[10][e].destroy(), r[10][e] = null, delete r[10][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[9]);
				let h = new Set(p[9]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[9].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < x || n >= S) continue;
					let a = Object.create(t);
					e = r[8], a.c = s[n], a.i = n, a.key = "" + a.c.key, o.push(a.key), e = r[8], r[9] === void 0 && (r[9] = {}), l[9] = {}, r[9][a.key] === void 0 && (r[9][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[9].x = a.c.x, l[9].w = a.c.w, l[9].h = 52, l[9].rounded = 26, l[9].color = a.c.focused ? a.accent : a.c.on ? a.accentSoft : "0xffffff14", r[9][a.key].nodeId === void 0 && (r[9][a.key].populate(l[9]), v === !0 && --y), e = r[9][a.key], r[10] === void 0 && (r[10] = {}), l[10] = {}, r[10][a.key] === void 0 && (r[10][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[10].content = a.c.label, l[10].x = 20, l[10].y = 12, l[10].size = 23, l[10].maxwidth = a.c.w - 40, l[10].maxlines = 1, l[10].font = "lumio", l[10].color = a.c.focused ? a.onAccent : "0xffffffff", l[10].__textnode = !0, r[10][a.key].nodeId === void 0 && (r[10][a.key].populate(l[10]), v === !0 && --y);
					let c = () => {
						r[9][a.key].set("x", a.c.x);
					};
					i(c, null), p[9].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[9][a.key].set("w", a.c.w);
					};
					i(u, null), p[9].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[10][a.key].set("content", a.c.label);
					};
					i(d, null), p[9].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[10][a.key].set("maxwidth", a.c.w - 40);
					};
					i(f, null), p[9].push(f), t[Symbol.for("effects")].push(f);
				}
				return p;
			};
			let C = () => {
				u[9](t.chips, s, f[9]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["chips"]);
			let w = () => {
				lumioRead(t.accentSoft, t.accent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.c = t.chips[e], n.key = n.c.key, s[9][n.key].set("color", n.c.focused ? t.accent : n.c.on ? t.accentSoft : "0xffffff14");
				}
			};
			t[Symbol.for("effects")].push(w), i(w);
			let T = () => {
				lumioRead(t.onAccent);
				for (let e = 0; e < t.chips.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.c = t.chips[e], n.key = n.c.key, s[10][n.key].set("color", n.c.focused ? t.onAccent : "0xffffffff");
				}
			};
			t[Symbol.for("effects")].push(T), i(T), e = s[2], f[11] = [], p[11] = [];
			let E, D;
			u[11] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (E = C.from || 0, D = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < D && S >= E && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[11][e] && s[11][e].destroy(), s[11][e] = null, delete s[11][e], s[12][e] && s[12][e].$componentId !== void 0 && s[12][e] && s[12][e].destroy(), s[12][e] = null, delete s[12][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[11]);
				let O = new Set(p[11]);
				if (O.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) O.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[11].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < E || o >= D) continue;
					let x = Object.create(t);
					if (e = s[2], x.row = f[o], x.index = o, x.key = "" + x.row.key, u.push(x.key), b[11] = n.components && n.components.SoccerRow || r.SoccerRow, b[11].prepare !== void 0 && b[11].prepare(), s[11] === void 0 && (s[11] = {}), l[11] = {}, s[11][x.key] === void 0 && (s[11][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[11].holder = !0, l[11].interactive = b[11].needsInteractive, l[11].title = x.row.title, l[11].items = x.row.items, l[11].top = x.row.top, l[11].active = x.zone === "rows" && x.row.i === x.r, l[11].col = x.cols[x.row.i] || 0, m[11] = [], b[11] !== void 0 && b[11][Symbol.for("config")].props !== void 0) {
						let e = b[11][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[11][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[11][n], m[11].push(n));
						}
					}
					if (s[11][x.key].nodeId === void 0 && (s[11][x.key].populate(l[11]), v === !0 && --y), s[12] === void 0 && (s[12] = {}), e = s[11][x.key], d[12] = {}, s[12][x.key] === void 0) {
						if (g = x.row.title, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].title = g, g = x.row.items, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].items = g, g = x.row.top, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].top = g, g = x.zone === "rows" && x.row.i === x.r, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].active = g, g = x.cols[x.row.i] || 0, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[12].col = g, h = d[12].is || "SoccerRow", r[12], typeof h == "string") {
							if (r[12] = n.components && n.components[h] || r[h], !r[12]) throw Error("Component \"SoccerRow\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[12] = h);
						s[12][x.key] = r[12].call(null, { props: d[12] }, s[11][x.key], t), s[12][x.key][Symbol.for("slots")][0] ? (e = s[12][x.key][Symbol.for("slots")][0], _ = s[12][x.key], v = !0) : e = s[12][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[11] === void 0 || m[11].indexOf("title") === -1) && s[11][x.key].set("title", x.row.title);
					};
					i(S, null), p[11].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[11] === void 0 || m[11].indexOf("items") === -1) && s[11][x.key].set("items", x.row.items);
					};
					i(C, null), p[11].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[11] === void 0 || m[11].indexOf("top") === -1) && s[11][x.key].set("top", x.row.top);
					};
					i(w, null), p[11].push(w), t[Symbol.for("effects")].push(w), s[12][x.key][Symbol.for("props")].title = x.row.title, s[12][x.key][Symbol.for("props")].items = x.row.items, s[12][x.key][Symbol.for("props")].top = x.row.top;
				}
				return p;
			};
			let O = () => {
				u[11](t.rows, s, f[11]);
			};
			t[Symbol.for("effects")].push(O), i(O, ["rows"]);
			let k = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.index = e, n.row = t.rows[e], n.key = n.row.key, (m === void 0 || m[11] === void 0 || m[11].indexOf("active") === -1) && s[11][n.key].set("active", t.zone === "rows" && n.row.i === t.r);
				}
			};
			t[Symbol.for("effects")].push(k), i(k);
			let A = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.index = e, n.row = t.rows[e], n.key = n.row.key, (m === void 0 || m[11] === void 0 || m[11].indexOf("col") === -1) && s[11][n.key].set("col", t.cols[n.row.i] || 0);
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.r, t.zone);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.index = e, n.row = t.rows[e], n.key = n.row.key, s[12][n.key][Symbol.for("props")].active = t.zone === "rows" && n.row.i === t.r;
				}
			};
			t[Symbol.for("effects")].push(j), i(j);
			let M = () => {
				lumioRead(t.cols);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < E || e >= D) continue;
					let n = {};
					n.index = e, n.row = t.rows[e], n.key = n.row.key, s[12][n.key][Symbol.for("props")].col = t.cols[n.row.i] || 0;
				}
			};
			t[Symbol.for("effects")].push(M), i(M), e = s[2], l[13] = {}, s[13] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[13].show = t.loading, l[13].y = t.chips.length ? t.ROWS_AT : t.ROWS_AT - 80, s[13].populate(l[13]), v === !0 && --y, e = s[13], f[14] = [], p[14] = [];
			let N, P;
			u[14] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (N = d.from || 0, P = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < P && u >= N && c.add("" + e);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[14][e] && r[14][e].destroy(), r[14][e] = null, delete r[14][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[14]);
				let h = new Set(p[14]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[14].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < N || n >= P) continue;
					let a = Object.create(t);
					e = r[13], a.s = s[n], a.i = n, a.key = "" + a.s, o.push(a.key), e = r[13], r[14] === void 0 && (r[14] = {}), l[14] = {}, r[14][a.key] === void 0 && (r[14][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[14].x = 96 + a.i * 476, l[14].y = 58, l[14].w = 448, l[14].h = 252, l[14].rounded = 18, l[14].color = "0xffffff12", r[14][a.key].nodeId === void 0 && (r[14][a.key].populate(l[14]), v === !0 && --y);
					let c = () => {
						r[14][a.key].set("x", 96 + a.i * 476);
					};
					i(c, null), p[14].push(c), t[Symbol.for("effects")].push(c);
				}
				return p;
			};
			let F = () => {
				u[14](t.skel, s, f[14]);
			};
			return t[Symbol.for("effects")].push(F), i(F, ["skel"]), e = s[2], l[15] = {}, s[15] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[15].show = !!t.note, l[15].content = t.note, l[15].x = 96, l[15].y = t.chips.length ? t.ROWS_AT : t.ROWS_AT - 80, l[15].size = 30, l[15].maxwidth = 1500, l[15].font = "lumio", l[15].color = "0xb4b4c4ff", l[15].__textnode = !0, s[15].populate(l[15]), v === !0 && --y, {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[9].length = 0, C = null, u[9]([], s, f[9]), u[9] = null, w = null, T = null, f[11].length = 0, b[11] = null, d[12] = null, r[12] = null, O = null, u[11]([], s, f[11]), u[11] = null, k = null, A = null, j = null, M = null, f[14].length = 0, F = null, u[14]([], s, f[14]), u[14] = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.glowTop, e.glowBottom), t[1].set("color", {
					top: e.glowTop,
					bottom: e.glowBottom
				});
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("y", { transition: {
					value: e.offset,
					duration: 320,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("w", e.nameP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("h", e.nameP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.nameP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("show", e.liveN > 0);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("x", 100 + e.nameP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("w", e.liveW);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("content", e.liveTxt);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("x", { transition: {
					value: e.chipsX,
					duration: 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("show", e.loading);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.chips?.length, e.ROWS_AT), t[13].set("y", e.chips.length ? e.ROWS_AT : e.ROWS_AT - 80);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("show", !!e.note);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("content", e.note);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.chips?.length, e.ROWS_AT), t[15].set("y", e.chips.length ? e.ROWS_AT : e.ROWS_AT - 80);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t, onAccent: n } = Vu();
		return {
			bg: e,
			accent: t,
			onAccent: n,
			accentSoft: bp(t, "38"),
			glowTop: bp(t, "26"),
			glowBottom: bp(e, "00"),
			nameP: {
				src: "",
				w: 0,
				h: 0
			},
			liveN: 0,
			zone: "rows",
			ci: 0,
			league: "",
			chips: [],
			chipsX: 0,
			list: [],
			rows: [],
			r: 0,
			cols: [],
			ver: 0,
			loading: !0,
			note: "",
			skel: [
				0,
				1,
				2,
				3
			],
			ROWS_AT: _p
		};
	},
	computed: {
		liveTxt() {
			return this.liveN, String(this.liveN);
		},
		liveW() {
			return this.liveN, 56 + String(this.liveN).length * 14;
		},
		offset() {
			return this.zone, this.r, this.rows, this.zone !== "rows" || this.r === 0 || !this.rows[this.r] ? 0 : yp - this.rows[this.r].top;
		}
	},
	hooks: { ready() {
		Qd(X("Soccer"), 76).then((e) => {
			this.nameP = e;
		}), this.$setInterval(() => {
			let e = window.LumioFast;
			e && e.active && e.page === "soccer" && !e.asleep && !document.hidden && Date.now() - Sp >= (this.liveN ? 3e4 : 12e4) && this.load();
		}, 15e3);
	} },
	methods: {
		arrive(e) {
			this.tTitle = X("Soccer"), this.zone = e ? "menu" : this.top(), this.drawChips(), this.nav(), this.$focus(), this.load();
		},
		top() {
			return this.chips.length ? "chips" : "rows";
		},
		async load() {
			let e = ++xp;
			Sp = Date.now(), this.list.length || (this.loading = !0, this.note = "");
			let t = await Wd();
			if (e !== xp) return;
			this.list = t, this.liveN = t.filter((e) => e.live).length;
			let n = Gd(t);
			this.league && !n.some((e) => e.key === this.league) && (this.league = ""), this.chips = n.map((e) => ({
				k: e.key,
				label: e.label
			})), this.zone === "chips" && !this.chips.length && (this.zone = "rows"), this.ci = Math.max(0, this.chips.findIndex((e) => e.k === this.league)), this.drawChips(), await this.build();
		},
		async build() {
			let e = ++xp, t = this.rows[this.r], n = t && t.items[this.cols[this.r] || 0], r = await Kd(this.list, this.league).catch(() => []);
			if (e !== xp) return;
			this.ver++;
			let i = this.list.length ? r.length <= 1 && !r.some((e) => e.k !== "My teams") ? X("Nothing here for this competition.") : "" : X("Couldn't load the matches — check your internet connection."), a = (this.chips.length ? _p : 270) + (i ? 70 : 0), o = r.map((e, t) => {
				let n = Object.assign(e, {
					i: t,
					key: e.k + "|" + this.ver,
					top: a
				});
				return a += vp, n;
			}), s = t ? o.findIndex((e) => e.k === t.k) : 0;
			s < 0 && (s = Math.min(this.r, o.length - 1));
			let c = o.map((e, t) => Math.max(0, Math.min(this.cols[t] || 0, e.items.length - 1)));
			if (s >= 0 && n) {
				let e = o[s].items.findIndex((e) => e.k === n.k);
				e >= 0 && (c[s] = e);
			}
			this.rows = o, this.r = Math.max(0, s), this.cols = c, this.loading = !1, this.note = i, this.nav();
		},
		drawChips() {
			let e = 96;
			this.chips = this.chips.map((t, n) => {
				let r = 44 + Math.min(320, Math.round(t.label.length * 13)), i = this.zone === "chips" && n === this.ci, a = t.k === this.league, o = {
					k: t.k,
					key: [
						t.k,
						i,
						a
					].join("|"),
					label: t.label,
					x: e,
					w: r,
					focused: i,
					on: a
				};
				return e += r + 12, o;
			});
			let t = this.chips[this.ci];
			this.chipsX = t ? Math.min(0, 700 - t.x) : 0;
		},
		nav() {
			let e = window.LumioFast;
			e && e.page === "soccer" && !e.menu && e.nav(this.zone !== "rows" || this.r === 0);
		},
		toMenu() {
			this.zone = "menu", this.drawChips(), window.LumioFast.toMenu("soccer");
		},
		fromMenu() {
			this.zone = this.top(), this.drawChips(), this.nav();
		},
		item() {
			let e = this.rows[this.r];
			return e && e.items[this.cols[this.r] || 0];
		},
		redraw() {
			this.build();
		},
		open(e) {
			if (!e) return;
			let t = () => this.redraw();
			if (e.kind === "add") return Y.followSheet(t);
			if (e.kind === "team") return Y.teamSheet(e.tm, this.list, t);
			if (e.m.live || e.m.upcoming) return Y.watchMatch(e.m);
			Y.matchSheet(e.m, t);
		},
		hold() {
			let e = this.zone === "rows" && this.item();
			if (!e) return;
			let t = () => this.redraw();
			e.kind === "match" ? Y.matchSheet(e.m, t) : e.kind === "team" ? Y.teamSheet(e.tm, this.list, t) : Y.followSheet(t);
		},
		choose() {
			let e = this.chips[this.ci];
			e && (this.league = e.k, this.r = 0, this.cols = [], this.drawChips(), this.build());
		},
		moveCol(e) {
			let t = this.rows[this.r];
			if (!t) return;
			let n = Math.max(0, Math.min(t.items.length - 1, (this.cols[this.r] || 0) + e)), r = this.cols.slice();
			r[this.r] = n, this.cols = r;
		}
	},
	input: {
		up() {
			this.zone === "rows" && this.r > 0 ? (this.r--, this.nav()) : this.zone === "rows" && this.chips.length ? (this.zone = "chips", this.drawChips(), this.nav()) : this.zone !== "menu" && this.toMenu();
		},
		down() {
			this.zone === "chips" ? this.rows.length && (this.zone = "rows", this.r = 0, this.drawChips(), this.nav()) : this.zone === "rows" && this.r < this.rows.length - 1 && (this.r++, this.nav());
		},
		left() {
			this.zone === "chips" ? this.ci > 0 && (this.ci--, this.drawChips()) : this.zone === "rows" && this.moveCol(-1);
		},
		right() {
			this.zone === "chips" ? this.ci < this.chips.length - 1 && (this.ci++, this.drawChips()) : this.zone === "rows" && this.moveCol(1);
		},
		enter() {
			if (this.zone === "chips") return this.choose();
			this.zone === "rows" && this.open(this.item());
		},
		play() {
			let e = this.zone === "rows" && this.item();
			e && e.kind === "match" && (e.m.live || e.m.upcoming) && Y.watchMatch(e.m);
		},
		back() {
			this.zone === "rows" && (this.r > 0 || this.chips.length) ? (this.chips.length ? (this.zone = "chips", this.drawChips()) : this.r = 0, this.nav()) : this.toMenu();
		}
	}
}), wp = Iu.Component("SetRow", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = {}, p = [], m = [];
			c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].w = t.it.w, c[0].h = t.it.h, c[0].scale = t.it.grow || 1, c[0].alpha = +!t.it.hide, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].show = !!(t.it.focused && t.it.kind !== "chips" && t.it.kind !== "ticket"), c[1].x = 6, c[1].y = 2, c[1].w = t.it.w - 12, c[1].h = t.it.h - 4, c[1].rounded = 16, c[1].color = t.it.tint + "26", c[1].border = {
				w: 3,
				color: t.it.tint
			}, s[1].populate(c[1]), e = s[0], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].show = !(!t.it.focused || t.it.kind === "chips" || t.it.kind === "ticket" || t.it.plain), c[2].x = 9, c[2].y = 5, c[2].w = t.it.w - 18, c[2].h = t.it.h - 10, c[2].rounded = 13, c[2].color = "0x00000000", c[2].border = {
				w: 5,
				color: t.it.tint + "44"
			}, s[2].populate(c[2]), e = s[0], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].show = !!(t.it.focused && t.it.kind === "chips"), c[3].x = 6, c[3].y = 2, c[3].w = t.it.w - 12, c[3].h = t.it.h - 4, c[3].rounded = 16, c[3].color = "0xffffff10", s[3].populate(c[3]), e = s[0], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].show = t.it.kind === "title", c[4].content = t.it.text, c[4].x = t.it.back ? 64 : 0, c[4].y = 14, c[4].size = 50, c[4].font = "lumio", c[4].color = "0xffffffff", c[4].__textnode = !0, s[4].populate(c[4]), e = s[0], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].show = !!(t.it.kind === "title" && t.it.back), c[5].x = 0, c[5].y = 24, c[5].w = 44, c[5].h = 44, c[5].src = t.it.back, s[5].populate(c[5]), e = s[0], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].show = !!(t.it.kind === "label" && t.it.tint), c[6].x = 16, c[6].y = 34, c[6].w = 10, c[6].h = 10, c[6].rounded = 5, c[6].color = t.it.tint || "0x9a9aaaff", s[6].populate(c[6]), e = s[0], c[7] = {}, s[7] = this.element({ parent: e || "root" }, t), c[7].show = t.it.kind === "label", c[7].content = t.it.text, c[7].x = t.it.tint ? 36 : 14, c[7].y = 26, c[7].size = 23, c[7].font = "lumio", c[7].color = "0xa9a9b8ff", c[7].__textnode = !0, s[7].populate(c[7]), e = s[0], c[8] = {}, s[8] = this.element({ parent: e || "root" }, t), c[8].show = t.it.kind === "ticket", c[8].x = 10, c[8].y = 0, c[8].w = t.it.w - 20, c[8].h = 214, c[8].src = t.it.src, s[8].populate(c[8]), e = s[0], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].show = !!(t.it.kind === "ticket" && t.it.focused), c[9].x = 10, c[9].y = 0, c[9].w = t.it.w - 20, c[9].h = 214, c[9].rounded = 16, c[9].color = "0x00000000", c[9].border = {
				w: 4,
				color: t.it.tint
			}, s[9].populate(c[9]), e = s[0], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].show = !!t.it.icon, c[10].x = 28, c[10].y = (t.it.h - 40) / 2, c[10].w = 40, c[10].h = 40, c[10].src = t.it.icon, s[10].populate(c[10]), e = s[0], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].show = t.it.kind === "link", c[11].x = t.it.w - 60, c[11].y = (t.it.h - 36) / 2, c[11].w = 36, c[11].h = 36, c[11].src = t.it.chev, s[11].populate(c[11]), e = s[0], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].show = !!(t.it.kind === "link" && t.it.right), c[12].x = t.it.right ? t.it.w - 72 - t.it.right.w : 0, c[12].y = t.it.right ? (t.it.h - t.it.right.h) / 2 : 0, c[12].w = t.it.right ? t.it.right.w : 0, c[12].h = t.it.right ? t.it.right.h : 0, c[12].src = t.it.right ? t.it.right.src : "", s[12].populate(c[12]), e = s[0], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].show = !!(t.it.kind === "link" && t.it.warn && t.it.right), c[13].x = t.it.right ? t.it.w - 90 - t.it.right.w : 0, c[13].y = (t.it.h - 10) / 2, c[13].w = 10, c[13].h = 10, c[13].rounded = 5, c[13].color = "0xfbbf24ff", s[13].populate(c[13]), e = s[0], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].show = t.it.kind !== "title" && t.it.kind !== "label" && t.it.kind !== "ticket", c[14].content = t.it.title, c[14].x = t.it.icon ? 90 : 34, c[14].y = t.it.sub || t.it.kind === "chips" ? 16 : (t.it.h - 34) / 2, c[14].size = 29, c[14].maxwidth = t.it.w - 360, c[14].maxlines = 1, c[14].font = "lumio", c[14].color = t.it.danger ? "0xff6b7aff" : "0xffffffff", c[14].__textnode = !0, s[14].populate(c[14]), e = s[0], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].show = !!(t.it.sub && t.it.kind !== "title" && t.it.kind !== "label" && t.it.kind !== "ticket"), c[15].content = t.it.sub, c[15].x = t.it.icon ? 90 : 34, c[15].y = 54, c[15].size = 21, c[15].maxwidth = t.it.w - 360, c[15].maxlines = 1, c[15].font = "lumio", c[15].color = "0x9a9aaaff", c[15].__textnode = !0, s[15].populate(c[15]), e = s[0], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].show = t.it.kind === "switch", c[16].x = t.it.w - 112, c[16].y = (t.it.h - 40) / 2, c[16].w = 76, c[16].h = 40, c[16].rounded = 20, c[16].color = t.it.on ? t.accent : "0xffffff33", s[16].populate(c[16]), e = s[16], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].x = t.it.on ? 40 : 4, c[17].y = 4, c[17].w = 32, c[17].h = 32, c[17].rounded = 16, c[17].color = "0xffffffff", s[17].populate(c[17]), e = s[0], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].show = t.it.kind === "step", c[18].x = t.it.w - 268, c[18].y = (t.it.h - 52) / 2, c[18].w = 236, c[18].h = 52, c[18].rounded = 26, c[18].color = t.it.focused ? "0xffffffff" : "0xffffff1f", s[18].populate(c[18]), e = s[18], c[19] = {}, s[19] = this.element({ parent: e || "root" }, t), c[19].content = "‹", c[19].x = 20, c[19].y = 4, c[19].size = 34, c[19].font = "lumio", c[19].color = t.it.focused ? "0x000000ff" : "0xffffffff", c[19].__textnode = !0, s[19].populate(c[19]), e = s[18], c[20] = {}, s[20] = this.element({ parent: e || "root" }, t), c[20].content = t.it.value, c[20].y = 11, c[20].size = 26, c[20].maxwidth = 236, c[20].align = "center", c[20].font = "lumio", c[20].color = t.it.focused ? "0x000000ff" : "0xffffffff", c[20].__textnode = !0, s[20].populate(c[20]), e = s[18], c[21] = {}, s[21] = this.element({ parent: e || "root" }, t), c[21].content = "›", c[21].x = 200, c[21].y = 4, c[21].size = 34, c[21].font = "lumio", c[21].color = t.it.focused ? "0x000000ff" : "0xffffffff", c[21].__textnode = !0, s[21].populate(c[21]), e = s[0], c[22] = {}, s[22] = this.element({ parent: e || "root" }, t), c[22].show = t.it.kind === "chips", c[22].x = 34, c[22].y = t.it.sub ? 92 : 64, c[22].w = t.it.w - 48, c[22].h = 56, c[22].clipping = !0, s[22].populate(c[22]), e = s[22], c[23] = {}, s[23] = this.element({ parent: e || "root" }, t), c[23].x = { transition: {
				value: t.it.chipsX || 0,
				duration: 200
			} }, s[23].populate(c[23]), e = s[23], d[24] = [], f[24] = [];
			let h, g;
			l[24] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (h = d.from || 0, g = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < g && u >= h && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[24][e] && r[24][e].destroy(), r[24][e] = null, delete r[24][e], r[25][e] && r[25][e].$componentId !== void 0 && r[25][e] && r[25][e].destroy(), r[25][e] = null, delete r[25][e], r[26][e] && r[26][e].$componentId !== void 0 && r[26][e] && r[26][e].destroy(), r[26][e] = null, delete r[26][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[24]);
				let _ = new Set(f[24]);
				if (_.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) _.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[24].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < h || n >= g) continue;
					let a = Object.create(t);
					e = r[23], a.c = s[n], a.i = n, a.key = "" + a.c.key, o.push(a.key), e = r[23], r[24] === void 0 && (r[24] = {}), c[24] = {}, r[24][a.key] === void 0 && (r[24][a.key] = this.element({ parent: e || "root" }, t)), c[24].x = a.c.x, c[24].w = a.c.w, c[24].h = 52, c[24].rounded = 26, c[24].color = a.c.focused ? "0xffffffff" : a.c.on ? a.accent : "0xffffff1f", r[24][a.key].nodeId === void 0 && r[24][a.key].populate(c[24]), e = r[24][a.key], r[25] === void 0 && (r[25] = {}), c[25] = {}, r[25][a.key] === void 0 && (r[25][a.key] = this.element({ parent: e || "root" }, t)), c[25].show = !!a.c.label, c[25].content = a.c.label, c[25].y = 12, c[25].size = 24, c[25].maxwidth = a.c.w, c[25].align = "center", c[25].font = "lumio", c[25].color = a.c.focused ? "0x000000ff" : "0xffffffff", c[25].__textnode = !0, r[25][a.key].nodeId === void 0 && r[25][a.key].populate(c[25]), e = r[24][a.key], r[26] === void 0 && (r[26] = {}), c[26] = {}, r[26][a.key] === void 0 && (r[26][a.key] = this.element({ parent: e || "root" }, t)), c[26].show = !!a.c.pic, c[26].x = (a.c.w - a.c.pw) / 2, c[26].y = (52 - a.c.ph) / 2, c[26].w = a.c.pw, c[26].h = a.c.ph, c[26].src = a.c.focused ? a.c.picOn : a.c.pic, r[26][a.key].nodeId === void 0 && r[26][a.key].populate(c[26]);
					let l = () => {
						r[24][a.key].set("x", a.c.x);
					};
					i(l, null), f[24].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[24][a.key].set("w", a.c.w);
					};
					i(u, null), f[24].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[25][a.key].set("show", !!a.c.label);
					};
					i(d, null), f[24].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[25][a.key].set("content", a.c.label);
					};
					i(p, null), f[24].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[25][a.key].set("maxwidth", a.c.w);
					};
					i(m, null), f[24].push(m), t[Symbol.for("effects")].push(m);
					let _ = () => {
						r[25][a.key].set("color", a.c.focused ? "0x000000ff" : "0xffffffff");
					};
					i(_, null), f[24].push(_), t[Symbol.for("effects")].push(_);
					let v = () => {
						r[26][a.key].set("show", !!a.c.pic);
					};
					i(v, null), f[24].push(v), t[Symbol.for("effects")].push(v);
					let y = () => {
						r[26][a.key].set("x", (a.c.w - a.c.pw) / 2);
					};
					i(y, null), f[24].push(y), t[Symbol.for("effects")].push(y);
					let b = () => {
						r[26][a.key].set("y", (52 - a.c.ph) / 2);
					};
					i(b, null), f[24].push(b), t[Symbol.for("effects")].push(b);
					let x = () => {
						r[26][a.key].set("w", a.c.pw);
					};
					i(x, null), f[24].push(x), t[Symbol.for("effects")].push(x);
					let S = () => {
						r[26][a.key].set("h", a.c.ph);
					};
					i(S, null), f[24].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						r[26][a.key].set("src", a.c.focused ? a.c.picOn : a.c.pic);
					};
					i(C, null), f[24].push(C), t[Symbol.for("effects")].push(C);
				}
				return f;
			};
			let _ = () => {
				l[24](t.it.chips, s, d[24]);
			};
			t[Symbol.for("effects")].push(_), i(_, ["chips"]);
			let v = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.it.chips.length; e++) {
					if (e < h || e >= g) continue;
					let n = {};
					n.i = e, n.c = t.it.chips[e], n.key = n.c.key, s[24][n.key].set("color", n.c.focused ? "0xffffffff" : n.c.on ? t.accent : "0xffffff1f");
				}
			};
			return t[Symbol.for("effects")].push(v), i(v), {
				elms: s,
				cleanup: () => {
					e = null, d[24].length = 0, _ = null, l[24]([], s, d[24]), l[24] = null, v = null, t = null, m.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, p.length = 0;
				},
				skips: p
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("w", e.it.w);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("h", e.it.h);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("scale", e.it.grow || 1);
			},
			function(e, t, n, r, i, a, o) {
				t[0].set("alpha", +!e.it.hide);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.focused, e.it?.kind), t[1].set("show", !!(e.it.focused && e.it.kind !== "chips" && e.it.kind !== "ticket"));
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("w", e.it.w - 12);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("h", e.it.h - 4);
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("color", e.it.tint + "26");
			},
			function(e, t, n, r, i, a, o) {
				t[1].set("border", {
					w: 3,
					color: e.it.tint
				});
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.focused, e.it?.kind, e.it?.plain), t[2].set("show", !(!e.it.focused || e.it.kind === "chips" || e.it.kind === "ticket" || e.it.plain));
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("w", e.it.w - 18);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("h", e.it.h - 10);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("border", {
					w: 5,
					color: e.it.tint + "44"
				});
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.focused, e.it?.kind), t[3].set("show", !!(e.it.focused && e.it.kind === "chips"));
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("w", e.it.w - 12);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("h", e.it.h - 4);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("show", e.it.kind === "title");
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("content", e.it.text);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("x", e.it.back ? 64 : 0);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.kind, e.it?.back), t[5].set("show", !!(e.it.kind === "title" && e.it.back));
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("src", e.it.back);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.kind, e.it?.tint), t[6].set("show", !!(e.it.kind === "label" && e.it.tint));
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("color", e.it.tint || "0x9a9aaaff");
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("show", e.it.kind === "label");
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("content", e.it.text);
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("x", e.it.tint ? 36 : 14);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("show", e.it.kind === "ticket");
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("w", e.it.w - 20);
			},
			function(e, t, n, r, i, a, o) {
				t[8].set("src", e.it.src);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.kind, e.it?.focused), t[9].set("show", !!(e.it.kind === "ticket" && e.it.focused));
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("w", e.it.w - 20);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("border", {
					w: 4,
					color: e.it.tint
				});
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("show", !!e.it.icon);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("y", (e.it.h - 40) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("src", e.it.icon);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("show", e.it.kind === "link");
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("x", e.it.w - 60);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("y", (e.it.h - 36) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("src", e.it.chev);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.kind, e.it?.right), t[12].set("show", !!(e.it.kind === "link" && e.it.right));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.right, e.it?.w), t[12].set("x", e.it.right ? e.it.w - 72 - e.it.right.w : 0);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.right, e.it?.h), t[12].set("y", e.it.right ? (e.it.h - e.it.right.h) / 2 : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("w", e.it.right ? e.it.right.w : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("h", e.it.right ? e.it.right.h : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[12].set("src", e.it.right ? e.it.right.src : "");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.kind, e.it?.warn, e.it?.right), t[13].set("show", !!(e.it.kind === "link" && e.it.warn && e.it.right));
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.right, e.it?.w), t[13].set("x", e.it.right ? e.it.w - 90 - e.it.right.w : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("y", (e.it.h - 10) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("show", e.it.kind !== "title" && e.it.kind !== "label" && e.it.kind !== "ticket");
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("content", e.it.title);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("x", e.it.icon ? 90 : 34);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.sub, e.it?.kind, e.it?.h), t[14].set("y", e.it.sub || e.it.kind === "chips" ? 16 : (e.it.h - 34) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("maxwidth", e.it.w - 360);
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("color", e.it.danger ? "0xff6b7aff" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.sub, e.it?.kind), t[15].set("show", !!(e.it.sub && e.it.kind !== "title" && e.it.kind !== "label" && e.it.kind !== "ticket"));
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("content", e.it.sub);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("x", e.it.icon ? 90 : 34);
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("maxwidth", e.it.w - 360);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("show", e.it.kind === "switch");
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("x", e.it.w - 112);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("y", (e.it.h - 40) / 2);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.it?.on, e.accent), t[16].set("color", e.it.on ? e.accent : "0xffffff33");
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("x", e.it.on ? 40 : 4);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("show", e.it.kind === "step");
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("x", e.it.w - 268);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("y", (e.it.h - 52) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("color", e.it.focused ? "0xffffffff" : "0xffffff1f");
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("color", e.it.focused ? "0x000000ff" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("content", e.it.value);
			},
			function(e, t, n, r, i, a, o) {
				t[20].set("color", e.it.focused ? "0x000000ff" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				t[21].set("color", e.it.focused ? "0x000000ff" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("show", e.it.kind === "chips");
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("y", e.it.sub ? 92 : 64);
			},
			function(e, t, n, r, i, a, o) {
				t[22].set("w", e.it.w - 48);
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("x", { transition: {
					value: e.it.chipsX || 0,
					duration: 200
				} });
			}
		],
		context: {},
		usesHoverState: !1
	},
	props: ["it", "accent"]
}), Tp = [
	"language",
	"playback",
	"about"
], Ep = [
	"ticket",
	"link",
	"switch",
	"chips",
	"step"
], Dp = 150, Op = 1010, kp = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, Ap = 0, jp = Iu.Component("Settings", {
	components: { SetRow: wp },
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p = {}, m = [], h, g, _, v = !1, y = 0, b = [];
			l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[0].w = 1920, l[0].h = 1080, l[0].color = t.bg, s[0].populate(l[0]), v === !0 && --y, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[1].w = 1920, l[1].h = 600, l[1].color = {
				top: t.glowTop,
				bottom: t.glowBottom
			}, s[1].populate(l[1]), v === !0 && --y, e = s[0], l[2] = {}, s[2] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[2].show = t.page === "hub", l[2].w = 1920, l[2].h = 1080, s[2].populate(l[2]), v === !0 && --y, e = s[2], l[3] = {}, s[3] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[3].content = t.title, l[3].x = 96, l[3].y = 140, l[3].size = 60, l[3].font = "lumio", l[3].color = "0xffffffff", l[3].__textnode = !0, s[3].populate(l[3]), v === !0 && --y, e = s[2], l[4] = {}, s[4] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[4].show = t.glow, l[4].x = 84, l[4].y = 218, l[4].w = 984, l[4].h = 564, l[4].rounded = 38, l[4].color = t.accent + "22", s[4].populate(l[4]), v === !0 && --y, e = s[2], l[5] = {}, s[5] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[5].show = t.glow, l[5].x = 90, l[5].y = 224, l[5].w = 972, l[5].h = 552, l[5].rounded = 33, l[5].color = t.accent + "33", s[5].populate(l[5]), v === !0 && --y, e = s[2], l[6] = {}, s[6] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[6].x = 96, l[6].y = 230, l[6].w = 960, l[6].h = 540, l[6].rounded = 28, l[6].src = t.preview, s[6].populate(l[6]), v === !0 && --y, e = s[2], l[7] = {}, s[7] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[7].x = 96, l[7].y = 230, l[7].w = 960, l[7].h = 540, l[7].rounded = 28, l[7].color = "0x00000000", l[7].border = {
				w: t.glow ? 3 : 2,
				color: t.glow ? t.accent : t.accent + "99"
			}, s[7].populate(l[7]), v === !0 && --y, e = s[2], l[8] = {}, s[8] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[8].x = 102, l[8].y = 812, l[8].w = 10, l[8].h = 10, l[8].rounded = 5, l[8].color = "0x2dd4bfff", s[8].populate(l[8]), v === !0 && --y, e = s[2], l[9] = {}, s[9] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[9].content = t.switchesLabel, l[9].x = 122, l[9].y = 802, l[9].size = 23, l[9].font = "lumio", l[9].color = "0xa9a9b8ff", l[9].__textnode = !0, s[9].populate(l[9]), v === !0 && --y, e = s[2], f[10] = [], p[10] = [];
			let x, S;
			u[10] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (x = d.from || 0, S = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < S && u >= x && c.add("" + e.key);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[10][e] && r[10][e].destroy(), r[10][e] = null, delete r[10][e], r[11][e] && r[11][e].$componentId !== void 0 && r[11][e] && r[11][e].destroy(), r[11][e] = null, delete r[11][e], r[12][e] && r[12][e].$componentId !== void 0 && r[12][e] && r[12][e].destroy(), r[12][e] = null, delete r[12][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[10]);
				let h = new Set(p[10]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[10].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < x || n >= S) continue;
					let a = Object.create(t);
					e = r[2], a.tl = s[n], a.i = n, a.key = "" + a.tl.key, o.push(a.key), e = r[2], r[10] === void 0 && (r[10] = {}), l[10] = {}, r[10][a.key] === void 0 && (r[10][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[10].x = a.tl.x, l[10].y = 860, l[10].w = 225, l[10].h = 140, l[10].src = a.tl.src, l[10].scale = a.tl.focused ? 1.06 : 1, r[10][a.key].nodeId === void 0 && (r[10][a.key].populate(l[10]), v === !0 && --y), e = r[10][a.key], r[11] === void 0 && (r[11] = {}), l[11] = {}, r[11][a.key] === void 0 && (r[11][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[11].show = !!a.tl.focused, l[11].x = 0, l[11].y = 0, l[11].w = 225, l[11].h = 140, l[11].rounded = 24, l[11].color = "0x00000000", l[11].border = {
						w: 3,
						color: a.tl.tint
					}, r[11][a.key].nodeId === void 0 && (r[11][a.key].populate(l[11]), v === !0 && --y), e = r[10][a.key], r[12] === void 0 && (r[12] = {}), l[12] = {}, r[12][a.key] === void 0 && (r[12][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[12].show = !(!a.tl.focused || a.plain), l[12].x = 3, l[12].y = 3, l[12].w = 219, l[12].h = 134, l[12].rounded = 21, l[12].color = "0x00000000", l[12].border = {
						w: 6,
						color: a.tl.tint + "44"
					}, r[12][a.key].nodeId === void 0 && (r[12][a.key].populate(l[12]), v === !0 && --y);
					let c = () => {
						r[10][a.key].set("x", a.tl.x);
					};
					i(c, null), p[10].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[10][a.key].set("y", 860);
					};
					i(u, null), p[10].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[10][a.key].set("src", a.tl.src);
					};
					i(d, null), p[10].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[10][a.key].set("scale", a.tl.focused ? 1.06 : 1);
					};
					i(f, null), p[10].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[11][a.key].set("show", !!a.tl.focused);
					};
					i(m, null), p[10].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[11][a.key].set("border", {
							w: 3,
							color: a.tl.tint
						});
					};
					i(h, null), p[10].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[12][a.key].set("border", {
							w: 6,
							color: a.tl.tint + "44"
						});
					};
					i(g, null), p[10].push(g), t[Symbol.for("effects")].push(g);
				}
				return p;
			};
			let C = () => {
				u[10](t.tiles, s, f[10]);
			};
			t[Symbol.for("effects")].push(C), i(C, ["tiles"]);
			let w = () => {
				lumioRead(t.plain);
				for (let e = 0; e < t.tiles.length; e++) {
					if (e < x || e >= S) continue;
					let n = {};
					n.i = e, n.tl = t.tiles[e], n.key = n.tl.key, s[12][n.key].set("show", !(!n.tl.focused || t.plain));
				}
			};
			t[Symbol.for("effects")].push(w), i(w), e = s[2], f[13] = [], p[13] = [];
			let T, E;
			u[13] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (T = d.from || 0, E = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < E && u >= T && c.add("" + e.key);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[13][e] && r[13][e].destroy(), r[13][e] = null, delete r[13][e], r[14][e] && r[14][e].$componentId !== void 0 && r[14][e] && r[14][e].destroy(), r[14][e] = null, delete r[14][e], r[15][e] && r[15][e].$componentId !== void 0 && r[15][e] && r[15][e].destroy(), r[15][e] = null, delete r[15][e], r[16][e] && r[16][e].$componentId !== void 0 && r[16][e] && r[16][e].destroy(), r[16][e] = null, delete r[16][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[13]);
				let h = new Set(p[13]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[13].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < T || n >= E) continue;
					let a = Object.create(t);
					e = r[2], a.c = s[n], a.i = n, a.key = "" + a.c.key, o.push(a.key), e = r[2], r[13] === void 0 && (r[13] = {}), l[13] = {}, r[13][a.key] === void 0 && (r[13][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[13].x = a.c.x, l[13].y = 150, l[13].w = a.c.w, l[13].h = 52, l[13].rounded = 26, l[13].color = a.c.on ? "0xffffff1f" : "0xffffff0a", l[13].scale = a.c.focused ? 1.05 : 1, r[13][a.key].nodeId === void 0 && (r[13][a.key].populate(l[13]), v === !0 && --y), e = r[13][a.key], r[14] === void 0 && (r[14] = {}), l[14] = {}, r[14][a.key] === void 0 && (r[14][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[14].show = !!a.c.focused, l[14].x = 0, l[14].y = 0, l[14].w = a.c.w, l[14].h = 52, l[14].rounded = 26, l[14].color = a.c.tint + "26", l[14].border = {
						w: 3,
						color: a.c.tint
					}, r[14][a.key].nodeId === void 0 && (r[14][a.key].populate(l[14]), v === !0 && --y), e = r[13][a.key], r[15] === void 0 && (r[15] = {}), l[15] = {}, r[15][a.key] === void 0 && (r[15][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[15].x = 20, l[15].y = 21, l[15].w = 10, l[15].h = 10, l[15].rounded = 5, l[15].color = a.c.tint, r[15][a.key].nodeId === void 0 && (r[15][a.key].populate(l[15]), v === !0 && --y), e = r[13][a.key], r[16] === void 0 && (r[16] = {}), l[16] = {}, r[16][a.key] === void 0 && (r[16][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[16].x = 40, l[16].y = (52 - a.c.ph) / 2, l[16].w = a.c.pw, l[16].h = a.c.ph, l[16].src = a.c.src, r[16][a.key].nodeId === void 0 && (r[16][a.key].populate(l[16]), v === !0 && --y);
					let c = () => {
						r[13][a.key].set("x", a.c.x);
					};
					i(c, null), p[13].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[13][a.key].set("y", 150);
					};
					i(u, null), p[13].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[13][a.key].set("w", a.c.w);
					};
					i(d, null), p[13].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[13][a.key].set("color", a.c.on ? "0xffffff1f" : "0xffffff0a");
					};
					i(f, null), p[13].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[13][a.key].set("scale", a.c.focused ? 1.05 : 1);
					};
					i(m, null), p[13].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[14][a.key].set("show", !!a.c.focused);
					};
					i(h, null), p[13].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[14][a.key].set("w", a.c.w);
					};
					i(g, null), p[13].push(g), t[Symbol.for("effects")].push(g);
					let b = () => {
						r[14][a.key].set("color", a.c.tint + "26");
					};
					i(b, null), p[13].push(b), t[Symbol.for("effects")].push(b);
					let x = () => {
						r[14][a.key].set("border", {
							w: 3,
							color: a.c.tint
						});
					};
					i(x, null), p[13].push(x), t[Symbol.for("effects")].push(x);
					let S = () => {
						r[15][a.key].set("color", a.c.tint);
					};
					i(S, null), p[13].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						r[16][a.key].set("y", (52 - a.c.ph) / 2);
					};
					i(C, null), p[13].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						r[16][a.key].set("w", a.c.pw);
					};
					i(w, null), p[13].push(w), t[Symbol.for("effects")].push(w);
					let D = () => {
						r[16][a.key].set("h", a.c.ph);
					};
					i(D, null), p[13].push(D), t[Symbol.for("effects")].push(D);
					let O = () => {
						r[16][a.key].set("src", a.c.src);
					};
					i(O, null), p[13].push(O), t[Symbol.for("effects")].push(O);
				}
				return p;
			};
			let D = () => {
				u[13](t.chips, s, f[13]);
			};
			t[Symbol.for("effects")].push(D), i(D, ["chips"]), e = s[0], l[17] = {}, s[17] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[17].y = t.page === "hub" ? 230 : 0, l[17].w = 1920, l[17].h = t.page === "hub" ? 850 : 1080, l[17].clipping = t.clip, s[17].populate(l[17]), v === !0 && --y, e = s[17], l[18] = {}, s[18] = this.element({ parent: e || "root" }, v === !0 ? _ : t), l[18].w = 1920, l[18].h = 4e3, l[18].y = { transition: {
				value: t.scroll - (t.page === "hub" ? 230 : 0),
				duration: 200,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[18].populate(l[18]), v === !0 && --y, e = s[18], f[19] = [], p[19] = [];
			let O, k;
			u[19] = (n = [], r, o) => {
				let s = a(n), c = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (O = d.from || 0, k = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < k && u >= O && c.add("" + e.key);
				}
				let f = o.length;
				for (; f--;) if (c.has(o[f]) === !1) {
					let e = o[f];
					r[19][e] && r[19][e].destroy(), r[19][e] = null, delete r[19][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](p[19]);
				let h = new Set(p[19]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[19].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < O || n >= k) continue;
					let a = Object.create(t);
					e = r[18], a.c = s[n], a.i = n, a.key = "" + a.c.key, o.push(a.key), e = r[18], r[19] === void 0 && (r[19] = {}), l[19] = {}, r[19][a.key] === void 0 && (r[19][a.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[19].x = a.c.x, l[19].y = a.c.y, l[19].w = a.c.w, l[19].h = a.c.h, l[19].rounded = 24, l[19].color = "0xffffff0d", l[19].alpha = +!a.c.hide, r[19][a.key].nodeId === void 0 && (r[19][a.key].populate(l[19]), v === !0 && --y);
					let c = () => {
						r[19][a.key].set("x", a.c.x);
					};
					i(c, null), p[19].push(c), t[Symbol.for("effects")].push(c);
					let u = () => {
						r[19][a.key].set("y", a.c.y);
					};
					i(u, null), p[19].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[19][a.key].set("w", a.c.w);
					};
					i(d, null), p[19].push(d), t[Symbol.for("effects")].push(d);
					let f = () => {
						r[19][a.key].set("h", a.c.h);
					};
					i(f, null), p[19].push(f), t[Symbol.for("effects")].push(f);
					let m = () => {
						r[19][a.key].set("alpha", +!a.c.hide);
					};
					i(m, null), p[19].push(m), t[Symbol.for("effects")].push(m);
				}
				return p;
			};
			let A = () => {
				u[19](t.cards, s, f[19]);
			};
			t[Symbol.for("effects")].push(A), i(A, ["cards"]), e = s[18], f[20] = [], p[20] = [];
			let j, M;
			u[20] = (o = [], s, u) => {
				let f = a(o), x = /* @__PURE__ */ new Set(), S = f.length, C = {};
				for (j = C.from || 0, M = ("to" in C) ? C.to : f.length; S--;) {
					let e = f[S];
					S < M && S >= j && x.add("" + e.key);
				}
				let w = u.length;
				for (; w--;) if (x.has(u[w]) === !1) {
					let e = u[w];
					s[20][e] && s[20][e].destroy(), s[20][e] = null, delete s[20][e], s[21][e] && s[21][e].$componentId !== void 0 && s[21][e] && s[21][e].destroy(), s[21][e] = null, delete s[21][e];
				}
				u.length = 0;
				let T = f.length;
				t !== null && t[Symbol.for("removeEffects")](p[20]);
				let E = new Set(p[20]);
				if (E.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) E.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				p[20].length = 0;
				for (let o = 0; o < T; o++) {
					if (o < j || o >= M) continue;
					let x = Object.create(t);
					if (e = s[18], x.it = f[o], x.i = o, x.key = "" + x.it.key, u.push(x.key), b[20] = n.components && n.components.SetRow || r.SetRow, b[20].prepare !== void 0 && b[20].prepare(), s[20] === void 0 && (s[20] = {}), l[20] = {}, s[20][x.key] === void 0 && (s[20][x.key] = this.element({ parent: e || "root" }, v === !0 ? _ : t)), l[20].holder = !0, l[20].interactive = b[20].needsInteractive, l[20].it = x.it, l[20].accent = x.accent, l[20].x = x.it.x, l[20].y = x.it.y, l[20].w = x.it.w, l[20].h = x.it.h, m[20] = [], b[20] !== void 0 && b[20][Symbol.for("config")].props !== void 0) {
						let e = b[20][Symbol.for("config")].props;
						Array.isArray(e) === !1 && (e = Object.keys(b[20][Symbol.for("config")].props));
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							c.indexOf(n) === -1 && (delete l[20][n], m[20].push(n));
						}
					}
					if (s[20][x.key].nodeId === void 0 && (s[20][x.key].populate(l[20]), v === !0 && --y), s[21] === void 0 && (s[21] = {}), e = s[20][x.key], d[21] = {}, s[21][x.key] === void 0) {
						if (g = x.it, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].it = g, g = x.accent, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].accent = g, g = x.it.x, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].x = g, g = x.it.y, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].y = g, g = x.it.w, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].w = g, g = x.it.h, Array.isArray(g) === !0 && (g = a(g).slice(0)), d[21].h = g, h = d[21].is || "SetRow", r[21], typeof h == "string") {
							if (r[21] = n.components && n.components[h] || r[h], !r[21]) throw Error("Component \"SetRow\" not found");
						} else typeof h == "function" && h[Symbol.for("isComponent")] === !0 && (r[21] = h);
						s[21][x.key] = r[21].call(null, { props: d[21] }, s[20][x.key], t), s[21][x.key][Symbol.for("slots")][0] ? (e = s[21][x.key][Symbol.for("slots")][0], _ = s[21][x.key], v = !0) : e = s[21][x.key][Symbol.for("children")][0];
					}
					let S = () => {
						(m === void 0 || m[20] === void 0 || m[20].indexOf("it") === -1) && s[20][x.key].set("it", x.it);
					};
					i(S, null), p[20].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						(m === void 0 || m[20] === void 0 || m[20].indexOf("x") === -1) && s[20][x.key].set("x", x.it.x);
					};
					i(C, null), p[20].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						(m === void 0 || m[20] === void 0 || m[20].indexOf("y") === -1) && s[20][x.key].set("y", x.it.y);
					};
					i(w, null), p[20].push(w), t[Symbol.for("effects")].push(w);
					let T = () => {
						(m === void 0 || m[20] === void 0 || m[20].indexOf("w") === -1) && s[20][x.key].set("w", x.it.w);
					};
					i(T, null), p[20].push(T), t[Symbol.for("effects")].push(T);
					let E = () => {
						(m === void 0 || m[20] === void 0 || m[20].indexOf("h") === -1) && s[20][x.key].set("h", x.it.h);
					};
					i(E, null), p[20].push(E), t[Symbol.for("effects")].push(E), s[21][x.key][Symbol.for("props")].it = x.it, s[21][x.key][Symbol.for("props")].x = x.it.x, s[21][x.key][Symbol.for("props")].y = x.it.y, s[21][x.key][Symbol.for("props")].w = x.it.w, s[21][x.key][Symbol.for("props")].h = x.it.h;
				}
				return p;
			};
			let N = () => {
				u[20](t.rows, s, f[20]);
			};
			t[Symbol.for("effects")].push(N), i(N, ["rows"]);
			let P = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < j || e >= M) continue;
					let n = {};
					n.i = e, n.it = t.rows[e], n.key = n.it.key, (m === void 0 || m[20] === void 0 || m[20].indexOf("accent") === -1) && s[20][n.key].set("accent", t.accent);
				}
			};
			t[Symbol.for("effects")].push(P), i(P);
			let F = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.rows.length; e++) {
					if (e < j || e >= M) continue;
					let n = {};
					n.i = e, n.it = t.rows[e], n.key = n.it.key, s[21][n.key][Symbol.for("props")].accent = t.accent;
				}
			};
			return t[Symbol.for("effects")].push(F), i(F), {
				elms: s,
				cleanup: () => {
					g = null, _ = null, e = null, f[10].length = 0, C = null, u[10]([], s, f[10]), u[10] = null, w = null, f[13].length = 0, D = null, u[13]([], s, f[13]), u[13] = null, f[19].length = 0, A = null, u[19]([], s, f[19]), u[19] = null, f[20].length = 0, b[20] = null, d[21] = null, r[21] = null, N = null, u[20]([], s, f[20]), u[20] = null, P = null, F = null, t = null, b.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, m.length = 0;
				},
				skips: m
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.glowTop, e.glowBottom), t[1].set("color", {
					top: e.glowTop,
					bottom: e.glowBottom
				});
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("show", e.page === "hub");
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("show", e.glow);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("color", e.accent + "22");
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("show", e.glow);
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("color", e.accent + "33");
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("src", e.preview);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.glow, e.accent), t[7].set("border", {
					w: e.glow ? 3 : 2,
					color: e.glow ? e.accent : e.accent + "99"
				});
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("content", e.switchesLabel);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("y", e.page === "hub" ? 230 : 0);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("h", e.page === "hub" ? 850 : 1080);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("clipping", e.clip);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.scroll, e.page), t[18].set("y", { transition: {
					value: e.scroll - (e.page === "hub" ? 230 : 0),
					duration: 200,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t } = Vu();
		return {
			bg: e,
			accent: t,
			glowTop: kp(t, "22"),
			glowBottom: kp(e, "00"),
			page: "hub",
			items: [],
			rows: [],
			cards: [],
			cardData: [],
			fi: -1,
			ci: 0,
			scroll: 0,
			hubAt: -1,
			menu: !1,
			clip: (() => {
				try {
					return (0, eval)("S").lang !== "ar";
				} catch {
					return !0;
				}
			})(),
			title: "",
			switchesLabel: "",
			preview: "",
			glow: !1,
			plain: !1,
			tileData: [],
			tiles: [],
			chipData: [],
			chips: [],
			zone: "list",
			ti: 0,
			gi: 0
		};
	},
	methods: {
		arrive(e) {
			this.menu = !!e, this.$focus(), this.show(this.page === "hub" ? "hub" : this.page, !0);
		},
		async show(e, t) {
			let n = ++Ap, r = e === "hub" ? await of() : await hf(e);
			if (n !== Ap) return;
			let i = t && this.items[this.fi] ? this.items[this.fi].k : null;
			this.page = e, this.items = r.items, this.cardData = r.cards.map((t) => ({
				key: e + t.k + t.y + t.h,
				x: t.x,
				y: t.y,
				w: t.w,
				h: t.h
			}));
			let a = Y.S || {};
			this.plain = !!a.amoled, e === "hub" ? (this.title = Y.T ? Y.T("Settings") : "Settings", this.switchesLabel = Y.T ? Y.T("Quick switches") : "Quick switches", this.preview = r.preview, this.glow = r.glow, this.tileData = r.tiles, this.chipData = r.chips, Y.srcHealth && !t && Y.srcHealth().then(() => {
				this.page === "hub" && n === Ap && this.show("hub", !0);
			})) : this.zone = "list";
			let o = this.focusable(), s = i ? this.items.findIndex((e) => e.k === i) : -1;
			s < 0 && e === "hub" && this.hubAt >= 0 && (s = this.hubAt), (s < 0 || !o.includes(s)) && (s = o[0] ?? -1), this.fi = s, this.ci = this.startCi(this.items[s]), this.draw();
		},
		focusable() {
			return this.items.map((e, t) => Ep.includes(e.kind) ? t : -1).filter((e) => e >= 0);
		},
		startCi(e) {
			return !e || e.kind !== "chips" ? 0 : Math.max(0, e.opts.findIndex((t) => t.v === e.val));
		},
		groupOnScreen() {
			let e = 0;
			for (let t of this.items) t.kind === "label" && t.grp !== void 0 && t.y + this.scroll <= nf.listTop + 120 && (e = t.grp);
			return e;
		},
		draw() {
			let e = !this.menu && (this.page !== "hub" || this.zone === "list"), t = this.items[this.fi], n = this.focusable()[0], r = this.page === "hub" ? nf.listTop + 10 : Dp, i = this.page === "hub" ? 1060 : Op;
			(e || this.page !== "hub") && (!t || this.fi === n ? this.scroll = 0 : t.y + t.h + this.scroll > i ? this.scroll = i - t.y - t.h : t.y + this.scroll < r && (this.scroll = r - t.y));
			let a = (e) => this.page === "hub" && !this.clip && e + this.scroll < nf.listTop - 2;
			if (this.cards = this.cardData.map((e) => {
				if (!a(e.y)) return e;
				let t = nf.listTop - this.scroll, n = e.h - (t - e.y);
				return Object.assign({}, e, {
					y: t,
					h: Math.max(0, n),
					hide: n <= 24,
					key: e.key + "h" + Math.round(n)
				});
			}), this.rows = this.items.map((t, n) => {
				let r = e && n === this.fi, i = Object.assign({}, t, {
					focused: r,
					ci: r ? this.ci : 0,
					chips: [],
					chipsX: 0,
					tint: t.tint || "#ffffff",
					plain: this.plain,
					grow: r && t.kind !== "chips" ? 1 + 12 / t.w : 1,
					hide: a(t.y)
				});
				if (t.kind === "chips") {
					let e = 0;
					i.chips = t.opts.map((n, i) => {
						let a = n.pic ? n.pic.w : 0, o = n.pic ? n.pic.h : 0, s = n.pic ? a + 56 : Math.max(120, 44 + Math.round(n.label.length * 13)), c = {
							key: [
								n.v,
								r && i === this.ci,
								n.v === t.val
							].join("|"),
							label: n.label,
							x: e,
							w: s,
							focused: r && i === this.ci,
							on: n.v === t.val,
							pic: n.pic ? n.pic.src : "",
							picOn: n.picOn ? n.picOn.src : "",
							pw: a,
							ph: o
						};
						return e += s + 14, c;
					});
					let n = i.chips[r ? this.ci : this.startCi(t)];
					i.chipsX = n && n.x + n.w > t.w - 68 ? t.w - 68 - n.x - n.w : 0;
				}
				return i.key = [
					this.page,
					t.k,
					r ? "f" + this.ci : "",
					t.on,
					t.val,
					t.value,
					t.src,
					t.right && t.right.src,
					this.plain,
					i.hide
				].join("|"), i;
			}), this.page === "hub") {
				let e = this.groupOnScreen();
				this.tiles = this.tileData.map((e, t) => Object.assign({}, e, {
					focused: !this.menu && this.zone === "tiles" && t === this.ti,
					key: e.key + (this.zone === "tiles" && t === this.ti) + this.plain
				})), this.chips = this.chipData.map((t, n) => {
					let r = !this.menu && this.zone === "chips" && n === this.gi;
					return Object.assign({}, t, {
						focused: r,
						on: n === e,
						src: (r || n === e ? t.pic : t.picDim).src,
						pw: t.pic.w,
						ph: t.pic.h,
						key: t.g + "|" + r + "|" + (n === e)
					});
				});
			}
			this.nav();
		},
		nav() {
			let e = window.LumioFast;
			e && e.page === "settings" && !e.menu && e.nav(this.page === "hub" || this.scroll === 0);
		},
		toMenu() {
			this.menu = !0, this.draw(), window.LumioFast.toMenu("settings");
		},
		fromMenu() {
			this.menu = !1, this.draw();
		},
		go(e) {
			this.page === "hub" && (this.hubAt = this.fi), window.LumioFast.hide(), location.hash = e;
		},
		open(e) {
			if (e) {
				if (e.kind === "ticket") return this.go("#/settings/account");
				if (e.kind === "link") {
					if (Tp.includes(e.k)) return this.hubAt = this.fi, this.show(e.k);
					if (e.k === "appearance") return this.go("#/appearance");
					if (e.k === "playlists") {
						this.hubAt = this.fi, Y.addPlaylistSheet && Y.addPlaylistSheet();
						return;
					}
					return e.k === "profiles" ? (this.hubAt = this.fi, window.LumioFast.hide(), Y.profilesView()) : e.k === "signout" ? (this.hubAt = this.fi, this.ask("Sign out?", "Your library and settings stay saved in your account.", "Sign out", () => Y.signOut())) : this.go("#/settings/" + e.k);
				}
				if (e.kind === "switch") return this.set(e.k, !e.on);
				if (e.kind === "chips") return this.set(e.k, e.opts[this.ci].v);
			}
		},
		async ask(e, t, n, r) {
			if (window.LumioFast.hide(), Y.askSure && await Y.askSure(e, t, n)) return r();
			window.LumioFast.showSettings(!1);
		},
		set(e, t) {
			_f(e, t), e !== "lang" && e !== "lumio.speedmeter" && this.show(this.page, !0);
		},
		step(e) {
			let t = Y.S || {}, n = Math.round(Math.max(.6, Math.min(2, (t.subScale || 1) + e * .1)) * 10) / 10;
			this.set("subScale", n);
		},
		moveRow(e) {
			let t = this.focusable(), n = t[t.indexOf(this.fi) + e];
			if (n === void 0) return e > 0 ? void 0 : this.page === "hub" ? (this.zone = "chips", this.gi = this.groupOnScreen(), this.draw()) : this.toMenu();
			this.fi = n, this.ci = this.startCi(this.items[n]), this.draw();
		},
		across(e) {
			if (this.page === "hub" && this.zone === "tiles") return e < 0 ? this.ti > 0 && this.ti-- : this.ti < this.tileData.length - 1 ? this.ti++ : this.zone = "list", this.draw();
			if (this.page === "hub" && this.zone === "chips") return e < 0 ? this.gi > 0 ? this.gi-- : this.zone = "tiles" : this.gi < this.chipData.length - 1 && this.gi++, this.draw();
			let t = this.items[this.fi];
			if (t) {
				if (t.kind === "step") return this.step(e);
				if (t.kind === "chips") {
					let n = t.opts.length - 1, r = Math.max(0, Math.min(n, this.ci + e));
					return r === this.ci ? void 0 : (this.ci = r, this.draw());
				}
				this.page === "hub" && e < 0 && (this.zone = "tiles", this.draw());
			}
		},
		jump(e) {
			let t = this.items.findIndex((t) => t.kind === "label" && t.grp === e), n = this.focusable().find((e) => e > t);
			n !== void 0 && (this.scroll = nf.listTop + 10 - this.items[t].y, this.fi = n, this.ci = 0, this.zone = "list", this.draw());
		}
	},
	input: {
		up() {
			if (this.page === "hub" && this.zone !== "list") return this.toMenu();
			this.moveRow(-1);
		},
		down() {
			if (this.page === "hub" && this.zone === "chips") return this.zone = "list", this.draw();
			(this.page !== "hub" || this.zone !== "tiles") && this.moveRow(1);
		},
		left() {
			this.across(-1);
		},
		right() {
			this.across(1);
		},
		enter() {
			if (this.page === "hub" && this.zone === "tiles") {
				let e = this.tileData[this.ti];
				return e && this.set(e.k, !e.on);
			}
			if (this.page === "hub" && this.zone === "chips") return this.jump(this.gi);
			this.open(this.items[this.fi]);
		},
		back() {
			if (this.page !== "hub") return this.show("hub");
			this.toMenu();
		}
	}
}), Mp = 860, Np = 852, Pp = 204, Fp = 252, Ip = 378, Lp = 280, Rp = 200, zp = 300, Bp = 224, Vp = (e, t) => (/^#[0-9a-f]{6}$/i.test(e) ? e : "#0b0b10") + t, Hp = 0, Up = Iu.Component("Title", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = {}, p = [], m = [];
			c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].w = 1920, c[0].h = 1080, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].y = { transition: {
				value: t.scroll,
				duration: 200,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[1].populate(c[1]), e = s[1], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].show = !t.playing, c[2].w = 1920, c[2].h = t.HEAD, c[2].color = t.bg, s[2].populate(c[2]), e = s[1], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].w = 1920, c[3].h = 1080, c[3].src = t.x.hero, c[3].alpha = { transition: {
				value: +!t.playing,
				duration: 600
			} }, s[3].populate(c[3]), e = s[1], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].y = t.HEAD, c[4].w = 1920, c[4].h = 4e3, c[4].color = t.bg, s[4].populate(c[4]), e = s[1], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].w = 1920, c[5].h = 430, c[5].color = {
				top: t.shadeTop,
				bottom: t.shadeMid
			}, s[5].populate(c[5]), e = s[1], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].y = 430, c[6].w = 1920, c[6].h = 430, c[6].color = {
				top: t.shadeMid,
				bottom: t.shadeEnd
			}, s[6].populate(c[6]), e = s[1], c[7] = {}, s[7] = this.element({ parent: e || "root" }, t), c[7].w = 1152, c[7].h = t.HEAD, c[7].color = {
				left: t.shadeEnd,
				right: t.shadeNone
			}, s[7].populate(c[7]), e = s[1], c[8] = {}, s[8] = this.element({ parent: e || "root" }, t), c[8].alpha = { transition: {
				value: t.loading ? t.pulse ? .55 : 1 : 0,
				duration: t.loading ? 700 : 150
			} }, s[8].populate(c[8]), e = s[8], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].x = 96, c[9].y = 300, c[9].w = 640, c[9].h = 110, c[9].rounded = 14, c[9].color = "0xffffff14", s[9].populate(c[9]), e = s[8], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].x = 96, c[10].y = 448, c[10].w = 420, c[10].h = 36, c[10].rounded = 8, c[10].color = "0xffffff10", s[10].populate(c[10]), e = s[8], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].x = 96, c[11].y = 500, c[11].w = 300, c[11].h = 22, c[11].rounded = 8, c[11].color = "0xffffff10", s[11].populate(c[11]), e = s[8], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].x = 96, c[12].y = 546, c[12].w = 780, c[12].h = 90, c[12].rounded = 10, c[12].color = "0xffffff0c", s[12].populate(c[12]), e = s[8], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].x = 96, c[13].y = 676, c[13].w = 240, c[13].h = 81, c[13].rounded = 40, c[13].color = "0xffffff1c", s[13].populate(c[13]), e = s[8], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].x = 354, c[14].y = 676, c[14].w = 180, c[14].h = 81, c[14].rounded = 40, c[14].color = "0xffffff14", s[14].populate(c[14]), e = s[8], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].x = 96, c[15].y = t.HEAD + 14, c[15].w = 1500, c[15].h = 24, c[15].rounded = 8, c[15].color = "0xffffff10", s[15].populate(c[15]), e = s[8], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].x = 96, c[16].y = t.HEAD + 52, c[16].w = 1200, c[16].h = 24, c[16].rounded = 8, c[16].color = "0xffffff10", s[16].populate(c[16]), e = s[1], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].show = !!t.x.logo, c[17].x = 96, c[17].y = 430 - t.logoH, c[17].w = t.logoW, c[17].h = t.logoH, c[17].src = t.x.logo, c[17]["@loaded"] = t.logoLoaded && t.logoLoaded.bind(t), s[17].populate(c[17]), e = s[1], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].show = !t.x.logo && !!t.nameP.src, c[18].x = 90, c[18].y = 430 - t.nameP.h, c[18].w = t.nameP.w, c[18].h = t.nameP.h, c[18].src = t.nameP.src, s[18].populate(c[18]), e = s[1], c[19] = {}, s[19] = this.element({ parent: e || "root" }, t), c[19].x = 96, c[19].y = 448, s[19].populate(c[19]), e = s[19], d[20] = [], f[20] = [];
			let h, g;
			l[20] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (h = d.from || 0, g = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < g && u >= h && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[20][e] && r[20][e].destroy(), r[20][e] = null, delete r[20][e], r[21][e] && r[21][e].$componentId !== void 0 && r[21][e] && r[21][e].destroy(), r[21][e] = null, delete r[21][e], r[22][e] && r[22][e].$componentId !== void 0 && r[22][e] && r[22][e].destroy(), r[22][e] = null, delete r[22][e], r[23][e] && r[23][e].$componentId !== void 0 && r[23][e] && r[23][e].destroy(), r[23][e] = null, delete r[23][e], r[24][e] && r[24][e].$componentId !== void 0 && r[24][e] && r[24][e].destroy(), r[24][e] = null, delete r[24][e], r[25][e] && r[25][e].$componentId !== void 0 && r[25][e] && r[25][e].destroy(), r[25][e] = null, delete r[25][e], r[26][e] && r[26][e].$componentId !== void 0 && r[26][e] && r[26][e].destroy(), r[26][e] = null, delete r[26][e], r[27][e] && r[27][e].$componentId !== void 0 && r[27][e] && r[27][e].destroy(), r[27][e] = null, delete r[27][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[20]);
				let _ = new Set(f[20]);
				if (_.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) _.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[20].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < h || n >= g) continue;
					let a = Object.create(t);
					e = r[19], a.b = s[n], a.i = n, a.key = "" + a.b.key, o.push(a.key), e = r[19], r[20] === void 0 && (r[20] = {}), c[20] = {}, r[20][a.key] === void 0 && (r[20][a.key] = this.element({ parent: e || "root" }, t)), c[20].x = a.b.x, c[20].w = a.b.w, c[20].h = 38, c[20].rounded = 19, c[20].color = a.b.age || a.b.plain ? "0x00000000" : "0x00000080", r[20][a.key].nodeId === void 0 && r[20][a.key].populate(c[20]), e = r[20][a.key], r[21] === void 0 && (r[21] = {}), c[21] = {}, r[21][a.key] === void 0 && (r[21][a.key] = this.element({ parent: e || "root" }, t)), c[21].show = !!a.b.age, c[21].w = a.b.w, c[21].h = 38, c[21].rounded = 7, c[21].color = "0x00000001", c[21].border = "{w: 2, color: '0xffffffb0'}", r[21][a.key].nodeId === void 0 && r[21][a.key].populate(c[21]), e = r[20][a.key], r[22] === void 0 && (r[22] = {}), c[22] = {}, r[22][a.key] === void 0 && (r[22][a.key] = this.element({ parent: e || "root" }, t)), c[22].show = !a.b.age && !a.b.plain, c[22].w = a.b.w, c[22].h = 38, c[22].rounded = 19, c[22].color = "0x00000001", c[22].border = "{w: 1, color: '0xffffff26'}", r[22][a.key].nodeId === void 0 && r[22][a.key].populate(c[22]), e = r[20][a.key], r[23] === void 0 && (r[23] = {}), c[23] = {}, r[23][a.key] === void 0 && (r[23][a.key] = this.element({ parent: e || "root" }, t)), c[23].show = !!a.b.star, c[23].x = 12, c[23].y = 9, c[23].w = 20, c[23].h = 20, c[23].src = a.icStar, r[23][a.key].nodeId === void 0 && r[23][a.key].populate(c[23]), e = r[20][a.key], r[24] === void 0 && (r[24] = {}), c[24] = {}, r[24][a.key] === void 0 && (r[24][a.key] = this.element({ parent: e || "root" }, t)), c[24].show = !!a.b.imdb, c[24].x = 10, c[24].y = 9, c[24].w = 40, c[24].h = 20, c[24].rounded = 4, c[24].color = "0xf5c518ff", r[24][a.key].nodeId === void 0 && r[24][a.key].populate(c[24]), e = r[20][a.key], r[25] === void 0 && (r[25] = {}), c[25] = {}, r[25][a.key] === void 0 && (r[25][a.key] = this.element({ parent: e || "root" }, t)), c[25].show = !!a.b.imdb, c[25].content = "IMDb", c[25].x = 14, c[25].y = 11, c[25].size = 13, c[25].font = "lumio", c[25].color = "0x000000ff", c[25].__textnode = !0, r[25][a.key].nodeId === void 0 && r[25][a.key].populate(c[25]), e = r[20][a.key], r[26] === void 0 && (r[26] = {}), c[26] = {}, r[26][a.key] === void 0 && (r[26][a.key] = this.element({ parent: e || "root" }, t)), c[26].show = !!a.b.rt, c[26].x = 12, c[26].y = 12, c[26].w = 14, c[26].h = 14, c[26].rounded = 7, c[26].color = a.b.fresh ? "0xfa320aff" : "0x3bb54aff", r[26][a.key].nodeId === void 0 && r[26][a.key].populate(c[26]), e = r[20][a.key], r[27] === void 0 && (r[27] = {}), c[27] = {}, r[27][a.key] === void 0 && (r[27][a.key] = this.element({ parent: e || "root" }, t)), c[27].content = a.b.text, c[27].x = a.b.tx, c[27].y = 7, c[27].size = 22, c[27].font = "lumio", c[27].color = a.b.plain ? "0xffffffd0" : "0xffffffff", c[27].__textnode = !0, r[27][a.key].nodeId === void 0 && r[27][a.key].populate(c[27]);
					let l = () => {
						r[20][a.key].set("x", a.b.x);
					};
					i(l, null), f[20].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[20][a.key].set("w", a.b.w);
					};
					i(u, null), f[20].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[20][a.key].set("color", a.b.age || a.b.plain ? "0x00000000" : "0x00000080");
					};
					i(d, null), f[20].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[21][a.key].set("show", !!a.b.age);
					};
					i(p, null), f[20].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[21][a.key].set("w", a.b.w);
					};
					i(m, null), f[20].push(m), t[Symbol.for("effects")].push(m);
					let _ = () => {
						r[22][a.key].set("show", !a.b.age && !a.b.plain);
					};
					i(_, null), f[20].push(_), t[Symbol.for("effects")].push(_);
					let v = () => {
						r[22][a.key].set("w", a.b.w);
					};
					i(v, null), f[20].push(v), t[Symbol.for("effects")].push(v);
					let y = () => {
						r[23][a.key].set("show", !!a.b.star);
					};
					i(y, null), f[20].push(y), t[Symbol.for("effects")].push(y);
					let b = () => {
						r[23][a.key].set("src", a.icStar);
					};
					i(b, null), f[20].push(b), t[Symbol.for("effects")].push(b);
					let x = () => {
						r[24][a.key].set("show", !!a.b.imdb);
					};
					i(x, null), f[20].push(x), t[Symbol.for("effects")].push(x);
					let S = () => {
						r[25][a.key].set("show", !!a.b.imdb);
					};
					i(S, null), f[20].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						r[26][a.key].set("show", !!a.b.rt);
					};
					i(C, null), f[20].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						r[26][a.key].set("color", a.b.fresh ? "0xfa320aff" : "0x3bb54aff");
					};
					i(w, null), f[20].push(w), t[Symbol.for("effects")].push(w);
					let T = () => {
						r[27][a.key].set("content", a.b.text);
					};
					i(T, null), f[20].push(T), t[Symbol.for("effects")].push(T);
					let E = () => {
						r[27][a.key].set("x", a.b.tx);
					};
					i(E, null), f[20].push(E), t[Symbol.for("effects")].push(E);
					let D = () => {
						r[27][a.key].set("color", a.b.plain ? "0xffffffd0" : "0xffffffff");
					};
					i(D, null), f[20].push(D), t[Symbol.for("effects")].push(D);
				}
				return f;
			};
			let _ = () => {
				l[20](t.badges, s, d[20]);
			};
			t[Symbol.for("effects")].push(_), i(_, ["badges"]), e = s[1], c[28] = {}, s[28] = this.element({ parent: e || "root" }, t), c[28].show = !!t.x.genres, c[28].content = t.x.genres, c[28].x = 96, c[28].y = 500, c[28].size = 22, c[28].maxwidth = 1100, c[28].maxlines = 1, c[28].font = "lumio", c[28].color = "0xffffff99", c[28].__textnode = !0, s[28].populate(c[28]), e = s[1], c[29] = {}, s[29] = this.element({ parent: e || "root" }, t), c[29].show = !!t.x.overview, c[29].content = t.x.overview, c[29].x = 96, c[29].y = 540, c[29].size = 25, c[29].maxwidth = 860, c[29].maxlines = 3, c[29].lineheight = 36, c[29].font = "lumio", c[29].color = "0xffffffcc", c[29].__textnode = !0, s[29].populate(c[29]), e = s[1], c[30] = {}, s[30] = this.element({ parent: e || "root" }, t), c[30].show = !t.loading && !!t.src, c[30].x = 96, c[30].y = 782, s[30].populate(c[30]), e = s[30], c[31] = {}, s[31] = this.element({ parent: e || "root" }, t), c[31].y = 7, c[31].w = 12, c[31].h = 12, c[31].rounded = 6, c[31].color = t.srcDot, s[31].populate(c[31]), e = s[30], c[32] = {}, s[32] = this.element({ parent: e || "root" }, t), c[32].content = t.src, c[32].x = 24, c[32].size = 21, c[32].font = "lumio", c[32].color = "0xffffffd9", c[32].__textnode = !0, s[32].populate(c[32]), e = s[30], c[33] = {}, s[33] = this.element({ parent: e || "root" }, t), c[33].show = t.srcBusy, c[33].y = 36, c[33].w = 360, c[33].h = 4, c[33].rounded = 2, c[33].color = "0xffffff1a", s[33].populate(c[33]), e = s[30], c[34] = {}, s[34] = this.element({ parent: e || "root" }, t), c[34].show = t.srcBusy, c[34].y = 36, c[34].w = { transition: {
				value: Math.max(4, Math.round(360 * t.srcPct)),
				duration: 300
			} }, c[34].h = 4, c[34].rounded = 2, c[34].color = t.tint, s[34].populate(c[34]), e = s[1], c[35] = {}, s[35] = this.element({ parent: e || "root" }, t), c[35].show = !t.loading, c[35].x = 96, c[35].y = 676, s[35].populate(c[35]), e = s[35], c[36] = {}, s[36] = this.element({ parent: e || "root" }, t), c[36].w = t.pill.w, c[36].h = t.pill.h, c[36].src = t.pill.src, c[36].scale = { transition: {
				value: t.zone === "btns" && t.bi === 0 ? 1.06 : 1,
				duration: 80
			} }, s[36].populate(c[36]), e = s[35], c[37] = {}, s[37] = this.element({ parent: e || "root" }, t), c[37].show = t.zone === "btns" && t.bi === 0, c[37].x = "-7", c[37].y = "-7", c[37].w = t.pill.w + 14, c[37].h = t.pill.h + 14, c[37].rounded = (t.pill.h + 14) / 2, c[37].color = "0x00000001", c[37].border = {
				w: 4,
				color: t.tint
			}, s[37].populate(c[37]), e = s[35], d[38] = [], f[38] = [];
			let v, y;
			l[38] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (v = d.from || 0, y = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < y && u >= v && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[38][e] && r[38][e].destroy(), r[38][e] = null, delete r[38][e], r[39][e] && r[39][e].$componentId !== void 0 && r[39][e] && r[39][e].destroy(), r[39][e] = null, delete r[39][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[38]);
				let h = new Set(f[38]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[38].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < v || n >= y) continue;
					let a = Object.create(t);
					e = r[35], a.g = s[n], a.i = n, a.key = "" + a.g.key, o.push(a.key), e = r[35], r[38] === void 0 && (r[38] = {}), c[38] = {}, r[38][a.key] === void 0 && (r[38][a.key] = this.element({ parent: e || "root" }, t)), c[38].x = a.g.x, c[38].w = a.g.w, c[38].h = a.g.h, c[38].src = a.g.src, c[38].scale = { transition: {
						value: a.zone === "btns" && a.bi === a.g.at ? 1.06 : 1,
						duration: 80
					} }, r[38][a.key].nodeId === void 0 && r[38][a.key].populate(c[38]), e = r[38][a.key], r[39] === void 0 && (r[39] = {}), c[39] = {}, r[39][a.key] === void 0 && (r[39][a.key] = this.element({ parent: e || "root" }, t)), c[39].show = a.zone === "btns" && a.bi === a.g.at, c[39].x = "-6", c[39].y = "-6", c[39].w = a.g.w + 12, c[39].h = a.g.h + 12, c[39].rounded = (a.g.h + 12) / 2, c[39].color = "0x00000001", c[39].border = "{w: 4, color: '0xffffffff'}", r[39][a.key].nodeId === void 0 && r[39][a.key].populate(c[39]);
					let l = () => {
						r[38][a.key].set("x", a.g.x);
					};
					i(l, null), f[38].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[38][a.key].set("w", a.g.w);
					};
					i(u, null), f[38].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[38][a.key].set("h", a.g.h);
					};
					i(d, null), f[38].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[38][a.key].set("src", a.g.src);
					};
					i(p, null), f[38].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[39][a.key].set("w", a.g.w + 12);
					};
					i(m, null), f[38].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[39][a.key].set("h", a.g.h + 12);
					};
					i(h, null), f[38].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[39][a.key].set("rounded", (a.g.h + 12) / 2);
					};
					i(g, null), f[38].push(g), t[Symbol.for("effects")].push(g);
				}
				return f;
			};
			let b = () => {
				l[38](t.glass, s, d[38]);
			};
			t[Symbol.for("effects")].push(b), i(b, ["glass"]);
			let x = () => {
				lumioRead(t.bi, t.zone);
				for (let e = 0; e < t.glass.length; e++) {
					if (e < v || e >= y) continue;
					let n = {};
					n.i = e, n.g = t.glass[e], n.key = n.g.key, s[38][n.key].set("scale", { transition: {
						value: t.zone === "btns" && t.bi === n.g.at ? 1.06 : 1,
						duration: 80
					} });
				}
			};
			t[Symbol.for("effects")].push(x), i(x);
			let S = () => {
				lumioRead(t.bi, t.zone);
				for (let e = 0; e < t.glass.length; e++) {
					if (e < v || e >= y) continue;
					let n = {};
					n.i = e, n.g = t.glass[e], n.key = n.g.key, s[39][n.key].set("show", t.zone === "btns" && t.bi === n.g.at);
				}
			};
			t[Symbol.for("effects")].push(S), i(S), e = s[1], c[40] = {}, s[40] = this.element({ parent: e || "root" }, t), c[40].show = t.seasons.length > 1, c[40].y = t.seasonsY, c[40].w = 1920, c[40].h = 70, c[40].clipping = !0, s[40].populate(c[40]), e = s[40], c[41] = {}, s[41] = this.element({ parent: e || "root" }, t), c[41].x = { transition: {
				value: t.seasonsX,
				duration: 160
			} }, s[41].populate(c[41]), e = s[41], d[42] = [], f[42] = [];
			let C, w;
			l[42] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (C = d.from || 0, w = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < w && u >= C && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[42][e] && r[42][e].destroy(), r[42][e] = null, delete r[42][e], r[43][e] && r[43][e].$componentId !== void 0 && r[43][e] && r[43][e].destroy(), r[43][e] = null, delete r[43][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[42]);
				let h = new Set(f[42]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[42].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < C || n >= w) continue;
					let a = Object.create(t);
					e = r[41], a.s = s[n], a.i = n, a.key = "" + a.s.key, o.push(a.key), e = r[41], r[42] === void 0 && (r[42] = {}), c[42] = {}, r[42][a.key] === void 0 && (r[42][a.key] = this.element({ parent: e || "root" }, t)), c[42].x = a.s.x, c[42].w = a.s.w, c[42].h = 56, c[42].rounded = 28, c[42].color = a.s.focused ? "0xffffffff" : a.s.on ? a.accent : "0xffffff1f", r[42][a.key].nodeId === void 0 && r[42][a.key].populate(c[42]), e = r[42][a.key], r[43] === void 0 && (r[43] = {}), c[43] = {}, r[43][a.key] === void 0 && (r[43][a.key] = this.element({ parent: e || "root" }, t)), c[43].content = a.s.name, c[43].y = 14, c[43].size = 24, c[43].maxwidth = a.s.w, c[43].align = "center", c[43].font = "lumio", c[43].color = a.s.focused ? "0x000000ff" : "0xffffffff", c[43].__textnode = !0, r[43][a.key].nodeId === void 0 && r[43][a.key].populate(c[43]);
					let l = () => {
						r[42][a.key].set("x", a.s.x);
					};
					i(l, null), f[42].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[42][a.key].set("w", a.s.w);
					};
					i(u, null), f[42].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[43][a.key].set("content", a.s.name);
					};
					i(d, null), f[42].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[43][a.key].set("maxwidth", a.s.w);
					};
					i(p, null), f[42].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[43][a.key].set("color", a.s.focused ? "0x000000ff" : "0xffffffff");
					};
					i(m, null), f[42].push(m), t[Symbol.for("effects")].push(m);
				}
				return f;
			};
			let T = () => {
				l[42](t.seasons, s, d[42]);
			};
			t[Symbol.for("effects")].push(T), i(T, ["seasons"]);
			let E = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.seasons.length; e++) {
					if (e < C || e >= w) continue;
					let n = {};
					n.i = e, n.s = t.seasons[e], n.key = n.s.key, s[42][n.key].set("color", n.s.focused ? "0xffffffff" : n.s.on ? t.accent : "0xffffff1f");
				}
			};
			t[Symbol.for("effects")].push(E), i(E), e = s[1], c[44] = {}, s[44] = this.element({ parent: e || "root" }, t), c[44].y = t.epsY, s[44].populate(c[44]), e = s[44], d[45] = [], f[45] = [];
			let D, O;
			l[45] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (D = d.from || 0, O = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < O && u >= D && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[45][e] && r[45][e].destroy(), r[45][e] = null, delete r[45][e], r[46][e] && r[46][e].$componentId !== void 0 && r[46][e] && r[46][e].destroy(), r[46][e] = null, delete r[46][e], r[47][e] && r[47][e].$componentId !== void 0 && r[47][e] && r[47][e].destroy(), r[47][e] = null, delete r[47][e], r[48][e] && r[48][e].$componentId !== void 0 && r[48][e] && r[48][e].destroy(), r[48][e] = null, delete r[48][e], r[49][e] && r[49][e].$componentId !== void 0 && r[49][e] && r[49][e].destroy(), r[49][e] = null, delete r[49][e], r[50][e] && r[50][e].$componentId !== void 0 && r[50][e] && r[50][e].destroy(), r[50][e] = null, delete r[50][e], r[51][e] && r[51][e].$componentId !== void 0 && r[51][e] && r[51][e].destroy(), r[51][e] = null, delete r[51][e], r[52][e] && r[52][e].$componentId !== void 0 && r[52][e] && r[52][e].destroy(), r[52][e] = null, delete r[52][e], r[53][e] && r[53][e].$componentId !== void 0 && r[53][e] && r[53][e].destroy(), r[53][e] = null, delete r[53][e], r[54][e] && r[54][e].$componentId !== void 0 && r[54][e] && r[54][e].destroy(), r[54][e] = null, delete r[54][e], r[55][e] && r[55][e].$componentId !== void 0 && r[55][e] && r[55][e].destroy(), r[55][e] = null, delete r[55][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[45]);
				let h = new Set(f[45]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[45].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < D || n >= O) continue;
					let a = Object.create(t);
					e = r[44], a.e = s[n], a.i = n, a.key = "" + a.e.key, o.push(a.key), e = r[44], r[45] === void 0 && (r[45] = {}), c[45] = {}, r[45][a.key] === void 0 && (r[45][a.key] = this.element({ parent: e || "root" }, t)), c[45].x = a.e.x, c[45].y = a.e.y, c[45].w = a.EP_W, c[45].h = a.EP_H - 20, c[45].rounded = 18, c[45].color = "0xffffff0d", r[45][a.key].nodeId === void 0 && r[45][a.key].populate(c[45]), e = r[45][a.key], r[46] === void 0 && (r[46] = {}), c[46] = {}, r[46][a.key] === void 0 && (r[46][a.key] = this.element({ parent: e || "root" }, t)), c[46].x = 12, c[46].y = 12, c[46].w = 284, c[46].h = 160, c[46].rounded = 12, c[46].color = "0x1c1c24ff", r[46][a.key].nodeId === void 0 && r[46][a.key].populate(c[46]), e = r[46][a.key], r[47] === void 0 && (r[47] = {}), c[47] = {}, r[47][a.key] === void 0 && (r[47][a.key] = this.element({ parent: e || "root" }, t)), c[47].show = !!a.e.still, c[47].w = 284, c[47].h = 160, c[47].rounded = 12, c[47].src = a.e.still, r[47][a.key].nodeId === void 0 && r[47][a.key].populate(c[47]), e = r[46][a.key], r[48] === void 0 && (r[48] = {}), c[48] = {}, r[48][a.key] === void 0 && (r[48][a.key] = this.element({ parent: e || "root" }, t)), c[48].show = !!a.e.hidden, c[48].x = 118, c[48].y = 56, c[48].w = 48, c[48].h = 48, c[48].src = a.icHidden, r[48][a.key].nodeId === void 0 && r[48][a.key].populate(c[48]), e = r[46][a.key], r[49] === void 0 && (r[49] = {}), c[49] = {}, r[49][a.key] === void 0 && (r[49][a.key] = this.element({ parent: e || "root" }, t)), c[49].show = a.e.p > 0, c[49].x = 10, c[49].y = 146, c[49].w = 264, c[49].h = 6, c[49].rounded = 3, c[49].color = "0xffffff55", r[49][a.key].nodeId === void 0 && r[49][a.key].populate(c[49]), e = r[46][a.key], r[50] === void 0 && (r[50] = {}), c[50] = {}, r[50][a.key] === void 0 && (r[50][a.key] = this.element({ parent: e || "root" }, t)), c[50].show = a.e.p > 0, c[50].x = 10, c[50].y = 146, c[50].w = Math.max(10, Math.round(264 * a.e.p)), c[50].h = 6, c[50].rounded = 3, c[50].color = a.accent, r[50][a.key].nodeId === void 0 && r[50][a.key].populate(c[50]), e = r[46][a.key], r[51] === void 0 && (r[51] = {}), c[51] = {}, r[51][a.key] === void 0 && (r[51][a.key] = this.element({ parent: e || "root" }, t)), c[51].show = !!a.e.seen, c[51].x = 244, c[51].y = 8, c[51].w = 32, c[51].h = 32, c[51].rounded = 16, c[51].color = "0x22c55eff", r[51][a.key].nodeId === void 0 && r[51][a.key].populate(c[51]), e = r[51][a.key], r[52] === void 0 && (r[52] = {}), c[52] = {}, r[52][a.key] === void 0 && (r[52][a.key] = this.element({ parent: e || "root" }, t)), c[52].x = 6, c[52].y = 6, c[52].w = 20, c[52].h = 20, c[52].src = a.icCheck, r[52][a.key].nodeId === void 0 && r[52][a.key].populate(c[52]), e = r[45][a.key], r[53] === void 0 && (r[53] = {}), c[53] = {}, r[53][a.key] === void 0 && (r[53][a.key] = this.element({ parent: e || "root" }, t)), c[53].content = a.e.title, c[53].x = 318, c[53].y = 26, c[53].size = 27, c[53].maxwidth = 510, c[53].maxlines = 2, c[53].font = "lumio", c[53].color = "0xffffffff", c[53].__textnode = !0, r[53][a.key].nodeId === void 0 && r[53][a.key].populate(c[53]), e = r[45][a.key], r[54] === void 0 && (r[54] = {}), c[54] = {}, r[54][a.key] === void 0 && (r[54][a.key] = this.element({ parent: e || "root" }, t)), c[54].content = a.e.sub, c[54].x = 318, c[54].y = 104, c[54].size = 21, c[54].maxwidth = 510, c[54].maxlines = 1, c[54].font = "lumio", c[54].color = "0x9a9aaaff", c[54].__textnode = !0, r[54][a.key].nodeId === void 0 && r[54][a.key].populate(c[54]), e = r[45][a.key], r[55] === void 0 && (r[55] = {}), c[55] = {}, r[55][a.key] === void 0 && (r[55][a.key] = this.element({ parent: e || "root" }, t)), c[55].show = !!a.e.left, c[55].content = a.e.left, c[55].x = 318, c[55].y = 136, c[55].size = 21, c[55].maxwidth = 510, c[55].maxlines = 1, c[55].font = "lumio", c[55].color = a.accent, c[55].__textnode = !0, r[55][a.key].nodeId === void 0 && r[55][a.key].populate(c[55]);
					let l = () => {
						r[45][a.key].set("x", a.e.x);
					};
					i(l, null), f[45].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[45][a.key].set("y", a.e.y);
					};
					i(u, null), f[45].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[47][a.key].set("show", !!a.e.still);
					};
					i(d, null), f[45].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[47][a.key].set("src", a.e.still);
					};
					i(p, null), f[45].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[48][a.key].set("show", !!a.e.hidden);
					};
					i(m, null), f[45].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[48][a.key].set("src", a.icHidden);
					};
					i(h, null), f[45].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[49][a.key].set("show", a.e.p > 0);
					};
					i(g, null), f[45].push(g), t[Symbol.for("effects")].push(g);
					let _ = () => {
						r[50][a.key].set("show", a.e.p > 0);
					};
					i(_, null), f[45].push(_), t[Symbol.for("effects")].push(_);
					let v = () => {
						r[50][a.key].set("w", Math.max(10, Math.round(264 * a.e.p)));
					};
					i(v, null), f[45].push(v), t[Symbol.for("effects")].push(v);
					let y = () => {
						r[51][a.key].set("show", !!a.e.seen);
					};
					i(y, null), f[45].push(y), t[Symbol.for("effects")].push(y);
					let b = () => {
						r[52][a.key].set("src", a.icCheck);
					};
					i(b, null), f[45].push(b), t[Symbol.for("effects")].push(b);
					let x = () => {
						r[53][a.key].set("content", a.e.title);
					};
					i(x, null), f[45].push(x), t[Symbol.for("effects")].push(x);
					let S = () => {
						r[54][a.key].set("content", a.e.sub);
					};
					i(S, null), f[45].push(S), t[Symbol.for("effects")].push(S);
					let C = () => {
						r[55][a.key].set("show", !!a.e.left);
					};
					i(C, null), f[45].push(C), t[Symbol.for("effects")].push(C);
					let w = () => {
						r[55][a.key].set("content", a.e.left);
					};
					i(w, null), f[45].push(w), t[Symbol.for("effects")].push(w);
				}
				return f;
			};
			let k = () => {
				l[45](t.eps, s, d[45]);
			};
			t[Symbol.for("effects")].push(k), i(k, ["eps"]);
			let A = () => {
				lumioRead(t.EP_W);
				for (let e = 0; e < t.eps.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.e = t.eps[e], n.key = n.e.key, s[45][n.key].set("w", t.EP_W);
				}
			};
			t[Symbol.for("effects")].push(A), i(A);
			let j = () => {
				lumioRead(t.EP_H);
				for (let e = 0; e < t.eps.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.e = t.eps[e], n.key = n.e.key, s[45][n.key].set("h", t.EP_H - 20);
				}
			};
			t[Symbol.for("effects")].push(j), i(j);
			let M = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.eps.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.e = t.eps[e], n.key = n.e.key, s[50][n.key].set("color", t.accent);
				}
			};
			t[Symbol.for("effects")].push(M), i(M);
			let N = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.eps.length; e++) {
					if (e < D || e >= O) continue;
					let n = {};
					n.i = e, n.e = t.eps[e], n.key = n.e.key, s[55][n.key].set("color", t.accent);
				}
			};
			t[Symbol.for("effects")].push(N), i(N), e = s[44], c[56] = {}, s[56] = this.element({ parent: e || "root" }, t), c[56].show = t.zone === "eps", c[56].x = 96 + t.ei % 2 * (t.EP_W + 24) - 5, c[56].y = Math.floor(t.ei / 2) * t.EP_H - 5, c[56].w = t.EP_W + 10, c[56].h = t.EP_H - 10, c[56].rounded = 22, c[56].color = "0xffffff14", c[56].border = "{w: 4, color: '0xffffffff'}", s[56].populate(c[56]), e = s[1], c[57] = {}, s[57] = this.element({ parent: e || "root" }, t), c[57].show = t.parts.length > 0, c[57].content = t.partsTitle, c[57].x = 96, c[57].y = t.partsY, c[57].size = 34, c[57].maxwidth = 1500, c[57].maxlines = 1, c[57].font = "lumio", c[57].color = "0xffffffff", c[57].__textnode = !0, s[57].populate(c[57]), e = s[1], c[58] = {}, s[58] = this.element({ parent: e || "root" }, t), c[58].y = t.partsY + 60, c[58].x = { transition: {
				value: t.partsX,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[58].populate(c[58]), e = s[58], d[59] = [], f[59] = [];
			let P, F;
			l[59] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (P = d.from || 0, F = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < F && u >= P && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[59][e] && r[59][e].destroy(), r[59][e] = null, delete r[59][e], r[60][e] && r[60][e].$componentId !== void 0 && r[60][e] && r[60][e].destroy(), r[60][e] = null, delete r[60][e], r[61][e] && r[61][e].$componentId !== void 0 && r[61][e] && r[61][e].destroy(), r[61][e] = null, delete r[61][e], r[62][e] && r[62][e].$componentId !== void 0 && r[62][e] && r[62][e].destroy(), r[62][e] = null, delete r[62][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[59]);
				let h = new Set(f[59]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[59].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < P || n >= F) continue;
					let a = Object.create(t);
					e = r[58], a.p = s[n], a.i = n, a.key = "" + a.p.key, o.push(a.key), e = r[58], r[59] === void 0 && (r[59] = {}), c[59] = {}, r[59][a.key] === void 0 && (r[59][a.key] = this.element({ parent: e || "root" }, t)), c[59].x = a.p.x, c[59].w = a.PART_W, r[59][a.key].nodeId === void 0 && r[59][a.key].populate(c[59]), e = r[59][a.key], r[60] === void 0 && (r[60] = {}), c[60] = {}, r[60][a.key] === void 0 && (r[60][a.key] = this.element({ parent: e || "root" }, t)), c[60].w = a.PART_W, c[60].h = a.PART_H, c[60].rounded = 14, c[60].color = "0x1c1c24ff", r[60][a.key].nodeId === void 0 && r[60][a.key].populate(c[60]), e = r[60][a.key], r[61] === void 0 && (r[61] = {}), c[61] = {}, r[61][a.key] === void 0 && (r[61][a.key] = this.element({ parent: e || "root" }, t)), c[61].show = !!a.p.poster, c[61].w = a.PART_W, c[61].h = a.PART_H, c[61].rounded = 14, c[61].src = a.p.poster, r[61][a.key].nodeId === void 0 && r[61][a.key].populate(c[61]), e = r[59][a.key], r[62] === void 0 && (r[62] = {}), c[62] = {}, r[62][a.key] === void 0 && (r[62][a.key] = this.element({ parent: e || "root" }, t)), c[62].content = a.p.here ? a.tHere : a.p.year, c[62].y = a.PART_H + 10, c[62].size = 21, c[62].maxwidth = a.PART_W, c[62].maxlines = 1, c[62].font = "lumio", c[62].color = a.p.here ? a.accent : "0x9a9aaaff", c[62].__textnode = !0, r[62][a.key].nodeId === void 0 && r[62][a.key].populate(c[62]);
					let l = () => {
						r[59][a.key].set("x", a.p.x);
					};
					i(l, null), f[59].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[61][a.key].set("show", !!a.p.poster);
					};
					i(u, null), f[59].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[61][a.key].set("src", a.p.poster);
					};
					i(d, null), f[59].push(d), t[Symbol.for("effects")].push(d);
				}
				return f;
			};
			let I = () => {
				l[59](t.parts, s, d[59]);
			};
			t[Symbol.for("effects")].push(I), i(I, ["parts"]);
			let L = () => {
				lumioRead(t.PART_W);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[59][n.key].set("w", t.PART_W);
				}
			};
			t[Symbol.for("effects")].push(L), i(L);
			let ee = () => {
				lumioRead(t.PART_W);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[60][n.key].set("w", t.PART_W);
				}
			};
			t[Symbol.for("effects")].push(ee), i(ee);
			let te = () => {
				lumioRead(t.PART_H);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[60][n.key].set("h", t.PART_H);
				}
			};
			t[Symbol.for("effects")].push(te), i(te);
			let R = () => {
				lumioRead(t.PART_W);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[61][n.key].set("w", t.PART_W);
				}
			};
			t[Symbol.for("effects")].push(R), i(R);
			let ne = () => {
				lumioRead(t.PART_H);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[61][n.key].set("h", t.PART_H);
				}
			};
			t[Symbol.for("effects")].push(ne), i(ne);
			let re = () => {
				lumioRead(t.tHere);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[62][n.key].set("content", n.p.here ? t.tHere : n.p.year);
				}
			};
			t[Symbol.for("effects")].push(re), i(re);
			let ie = () => {
				lumioRead(t.PART_H);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[62][n.key].set("y", t.PART_H + 10);
				}
			};
			t[Symbol.for("effects")].push(ie), i(ie);
			let ae = () => {
				lumioRead(t.PART_W);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[62][n.key].set("maxwidth", t.PART_W);
				}
			};
			t[Symbol.for("effects")].push(ae), i(ae);
			let oe = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.parts.length; e++) {
					if (e < P || e >= F) continue;
					let n = {};
					n.i = e, n.p = t.parts[e], n.key = n.p.key, s[62][n.key].set("color", n.p.here ? t.accent : "0x9a9aaaff");
				}
			};
			t[Symbol.for("effects")].push(oe), i(oe), e = s[58], c[63] = {}, s[63] = this.element({ parent: e || "root" }, t), c[63].show = t.zone === "parts", c[63].x = 96 + t.pi * t.PART_STEP - 6, c[63].y = "-6", c[63].w = t.PART_W + 12, c[63].h = t.PART_H + 12, c[63].rounded = 18, c[63].color = "0x00000001", c[63].border = "{w: 4, color: '0xffffffff'}", s[63].populate(c[63]), e = s[1], c[64] = {}, s[64] = this.element({ parent: e || "root" }, t), c[64].show = t.cast.length > 0, c[64].content = t.tCast, c[64].x = 96, c[64].y = t.castY, c[64].size = 34, c[64].font = "lumio", c[64].color = "0xffffffff", c[64].__textnode = !0, s[64].populate(c[64]), e = s[1], c[65] = {}, s[65] = this.element({ parent: e || "root" }, t), c[65].y = t.castY + 60, c[65].x = { transition: {
				value: t.castX,
				duration: 160,
				easing: "cubic-bezier(.2,.8,.2,1)"
			} }, s[65].populate(c[65]), e = s[65], d[66] = [], f[66] = [];
			let z, se;
			l[66] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (z = d.from || 0, se = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < se && u >= z && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[66][e] && r[66][e].destroy(), r[66][e] = null, delete r[66][e], r[67][e] && r[67][e].$componentId !== void 0 && r[67][e] && r[67][e].destroy(), r[67][e] = null, delete r[67][e], r[68][e] && r[68][e].$componentId !== void 0 && r[68][e] && r[68][e].destroy(), r[68][e] = null, delete r[68][e], r[69][e] && r[69][e].$componentId !== void 0 && r[69][e] && r[69][e].destroy(), r[69][e] = null, delete r[69][e], r[70][e] && r[70][e].$componentId !== void 0 && r[70][e] && r[70][e].destroy(), r[70][e] = null, delete r[70][e], r[71][e] && r[71][e].$componentId !== void 0 && r[71][e] && r[71][e].destroy(), r[71][e] = null, delete r[71][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[66]);
				let h = new Set(f[66]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[66].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < z || n >= se) continue;
					let a = Object.create(t);
					e = r[65], a.c = s[n], a.i = n, a.key = "" + a.c.key, o.push(a.key), e = r[65], r[66] === void 0 && (r[66] = {}), c[66] = {}, r[66][a.key] === void 0 && (r[66][a.key] = this.element({ parent: e || "root" }, t)), c[66].x = a.c.x, c[66].w = a.CAST_W, c[66].h = a.CAST_H, c[66].rounded = 32, c[66].color = "0x1c1c24ff", r[66][a.key].nodeId === void 0 && r[66][a.key].populate(c[66]), e = r[66][a.key], r[67] === void 0 && (r[67] = {}), c[67] = {}, r[67][a.key] === void 0 && (r[67][a.key] = this.element({ parent: e || "root" }, t)), c[67].show = !a.c.pic, c[67].x = 74, c[67].y = 98, c[67].w = 104, c[67].h = 104, c[67].src = a.icWho, r[67][a.key].nodeId === void 0 && r[67][a.key].populate(c[67]), e = r[66][a.key], r[68] === void 0 && (r[68] = {}), c[68] = {}, r[68][a.key] === void 0 && (r[68][a.key] = this.element({ parent: e || "root" }, t)), c[68].show = !!a.c.pic, c[68].w = a.CAST_W, c[68].h = a.CAST_H, c[68].rounded = 32, c[68].src = a.c.pic, r[68][a.key].nodeId === void 0 && r[68][a.key].populate(c[68]), e = r[66][a.key], r[69] === void 0 && (r[69] = {}), c[69] = {}, r[69][a.key] === void 0 && (r[69][a.key] = this.element({ parent: e || "root" }, t)), c[69].y = 150, c[69].w = a.CAST_W, c[69].h = 228, c[69].rounded = "[0,0,32,32]", c[69].color = "{top: '0x0b0b0f00', bottom: '0x0b0b0ffa'}", r[69][a.key].nodeId === void 0 && r[69][a.key].populate(c[69]), e = r[66][a.key], r[70] === void 0 && (r[70] = {}), c[70] = {}, r[70][a.key] === void 0 && (r[70][a.key] = this.element({ parent: e || "root" }, t)), c[70].content = a.c.name, c[70].x = 22, c[70].y = a.c.role ? 322 : 352, c[70].mount = "{y: 1}", c[70].size = 28, c[70].maxwidth = 212, c[70].maxlines = 2, c[70].lineheight = 34, c[70].font = "lumio", c[70].color = "0xffffffff", c[70].__textnode = !0, r[70][a.key].nodeId === void 0 && r[70][a.key].populate(c[70]), e = r[66][a.key], r[71] === void 0 && (r[71] = {}), c[71] = {}, r[71][a.key] === void 0 && (r[71][a.key] = this.element({ parent: e || "root" }, t)), c[71].content = a.c.role, c[71].x = 22, c[71].y = 326, c[71].size = 24, c[71].maxwidth = 212, c[71].maxlines = 1, c[71].font = "lumio", c[71].color = "0xd9d9e2ff", c[71].__textnode = !0, r[71][a.key].nodeId === void 0 && r[71][a.key].populate(c[71]);
					let l = () => {
						r[66][a.key].set("x", a.c.x);
					};
					i(l, null), f[66].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[67][a.key].set("show", !a.c.pic);
					};
					i(u, null), f[66].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[67][a.key].set("src", a.icWho);
					};
					i(d, null), f[66].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[68][a.key].set("show", !!a.c.pic);
					};
					i(p, null), f[66].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[68][a.key].set("src", a.c.pic);
					};
					i(m, null), f[66].push(m), t[Symbol.for("effects")].push(m);
					let h = () => {
						r[70][a.key].set("content", a.c.name);
					};
					i(h, null), f[66].push(h), t[Symbol.for("effects")].push(h);
					let g = () => {
						r[70][a.key].set("y", a.c.role ? 322 : 352);
					};
					i(g, null), f[66].push(g), t[Symbol.for("effects")].push(g);
					let _ = () => {
						r[71][a.key].set("content", a.c.role);
					};
					i(_, null), f[66].push(_), t[Symbol.for("effects")].push(_);
				}
				return f;
			};
			let ce = () => {
				l[66](t.cast, s, d[66]);
			};
			t[Symbol.for("effects")].push(ce), i(ce, ["cast"]);
			let le = () => {
				lumioRead(t.CAST_W);
				for (let e = 0; e < t.cast.length; e++) {
					if (e < z || e >= se) continue;
					let n = {};
					n.i = e, n.c = t.cast[e], n.key = n.c.key, s[66][n.key].set("w", t.CAST_W);
				}
			};
			t[Symbol.for("effects")].push(le), i(le);
			let B = () => {
				lumioRead(t.CAST_H);
				for (let e = 0; e < t.cast.length; e++) {
					if (e < z || e >= se) continue;
					let n = {};
					n.i = e, n.c = t.cast[e], n.key = n.c.key, s[66][n.key].set("h", t.CAST_H);
				}
			};
			t[Symbol.for("effects")].push(B), i(B);
			let V = () => {
				lumioRead(t.CAST_W);
				for (let e = 0; e < t.cast.length; e++) {
					if (e < z || e >= se) continue;
					let n = {};
					n.i = e, n.c = t.cast[e], n.key = n.c.key, s[68][n.key].set("w", t.CAST_W);
				}
			};
			t[Symbol.for("effects")].push(V), i(V);
			let H = () => {
				lumioRead(t.CAST_H);
				for (let e = 0; e < t.cast.length; e++) {
					if (e < z || e >= se) continue;
					let n = {};
					n.i = e, n.c = t.cast[e], n.key = n.c.key, s[68][n.key].set("h", t.CAST_H);
				}
			};
			t[Symbol.for("effects")].push(H), i(H);
			let ue = () => {
				lumioRead(t.CAST_W);
				for (let e = 0; e < t.cast.length; e++) {
					if (e < z || e >= se) continue;
					let n = {};
					n.i = e, n.c = t.cast[e], n.key = n.c.key, s[69][n.key].set("w", t.CAST_W);
				}
			};
			t[Symbol.for("effects")].push(ue), i(ue), e = s[65], c[72] = {}, s[72] = this.element({ parent: e || "root" }, t), c[72].show = t.zone === "cast", c[72].x = 96 + t.ki * t.CAST_STEP - 7, c[72].y = "-7", c[72].w = t.CAST_W + 14, c[72].h = t.CAST_H + 14, c[72].rounded = 38, c[72].color = "0x00000001", c[72].border = {
				w: 4,
				color: t.tint
			}, s[72].populate(c[72]), e = s[1], c[73] = {}, s[73] = this.element({ parent: e || "root" }, t), c[73].show = t.zone === "cast" && t.also.length > 0, c[73].x = 96, c[73].y = t.castY + 474, s[73].populate(c[73]), e = s[73], c[74] = {}, s[74] = this.element({ parent: e || "root" }, t), c[74].content = t.alsoName, c[74].y = 16, c[74].size = 28, c[74].maxwidth = 250, c[74].maxlines = 1, c[74].font = "lumio", c[74].color = "0xffffffff", c[74].__textnode = !0, s[74].populate(c[74]), e = s[73], c[75] = {}, s[75] = this.element({ parent: e || "root" }, t), c[75].content = t.tAlso, c[75].y = 54, c[75].size = 27, c[75].maxwidth = 250, c[75].maxlines = 1, c[75].font = "lumio", c[75].color = "0xd0d0daff", c[75].__textnode = !0, s[75].populate(c[75]), e = s[73], d[76] = [], f[76] = [];
			let U, de;
			l[76] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (U = d.from || 0, de = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < de && u >= U && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[76][e] && r[76][e].destroy(), r[76][e] = null, delete r[76][e], r[77][e] && r[77][e].$componentId !== void 0 && r[77][e] && r[77][e].destroy(), r[77][e] = null, delete r[77][e], r[78][e] && r[78][e].$componentId !== void 0 && r[78][e] && r[78][e].destroy(), r[78][e] = null, delete r[78][e], r[79][e] && r[79][e].$componentId !== void 0 && r[79][e] && r[79][e].destroy(), r[79][e] = null, delete r[79][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[76]);
				let h = new Set(f[76]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[76].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < U || n >= de) continue;
					let a = Object.create(t);
					e = r[73], a.a = s[n], a.i = n, a.key = "" + a.a.key, o.push(a.key), e = r[73], r[76] === void 0 && (r[76] = {}), c[76] = {}, r[76][a.key] === void 0 && (r[76][a.key] = this.element({ parent: e || "root" }, t)), c[76].x = a.a.x, r[76][a.key].nodeId === void 0 && r[76][a.key].populate(c[76]), e = r[76][a.key], r[77] === void 0 && (r[77] = {}), c[77] = {}, r[77][a.key] === void 0 && (r[77][a.key] = this.element({ parent: e || "root" }, t)), c[77].w = 184, c[77].h = 104, c[77].rounded = 18, c[77].src = a.a.pic, r[77][a.key].nodeId === void 0 && r[77][a.key].populate(c[77]), e = r[76][a.key], r[78] === void 0 && (r[78] = {}), c[78] = {}, r[78][a.key] === void 0 && (r[78][a.key] = this.element({ parent: e || "root" }, t)), c[78].content = a.a.title, c[78].x = 206, c[78].y = 6, c[78].size = 27, c[78].maxwidth = 250, c[78].maxlines = 2, c[78].lineheight = 33, c[78].font = "lumio", c[78].color = "0xffffffff", c[78].__textnode = !0, r[78][a.key].nodeId === void 0 && r[78][a.key].populate(c[78]), e = r[76][a.key], r[79] === void 0 && (r[79] = {}), c[79] = {}, r[79][a.key] === void 0 && (r[79][a.key] = this.element({ parent: e || "root" }, t)), c[79].content = a.a.year, c[79].x = 206, c[79].y = 74, c[79].size = 24, c[79].font = "lumio", c[79].color = "0x9a9aaaff", c[79].__textnode = !0, r[79][a.key].nodeId === void 0 && r[79][a.key].populate(c[79]);
					let l = () => {
						r[76][a.key].set("x", a.a.x);
					};
					i(l, null), f[76].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[77][a.key].set("src", a.a.pic);
					};
					i(u, null), f[76].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[78][a.key].set("content", a.a.title);
					};
					i(d, null), f[76].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[79][a.key].set("content", a.a.year);
					};
					i(p, null), f[76].push(p), t[Symbol.for("effects")].push(p);
				}
				return f;
			};
			let fe = () => {
				l[76](t.also, s, d[76]);
			};
			return t[Symbol.for("effects")].push(fe), i(fe, ["also"]), {
				elms: s,
				cleanup: () => {
					e = null, d[20].length = 0, _ = null, l[20]([], s, d[20]), l[20] = null, d[38].length = 0, b = null, l[38]([], s, d[38]), l[38] = null, x = null, S = null, d[42].length = 0, T = null, l[42]([], s, d[42]), l[42] = null, E = null, d[45].length = 0, k = null, l[45]([], s, d[45]), l[45] = null, A = null, j = null, M = null, N = null, d[59].length = 0, I = null, l[59]([], s, d[59]), l[59] = null, L = null, ee = null, te = null, R = null, ne = null, re = null, ie = null, ae = null, oe = null, d[66].length = 0, ce = null, l[66]([], s, d[66]), l[66] = null, le = null, B = null, V = null, H = null, ue = null, d[76].length = 0, fe = null, l[76]([], s, d[76]), l[76] = null, t = null, m.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, p.length = 0;
				},
				skips: p
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[1].set("y", { transition: {
					value: e.scroll,
					duration: 200,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("show", !e.playing);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("h", e.HEAD);
			},
			function(e, t, n, r, i, a, o) {
				t[2].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("src", e.x.hero);
			},
			function(e, t, n, r, i, a, o) {
				t[3].set("alpha", { transition: {
					value: +!e.playing,
					duration: 600
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("y", e.HEAD);
			},
			function(e, t, n, r, i, a, o) {
				t[4].set("color", e.bg);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.shadeTop, e.shadeMid), t[5].set("color", {
					top: e.shadeTop,
					bottom: e.shadeMid
				});
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.shadeMid, e.shadeEnd), t[6].set("color", {
					top: e.shadeMid,
					bottom: e.shadeEnd
				});
			},
			function(e, t, n, r, i, a, o) {
				t[7].set("h", e.HEAD);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.shadeEnd, e.shadeNone), t[7].set("color", {
					left: e.shadeEnd,
					right: e.shadeNone
				});
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.pulse), t[8].set("alpha", { transition: {
					value: e.loading ? e.pulse ? .55 : 1 : 0,
					duration: e.loading ? 700 : 150
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[15].set("y", e.HEAD + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("y", e.HEAD + 52);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("show", !!e.x.logo);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("y", 430 - e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("w", e.logoW);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("h", e.logoH);
			},
			function(e, t, n, r, i, a, o) {
				t[17].set("src", e.x.logo);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.x?.logo, e.nameP?.src), t[18].set("show", !e.x.logo && !!e.nameP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("y", 430 - e.nameP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("w", e.nameP.w);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("h", e.nameP.h);
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("src", e.nameP.src);
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("show", !!e.x.genres);
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("content", e.x.genres);
			},
			function(e, t, n, r, i, a, o) {
				t[29].set("show", !!e.x.overview);
			},
			function(e, t, n, r, i, a, o) {
				t[29].set("content", e.x.overview);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.src), t[30].set("show", !e.loading && !!e.src);
			},
			function(e, t, n, r, i, a, o) {
				t[31].set("color", e.srcDot);
			},
			function(e, t, n, r, i, a, o) {
				t[32].set("content", e.src);
			},
			function(e, t, n, r, i, a, o) {
				t[33].set("show", e.srcBusy);
			},
			function(e, t, n, r, i, a, o) {
				t[34].set("show", e.srcBusy);
			},
			function(e, t, n, r, i, a, o) {
				t[34].set("w", { transition: {
					value: Math.max(4, Math.round(360 * e.srcPct)),
					duration: 300
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[34].set("color", e.tint);
			},
			function(e, t, n, r, i, a, o) {
				t[35].set("show", !e.loading);
			},
			function(e, t, n, r, i, a, o) {
				t[36].set("w", e.pill.w);
			},
			function(e, t, n, r, i, a, o) {
				t[36].set("h", e.pill.h);
			},
			function(e, t, n, r, i, a, o) {
				t[36].set("src", e.pill.src);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.bi), t[36].set("scale", { transition: {
					value: e.zone === "btns" && e.bi === 0 ? 1.06 : 1,
					duration: 80
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.bi), t[37].set("show", e.zone === "btns" && e.bi === 0);
			},
			function(e, t, n, r, i, a, o) {
				t[37].set("w", e.pill.w + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[37].set("h", e.pill.h + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[37].set("rounded", (e.pill.h + 14) / 2);
			},
			function(e, t, n, r, i, a, o) {
				t[37].set("border", {
					w: 4,
					color: e.tint
				});
			},
			function(e, t, n, r, i, a, o) {
				t[40].set("show", e.seasons.length > 1);
			},
			function(e, t, n, r, i, a, o) {
				t[40].set("y", e.seasonsY);
			},
			function(e, t, n, r, i, a, o) {
				t[41].set("x", { transition: {
					value: e.seasonsX,
					duration: 160
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[44].set("y", e.epsY);
			},
			function(e, t, n, r, i, a, o) {
				t[56].set("show", e.zone === "eps");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.ei, e.EP_W), t[56].set("x", 96 + e.ei % 2 * (e.EP_W + 24) - 5);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.ei, e.EP_H), t[56].set("y", Math.floor(e.ei / 2) * e.EP_H - 5);
			},
			function(e, t, n, r, i, a, o) {
				t[56].set("w", e.EP_W + 10);
			},
			function(e, t, n, r, i, a, o) {
				t[56].set("h", e.EP_H - 10);
			},
			function(e, t, n, r, i, a, o) {
				t[57].set("show", e.parts.length > 0);
			},
			function(e, t, n, r, i, a, o) {
				t[57].set("content", e.partsTitle);
			},
			function(e, t, n, r, i, a, o) {
				t[57].set("y", e.partsY);
			},
			function(e, t, n, r, i, a, o) {
				t[58].set("y", e.partsY + 60);
			},
			function(e, t, n, r, i, a, o) {
				t[58].set("x", { transition: {
					value: e.partsX,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[63].set("show", e.zone === "parts");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.pi, e.PART_STEP), t[63].set("x", 96 + e.pi * e.PART_STEP - 6);
			},
			function(e, t, n, r, i, a, o) {
				t[63].set("w", e.PART_W + 12);
			},
			function(e, t, n, r, i, a, o) {
				t[63].set("h", e.PART_H + 12);
			},
			function(e, t, n, r, i, a, o) {
				t[64].set("show", e.cast.length > 0);
			},
			function(e, t, n, r, i, a, o) {
				t[64].set("content", e.tCast);
			},
			function(e, t, n, r, i, a, o) {
				t[64].set("y", e.castY);
			},
			function(e, t, n, r, i, a, o) {
				t[65].set("y", e.castY + 60);
			},
			function(e, t, n, r, i, a, o) {
				t[65].set("x", { transition: {
					value: e.castX,
					duration: 160,
					easing: "cubic-bezier(.2,.8,.2,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[72].set("show", e.zone === "cast");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.ki, e.CAST_STEP), t[72].set("x", 96 + e.ki * e.CAST_STEP - 7);
			},
			function(e, t, n, r, i, a, o) {
				t[72].set("w", e.CAST_W + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[72].set("h", e.CAST_H + 14);
			},
			function(e, t, n, r, i, a, o) {
				t[72].set("border", {
					w: 4,
					color: e.tint
				});
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.also?.length), t[73].set("show", e.zone === "cast" && e.also.length > 0);
			},
			function(e, t, n, r, i, a, o) {
				t[73].set("y", e.castY + 474);
			},
			function(e, t, n, r, i, a, o) {
				t[74].set("content", e.alsoName);
			},
			function(e, t, n, r, i, a, o) {
				t[75].set("content", e.tAlso);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { bg: e, accent: t } = Vu();
		return {
			bg: e,
			accent: t,
			HEAD: Mp,
			EP_W: Np,
			EP_H: Pp,
			CAST_W: Fp,
			CAST_H: Ip,
			CAST_STEP: Lp,
			PART_W: Rp,
			PART_H: zp,
			PART_STEP: Bp,
			shadeTop: Vp(e, "33"),
			shadeMid: Vp(e, "59"),
			shadeEnd: Vp(e, "ff"),
			shadeNone: Vp(e, "00"),
			x: {
				hero: "",
				poster: "",
				logo: "",
				name: "",
				tagline: "",
				genres: "",
				overview: "",
				play: "",
				trailer: ""
			},
			badges: [],
			seasons: [],
			eps: [],
			cast: [],
			list: [],
			parts: [],
			partList: [],
			partsTitle: "",
			pi: 0,
			partsX: 0,
			partsY: 0,
			zone: "btns",
			bi: 0,
			si: 0,
			ei: 0,
			ki: 0,
			scroll: 0,
			playing: !1,
			loading: !1,
			pulse: !1,
			src: "",
			srcDot: "#F5B700",
			srcBusy: !1,
			srcPct: 0,
			tipUntil: 0,
			logoW: 600,
			logoH: 150,
			seasonsX: 0,
			castX: 0,
			tint: t,
			pill: {
				src: "",
				w: 240,
				h: 81
			},
			glass: [],
			nameP: {
				src: "",
				w: 0,
				h: 0
			},
			seasonsY: 0,
			epsY: 0,
			castY: 0,
			icStar: "",
			icCheck: "",
			icHidden: "",
			icWho: "",
			also: [],
			alsoName: "",
			tTrailer: X("Trailer"),
			tSources: X("Sources"),
			tCast: X("Cast"),
			tAlso: X("is also in"),
			tHere: X("This film")
		};
	},
	hooks: { ready() {
		window.LumioFast && (window.LumioFast.title = this), addEventListener("lumio:scores", (e) => {
			let t = this.x.id && Td([this.x], e.detail);
			t && (Object.assign(this.x, {
				imdb: t[0].imdb,
				rt: t[0].rt,
				rtFresh: t[0].rtFresh
			}), this.drawBadges(this.age));
		}), addEventListener("lumio:sources", (e) => {
			this.srcKey && e.detail === this.srcKey && this.drawSrc();
		}), od("star", 20, "#F5C518").then((e) => this.icStar = e), od("check", 20, "#ffffff").then((e) => this.icCheck = e), od("user", 104, "#ffffff42").then((e) => this.icWho = e), od("eyeoff", 48, "#8a8a9a").then((e) => this.icHidden = e);
	} },
	methods: {
		async open(e, t) {
			let n = ++Hp;
			window.LumioFast.trailerOff(), this.playing = !1, this.zone = "btns", this.bi = 0, this.si = 0, this.ei = 0, this.ki = 0, this.scroll = 0, this.castX = 0, this.seasonsX = 0, this.eps = [], this.list = [], this.parts = [], this.partList = [], this.partsTitle = "", this.pi = 0, this.partsX = 0, this.$focus(), this.x = {
				hero: "",
				poster: "",
				logo: "",
				name: "",
				tagline: "",
				genres: "",
				overview: "",
				play: "",
				trailer: "",
				cast: []
			}, this.badges = [], this.cast = [], this.also = [], this.alsoFor = 0, this.seasons = [], this.srcKey = "", this.src = "", this.loading = !0, this.breathe(n);
			let r = await vf(e, t).catch(() => null);
			if (n !== Hp) return;
			if (this.loading = !1, !r) return Y.toast && Y.toast("Couldn't load this title"), history.back();
			this.x = r;
			let i = !0;
			try {
				i = localStorage.getItem("lumio.tip.play") === "true", i || localStorage.setItem("lumio.tip.play", "true");
			} catch {}
			i || (this.tipUntil = Date.now() + 9e3, setTimeout(() => {
				n === Hp && this.drawSrc();
			}, 9100)), this.listIcons(), this.drawName(), this.drawBadges(""), Of(e, t).then((e) => {
				n === Hp && e && this.drawBadges(e);
			}), this.lay(), this.drawCast(), e === "tv" && Y.api.everyone(t).then((e) => {
				let t = yf(Y.seriesCast(e));
				n === Hp && t.length && this.zone !== "cast" && (this.x.cast = t, this.drawCast());
			}).catch(() => {}), e === "tv" ? this.season(r.season) : Df(r.d).then((e) => {
				n === Hp && e && (this.partsTitle = e.title, this.partList = e.list, this.pi = Math.max(0, e.list.findIndex((e) => e.here)), this.lay(), this.drawParts());
			}), this.trailer();
			let a = r.d && (r.d.imdb_id || r.d.external_ids && r.d.external_ids.imdb_id);
			this.srcKey = a && typeof Y.srcKey == "function" ? Y.srcKey(e, a, r.ps || void 0, r.pe || void 0) : "", this.drawSrc(), typeof Y.prewarm == "function" && Y.prewarm(e, t, r.ps || void 0, r.pe || void 0, !0);
		},
		breathe(e) {
			clearInterval(this.breathing), this.breathing = setInterval(() => {
				e !== Hp || !this.loading ? (clearInterval(this.breathing), this.pulse = !1) : this.pulse = !this.pulse;
			}, 700);
		},
		drawSrc() {
			if (this.tipUntil && Date.now() < this.tipUntil) {
				this.srcBusy = !1, this.srcDot = "#A99CFF", this.src = X("Press OK and it plays the best quality this TV can show. To choose yourself, hold OK on Play.");
				return;
			}
			let e = this.srcKey && Y.SRC ? Y.SRC.get(this.srcKey) : null;
			if (!e) {
				this.src = "";
				return;
			}
			let [t, n] = Y.srcWords(e);
			this.srcBusy = t && e.addons > 0, this.srcPct = e.addons ? e.answered / e.addons : 0, this.srcDot = t ? "#F5B700" : e.found ? "#10B981" : "#8a8a99", this.src = X(n).replace("{n}", String(e.found));
		},
		async refresh() {
			let e = this.x;
			if (!e || !e.id) return;
			let t = await vf(e.type, e.id).catch(() => null);
			t && t.id === this.x.id && (this.x = t, this.listIcons(), t.type === "tv" && this.season(this.seasons[this.si] ? this.seasons[this.si].n : t.season, !0));
		},
		acts() {
			return [
				"play",
				this.x.trailer && "trailer",
				"list",
				Y.SESSION && (Y.S || {}).diwaniyaTab !== !1 && "dw",
				"src"
			].filter(Boolean);
		},
		async listIcons() {
			let e = this.x;
			if (!e.pill) return;
			let t = await $d(e.posterPath, this.accent);
			if (this.x !== e) return;
			this.tint = t;
			let n = await Xd(Object.assign({ tint: t }, e.pill)), r = this.acts().map((t) => t === "play" ? null : t === "trailer" ? Zd("smartDisplay", "#FF5C9A", X("Trailer")) : t === "list" ? Zd(e.inList ? "bookmark" : "bookmarkO", "#FFC94D", X(e.inList ? "In My List" : "My List"), !!e.inList) : t === "dw" ? Zd("group", "#34D399", X("Diwaniya")) : Zd("", "#ffffff", X("Sources"))).filter(Boolean), i = await Promise.all(r);
			if (this.x !== e) return;
			let a = n.w + 16;
			this.pill = n, this.glass = i.map((e, t) => {
				let n = {
					key: e.src.length + ":" + t + ":" + e.w,
					src: e.src,
					w: e.w,
					h: e.h,
					x: a,
					at: t + 1
				};
				return a += e.w + 16, n;
			});
		},
		async drawName() {
			let e = this.x, t = e.name ? await Qd(e.name, 84, 1100, 2) : {
				src: "",
				w: 0,
				h: 0
			};
			this.x === e && (this.nameP = t);
		},
		trailer() {
			let e = this.x;
			e.trailer && window.LumioFast.trailerFor({
				type: e.type,
				id: e.id
			}, () => window.LumioFast.page === "title" && this.x === e && this.zone === "btns" && !window.LumioFast.asleep, {
				x: 0,
				y: 0,
				w: 1920,
				h: Mp,
				r: 0,
				under: !0,
				onPlay: () => {
					this.x === e && (this.playing = !0);
				},
				onEnd: () => {
					this.playing = !1;
				}
			});
		},
		stopTrailer() {
			this.playing &&= (window.LumioFast.trailerOff(), !1);
		},
		drawBadges(e) {
			this.age = e;
			let t = this.x, n = [], r = 0, i = (e, t) => {
				let i = (e.tx || 14) + Math.round(t.length * 12.5) + 14;
				n.push(Object.assign({
					key: (e.kind || "b") + t,
					text: t,
					x: r,
					w: i,
					tx: 14
				}, e)), r += i + 10;
			};
			t.imdb && i({
				imdb: !0,
				tx: 58,
				kind: "i"
			}, t.imdb), t.rt && i({
				rt: !0,
				fresh: t.rtFresh,
				tx: 34,
				kind: "r"
			}, t.rt), t.vote && i({
				star: !0,
				tx: 40,
				kind: "s"
			}, t.vote), t.badges.length && i({
				plain: !0,
				tx: 4,
				kind: "p"
			}, t.badges.join(" · ")), e && i({
				age: !0,
				kind: "a"
			}, e), this.badges = n;
		},
		lay() {
			let e = this.x.type === "tv", t = 880;
			this.seasonsY = t, e && this.x.seasons.length > 1 && (t += 90), this.epsY = t, e && (t += Math.ceil(this.list.length / 2) * Pp + 20), this.partsY = t, this.partList.length && (t += 430), this.castY = t;
		},
		drawSeasons() {
			let e = 96;
			this.seasons = this.x.seasons.map((t, n) => {
				let r = 48 + Math.round(t.name.length * 12.5), i = this.zone === "seasons" && n === this.si, a = t.n === this.cur, o = {
					key: [
						t.n,
						i,
						a
					].join("|"),
					n: t.n,
					name: t.name,
					x: e,
					w: r,
					focused: i,
					on: a
				};
				return e += r + 12, o;
			});
			let t = this.seasons[this.si];
			this.seasonsX = t && t.x + t.w > 1800 ? 1800 - t.x - t.w : 0;
		},
		async season(e, t) {
			this.cur = e, this.si = Math.max(0, this.x.seasons.findIndex((t) => t.n === e)), this.drawSeasons();
			let n = this.x, r = await kf(n.id, e);
			if (this.x === n && this.cur === e) {
				if (this.list = r, t) this.ei = Math.min(this.ei, Math.max(0, r.length - 1));
				else {
					let e = r.findIndex((e) => e.cur);
					this.ei = e >= 0 ? e : 0;
				}
				this.lay(), this.drawEps();
			}
		},
		drawEps() {
			this.eps = this.list.map((e, t) => {
				let n = this.zone === "eps" && t === this.ei;
				return Object.assign({}, e, {
					key: [
						this.cur,
						e.k,
						e.p,
						e.seen
					].join("|"),
					x: 96 + t % 2 * 876,
					y: Math.floor(t / 2) * Pp,
					focused: n
				});
			});
		},
		drawParts() {
			this.parts = this.partList.map((e, t) => Object.assign({}, e, {
				key: [this.x.id, e.id].join("|"),
				x: 96 + t * Bp
			})), this.partsX = this.zone === "parts" ? -Math.max(0, this.pi - 6) * Bp : 0;
		},
		drawCast() {
			this.cast = this.x.cast.map((e, t) => {
				let n = this.zone === "cast" && t === this.ki;
				return Object.assign({}, e, {
					key: [
						this.x.id,
						e.id,
						t
					].join("|"),
					x: 96 + t * Lp,
					focused: n
				});
			}), this.castX = this.zone === "cast" ? -Math.max(0, this.ki - 4) * Lp : 0;
		},
		follow() {
			this.zone !== "btns" && this.stopTrailer();
			let e = 0;
			this.zone === "seasons" ? e = this.seasonsY - 380 : this.zone === "eps" ? e = this.epsY + Math.floor(this.ei / 2) * Pp - 420 : this.zone === "parts" ? e = this.partsY - 420 : this.zone === "cast" && (e = this.castY - 470), this.scroll = -Math.max(0, e), this.drawSeasons(), this.alsoIn(), this.partsX = this.zone === "parts" ? -Math.max(0, this.pi - 6) * Bp : 0, this.castX = this.zone === "cast" ? -Math.max(0, this.ki - 4) * Lp : 0;
		},
		alsoIn() {
			clearTimeout(this.alsoT);
			let e = this.zone === "cast" && this.x.cast[this.ki], t = this.x;
			e && e.id !== this.alsoFor && (this.also = [], this.alsoFor = 0, this.alsoT = setTimeout(async () => {
				let n = await Y.alsoIn(e.id, t.type, t.id).catch(() => []);
				this.x === t && this.zone === "cast" && t.cast[this.ki] === e && (this.alsoFor = e.id, this.alsoName = e.name, this.also = n.map((t, n) => ({
					key: [e.id, t.id].join("|"),
					x: 290 + n * 480,
					pic: Y.IMG + "w300" + t.backdrop_path,
					title: Y.titleOf(t),
					year: String(Y.yearOf(t) || "")
				})));
			}, 400));
		},
		zones() {
			let e = ["btns"];
			return this.x.type === "tv" && this.x.seasons.length > 1 && e.push("seasons"), this.x.type === "tv" && this.list.length && e.push("eps"), this.parts.length && e.push("parts"), this.cast.length && e.push("cast"), e;
		},
		go(e) {
			window.LumioFast.trailerOff(), window.LumioFast.hide(), location.hash = e;
		},
		streamsHash(e, t) {
			let n = this.x;
			return n.type === "tv" ? `#/streams/tv/${n.id}/${e}/${t}` : `#/streams/movie/${n.id}/-/-`;
		},
		play() {
			let e = this.x;
			this.stopTrailer(), e.id && Y.quickPlay(e.type, e.id, e.ps || void 0, e.pe || void 0);
		},
		act() {
			let e = this.x;
			if (e.id) {
				if (this.zone === "btns") {
					let t = this.acts()[this.bi];
					return t === "play" ? this.play() : t === "trailer" ? (this.stopTrailer(), Y.trailerOverlay(e.trailer)) : t === "list" ? (e.inList = Af(e), this.listIcons()) : t === "dw" ? (window.LumioFast.trailerOff(), this.playing = !1, Y.dwRecommend({
						type: e.type,
						tmdbId: e.id,
						title: e.name,
						poster: e.posterPath
					})) : this.go(this.streamsHash(e.ps, e.pe));
				}
				if (this.zone === "seasons") {
					let e = this.seasons[this.si];
					e && this.season(e.n);
				} else if (this.zone === "eps") {
					let t = this.list[this.ei];
					t && (this.stopTrailer(), Y.quickPlay("tv", e.id, t.sn, t.en));
				} else if (this.zone === "parts") {
					let e = this.partList[this.pi];
					e && !e.here && this.go("#/details/movie/" + e.id);
				} else if (this.zone === "cast") {
					let t = this.x.cast[this.ki];
					t && t.id && (Y.castFrom(t, e.type, e.id, e.name), this.go("#/person/" + t.id));
				}
			}
		},
		hold() {
			let e = this.x;
			if (this.zone === "btns" && this.bi === 0) return this.go(this.streamsHash(e.ps, e.pe));
			if (this.zone === "eps") {
				let e = this.list[this.ei];
				e && this.go(this.streamsHash(e.sn, e.en));
			}
		},
		logoLoaded(e) {
			if (!e || !e.w || !e.h) return;
			let t = Math.min(760 / e.w, 176 / e.h);
			this.logoW = Math.round(e.w * t), this.logoH = Math.round(e.h * t);
		}
	},
	input: {
		up() {
			let e = this.zones(), t = e.indexOf(this.zone);
			if (this.zone === "eps" && this.ei >= 2) return this.ei -= 2, this.follow();
			t > 0 && (this.zone = e[t - 1], this.zone === "eps" && (this.ei = Math.max(0, this.list.length - 1 - (this.list.length - 1) % 2)), this.follow());
		},
		down() {
			let e = this.zones(), t = e.indexOf(this.zone);
			if (this.zone === "eps" && this.ei + 2 < this.list.length) return this.ei += 2, this.follow();
			if (this.zone === "eps" && this.ei % 2 == 0 && this.ei + 1 < this.list.length && Math.floor((this.ei + 1) / 2) > Math.floor(this.ei / 2)) return this.ei += 1, this.follow();
			t < e.length - 1 && (this.zone = e[t + 1], this.zone === "eps" && (this.ei = Math.min(this.ei, this.list.length - 1)), this.follow());
		},
		left() {
			if (this.zone === "btns" && this.bi > 0) this.bi--;
			else if (this.zone === "seasons" && this.si > 0) this.si--;
			else if (this.zone === "eps" && this.ei % 2 == 1) this.ei--;
			else if (this.zone === "parts" && this.pi > 0) this.pi--;
			else if (this.zone === "cast" && this.ki > 0) this.ki--;
			else return;
			this.follow();
		},
		right() {
			if (this.zone === "btns" && this.bi < this.acts().length - 1) this.bi++;
			else if (this.zone === "seasons" && this.si < this.seasons.length - 1) this.si++;
			else if (this.zone === "eps" && this.ei % 2 == 0 && this.ei + 1 < this.list.length) this.ei++;
			else if (this.zone === "parts" && this.pi < this.partList.length - 1) this.pi++;
			else if (this.zone === "cast" && this.ki < this.x.cast.length - 1) this.ki++;
			else return;
			this.follow();
		},
		enter() {
			this.act();
		},
		play() {
			this.play();
		},
		back() {
			if (this.zone !== "btns") return this.zone = "btns", this.follow();
			window.LumioFast.trailerOff(), history.back();
		}
	}
}), Wp = 3800, Gp = 96, Kp = 1728, qp = [
	[
		"beps",
		"eps",
		"Episodes"
	],
	[
		"bsub",
		"subs",
		"Subtitles"
	],
	[
		"baud",
		"audio",
		"Audio"
	],
	[
		"bsrc",
		"srcs",
		"Sources"
	],
	[
		"bspd",
		"speed",
		"Speed"
	],
	[
		"bsize",
		"aspect",
		"Size"
	],
	[
		"bscn",
		"eyeOff",
		"Scenes"
	]
], Jp = (() => {
	try {
		return (0, eval)("S").lang === "ar";
	} catch {
		return !1;
	}
})(), Yp = (e) => {
	e = Math.max(0, Math.floor(e || 0));
	let t = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), r = String(e % 60).padStart(2, "0");
	return t ? `${t}:${String(n).padStart(2, "0")}:${r}` : `${n}:${r}`;
}, Xp = () => Y.PLAYER || {}, Zp = (e) => {
	let t = Xp().el;
	return t ? t.querySelector(e) : null;
}, Qp = (e) => {
	let t = Zp(e);
	return t && t.click(), !!t;
}, $p = Iu.Component("Player", {
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = [], l = [], u = [], d = [], f = {}, p = [], m = [];
			c[0] = {}, c[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, t), c[0].w = 1920, c[0].h = 1080, c[0].alpha = { transition: {
				value: +!!t.shown,
				duration: t.shown ? 1 : 220
			} }, s[0].populate(c[0]), e = s[0], c[1] = {}, s[1] = this.element({ parent: e || "root" }, t), c[1].w = 1920, c[1].h = 220, c[1].color = "{top: '0x0000008c', bottom: '0x00000000'}", s[1].populate(c[1]), e = s[0], c[2] = {}, s[2] = this.element({ parent: e || "root" }, t), c[2].y = 560, c[2].w = 1920, c[2].h = 280, c[2].color = "{top: '0x00000000', bottom: '0x0000008c'}", s[2].populate(c[2]), e = s[0], c[3] = {}, s[3] = this.element({ parent: e || "root" }, t), c[3].y = 840, c[3].w = 1920, c[3].h = 240, c[3].color = "{top: '0x0000008c', bottom: '0x000000eb'}", s[3].populate(c[3]), e = s[0], c[4] = {}, s[4] = this.element({ parent: e || "root" }, t), c[4].x = 80, c[4].y = 44, c[4].w = 96, c[4].h = 96, c[4].rounded = 48, c[4].color = t.zone === "top" && t.ti === 0 ? t.accent : "0x00000000", c[4].scale = { transition: {
				value: t.zone === "top" && t.ti === 0 ? 1.1 : 1,
				duration: 60
			} }, s[4].populate(c[4]), e = s[4], c[5] = {}, s[5] = this.element({ parent: e || "root" }, t), c[5].x = 22, c[5].y = 22, c[5].w = 52, c[5].h = 52, c[5].src = t.icBack, s[5].populate(c[5]), e = s[0], c[6] = {}, s[6] = this.element({ parent: e || "root" }, t), c[6].x = t.tagsX, c[6].y = 70, s[6].populate(c[6]), e = s[6], d[7] = [], f[7] = [];
			let h, g;
			l[7] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (h = d.from || 0, g = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < g && u >= h && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[7][e] && r[7][e].destroy(), r[7][e] = null, delete r[7][e], r[8][e] && r[8][e].$componentId !== void 0 && r[8][e] && r[8][e].destroy(), r[8][e] = null, delete r[8][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[7]);
				let _ = new Set(f[7]);
				if (_.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) _.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[7].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < h || n >= g) continue;
					let a = Object.create(t);
					e = r[6], a.g = s[n], a.i = n, a.key = "" + a.g.key, o.push(a.key), e = r[6], r[7] === void 0 && (r[7] = {}), c[7] = {}, r[7][a.key] === void 0 && (r[7][a.key] = this.element({ parent: e || "root" }, t)), c[7].x = a.g.x, c[7].w = a.g.w, c[7].h = 44, c[7].rounded = 10, c[7].color = a.g.bg, r[7][a.key].nodeId === void 0 && r[7][a.key].populate(c[7]), e = r[7][a.key], r[8] === void 0 && (r[8] = {}), c[8] = {}, r[8][a.key] === void 0 && (r[8][a.key] = this.element({ parent: e || "root" }, t)), c[8].content = a.g.text, c[8].x = 14, c[8].y = 10, c[8].size = 22, c[8].font = "lumio", c[8].color = a.g.fg, c[8].__textnode = !0, r[8][a.key].nodeId === void 0 && r[8][a.key].populate(c[8]);
					let l = () => {
						r[7][a.key].set("x", a.g.x);
					};
					i(l, null), f[7].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[7][a.key].set("w", a.g.w);
					};
					i(u, null), f[7].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[7][a.key].set("color", a.g.bg);
					};
					i(d, null), f[7].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[8][a.key].set("content", a.g.text);
					};
					i(p, null), f[7].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[8][a.key].set("color", a.g.fg);
					};
					i(m, null), f[7].push(m), t[Symbol.for("effects")].push(m);
				}
				return f;
			};
			let _ = () => {
				l[7](t.tags, s, d[7]);
			};
			t[Symbol.for("effects")].push(_), i(_, ["tags"]), e = s[0], c[9] = {}, s[9] = this.element({ parent: e || "root" }, t), c[9].show = t.party, c[9].x = 1744, c[9].y = 44, c[9].w = 96, c[9].h = 96, c[9].rounded = 48, c[9].color = t.zone === "top" && t.ti === 1 ? t.accent : "0x00000000", c[9].scale = { transition: {
				value: t.zone === "top" && t.ti === 1 ? 1.1 : 1,
				duration: 60
			} }, s[9].populate(c[9]), e = s[9], c[10] = {}, s[10] = this.element({ parent: e || "root" }, t), c[10].x = 22, c[10].y = 22, c[10].w = 52, c[10].h = 52, c[10].src = t.icParty, s[10].populate(c[10]), e = s[0], c[11] = {}, s[11] = this.element({ parent: e || "root" }, t), c[11].show = t.series, c[11].x = 456, c[11].y = 486, c[11].w = 108, c[11].h = 108, s[11].populate(c[11]), e = s[11], c[12] = {}, s[12] = this.element({ parent: e || "root" }, t), c[12].w = 108, c[12].h = 108, c[12].rounded = 54, c[12].color = t.zone === "mid" && t.mi === -1 ? t.accent : "0x00000000", c[12].scale = { transition: {
				value: t.zone === "mid" && t.mi === -1 ? 1.1 : 1,
				duration: 60
			} }, s[12].populate(c[12]), e = s[12], c[13] = {}, s[13] = this.element({ parent: e || "root" }, t), c[13].x = 22, c[13].y = 22, c[13].w = 64, c[13].h = 64, c[13].src = t.icPrev, c[13].color = t.prevOff ? "0xffffff60" : "0xffffffff", s[13].populate(c[13]), e = s[0], c[14] = {}, s[14] = this.element({ parent: e || "root" }, t), c[14].show = t.series, c[14].x = 1356, c[14].y = 486, c[14].w = 108, c[14].h = 108, s[14].populate(c[14]), e = s[14], c[15] = {}, s[15] = this.element({ parent: e || "root" }, t), c[15].w = 108, c[15].h = 108, c[15].rounded = 54, c[15].color = t.zone === "mid" && t.mi === 3 ? t.accent : "0x00000000", c[15].scale = { transition: {
				value: t.zone === "mid" && t.mi === 3 ? 1.1 : 1,
				duration: 60
			} }, s[15].populate(c[15]), e = s[15], c[16] = {}, s[16] = this.element({ parent: e || "root" }, t), c[16].x = 22, c[16].y = 22, c[16].w = 64, c[16].h = 64, c[16].src = t.icNext, c[16].color = t.nextOff ? "0xffffff60" : "0xffffffff", s[16].populate(c[16]), e = s[0], c[17] = {}, s[17] = this.element({ parent: e || "root" }, t), c[17].x = 652, c[17].y = 486, c[17].w = 108, c[17].h = 108, c[17].rounded = 54, c[17].color = t.zone === "mid" && t.mi === 0 ? t.accent : "0x00000000", c[17].scale = { transition: {
				value: t.zone === "mid" && t.mi === 0 ? 1.1 : 1,
				duration: 60
			} }, s[17].populate(c[17]), e = s[17], c[18] = {}, s[18] = this.element({ parent: e || "root" }, t), c[18].x = 22, c[18].y = 22, c[18].w = 64, c[18].h = 64, c[18].src = t.icLeft, s[18].populate(c[18]), e = s[0], c[19] = {}, s[19] = this.element({ parent: e || "root" }, t), c[19].show = t.zone === "mid" && t.mi === 1, c[19].x = 820, c[19].y = 400, c[19].w = 280, c[19].h = 280, c[19].src = t.icGlow, s[19].populate(c[19]), e = s[0], c[20] = {}, s[20] = this.element({ parent: e || "root" }, t), c[20].x = 872, c[20].y = 452, c[20].w = 176, c[20].h = 176, c[20].rounded = 88, c[20].color = "0x0b0b0fb8", c[20].scale = { transition: {
				value: t.zone === "mid" && t.mi === 1 ? 1.06 : 1,
				duration: 60
			} }, s[20].populate(c[20]), e = s[20], c[21] = {}, s[21] = this.element({ parent: e || "root" }, t), c[21].w = 176, c[21].h = 176, c[21].rounded = 88, c[21].color = "0x00000001", c[21].border = "{w: 2, color: '0xffffff2b'}", s[21].populate(c[21]), e = s[20], c[22] = {}, s[22] = this.element({ parent: e || "root" }, t), c[22].x = 34, c[22].y = 34, c[22].w = 108, c[22].h = 108, s[22].populate(c[22]), e = s[22], c[23] = {}, s[23] = this.element({ parent: e || "root" }, t), c[23].x = { transition: {
				value: t.sign ? 19 : 28,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[23].y = { transition: {
				value: t.sign ? 19 : 23,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[23].w = 18, c[23].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[23].rounded = 2, c[23].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[23].color = { transition: {
				value: t.sign ? "#EF3B48" : "#ffffff",
				duration: 250
			} }, c[23].alpha = { transition: {
				value: t.loading && (t.lit + 8) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[23].populate(c[23]), e = s[22], c[24] = {}, s[24] = this.element({ parent: e || "root" }, t), c[24].x = { transition: {
				value: t.sign ? 19 : 28,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[24].y = { transition: {
				value: t.sign ? 45 : 44,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[24].w = 18, c[24].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[24].rounded = 2, c[24].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[24].color = { transition: {
				value: t.sign ? "#EF3B48" : "#ffffff",
				duration: 250
			} }, c[24].alpha = { transition: {
				value: t.loading && (t.lit + 7) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[24].populate(c[24]), e = s[22], c[25] = {}, s[25] = this.element({ parent: e || "root" }, t), c[25].x = { transition: {
				value: t.sign ? 19 : 28,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[25].y = { transition: {
				value: t.sign ? 71 : 64,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[25].w = 18, c[25].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[25].rounded = 2, c[25].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[25].color = { transition: {
				value: t.sign ? "#EF3B48" : "#ffffff",
				duration: 250
			} }, c[25].alpha = { transition: {
				value: t.loading && (t.lit + 6) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[25].populate(c[25]), e = s[22], c[26] = {}, s[26] = this.element({ parent: e || "root" }, t), c[26].x = { transition: {
				value: t.sign ? 45 : 62,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[26].y = { transition: {
				value: t.sign ? 32 : 23,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[26].w = 18, c[26].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[26].rounded = 2, c[26].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[26].color = { transition: {
				value: t.sign ? "#EF3B48" : "#ffffff",
				duration: 250
			} }, c[26].alpha = { transition: {
				value: t.loading && (t.lit + 5) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[26].populate(c[26]), e = s[22], c[27] = {}, s[27] = this.element({ parent: e || "root" }, t), c[27].x = { transition: {
				value: t.sign ? 45 : 62,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[27].y = { transition: {
				value: t.sign ? 58 : 64,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[27].w = 18, c[27].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[27].rounded = 2, c[27].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[27].color = { transition: {
				value: t.sign ? "#EF3B48" : "#ffffff",
				duration: 250
			} }, c[27].alpha = { transition: {
				value: t.loading && (t.lit + 4) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[27].populate(c[27]), e = s[22], c[28] = {}, s[28] = this.element({ parent: e || "root" }, t), c[28].x = { transition: {
				value: t.sign ? 71 : 62,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[28].y = { transition: {
				value: t.sign ? 45 : 44,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[28].w = 18, c[28].h = { transition: {
				value: t.sign ? 18 : 22,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[28].rounded = 2, c[28].rotation = { transition: {
				value: t.sign ? 45 : 0,
				duration: 420,
				easing: "cubic-bezier(.16,1,.3,1)"
			} }, c[28].color = { transition: {
				value: (t.sign, "#ffffff"),
				duration: 250
			} }, c[28].alpha = { transition: {
				value: t.loading && (t.lit + 3) % 8 > 2 ? .22 : 1,
				duration: 140
			} }, s[28].populate(c[28]), e = s[0], c[29] = {}, s[29] = this.element({ parent: e || "root" }, t), c[29].x = 1160, c[29].y = 486, c[29].w = 108, c[29].h = 108, c[29].rounded = 54, c[29].color = t.zone === "mid" && t.mi === 2 ? t.accent : "0x00000000", c[29].scale = { transition: {
				value: t.zone === "mid" && t.mi === 2 ? 1.1 : 1,
				duration: 60
			} }, s[29].populate(c[29]), e = s[29], c[30] = {}, s[30] = this.element({ parent: e || "root" }, t), c[30].x = 22, c[30].y = 22, c[30].w = 64, c[30].h = 64, c[30].src = t.icRight, s[30].populate(c[30]), e = s[0], c[31] = {}, s[31] = this.element({ parent: e || "root" }, t), c[31].show = t.live, c[31].x = 96, c[31].y = 772, c[31].w = 92, c[31].h = 40, c[31].rounded = 10, c[31].color = "0xe11d48ff", s[31].populate(c[31]), e = s[31], c[32] = {}, s[32] = this.element({ parent: e || "root" }, t), c[32].content = t.tLive, c[32].y = 8, c[32].size = 22, c[32].maxwidth = 92, c[32].align = "center", c[32].font = "lumio", c[32].color = "0xffffffff", c[32].__textnode = !0, s[32].populate(c[32]), e = s[0], c[33] = {}, s[33] = this.element({ parent: e || "root" }, t), c[33].content = t.title, c[33].x = t.live ? 206 : 96, c[33].y = 764, c[33].size = 48, c[33].maxwidth = 1500, c[33].maxlines = 1, c[33].font = "lumio", c[33].color = "0xffffffff", c[33].__textnode = !0, s[33].populate(c[33]), e = s[0], c[34] = {}, s[34] = this.element({ parent: e || "root" }, t), c[34].show = !!t.meta, c[34].content = t.meta, c[34].x = 96, c[34].y = 828, c[34].size = 30, c[34].maxwidth = 1500, c[34].maxlines = 1, c[34].font = "lumio", c[34].color = "0xffffffb8", c[34].__textnode = !0, s[34].populate(c[34]), e = s[0], c[35] = {}, s[35] = this.element({ parent: e || "root" }, t), c[35].show = !t.live, c[35].x = t.BAR_X, c[35].y = 890, c[35].w = t.BAR_W, c[35].h = t.zone === "seek" ? 12 : 8, c[35].rounded = 6, c[35].color = "0xffffff38", s[35].populate(c[35]), e = s[35], c[36] = {}, s[36] = this.element({ parent: e || "root" }, t), c[36].w = Math.max(0, Math.round(t.BAR_W * t.frac)), c[36].h = t.zone === "seek" ? 12 : 8, c[36].rounded = 6, c[36].color = t.accent, s[36].populate(c[36]), e = s[35], c[37] = {}, s[37] = this.element({ parent: e || "root" }, t), c[37].show = t.zone === "seek", c[37].x = Math.round(t.BAR_W * t.frac) - 16, c[37].y = "-10", c[37].w = 32, c[37].h = 32, c[37].rounded = 16, c[37].color = "0xffffffff", s[37].populate(c[37]), e = s[35], c[38] = {}, s[38] = this.element({ parent: e || "root" }, t), c[38].show = t.scrubbing && !!t.pic, c[38].x = t.picX - 4, c[38].y = "-306", c[38].w = 392, c[38].h = 224, c[38].rounded = 16, c[38].color = "0xffffffd9", s[38].populate(c[38]), e = s[38], c[39] = {}, s[39] = this.element({ parent: e || "root" }, t), c[39].x = 4, c[39].y = 4, c[39].w = 384, c[39].h = 216, c[39].rounded = 12, c[39].src = t.pic, s[39].populate(c[39]), e = s[35], c[40] = {}, s[40] = this.element({ parent: e || "root" }, t), c[40].show = t.scrubbing, c[40].x = Math.round(t.BAR_W * t.frac) - 80, c[40].y = "-74", c[40].w = 160, c[40].h = 52, c[40].rounded = 26, c[40].color = "0x000000c8", s[40].populate(c[40]), e = s[40], c[41] = {}, s[41] = this.element({ parent: e || "root" }, t), c[41].content = t.scrubText, c[41].y = 12, c[41].size = 26, c[41].maxwidth = 160, c[41].align = "center", c[41].font = "lumio", c[41].color = "0xffffffff", c[41].__textnode = !0, s[41].populate(c[41]), e = s[0], c[42] = {}, s[42] = this.element({ parent: e || "root" }, t), c[42].x = 80, c[42].y = 928, s[42].populate(c[42]), e = s[42], d[43] = [], f[43] = [];
			let v, y;
			l[43] = (n = [], r, o) => {
				let s = a(n), l = /* @__PURE__ */ new Set(), u = s.length, d = {};
				for (v = d.from || 0, y = ("to" in d) ? d.to : s.length; u--;) {
					let e = s[u];
					u < y && u >= v && l.add("" + e.key);
				}
				let p = o.length;
				for (; p--;) if (l.has(o[p]) === !1) {
					let e = o[p];
					r[43][e] && r[43][e].destroy(), r[43][e] = null, delete r[43][e], r[44][e] && r[44][e].$componentId !== void 0 && r[44][e] && r[44][e].destroy(), r[44][e] = null, delete r[44][e], r[45][e] && r[45][e].$componentId !== void 0 && r[45][e] && r[45][e].destroy(), r[45][e] = null, delete r[45][e];
				}
				o.length = 0;
				let m = s.length;
				t !== null && t[Symbol.for("removeEffects")](f[43]);
				let h = new Set(f[43]);
				if (h.size > 0) {
					let e = t?.[Symbol.for("effects")] || [], n = 0;
					for (let t = 0; t < e.length; t++) h.has(e[t]) || (e[n++] = e[t]);
					e.length = n;
				}
				f[43].length = 0;
				for (let n = 0; n < m; n++) {
					if (n < v || n >= y) continue;
					let a = Object.create(t);
					e = r[42], a.b = s[n], a.i = n, a.key = "" + a.b.key, o.push(a.key), e = r[42], r[43] === void 0 && (r[43] = {}), c[43] = {}, r[43][a.key] === void 0 && (r[43][a.key] = this.element({ parent: e || "root" }, t)), c[43].x = a.b.x, c[43].w = a.b.w, c[43].h = 88, c[43].rounded = 44, c[43].color = a.b.focused ? a.accent : "0x00000000", r[43][a.key].nodeId === void 0 && r[43][a.key].populate(c[43]), e = r[43][a.key], r[44] === void 0 && (r[44] = {}), c[44] = {}, r[44][a.key] === void 0 && (r[44][a.key] = this.element({ parent: e || "root" }, t)), c[44].x = 22, c[44].y = 22, c[44].w = 44, c[44].h = 44, c[44].src = a.b.icon, r[44][a.key].nodeId === void 0 && r[44][a.key].populate(c[44]), e = r[43][a.key], r[45] === void 0 && (r[45] = {}), c[45] = {}, r[45][a.key] === void 0 && (r[45][a.key] = this.element({ parent: e || "root" }, t)), c[45].show = a.b.focused, c[45].content = a.b.label, c[45].x = 76, c[45].y = 28, c[45].size = 28, c[45].font = "lumio", c[45].color = "0xffffffff", c[45].__textnode = !0, r[45][a.key].nodeId === void 0 && r[45][a.key].populate(c[45]);
					let l = () => {
						r[43][a.key].set("x", a.b.x);
					};
					i(l, null), f[43].push(l), t[Symbol.for("effects")].push(l);
					let u = () => {
						r[43][a.key].set("w", a.b.w);
					};
					i(u, null), f[43].push(u), t[Symbol.for("effects")].push(u);
					let d = () => {
						r[44][a.key].set("src", a.b.icon);
					};
					i(d, null), f[43].push(d), t[Symbol.for("effects")].push(d);
					let p = () => {
						r[45][a.key].set("show", a.b.focused);
					};
					i(p, null), f[43].push(p), t[Symbol.for("effects")].push(p);
					let m = () => {
						r[45][a.key].set("content", a.b.label);
					};
					i(m, null), f[43].push(m), t[Symbol.for("effects")].push(m);
				}
				return f;
			};
			let b = () => {
				l[43](t.pills, s, d[43]);
			};
			t[Symbol.for("effects")].push(b), i(b, ["pills"]);
			let x = () => {
				lumioRead(t.accent);
				for (let e = 0; e < t.pills.length; e++) {
					if (e < v || e >= y) continue;
					let n = {};
					n.i = e, n.b = t.pills[e], n.key = n.b.key, s[43][n.key].set("color", n.b.focused ? t.accent : "0x00000000");
				}
			};
			return t[Symbol.for("effects")].push(x), i(x), e = s[0], c[46] = {}, s[46] = this.element({ parent: e || "root" }, t), c[46].content = t.clock, c[46].x = 1824, c[46].y = t.ends ? 934 : 954, c[46].size = 34, c[46].mount = "{x: 1}", c[46].font = "lumio", c[46].color = "0xffffffe6", c[46].__textnode = !0, s[46].populate(c[46]), e = s[0], c[47] = {}, s[47] = this.element({ parent: e || "root" }, t), c[47].show = !!t.ends, c[47].content = t.ends, c[47].x = 1824, c[47].y = 978, c[47].size = 24, c[47].mount = "{x: 1}", c[47].font = "lumio", c[47].color = "0xffffff99", c[47].__textnode = !0, s[47].populate(c[47]), {
				elms: s,
				cleanup: () => {
					e = null, d[7].length = 0, _ = null, l[7]([], s, d[7]), l[7] = null, d[43].length = 0, b = null, l[43]([], s, d[43]), l[43] = null, x = null, t = null, m.length = 0, s.length = 0, r.length = 0, c.length = 0, l.length = 0, u.length = 0, p.length = 0;
				},
				skips: p
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[0].set("alpha", { transition: {
					value: +!!e.shown,
					duration: e.shown ? 1 : 220
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.ti, e.accent), t[4].set("color", e.zone === "top" && e.ti === 0 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.ti), t[4].set("scale", { transition: {
					value: e.zone === "top" && e.ti === 0 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[5].set("src", e.icBack);
			},
			function(e, t, n, r, i, a, o) {
				t[6].set("x", e.tagsX);
			},
			function(e, t, n, r, i, a, o) {
				t[9].set("show", e.party);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.ti, e.accent), t[9].set("color", e.zone === "top" && e.ti === 1 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.ti), t[9].set("scale", { transition: {
					value: e.zone === "top" && e.ti === 1 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[10].set("src", e.icParty);
			},
			function(e, t, n, r, i, a, o) {
				t[11].set("show", e.series);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi, e.accent), t[12].set("color", e.zone === "mid" && e.mi === -1 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[12].set("scale", { transition: {
					value: e.zone === "mid" && e.mi === -1 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("src", e.icPrev);
			},
			function(e, t, n, r, i, a, o) {
				t[13].set("color", e.prevOff ? "0xffffff60" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				t[14].set("show", e.series);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi, e.accent), t[15].set("color", e.zone === "mid" && e.mi === 3 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[15].set("scale", { transition: {
					value: e.zone === "mid" && e.mi === 3 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("src", e.icNext);
			},
			function(e, t, n, r, i, a, o) {
				t[16].set("color", e.nextOff ? "0xffffff60" : "0xffffffff");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi, e.accent), t[17].set("color", e.zone === "mid" && e.mi === 0 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[17].set("scale", { transition: {
					value: e.zone === "mid" && e.mi === 0 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[18].set("src", e.icLeft);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[19].set("show", e.zone === "mid" && e.mi === 1);
			},
			function(e, t, n, r, i, a, o) {
				t[19].set("src", e.icGlow);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[20].set("scale", { transition: {
					value: e.zone === "mid" && e.mi === 1 ? 1.06 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("x", { transition: {
					value: e.sign ? 19 : 28,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("y", { transition: {
					value: e.sign ? 19 : 23,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[23].set("color", { transition: {
					value: e.sign ? "#EF3B48" : "#ffffff",
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[23].set("alpha", { transition: {
					value: e.loading && (e.lit + 8) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("x", { transition: {
					value: e.sign ? 19 : 28,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("y", { transition: {
					value: e.sign ? 45 : 44,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[24].set("color", { transition: {
					value: e.sign ? "#EF3B48" : "#ffffff",
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[24].set("alpha", { transition: {
					value: e.loading && (e.lit + 7) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("x", { transition: {
					value: e.sign ? 19 : 28,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("y", { transition: {
					value: e.sign ? 71 : 64,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[25].set("color", { transition: {
					value: e.sign ? "#EF3B48" : "#ffffff",
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[25].set("alpha", { transition: {
					value: e.loading && (e.lit + 6) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("x", { transition: {
					value: e.sign ? 45 : 62,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("y", { transition: {
					value: e.sign ? 32 : 23,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[26].set("color", { transition: {
					value: e.sign ? "#EF3B48" : "#ffffff",
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[26].set("alpha", { transition: {
					value: e.loading && (e.lit + 5) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("x", { transition: {
					value: e.sign ? 45 : 62,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("y", { transition: {
					value: e.sign ? 58 : 64,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[27].set("color", { transition: {
					value: e.sign ? "#EF3B48" : "#ffffff",
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[27].set("alpha", { transition: {
					value: e.loading && (e.lit + 4) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("x", { transition: {
					value: e.sign ? 71 : 62,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("y", { transition: {
					value: e.sign ? 45 : 44,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("h", { transition: {
					value: e.sign ? 18 : 22,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("rotation", { transition: {
					value: e.sign ? 45 : 0,
					duration: 420,
					easing: "cubic-bezier(.16,1,.3,1)"
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[28].set("color", { transition: {
					value: (e.sign, "#ffffff"),
					duration: 250
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.loading, e.lit), t[28].set("alpha", { transition: {
					value: e.loading && (e.lit + 3) % 8 > 2 ? .22 : 1,
					duration: 140
				} });
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi, e.accent), t[29].set("color", e.zone === "mid" && e.mi === 2 ? e.accent : "0x00000000");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.zone, e.mi), t[29].set("scale", { transition: {
					value: e.zone === "mid" && e.mi === 2 ? 1.1 : 1,
					duration: 60
				} });
			},
			function(e, t, n, r, i, a, o) {
				t[30].set("src", e.icRight);
			},
			function(e, t, n, r, i, a, o) {
				t[31].set("show", e.live);
			},
			function(e, t, n, r, i, a, o) {
				t[32].set("content", e.tLive);
			},
			function(e, t, n, r, i, a, o) {
				t[33].set("content", e.title);
			},
			function(e, t, n, r, i, a, o) {
				t[33].set("x", e.live ? 206 : 96);
			},
			function(e, t, n, r, i, a, o) {
				t[34].set("show", !!e.meta);
			},
			function(e, t, n, r, i, a, o) {
				t[34].set("content", e.meta);
			},
			function(e, t, n, r, i, a, o) {
				t[35].set("show", !e.live);
			},
			function(e, t, n, r, i, a, o) {
				t[35].set("x", e.BAR_X);
			},
			function(e, t, n, r, i, a, o) {
				t[35].set("w", e.BAR_W);
			},
			function(e, t, n, r, i, a, o) {
				t[35].set("h", e.zone === "seek" ? 12 : 8);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.BAR_W, e.frac), t[36].set("w", Math.max(0, Math.round(e.BAR_W * e.frac)));
			},
			function(e, t, n, r, i, a, o) {
				t[36].set("h", e.zone === "seek" ? 12 : 8);
			},
			function(e, t, n, r, i, a, o) {
				t[36].set("color", e.accent);
			},
			function(e, t, n, r, i, a, o) {
				t[37].set("show", e.zone === "seek");
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.BAR_W, e.frac), t[37].set("x", Math.round(e.BAR_W * e.frac) - 16);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.scrubbing, e.pic), t[38].set("show", e.scrubbing && !!e.pic);
			},
			function(e, t, n, r, i, a, o) {
				t[38].set("x", e.picX - 4);
			},
			function(e, t, n, r, i, a, o) {
				t[39].set("src", e.pic);
			},
			function(e, t, n, r, i, a, o) {
				t[40].set("show", e.scrubbing);
			},
			function(e, t, n, r, i, a, o) {
				lumioRead(e.BAR_W, e.frac), t[40].set("x", Math.round(e.BAR_W * e.frac) - 80);
			},
			function(e, t, n, r, i, a, o) {
				t[41].set("content", e.scrubText);
			},
			function(e, t, n, r, i, a, o) {
				t[46].set("content", e.clock);
			},
			function(e, t, n, r, i, a, o) {
				t[46].set("y", e.ends ? 934 : 954);
			},
			function(e, t, n, r, i, a, o) {
				t[47].set("show", !!e.ends);
			},
			function(e, t, n, r, i, a, o) {
				t[47].set("content", e.ends);
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		let { accent: e } = Vu();
		return {
			accent: e,
			BAR_X: Gp,
			BAR_W: Kp,
			shown: !1,
			zone: "mid",
			ti: 0,
			mi: 1,
			pi: 0,
			title: "",
			meta: "",
			live: !1,
			zap: !1,
			party: !1,
			paused: !1,
			loading: !1,
			sign: !1,
			lit: 0,
			series: !1,
			prevOff: !0,
			nextOff: !0,
			pos: 0,
			dur: 0,
			rate: 1,
			tick: 0,
			scrubTo: null,
			pic: "",
			hideT: 0,
			goT: 0,
			run: 0,
			at: 0,
			tags: [],
			tagsX: 1824,
			pills: [],
			icBack: "",
			icParty: "",
			icPrev: "",
			icNext: "",
			icGlow: "",
			icLeft: "",
			icRight: "",
			icons: {},
			tLive: X("LIVE")
		};
	},
	computed: {
		frac() {
			this.dur, this.scrubTo, this.pos;
			let e = this.dur, t = this.scrubTo == null ? this.pos : this.scrubTo;
			return e > 0 ? Math.max(0, Math.min(1, t / e)) : 0;
		},
		scrubbing() {
			return this.scrubTo, this.scrubTo != null;
		},
		picX() {
			return this.frac, Math.max(0, Math.min(1344, Math.round(Kp * this.frac) - 192));
		},
		scrubText() {
			return this.scrubTo, Yp(this.scrubTo);
		},
		clock() {
			if (this.live, this.scrubTo, this.pos, this.dur, this.live) {
				let e = /* @__PURE__ */ new Date();
				return `${e.getHours()}:${String(e.getMinutes()).padStart(2, "0")}`;
			}
			return `${Yp(this.scrubTo == null ? this.pos : this.scrubTo)} / ${Yp(this.dur)}`;
		},
		ends() {
			if (this.live, this.dur, this.tick, this.pos, this.rate, this.live || !(this.dur > 0) || this.tick < 0) return "";
			let e = Date.now() + (this.dur - this.pos) * 1e3 / (this.rate || 1);
			try {
				return X("Ends at {time}").replace("{time}", Y.clockText(e, {
					hour: "numeric",
					minute: "2-digit"
				}));
			} catch {
				return "";
			}
		}
	},
	hooks: { ready() {
		window.LumioFast && (window.LumioFast.player = this), od("back", 52, "#ffffff", !1).then((e) => this.icBack = e), od("group", 52, "#ffffff").then((e) => this.icParty = e), od("prevT", 64, "#ffffff").then((e) => this.icPrev = e), od("next", 64, "#ffffff").then((e) => this.icNext = e), em().then((e) => this.icGlow = e), this.$setInterval(() => {
			this.shown && this.loading && (this.lit = (this.lit + 1) % 8);
		}, 140), Promise.all(qp.map(([, e]) => od(e, 44, "#ffffff").then((t) => [e, t]))).then((e) => {
			this.icons = Object.fromEntries(e);
		}), this.$setInterval(() => {
			if (!this.shown) return;
			let e = Xp().v, t = Xp().el;
			if (!e || !t) return;
			this.pos = e.currentTime || 0, this.dur = isFinite(e.duration) ? e.duration : 0, this.rate = e.playbackRate || 1;
			let n = Math.floor(Date.now() / 15e3);
			n !== this.tick && (this.tick = n), this.paused = !!e.paused, this.loading = t.classList.contains("loading"), this.sign = this.paused || this.loading, this.series && this.steps();
			let r = Zp("#pmeta");
			r && r.textContent !== this.meta && (this.meta = r.textContent);
		}, 250);
	} },
	methods: {
		start() {
			let e = Xp().req || {};
			this.live = e.type === "live", this.zap = this.live && !!(Xp().channels && Xp().channels.length > 1), this.title = e.title || "", this.meta = e.subtitle || "", this.party = !!Zp("#pparty"), this.series = !!Zp("#pprev"), this.series && this.steps();
			let t = this.zap ? ["prevT", "next"] : this.live ? [null, null] : ["rew", "fwd"];
			Promise.all(t.map((e) => e ? od(e, 64, "#ffffff") : Promise.resolve(""))).then(([e, t]) => {
				this.icLeft = e, this.icRight = t;
			}), this.scrubTo = null, this.show("mid");
		},
		steps() {
			let e = (e) => {
				let t = Zp(e);
				return !t || t.disabled || t.classList.contains("off");
			};
			this.prevOff = e("#pprev"), this.nextOff = e("#pnexte");
		},
		show(e) {
			let t = this.shown;
			this.zone = e || (t ? this.zone : "mid"), t || (this.mi = 1, this.ti = 0, this.pi = 0), this.shown = !0, this.drawTags(), this.drawPills(), window.LumioFast.controls(!0), this.$focus(), this.later();
		},
		hide() {
			clearTimeout(this.hideT), this.scrubTo != null && this.commit(), this.shown = !1, window.LumioFast.controls(!1);
		},
		later() {
			clearTimeout(this.hideT), this.hideT = setTimeout(() => {
				let e = Xp().v;
				this.shown && e && !e.paused && this.scrubTo == null ? this.hide() : this.shown && this.later();
			}, Wp);
		},
		key(e) {
			if (e === "ArrowLeft" || e === "ArrowRight") return this.live ? (this.zap && Qp(e === "ArrowLeft" ? "#prew" : "#pfwd"), this.show("mid")) : (this.show("seek"), this.scrub(e === "ArrowRight" ? 1 : -1));
			this.show("mid");
		},
		drawTags() {
			let e = [...Xp().el && Xp().el.querySelectorAll("#ptags .p-tag") || []], t = 0, n = e.map((e, n) => {
				let r = e.textContent || "", i = e.className, a = /gold/.test(i) ? ["#F5C518", "#000000"] : /blue/.test(i) ? ["#2563EB", "#ffffff"] : /teal/.test(i) ? ["#0D9488", "#ffffff"] : ["#ffffff2e", "#ffffff"], o = 28 + Math.round(r.length * 12.5), s = {
					key: n + r,
					text: r,
					x: t,
					w: o,
					bg: a[0],
					fg: a[1]
				};
				return t += o + 10, s;
			});
			this.tags = n, this.tagsX = (this.party ? 1728 : 1824) - Math.max(0, t - 10);
		},
		drawPills() {
			let e = 0;
			this.pills = qp.filter(([e]) => Zp("#" + e)).map(([t, n, r], i) => {
				let a = this.zone === "btns" && i === this.pi, o = X(r), s = a ? 100 + Math.round(o.length * 15) : 88, c = {
					key: [t, a].join("|"),
					id: t,
					icon: this.icons[n] || "",
					label: o,
					x: e,
					w: s,
					focused: a
				};
				return e += s + 12, c;
			});
		},
		scrub(e) {
			let t = Xp().v;
			if (!t) return;
			let n = Date.now();
			this.run = n - (this.at || 0) < 700 ? (this.run || 0) + 1 : 0, this.at = n;
			let r = this.run > 20 ? 60 : this.run > 8 ? 30 : 10, i = t.duration || 0, a = this.scrubTo == null ? t.currentTime : this.scrubTo;
			this.scrubTo ?? (this.resumeAfter = !t.paused, t.paused || (t.pause(), this.paused = !0)), this.pos = t.currentTime || 0, this.dur = isFinite(i) ? i : 0, this.scrubTo = Math.max(0, Math.min(i ? i - 2 : 1e9, a + e * r)), this.dir = e, this.preview();
		},
		preview() {
			let e = window.LumioTV, t = Xp(), n = t.v;
			if (!e || !e.startPictures || !n) return;
			t.thumbs === void 0 && e.startPictures();
			let r = t.thumbs;
			if (!r || r.dead()) {
				this.pic = "";
				return;
			}
			let i = () => {
				if (this.scrubTo == null || Xp().thumbs !== r) return;
				let e = r.near(this.scrubTo * 1e3, 6e4);
				e && e !== this.pic && (this.pic = e);
			};
			r.onPicture(i), i(), r.want(this.scrubTo * 1e3, this.dir);
		},
		commit() {
			let e = Xp().v, t = this.scrubTo;
			this.scrubTo = null, this.pic = "", e && t != null && (e.currentTime = t, this.pos = t), e && e.paused && (e.play(), this.paused = !1), this.later();
		},
		cancel() {
			let e = Xp().v;
			this.scrubTo = null, this.pic = "", e && this.resumeAfter && e.paused && (e.play(), this.paused = !1), this.later();
		},
		act() {
			if (this.zone === "top") return this.ti === 0 ? (this.hide(), Qp("#pclose")) : (this.hide(), Qp("#pparty"));
			if (this.zone === "mid") {
				if (this.mi === 1) {
					Qp("#ppp"), this.paused = !this.paused;
					return;
				}
				return Qp({
					"-1": "#pprev",
					0: "#prew",
					2: "#pfwd",
					3: "#pnexte"
				}[this.mi]);
			}
			if (this.zone === "seek") {
				if (this.scrubTo != null) return this.commit();
				Qp("#ppp"), this.paused = !this.paused;
				return;
			}
			let e = this.pills[this.pi];
			e && (this.hide(), Qp("#" + e.id));
		},
		zones() {
			return [
				"top",
				"mid",
				...this.live ? [] : ["seek"],
				"btns"
			];
		},
		side(e) {
			this.zone === "seek" ? this.scrub(e) : this.zone === "top" ? this.ti = Math.max(0, Math.min(+!!this.party, this.ti + e)) : this.zone === "mid" ? this.mi = Math.max(this.series ? -1 : 0, Math.min(this.series ? 3 : 2, this.mi + e)) : this.zone === "btns" && (this.pi = Math.max(0, Math.min(this.pills.length - 1, this.pi + e)), this.drawPills()), this.later();
		}
	},
	input: {
		left() {
			this.side(Jp ? 1 : -1);
		},
		right() {
			this.side(Jp ? -1 : 1);
		},
		up() {
			let e = this.zones(), t = e.indexOf(this.zone);
			t > 0 && (this.zone = e[t - 1], this.drawPills()), this.later();
		},
		down() {
			let e = this.zones(), t = e.indexOf(this.zone);
			t < e.length - 1 && (this.zone = e[t + 1], this.drawPills()), this.later();
		},
		enter() {
			this.act(), this.later();
		},
		play() {
			if (this.scrubTo != null) return this.commit();
			Qp("#ppp"), this.paused = !this.paused, this.later();
		},
		back() {
			if (this.scrubTo != null) return this.cancel();
			this.hide(), Qp("#pclose");
		}
	}
});
function em() {
	let e = document.createElement("canvas"), t = e.getContext("2d");
	e.width = e.height = 280;
	let n = t.createRadialGradient(140, 140, 92, 140, 140, 140);
	n.addColorStop(0, "rgba(169,156,255,.55)"), n.addColorStop(.35, "rgba(169,156,255,.2)"), n.addColorStop(1, "rgba(169,156,255,0)"), t.fillStyle = n, t.beginPath(), t.arc(140, 140, 140, 0, Math.PI * 2), t.arc(140, 140, 92, 0, Math.PI * 2, !0), t.fill(), t.lineWidth = 6, t.strokeStyle = "#A99CFF", t.beginPath(), t.arc(140, 140, 97, 0, Math.PI * 2), t.stroke();
	try {
		return Promise.resolve(e.toDataURL("image/png"));
	} catch {
		return Promise.resolve("");
	}
}
// src/App.js
var tm = ".sheet, .qp, .pop-bg, .lift-bg, .trailer-full, .welcome, .docbox", nm = () => {
	let e = window.LumioFast;
	return e ? e.playing ? !e.ctl || !!document.querySelector(tm) : !e.active || e.menu || !!document.querySelector(".player, " + tm) : !0;
}, rm = Iu.Application({
	components: {
		Home: Gf,
		Catalog: ip,
		LiveTv: pp,
		Soccer: Cp,
		Settings: jp,
		Title: Up,
		Player: $p
	},
	code: {
		render: function(e, t, n, r, i, a, o) {
			let s = [], c = /* @__PURE__ */ "parent.rotation.rich.w.h.x.y.z.zIndex.color.src.texture.image.map.frame.fit.rtt.mount.pivot.scale.show.alpha.rounded.border.shadow.shader.clipping.clipradius.overflow.font.size.maxwidth.maxheight.maxlines.textoverflow.letterspacing.lineheight.contain.align.content.placement.inspector-data.interactive".split("."), l = [], u = [], d = [], f = [], p, m, h, g = !1, _ = 0, v = [];
			if (l[0] = {}, l[0].___wrapper = !0, s[0] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[0].w = 1920, l[0].h = 1080, s[0].populate(l[0]), g === !0 && --_, e = s[0], l[1] = {}, s[1] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[1].w = 1920, l[1].h = 1080, l[1].scale = t.rtl ? "{x: -1, y: 1}" : 1, s[1].populate(l[1]), g === !0 && --_, v[2] = n.components && n.components.Home || r.Home, v[2].prepare !== void 0 && v[2].prepare(), e = s[1], l[2] = {}, s[2] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[2].holder = !0, l[2].interactive = v[2].needsInteractive, l[2].alpha = +(t.page === "home"), f[2] = [], v[2] !== void 0 && v[2][Symbol.for("config")].props !== void 0) {
				let e = v[2][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[2][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[2][n], f[2].push(n));
				}
			}
			if (s[2].populate(l[2]), g === !0 && --_, e = s[2], d[3] = {}, d[3].ref = "home", m = +(t.page === "home"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[3].alpha = m, p = d[3].is || "Home", r[3], typeof p == "string") {
				if (r[3] = n.components && n.components[p] || r[p], !r[3]) throw Error("Component \"Home\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[3] = p);
			if (s[3] = r[3].call(null, { props: d[3] }, s[2], t), s[3][Symbol.for("slots")][0] ? (e = s[3][Symbol.for("slots")][0], h = s[3], g = !0) : e = s[3][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[4] = n.components && n.components.Catalog || r.Catalog, v[4].prepare !== void 0 && v[4].prepare(), e = s[1], l[4] = {}, s[4] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[4].holder = !0, l[4].interactive = v[4].needsInteractive, l[4].alpha = +(t.page === "catalog"), f[4] = [], v[4] !== void 0 && v[4][Symbol.for("config")].props !== void 0) {
				let e = v[4][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[4][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[4][n], f[4].push(n));
				}
			}
			if (s[4].populate(l[4]), g === !0 && --_, e = s[4], d[5] = {}, d[5].ref = "catalog", m = +(t.page === "catalog"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[5].alpha = m, p = d[5].is || "Catalog", r[5], typeof p == "string") {
				if (r[5] = n.components && n.components[p] || r[p], !r[5]) throw Error("Component \"Catalog\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[5] = p);
			if (s[5] = r[5].call(null, { props: d[5] }, s[4], t), s[5][Symbol.for("slots")][0] ? (e = s[5][Symbol.for("slots")][0], h = s[5], g = !0) : e = s[5][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[6] = n.components && n.components.LiveTv || r.LiveTv, v[6].prepare !== void 0 && v[6].prepare(), e = s[1], l[6] = {}, s[6] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[6].holder = !0, l[6].interactive = v[6].needsInteractive, l[6].alpha = +(t.page === "livetv"), f[6] = [], v[6] !== void 0 && v[6][Symbol.for("config")].props !== void 0) {
				let e = v[6][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[6][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[6][n], f[6].push(n));
				}
			}
			if (s[6].populate(l[6]), g === !0 && --_, e = s[6], d[7] = {}, d[7].ref = "livetv", m = +(t.page === "livetv"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[7].alpha = m, p = d[7].is || "LiveTv", r[7], typeof p == "string") {
				if (r[7] = n.components && n.components[p] || r[p], !r[7]) throw Error("Component \"LiveTv\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[7] = p);
			if (s[7] = r[7].call(null, { props: d[7] }, s[6], t), s[7][Symbol.for("slots")][0] ? (e = s[7][Symbol.for("slots")][0], h = s[7], g = !0) : e = s[7][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[8] = n.components && n.components.Soccer || r.Soccer, v[8].prepare !== void 0 && v[8].prepare(), e = s[1], l[8] = {}, s[8] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[8].holder = !0, l[8].interactive = v[8].needsInteractive, l[8].alpha = +(t.page === "soccer"), f[8] = [], v[8] !== void 0 && v[8][Symbol.for("config")].props !== void 0) {
				let e = v[8][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[8][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[8][n], f[8].push(n));
				}
			}
			if (s[8].populate(l[8]), g === !0 && --_, e = s[8], d[9] = {}, d[9].ref = "soccer", m = +(t.page === "soccer"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[9].alpha = m, p = d[9].is || "Soccer", r[9], typeof p == "string") {
				if (r[9] = n.components && n.components[p] || r[p], !r[9]) throw Error("Component \"Soccer\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[9] = p);
			if (s[9] = r[9].call(null, { props: d[9] }, s[8], t), s[9][Symbol.for("slots")][0] ? (e = s[9][Symbol.for("slots")][0], h = s[9], g = !0) : e = s[9][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[10] = n.components && n.components.Settings || r.Settings, v[10].prepare !== void 0 && v[10].prepare(), e = s[1], l[10] = {}, s[10] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[10].holder = !0, l[10].interactive = v[10].needsInteractive, l[10].alpha = +(t.page === "settings"), f[10] = [], v[10] !== void 0 && v[10][Symbol.for("config")].props !== void 0) {
				let e = v[10][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[10][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[10][n], f[10].push(n));
				}
			}
			if (s[10].populate(l[10]), g === !0 && --_, e = s[10], d[11] = {}, d[11].ref = "settings", m = +(t.page === "settings"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[11].alpha = m, p = d[11].is || "Settings", r[11], typeof p == "string") {
				if (r[11] = n.components && n.components[p] || r[p], !r[11]) throw Error("Component \"Settings\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[11] = p);
			if (s[11] = r[11].call(null, { props: d[11] }, s[10], t), s[11][Symbol.for("slots")][0] ? (e = s[11][Symbol.for("slots")][0], h = s[11], g = !0) : e = s[11][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[12] = n.components && n.components.Title || r.Title, v[12].prepare !== void 0 && v[12].prepare(), e = s[1], l[12] = {}, s[12] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[12].holder = !0, l[12].interactive = v[12].needsInteractive, l[12].alpha = +(t.page === "title"), f[12] = [], v[12] !== void 0 && v[12][Symbol.for("config")].props !== void 0) {
				let e = v[12][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[12][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[12][n], f[12].push(n));
				}
			}
			if (s[12].populate(l[12]), g === !0 && --_, e = s[12], d[13] = {}, d[13].ref = "title", m = +(t.page === "title"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[13].alpha = m, p = d[13].is || "Title", r[13], typeof p == "string") {
				if (r[13] = n.components && n.components[p] || r[p], !r[13]) throw Error("Component \"Title\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[13] = p);
			if (s[13] = r[13].call(null, { props: d[13] }, s[12], t), s[13][Symbol.for("slots")][0] ? (e = s[13][Symbol.for("slots")][0], h = s[13], g = !0) : e = s[13][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), v[14] = n.components && n.components.Player || r.Player, v[14].prepare !== void 0 && v[14].prepare(), e = s[0], l[14] = {}, s[14] = this.element({ parent: e || "root" }, g === !0 ? h : t), l[14].holder = !0, l[14].interactive = v[14].needsInteractive, l[14].alpha = +(t.page === "player"), f[14] = [], v[14] !== void 0 && v[14][Symbol.for("config")].props !== void 0) {
				let e = v[14][Symbol.for("config")].props;
				Array.isArray(e) === !1 && (e = Object.keys(v[14][Symbol.for("config")].props));
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					c.indexOf(n) === -1 && (delete l[14][n], f[14].push(n));
				}
			}
			if (s[14].populate(l[14]), g === !0 && --_, e = s[14], d[15] = {}, d[15].ref = "player", m = +(t.page === "player"), Array.isArray(m) === !0 && (m = a(m).slice(0)), d[15].alpha = m, p = d[15].is || "Player", r[15], typeof p == "string") {
				if (r[15] = n.components && n.components[p] || r[p], !r[15]) throw Error("Component \"Player\" not found");
			} else typeof p == "function" && p[Symbol.for("isComponent")] === !0 && (r[15] = p);
			return s[15] = r[15].call(null, { props: d[15] }, s[14], t), s[15][Symbol.for("slots")][0] ? (e = s[15][Symbol.for("slots")][0], h = s[15], g = !0) : e = s[15][Symbol.for("children")][0], g === !0 && _ === 0 && (g = !1), {
				elms: s,
				cleanup: () => {
					m = null, h = null, e = null, v[2] = null, d[3] = null, r[3] = null, v[4] = null, d[5] = null, r[5] = null, v[6] = null, d[7] = null, r[7] = null, v[8] = null, d[9] = null, r[9] = null, v[10] = null, d[11] = null, r[11] = null, v[12] = null, d[13] = null, r[13] = null, v[14] = null, d[15] = null, r[15] = null, t = null, v.length = 0, s.length = 0, r.length = 0, l.length = 0, u.length = 0, d.length = 0, f.length = 0;
				},
				skips: f
			};
		},
		effects: [
			function(e, t, n, r, i, a, o) {
				t[1].set("scale", e.rtl ? "{x: -1, y: 1}" : 1);
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[2] === void 0 || a[2].indexOf("alpha") === -1) && t[2].set("alpha", +(e.page === "home"));
			},
			function(e, t, n, r, i, a, o) {
				t[3][Symbol.for("props")].alpha = +(e.page === "home");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[4] === void 0 || a[4].indexOf("alpha") === -1) && t[4].set("alpha", +(e.page === "catalog"));
			},
			function(e, t, n, r, i, a, o) {
				t[5][Symbol.for("props")].alpha = +(e.page === "catalog");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[6] === void 0 || a[6].indexOf("alpha") === -1) && t[6].set("alpha", +(e.page === "livetv"));
			},
			function(e, t, n, r, i, a, o) {
				t[7][Symbol.for("props")].alpha = +(e.page === "livetv");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[8] === void 0 || a[8].indexOf("alpha") === -1) && t[8].set("alpha", +(e.page === "soccer"));
			},
			function(e, t, n, r, i, a, o) {
				t[9][Symbol.for("props")].alpha = +(e.page === "soccer");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[10] === void 0 || a[10].indexOf("alpha") === -1) && t[10].set("alpha", +(e.page === "settings"));
			},
			function(e, t, n, r, i, a, o) {
				t[11][Symbol.for("props")].alpha = +(e.page === "settings");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[12] === void 0 || a[12].indexOf("alpha") === -1) && t[12].set("alpha", +(e.page === "title"));
			},
			function(e, t, n, r, i, a, o) {
				t[13][Symbol.for("props")].alpha = +(e.page === "title");
			},
			function(e, t, n, r, i, a, o) {
				(a === void 0 || a[14] === void 0 || a[14].indexOf("alpha") === -1) && t[14].set("alpha", +(e.page === "player"));
			},
			function(e, t, n, r, i, a, o) {
				t[15][Symbol.for("props")].alpha = +(e.page === "player");
			}
		],
		context: {},
		usesHoverState: !1
	},
	state() {
		return {
			page: "home",
			rtl: (window.S || {}).lang === "ar" || (() => {
				try {
					return (0, eval)("S").lang === "ar";
				} catch {
					return !1;
				}
			})()
		};
	},
	hooks: { ready() {
		window.LumioFast && (window.LumioFast.app = this);
		let e = this.$select("home");
		e && e.$focus();
	} },
	methods: { front(e) {
		this.page = e;
		let t = this.$select(e);
		return t && t.retheme && t.retheme(), t && t.$focus(), t;
	} },
	input: { intercept(e) {
		return nm() ? void 0 : e;
	} }
});
// src/index.js
window.lumioRead = () => {};
var im = document.createElement("div");
im.id = "fasthome", document.body.appendChild(im);
var am = im.clientWidth || 1280, Q = am / 1920, om = document.createElement("div");
om.id = "fasttrailer", om.style.cssText = `position:absolute;left:${96 * Q}px;top:${600 * Q}px;width:${587 * Q}px;height:${330 * Q}px;border-radius:${16 * Q}px;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .6s;z-index:5`, im.appendChild(om);
var sm = null, cm = 0, lm = null, um = document.createElement("div");
um.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2", um.setAttribute("aria-hidden", "true"), im.appendChild(um);
var dm = null, fm = 0, pm = /* @__PURE__ */ new Map(), mm = (e) => {
	try {
		return (0, eval)(e);
	} catch {
		return;
	}
}, hm = (mm("S") || {}).lang === "ar", gm = (e, t) => hm ? 1920 - e - t : e, _m = null;
if (hm) {
	let e = (e) => {
		for (let t = e.props.parent; t; t = t.props.parent) if (t.props.scaleX < 0) return !0;
		return !1;
	}, t = (t) => (t.props.texture != null || t instanceof rt) && e(t);
	for (let e of [_e, rt]) {
		let n = e.prototype.updateLocalTransform;
		e.prototype.updateLocalTransform = function() {
			n.call(this), this.__flip = t(this), this.__flip && (this.localTransform.translate(this.props.w, 0).scale(-1, 1), this._localIsTranslate = !1);
		};
	}
	let n = _e.prototype.updateLocalTranslation;
	_e.prototype.updateLocalTranslation = function() {
		return this.__flip ? this.updateLocalTransform() : n.call(this);
	};
	let r = Object.getOwnPropertyDescriptor(_e.prototype, "texture");
	Object.defineProperty(_e.prototype, "texture", {
		get: r.get,
		set(e) {
			r.set.call(this, e), this.setUpdateType(2);
		},
		configurable: !0
	});
}
{
	let e = _e.prototype.updateLocalTransform;
	_e.prototype.updateLocalTransform = function() {
		return _m ||= this.stage, e.call(this);
	};
}
var $ = window.LumioFast = {
	active: !1,
	home: null,
	app: null,
	page: "home",
	menu: !1,
	front(e, t, n) {
		$.enchantOff(), $.trailerOff(), $.sceneOff(), $.tileScenes([]), $.tileScenes([], "live"), $.tileScenes([], "cat"), im.classList.add("on"), document.documentElement.classList.add("fast-on"), $.active = !0, $.page = e, $.menu = !!t, $.nav(e !== "catalog" && e !== "title" || !!t);
		let r = () => {
			let t = $.app && $.app.front(e);
			t ? n(t) : setTimeout(r, 50);
		};
		r();
	},
	show(e) {
		$.front("home", e, (t) => {
			t.arrive(e), t.fx();
		});
	},
	showLive(e) {
		$.front("livetv", e, (t) => t.arrive(e));
	},
	showSoccer(e) {
		$.front("soccer", e, (t) => t.arrive(e));
	},
	showSettings(e) {
		$.front("settings", e, (t) => t.arrive(e));
	},
	showTitle(e, t) {
		$.front("title", !1, (n) => n.open(e, t));
	},
	showCatalog(e, t) {
		$.front("catalog", !1, (n) => n.open(e, t));
	},
	showSearch(e) {
		$.front("catalog", e, (t) => t.openSearch(e));
	},
	showLibrary(e, t) {
		$.front("catalog", t, (n) => n.openLibrary(e, t));
	},
	asleep: !1,
	async enchant(e, t, n) {
		$.enchantOff();
		let r = fm, i = await mm("loadHP")().catch(() => null);
		if (!i || r !== fm || !n()) return 0;
		um.innerHTML = "<div style=\"position:absolute;left:0;right:0;top:0;height:83%\"></div><div style=\"position:absolute;z-index:6;transform-origin:0 0\">" + mm("playPill")(Object.assign({}, e, {
			progress: e.progress || null,
			cls: "hero-pp"
		})) + "</div>";
		let a = um.lastChild, o = a.firstChild;
		o.tabIndex = -1;
		let s = t.h * Q / (o.offsetHeight || 54), c = Math.round(o.offsetWidth * s / Q);
		return Object.assign(a.style, {
			left: gm(t.x, c) * Q + "px",
			top: t.y * Q + "px",
			transform: `scale(${s})`
		}), dm = i.mount(um.firstChild, o), c;
	},
	enchantCast() {
		let e = um.querySelector(".hp-play");
		e && e.dispatchEvent(new Event("focus"));
	},
	enchantOff() {
		fm++, dm && dm.destroy(), dm = null, um.innerHTML = "";
	},
	playing: !1,
	ctl: !1,
	playerOn() {
		if ($.playing || !$.app) return;
		$.enchantOff(), $.trailerOff(), $.sceneOff(), $.tileScenes([]), $.tileScenes([], "live"), $.tileScenes([], "cat"), $.playing = !0, $.was = {
			page: $.app.page,
			fast: $.page
		}, $.page = "player", im.style.visibility = "", document.documentElement.classList.add("fast-player");
		let e = $.app.front("player");
		e && e.start(), setTimeout(() => {
			try {
				$.playing && _m && _m.cleanup(!0);
			} catch {}
		}, 400);
	},
	playerOff() {
		if (!$.playing) return;
		$.offAt = Date.now(), $.player && $.player.hide(), $.playing = !1, $.ctl = !1, document.documentElement.classList.remove("fast-player", "fast-ctl"), im.style.visibility = "";
		let e = $.was || {
			page: "home",
			fast: "home"
		};
		$.app.front(e.page), $.page = e.fast, $.active && $.page === "home" && $.home && ($.home.fx(), $.home.wake()), $.active && $.page === "title" && $.title && $.title.refresh();
	},
	controls(e) {
		$.ctl = !!e, document.documentElement.classList.toggle("fast-ctl", !!e), $.playing && (im.style.visibility = e ? "" : "hidden");
	},
	playerKey(e) {
		$.playing && $.player && $.player.key(e);
	},
	sleep(e) {
		$.asleep = !!e, e && ($.enchantOff(), $.trailerOff(), $.sceneOff(), $.tileScenes([]), $.tileScenes([], "live"), $.tileScenes([], "cat")), im.style.visibility = e ? "hidden" : "", !e && $.active && $.page === "home" && $.home && ($.home.fx(), $.home.wake()), !e && $.active && $.page === "title" && $.title && $.title.refresh();
	},
	holdMenu(e) {
		let t = ((e) => {
			try {
				return (0, eval)(e);
			} catch {
				return;
			}
		})("openPosterMenu");
		if (!t || !e || !e.id) return;
		let n = document.getElementById("fasthold");
		n || (n = document.createElement("div"), n.id = "fasthold", n.className = "poster", n.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px", document.body.appendChild(n)), Object.assign(n.dataset, {
			type: e.type,
			id: String(e.id),
			title: e.title || "",
			poster: e.raw && e.raw.poster_path || "",
			year: e.year || "",
			cont: e.progress > 0 ? "1" : "",
			from: "",
			k: e.type + "-" + e.id
		}), t(n);
		let r = setInterval(() => {
			document.querySelector(".pop-bg, .lift-bg") || (clearInterval(r), $.page === "home" && $.home && $.home.refresh && $.home.refresh());
		}, 400);
	},
	nav(e) {
		document.documentElement.classList.toggle("fast-nav", !!e);
	},
	toMenu(e) {
		$.menu = !0, $.nav(!0), $.trailerOff(), window.LumioTV && window.LumioTV.focusTab && window.LumioTV.focusTab(e);
	},
	fromMenu() {
		$.menu = !1;
		let e = document.activeElement;
		e && e.blur && e.blur();
		let t = $.app && $.app.$select($.page);
		t && (t.$focus(), t.fromMenu && t.fromMenu());
	},
	async trailerFor(e, t, n) {
		$.trailerOff();
		let r = Object.assign({
			x: 96,
			y: 600,
			w: 587,
			h: 330,
			r: 16,
			under: !1
		}, n);
		Object.assign(om.style, {
			left: gm(r.x, r.w) * Q + "px",
			top: r.y * Q + "px",
			width: r.w * Q + "px",
			height: r.h * Q + "px",
			borderRadius: r.r * Q + "px",
			zIndex: r.under ? -1 : 5
		});
		let i = ++cm, a = (mm("S") || {}).trailers || "sound";
		if (a === "off" || (await new Promise((e) => setTimeout(e, Math.max(1100, 5e3 - (Date.now() - ($.offAt || 0))))), i !== cm || !t())) return;
		let o = await mm("api").details(e.type, e.id).catch(() => null), s = o && mm("bestTrailer")(o.videos);
		s && i === cm && t() && (sm = mm("mountTrailer")(om, s, {
			muted: a === "muted",
			onPlay: () => {
				i === cm && (om.style.opacity = 1, r.onPlay && r.onPlay());
			},
			onEnd: () => {
				$.trailerOff(), r.onEnd && r.onEnd();
			}
		}), sm.el.style.cssText = "position:absolute;left:50%;top:50%;width:100%;height:100%;border:0;transform:translate(-50%,-50%) scale(1.36)");
	},
	scene(e) {
		$.sceneOff();
		let t = window.GenreScenes;
		e && t && t.has(e) && (lm = document.createElement("canvas"), lm.style.cssText = `position:absolute;left:0;top:0;width:${1920 * Q}px;height:${440 * Q}px;pointer-events:none;transition:opacity .3s;z-index:4`, im.appendChild(lm), t.attach(lm, e, 0));
	},
	tileScenes(e, t = "home") {
		let n = window.GenreScenes;
		if (!n) return;
		let r = /* @__PURE__ */ new Set();
		for (let i of e) {
			if (!n.has(i.scene)) continue;
			let e = t + "|" + i.k;
			r.add(e);
			let a = pm.get(e), o = `translate(${gm(i.x, i.w || 400) * Q}px, ${i.y * Q}px)`;
			if (a) a.style.transform = o;
			else {
				if (a = document.createElement("canvas"), a.style.cssText = `position:absolute;left:0;top:0;width:${(i.w || 400) * Q}px;height:${(i.h || 225) * Q}px;border-radius:${(i.r || 18) * Q}px;pointer-events:none;z-index:3;transform:${o}`, im.appendChild(a), n.attach(a, i.scene, i.i), pm.set(e, a), i.label || i.name) {
					let t = document.createElement("div"), n = a;
					if (t.style.cssText = a.style.cssText.replace("z-index:3", "z-index:3;overflow:hidden"), n.style.transform = "none", n.style.left = "0", n.style.top = "0", n.style.zIndex = "1", im.replaceChild(t, n), t.appendChild(n), i.label) {
						let e = new Image();
						e.style.cssText = `position:absolute;z-index:2;${hm ? "right" : "left"}:${14 * Q}px;bottom:${11 * Q}px;height:auto;width:auto;max-width:none;transform-origin:${hm ? "right" : "left"} bottom;transform:scale(${Q / 2})`, e.src = i.label, t.appendChild(e);
					} else {
						let e = document.createElement("div");
						e.style.cssText = `position:absolute;z-index:2;left:0;right:0;bottom:0;padding:${40 * Q}px ${20 * Q}px ${16 * Q}px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;font-family:lumio,Roboto,sans-serif;line-height:1.15;text-shadow:0 1px 3px rgba(0,0,0,.6)`;
						let n = document.createElement("div"), r = document.createElement("div");
						n.style.cssText = `font-weight:700;font-size:${30 * Q}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis`, r.style.cssText = `font-size:${18 * Q}px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis`, n.textContent = i.name, r.textContent = i.sub || "", e.appendChild(n), i.sub && e.appendChild(r), t.appendChild(e);
					}
					pm.set(e, t), a = t;
				}
				a.offsetWidth, a.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1)";
			}
		}
		for (let [e, n] of pm) e.startsWith(t + "|") && !r.has(e) && (n.remove(), pm.delete(e));
	},
	sceneShow(e) {
		lm && (lm.style.opacity = +!!e);
	},
	sceneOff() {
		lm && lm.remove(), lm = null;
	},
	trailerOff() {
		if (cm++, om.style.opacity = 0, sm) {
			try {
				sm.stop();
			} catch {}
			sm = null;
		}
		om.innerHTML = "";
	},
	hide() {
		$.enchantOff(), $.trailerOff(), $.sceneOff(), $.tileScenes([]), $.tileScenes([], "live"), $.tileScenes([], "cat"), $.active = !1, $.menu = !1, $.nav(!1), im.classList.remove("on"), document.documentElement.classList.remove("fast-on");
	}
}, vm = mm("S") || {}, ym = {
	premium: "inter",
	clear: "atkinson",
	poster: "inter",
	rounded: "nunito",
	wide: "sora"
}[vm.englishFont] || "inter", bm = ym === "atkinson" ? [[400, "1 550"], [700, "551 1000"]] : [
	[400, "1 450"],
	[500, "451 600"],
	[700, "601 1000"]
], xm = (e, t) => new URL(
	/* @vite-ignore */
	`../../fonts/Lumio-${e}-${t}.ttf`,
	import.meta.url
).href, Sm = xm(ym, 400), Cm = "U+0000-024F, U+2000-206F, U+20AC, U+2122, U+2190-2193, U+2212, U+2605";
for (let [e, t] of bm) try {
	let n = new FontFace("lumio", "url(" + xm(ym, e) + ")", {
		unicodeRange: Cm,
		weight: t
	});
	document.fonts.add(n), await n.load();
} catch {}
var wm = /[A-Za-z\u00C0-\u024F]|[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, Tm = (e) => {
	let t = wm.exec(String(e));
	return t ? /[A-Za-z\u00C0-\u024F]/.test(t[0]) ? "ltr" : "rtl" : (mm("S") || {}).lang === "ar" ? "rtl" : "ltr";
};
for (let e of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) {
	if (!e || e.prototype.__lumio) continue;
	let t = (e, t) => {
		e.textAlign === "start" && (e.textAlign = "left"), e.direction = Tm(t);
	}, n = e.prototype.fillText, r = e.prototype.strokeText;
	e.prototype.fillText = function(...e) {
		return t(this, e[0]), n.apply(this, e);
	}, e.prototype.strokeText = function(...e) {
		return t(this, e[0]), r.apply(this, e);
	}, e.prototype.__lumio = !0;
}
var Em = [
	"plex",
	"kufi",
	"almarai",
	"readex",
	"alex"
].includes(vm.arabicFont) ? vm.arabicFont : "plex", Dm = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F", Om = Em === "almarai" ? [
	[400, "1 550"],
	[700, "551 750"],
	[800, "751 1000"]
] : [
	[400, "1 450"],
	[500, "451 600"],
	[700, "601 1000"]
];
for (let [e, t] of Om) try {
	let n = new FontFace("lumio", "url(" + xm(Em, e) + ")", {
		unicodeRange: Dm,
		weight: t
	});
	document.fonts.add(n), vm.lang === "ar" && await n.load();
} catch {}
var km = 0, Am = !1, jm = 0, Mm = ".sheet, .qp, .pop-bg, .lift-bg, .trailer-full, .welcome, .docbox, .wx", Nm = () => $.playing ? $.ctl && !document.querySelector(Mm) : $.active && !$.menu && !$.asleep && !document.querySelector(".player, " + Mm);
addEventListener("keydown", (e) => {
	e.keyCode === 13 && !e.fastOk && Nm() && (e.stopImmediatePropagation(), e.preventDefault(), km || (km = Date.now(), Am = !1, jm = setTimeout(() => {
		Am = !0;
		let e = $.app && $.app.$select($.page);
		e && e.hold && e.hold();
	}, 650)));
}, !0), addEventListener("keyup", (e) => {
	if (e.keyCode !== 13 || !km) return;
	clearTimeout(jm);
	let t = Am;
	if (km = 0, Am = !1, t || !Nm()) return;
	let n = new KeyboardEvent("keydown", {
		key: "Enter",
		code: "Enter",
		keyCode: 13,
		which: 13,
		bubbles: !0
	});
	Object.defineProperty(n, "keyCode", { get: () => 13 }), Object.defineProperty(n, "which", { get: () => 13 }), n.fastOk = !0, document.dispatchEvent(n);
}, !0), Iu.Launch(rm, im, {
	w: 1920,
	h: 1080,
	pixelRatio: Q,
	renderQuality: Math.max(1, 1920 / am),
	canvasColor: "transparent",
	defaultFont: "lumio",
	fonts: [{
		family: "lumio",
		type: "web",
		file: Sm
	}],
	keymap: Object.assign({
		10009: "back",
		8: "back",
		27: "back",
		13: "enter",
		403: "red",
		415: "play",
		10252: "play"
	}, hm ? {
		37: "right",
		39: "left"
	} : {}),
	viewportMargin: 400,
	gpuMemory: {
		max: 140,
		target: .7,
		cleanupInterval: 3e3,
		baseline: 25
	},
	debugLevel: 0,
	announcer: !1,
	enableMouse: !1,
	inspector: !1
});
