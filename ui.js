
/*! jQuery v3.7.1 | (c) OpenJS Foundation and other contributors | jquery.org/license */
!function (e, t) { "use strict"; "object" == typeof module && "object" == typeof module.exports ? module.exports = e.document ? t(e, !0) : function (e) { if (!e.document) throw new Error("jQuery requires a window with a document"); return t(e) } : t(e) }("undefined" != typeof window ? window : this, function (ie, e) { "use strict"; var oe = [], r = Object.getPrototypeOf, ae = oe.slice, g = oe.flat ? function (e) { return oe.flat.call(e) } : function (e) { return oe.concat.apply([], e) }, s = oe.push, se = oe.indexOf, n = {}, i = n.toString, ue = n.hasOwnProperty, o = ue.toString, a = o.call(Object), le = {}, v = function (e) { return "function" == typeof e && "number" != typeof e.nodeType && "function" != typeof e.item }, y = function (e) { return null != e && e === e.window }, C = ie.document, u = { type: !0, src: !0, nonce: !0, noModule: !0 }; function m(e, t, n) { var r, i, o = (n = n || C).createElement("script"); if (o.text = e, t) for (r in u) (i = t[r] || t.getAttribute && t.getAttribute(r)) && o.setAttribute(r, i); n.head.appendChild(o).parentNode.removeChild(o) } function x(e) { return null == e ? e + "" : "object" == typeof e || "function" == typeof e ? n[i.call(e)] || "object" : typeof e } var t = "3.7.1", l = /HTML$/i, ce = function (e, t) { return new ce.fn.init(e, t) }; function c(e) { var t = !!e && "length" in e && e.length, n = x(e); return !v(e) && !y(e) && ("array" === n || 0 === t || "number" == typeof t && 0 < t && t - 1 in e) } function fe(e, t) { return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase() } ce.fn = ce.prototype = { jquery: t, constructor: ce, length: 0, toArray: function () { return ae.call(this) }, get: function (e) { return null == e ? ae.call(this) : e < 0 ? this[e + this.length] : this[e] }, pushStack: function (e) { var t = ce.merge(this.constructor(), e); return t.prevObject = this, t }, each: function (e) { return ce.each(this, e) }, map: function (n) { return this.pushStack(ce.map(this, function (e, t) { return n.call(e, t, e) })) }, slice: function () { return this.pushStack(ae.apply(this, arguments)) }, first: function () { return this.eq(0) }, last: function () { return this.eq(-1) }, even: function () { return this.pushStack(ce.grep(this, function (e, t) { return (t + 1) % 2 })) }, odd: function () { return this.pushStack(ce.grep(this, function (e, t) { return t % 2 })) }, eq: function (e) { var t = this.length, n = +e + (e < 0 ? t : 0); return this.pushStack(0 <= n && n < t ? [this[n]] : []) }, end: function () { return this.prevObject || this.constructor() }, push: s, sort: oe.sort, splice: oe.splice }, ce.extend = ce.fn.extend = function () { var e, t, n, r, i, o, a = arguments[0] || {}, s = 1, u = arguments.length, l = !1; for ("boolean" == typeof a && (l = a, a = arguments[s] || {}, s++), "object" == typeof a || v(a) || (a = {}), s === u && (a = this, s--); s < u; s++)if (null != (e = arguments[s])) for (t in e) r = e[t], "__proto__" !== t && a !== r && (l && r && (ce.isPlainObject(r) || (i = Array.isArray(r))) ? (n = a[t], o = i && !Array.isArray(n) ? [] : i || ce.isPlainObject(n) ? n : {}, i = !1, a[t] = ce.extend(l, o, r)) : void 0 !== r && (a[t] = r)); return a }, ce.extend({ expando: "jQuery" + (t + Math.random()).replace(/\D/g, ""), isReady: !0, error: function (e) { throw new Error(e) }, noop: function () { }, isPlainObject: function (e) { var t, n; return !(!e || "[object Object]" !== i.call(e)) && (!(t = r(e)) || "function" == typeof (n = ue.call(t, "constructor") && t.constructor) && o.call(n) === a) }, isEmptyObject: function (e) { var t; for (t in e) return !1; return !0 }, globalEval: function (e, t, n) { m(e, { nonce: t && t.nonce }, n) }, each: function (e, t) { var n, r = 0; if (c(e)) { for (n = e.length; r < n; r++)if (!1 === t.call(e[r], r, e[r])) break } else for (r in e) if (!1 === t.call(e[r], r, e[r])) break; return e }, text: function (e) { var t, n = "", r = 0, i = e.nodeType; if (!i) while (t = e[r++]) n += ce.text(t); return 1 === i || 11 === i ? e.textContent : 9 === i ? e.documentElement.textContent : 3 === i || 4 === i ? e.nodeValue : n }, makeArray: function (e, t) { var n = t || []; return null != e && (c(Object(e)) ? ce.merge(n, "string" == typeof e ? [e] : e) : s.call(n, e)), n }, inArray: function (e, t, n) { return null == t ? -1 : se.call(t, e, n) }, isXMLDoc: function (e) { var t = e && e.namespaceURI, n = e && (e.ownerDocument || e).documentElement; return !l.test(t || n && n.nodeName || "HTML") }, merge: function (e, t) { for (var n = +t.length, r = 0, i = e.length; r < n; r++)e[i++] = t[r]; return e.length = i, e }, grep: function (e, t, n) { for (var r = [], i = 0, o = e.length, a = !n; i < o; i++)!t(e[i], i) !== a && r.push(e[i]); return r }, map: function (e, t, n) { var r, i, o = 0, a = []; if (c(e)) for (r = e.length; o < r; o++)null != (i = t(e[o], o, n)) && a.push(i); else for (o in e) null != (i = t(e[o], o, n)) && a.push(i); return g(a) }, guid: 1, support: le }), "function" == typeof Symbol && (ce.fn[Symbol.iterator] = oe[Symbol.iterator]), ce.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function (e, t) { n["[object " + t + "]"] = t.toLowerCase() }); var pe = oe.pop, de = oe.sort, he = oe.splice, ge = "[\\x20\\t\\r\\n\\f]", ve = new RegExp("^" + ge + "+|((?:^|[^\\\\])(?:\\\\.)*)" + ge + "+$", "g"); ce.contains = function (e, t) { var n = t && t.parentNode; return e === n || !(!n || 1 !== n.nodeType || !(e.contains ? e.contains(n) : e.compareDocumentPosition && 16 & e.compareDocumentPosition(n))) }; var f = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g; function p(e, t) { return t ? "\0" === e ? "\ufffd" : e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " " : "\\" + e } ce.escapeSelector = function (e) { return (e + "").replace(f, p) }; var ye = C, me = s; !function () { var e, b, w, o, a, T, r, C, d, i, k = me, S = ce.expando, E = 0, n = 0, s = W(), c = W(), u = W(), h = W(), l = function (e, t) { return e === t && (a = !0), 0 }, f = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", t = "(?:\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+", p = "\\[" + ge + "*(" + t + ")(?:" + ge + "*([*^$|!~]?=)" + ge + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + t + "))|)" + ge + "*\\]", g = ":(" + t + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + p + ")*)|.*)\\)|)", v = new RegExp(ge + "+", "g"), y = new RegExp("^" + ge + "*," + ge + "*"), m = new RegExp("^" + ge + "*([>+~]|" + ge + ")" + ge + "*"), x = new RegExp(ge + "|>"), j = new RegExp(g), A = new RegExp("^" + t + "$"), D = { ID: new RegExp("^#(" + t + ")"), CLASS: new RegExp("^\\.(" + t + ")"), TAG: new RegExp("^(" + t + "|[*])"), ATTR: new RegExp("^" + p), PSEUDO: new RegExp("^" + g), CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + ge + "*(even|odd|(([+-]|)(\\d*)n|)" + ge + "*(?:([+-]|)" + ge + "*(\\d+)|))" + ge + "*\\)|)", "i"), bool: new RegExp("^(?:" + f + ")$", "i"), needsContext: new RegExp("^" + ge + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + ge + "*((?:-\\d)?\\d*)" + ge + "*\\)|)(?=[^-]|$)", "i") }, N = /^(?:input|select|textarea|button)$/i, q = /^h\d$/i, L = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, H = /[+~]/, O = new RegExp("\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\([^\\r\\n\\f])", "g"), P = function (e, t) { var n = "0x" + e.slice(1) - 65536; return t || (n < 0 ? String.fromCharCode(n + 65536) : String.fromCharCode(n >> 10 | 55296, 1023 & n | 56320)) }, M = function () { V() }, R = J(function (e) { return !0 === e.disabled && fe(e, "fieldset") }, { dir: "parentNode", next: "legend" }); try { k.apply(oe = ae.call(ye.childNodes), ye.childNodes), oe[ye.childNodes.length].nodeType } catch (e) { k = { apply: function (e, t) { me.apply(e, ae.call(t)) }, call: function (e) { me.apply(e, ae.call(arguments, 1)) } } } function I(t, e, n, r) { var i, o, a, s, u, l, c, f = e && e.ownerDocument, p = e ? e.nodeType : 9; if (n = n || [], "string" != typeof t || !t || 1 !== p && 9 !== p && 11 !== p) return n; if (!r && (V(e), e = e || T, C)) { if (11 !== p && (u = L.exec(t))) if (i = u[1]) { if (9 === p) { if (!(a = e.getElementById(i))) return n; if (a.id === i) return k.call(n, a), n } else if (f && (a = f.getElementById(i)) && I.contains(e, a) && a.id === i) return k.call(n, a), n } else { if (u[2]) return k.apply(n, e.getElementsByTagName(t)), n; if ((i = u[3]) && e.getElementsByClassName) return k.apply(n, e.getElementsByClassName(i)), n } if (!(h[t + " "] || d && d.test(t))) { if (c = t, f = e, 1 === p && (x.test(t) || m.test(t))) { (f = H.test(t) && U(e.parentNode) || e) == e && le.scope || ((s = e.getAttribute("id")) ? s = ce.escapeSelector(s) : e.setAttribute("id", s = S)), o = (l = Y(t)).length; while (o--) l[o] = (s ? "#" + s : ":scope") + " " + Q(l[o]); c = l.join(",") } try { return k.apply(n, f.querySelectorAll(c)), n } catch (e) { h(t, !0) } finally { s === S && e.removeAttribute("id") } } } return re(t.replace(ve, "$1"), e, n, r) } function W() { var r = []; return function e(t, n) { return r.push(t + " ") > b.cacheLength && delete e[r.shift()], e[t + " "] = n } } function F(e) { return e[S] = !0, e } function $(e) { var t = T.createElement("fieldset"); try { return !!e(t) } catch (e) { return !1 } finally { t.parentNode && t.parentNode.removeChild(t), t = null } } function B(t) { return function (e) { return fe(e, "input") && e.type === t } } function _(t) { return function (e) { return (fe(e, "input") || fe(e, "button")) && e.type === t } } function z(t) { return function (e) { return "form" in e ? e.parentNode && !1 === e.disabled ? "label" in e ? "label" in e.parentNode ? e.parentNode.disabled === t : e.disabled === t : e.isDisabled === t || e.isDisabled !== !t && R(e) === t : e.disabled === t : "label" in e && e.disabled === t } } function X(a) { return F(function (o) { return o = +o, F(function (e, t) { var n, r = a([], e.length, o), i = r.length; while (i--) e[n = r[i]] && (e[n] = !(t[n] = e[n])) }) }) } function U(e) { return e && "undefined" != typeof e.getElementsByTagName && e } function V(e) { var t, n = e ? e.ownerDocument || e : ye; return n != T && 9 === n.nodeType && n.documentElement && (r = (T = n).documentElement, C = !ce.isXMLDoc(T), i = r.matches || r.webkitMatchesSelector || r.msMatchesSelector, r.msMatchesSelector && ye != T && (t = T.defaultView) && t.top !== t && t.addEventListener("unload", M), le.getById = $(function (e) { return r.appendChild(e).id = ce.expando, !T.getElementsByName || !T.getElementsByName(ce.expando).length }), le.disconnectedMatch = $(function (e) { return i.call(e, "*") }), le.scope = $(function () { return T.querySelectorAll(":scope") }), le.cssHas = $(function () { try { return T.querySelector(":has(*,:jqfake)"), !1 } catch (e) { return !0 } }), le.getById ? (b.filter.ID = function (e) { var t = e.replace(O, P); return function (e) { return e.getAttribute("id") === t } }, b.find.ID = function (e, t) { if ("undefined" != typeof t.getElementById && C) { var n = t.getElementById(e); return n ? [n] : [] } }) : (b.filter.ID = function (e) { var n = e.replace(O, P); return function (e) { var t = "undefined" != typeof e.getAttributeNode && e.getAttributeNode("id"); return t && t.value === n } }, b.find.ID = function (e, t) { if ("undefined" != typeof t.getElementById && C) { var n, r, i, o = t.getElementById(e); if (o) { if ((n = o.getAttributeNode("id")) && n.value === e) return [o]; i = t.getElementsByName(e), r = 0; while (o = i[r++]) if ((n = o.getAttributeNode("id")) && n.value === e) return [o] } return [] } }), b.find.TAG = function (e, t) { return "undefined" != typeof t.getElementsByTagName ? t.getElementsByTagName(e) : t.querySelectorAll(e) }, b.find.CLASS = function (e, t) { if ("undefined" != typeof t.getElementsByClassName && C) return t.getElementsByClassName(e) }, d = [], $(function (e) { var t; r.appendChild(e).innerHTML = "<a id='" + S + "' href='' disabled='disabled'></a><select id='" + S + "-\r\\' disabled='disabled'><option selected=''></option></select>", e.querySelectorAll("[selected]").length || d.push("\\[" + ge + "*(?:value|" + f + ")"), e.querySelectorAll("[id~=" + S + "-]").length || d.push("~="), e.querySelectorAll("a#" + S + "+*").length || d.push(".#.+[+~]"), e.querySelectorAll(":checked").length || d.push(":checked"), (t = T.createElement("input")).setAttribute("type", "hidden"), e.appendChild(t).setAttribute("name", "D"), r.appendChild(e).disabled = !0, 2 !== e.querySelectorAll(":disabled").length && d.push(":enabled", ":disabled"), (t = T.createElement("input")).setAttribute("name", ""), e.appendChild(t), e.querySelectorAll("[name='']").length || d.push("\\[" + ge + "*name" + ge + "*=" + ge + "*(?:''|\"\")") }), le.cssHas || d.push(":has"), d = d.length && new RegExp(d.join("|")), l = function (e, t) { if (e === t) return a = !0, 0; var n = !e.compareDocumentPosition - !t.compareDocumentPosition; return n || (1 & (n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1) || !le.sortDetached && t.compareDocumentPosition(e) === n ? e === T || e.ownerDocument == ye && I.contains(ye, e) ? -1 : t === T || t.ownerDocument == ye && I.contains(ye, t) ? 1 : o ? se.call(o, e) - se.call(o, t) : 0 : 4 & n ? -1 : 1) }), T } for (e in I.matches = function (e, t) { return I(e, null, null, t) }, I.matchesSelector = function (e, t) { if (V(e), C && !h[t + " "] && (!d || !d.test(t))) try { var n = i.call(e, t); if (n || le.disconnectedMatch || e.document && 11 !== e.document.nodeType) return n } catch (e) { h(t, !0) } return 0 < I(t, T, null, [e]).length }, I.contains = function (e, t) { return (e.ownerDocument || e) != T && V(e), ce.contains(e, t) }, I.attr = function (e, t) { (e.ownerDocument || e) != T && V(e); var n = b.attrHandle[t.toLowerCase()], r = n && ue.call(b.attrHandle, t.toLowerCase()) ? n(e, t, !C) : void 0; return void 0 !== r ? r : e.getAttribute(t) }, I.error = function (e) { throw new Error("Syntax error, unrecognized expression: " + e) }, ce.uniqueSort = function (e) { var t, n = [], r = 0, i = 0; if (a = !le.sortStable, o = !le.sortStable && ae.call(e, 0), de.call(e, l), a) { while (t = e[i++]) t === e[i] && (r = n.push(i)); while (r--) he.call(e, n[r], 1) } return o = null, e }, ce.fn.uniqueSort = function () { return this.pushStack(ce.uniqueSort(ae.apply(this))) }, (b = ce.expr = { cacheLength: 50, createPseudo: F, match: D, attrHandle: {}, find: {}, relative: { ">": { dir: "parentNode", first: !0 }, " ": { dir: "parentNode" }, "+": { dir: "previousSibling", first: !0 }, "~": { dir: "previousSibling" } }, preFilter: { ATTR: function (e) { return e[1] = e[1].replace(O, P), e[3] = (e[3] || e[4] || e[5] || "").replace(O, P), "~=" === e[2] && (e[3] = " " + e[3] + " "), e.slice(0, 4) }, CHILD: function (e) { return e[1] = e[1].toLowerCase(), "nth" === e[1].slice(0, 3) ? (e[3] || I.error(e[0]), e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * ("even" === e[3] || "odd" === e[3])), e[5] = +(e[7] + e[8] || "odd" === e[3])) : e[3] && I.error(e[0]), e }, PSEUDO: function (e) { var t, n = !e[6] && e[2]; return D.CHILD.test(e[0]) ? null : (e[3] ? e[2] = e[4] || e[5] || "" : n && j.test(n) && (t = Y(n, !0)) && (t = n.indexOf(")", n.length - t) - n.length) && (e[0] = e[0].slice(0, t), e[2] = n.slice(0, t)), e.slice(0, 3)) } }, filter: { TAG: function (e) { var t = e.replace(O, P).toLowerCase(); return "*" === e ? function () { return !0 } : function (e) { return fe(e, t) } }, CLASS: function (e) { var t = s[e + " "]; return t || (t = new RegExp("(^|" + ge + ")" + e + "(" + ge + "|$)")) && s(e, function (e) { return t.test("string" == typeof e.className && e.className || "undefined" != typeof e.getAttribute && e.getAttribute("class") || "") }) }, ATTR: function (n, r, i) { return function (e) { var t = I.attr(e, n); return null == t ? "!=" === r : !r || (t += "", "=" === r ? t === i : "!=" === r ? t !== i : "^=" === r ? i && 0 === t.indexOf(i) : "*=" === r ? i && -1 < t.indexOf(i) : "$=" === r ? i && t.slice(-i.length) === i : "~=" === r ? -1 < (" " + t.replace(v, " ") + " ").indexOf(i) : "|=" === r && (t === i || t.slice(0, i.length + 1) === i + "-")) } }, CHILD: function (d, e, t, h, g) { var v = "nth" !== d.slice(0, 3), y = "last" !== d.slice(-4), m = "of-type" === e; return 1 === h && 0 === g ? function (e) { return !!e.parentNode } : function (e, t, n) { var r, i, o, a, s, u = v !== y ? "nextSibling" : "previousSibling", l = e.parentNode, c = m && e.nodeName.toLowerCase(), f = !n && !m, p = !1; if (l) { if (v) { while (u) { o = e; while (o = o[u]) if (m ? fe(o, c) : 1 === o.nodeType) return !1; s = u = "only" === d && !s && "nextSibling" } return !0 } if (s = [y ? l.firstChild : l.lastChild], y && f) { p = (a = (r = (i = l[S] || (l[S] = {}))[d] || [])[0] === E && r[1]) && r[2], o = a && l.childNodes[a]; while (o = ++a && o && o[u] || (p = a = 0) || s.pop()) if (1 === o.nodeType && ++p && o === e) { i[d] = [E, a, p]; break } } else if (f && (p = a = (r = (i = e[S] || (e[S] = {}))[d] || [])[0] === E && r[1]), !1 === p) while (o = ++a && o && o[u] || (p = a = 0) || s.pop()) if ((m ? fe(o, c) : 1 === o.nodeType) && ++p && (f && ((i = o[S] || (o[S] = {}))[d] = [E, p]), o === e)) break; return (p -= g) === h || p % h == 0 && 0 <= p / h } } }, PSEUDO: function (e, o) { var t, a = b.pseudos[e] || b.setFilters[e.toLowerCase()] || I.error("unsupported pseudo: " + e); return a[S] ? a(o) : 1 < a.length ? (t = [e, e, "", o], b.setFilters.hasOwnProperty(e.toLowerCase()) ? F(function (e, t) { var n, r = a(e, o), i = r.length; while (i--) e[n = se.call(e, r[i])] = !(t[n] = r[i]) }) : function (e) { return a(e, 0, t) }) : a } }, pseudos: { not: F(function (e) { var r = [], i = [], s = ne(e.replace(ve, "$1")); return s[S] ? F(function (e, t, n, r) { var i, o = s(e, null, r, []), a = e.length; while (a--) (i = o[a]) && (e[a] = !(t[a] = i)) }) : function (e, t, n) { return r[0] = e, s(r, null, n, i), r[0] = null, !i.pop() } }), has: F(function (t) { return function (e) { return 0 < I(t, e).length } }), contains: F(function (t) { return t = t.replace(O, P), function (e) { return -1 < (e.textContent || ce.text(e)).indexOf(t) } }), lang: F(function (n) { return A.test(n || "") || I.error("unsupported lang: " + n), n = n.replace(O, P).toLowerCase(), function (e) { var t; do { if (t = C ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang")) return (t = t.toLowerCase()) === n || 0 === t.indexOf(n + "-") } while ((e = e.parentNode) && 1 === e.nodeType); return !1 } }), target: function (e) { var t = ie.location && ie.location.hash; return t && t.slice(1) === e.id }, root: function (e) { return e === r }, focus: function (e) { return e === function () { try { return T.activeElement } catch (e) { } }() && T.hasFocus() && !!(e.type || e.href || ~e.tabIndex) }, enabled: z(!1), disabled: z(!0), checked: function (e) { return fe(e, "input") && !!e.checked || fe(e, "option") && !!e.selected }, selected: function (e) { return e.parentNode && e.parentNode.selectedIndex, !0 === e.selected }, empty: function (e) { for (e = e.firstChild; e; e = e.nextSibling)if (e.nodeType < 6) return !1; return !0 }, parent: function (e) { return !b.pseudos.empty(e) }, header: function (e) { return q.test(e.nodeName) }, input: function (e) { return N.test(e.nodeName) }, button: function (e) { return fe(e, "input") && "button" === e.type || fe(e, "button") }, text: function (e) { var t; return fe(e, "input") && "text" === e.type && (null == (t = e.getAttribute("type")) || "text" === t.toLowerCase()) }, first: X(function () { return [0] }), last: X(function (e, t) { return [t - 1] }), eq: X(function (e, t, n) { return [n < 0 ? n + t : n] }), even: X(function (e, t) { for (var n = 0; n < t; n += 2)e.push(n); return e }), odd: X(function (e, t) { for (var n = 1; n < t; n += 2)e.push(n); return e }), lt: X(function (e, t, n) { var r; for (r = n < 0 ? n + t : t < n ? t : n; 0 <= --r;)e.push(r); return e }), gt: X(function (e, t, n) { for (var r = n < 0 ? n + t : n; ++r < t;)e.push(r); return e }) } }).pseudos.nth = b.pseudos.eq, { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 }) b.pseudos[e] = B(e); for (e in { submit: !0, reset: !0 }) b.pseudos[e] = _(e); function G() { } function Y(e, t) { var n, r, i, o, a, s, u, l = c[e + " "]; if (l) return t ? 0 : l.slice(0); a = e, s = [], u = b.preFilter; while (a) { for (o in n && !(r = y.exec(a)) || (r && (a = a.slice(r[0].length) || a), s.push(i = [])), n = !1, (r = m.exec(a)) && (n = r.shift(), i.push({ value: n, type: r[0].replace(ve, " ") }), a = a.slice(n.length)), b.filter) !(r = D[o].exec(a)) || u[o] && !(r = u[o](r)) || (n = r.shift(), i.push({ value: n, type: o, matches: r }), a = a.slice(n.length)); if (!n) break } return t ? a.length : a ? I.error(e) : c(e, s).slice(0) } function Q(e) { for (var t = 0, n = e.length, r = ""; t < n; t++)r += e[t].value; return r } function J(a, e, t) { var s = e.dir, u = e.next, l = u || s, c = t && "parentNode" === l, f = n++; return e.first ? function (e, t, n) { while (e = e[s]) if (1 === e.nodeType || c) return a(e, t, n); return !1 } : function (e, t, n) { var r, i, o = [E, f]; if (n) { while (e = e[s]) if ((1 === e.nodeType || c) && a(e, t, n)) return !0 } else while (e = e[s]) if (1 === e.nodeType || c) if (i = e[S] || (e[S] = {}), u && fe(e, u)) e = e[s] || e; else { if ((r = i[l]) && r[0] === E && r[1] === f) return o[2] = r[2]; if ((i[l] = o)[2] = a(e, t, n)) return !0 } return !1 } } function K(i) { return 1 < i.length ? function (e, t, n) { var r = i.length; while (r--) if (!i[r](e, t, n)) return !1; return !0 } : i[0] } function Z(e, t, n, r, i) { for (var o, a = [], s = 0, u = e.length, l = null != t; s < u; s++)(o = e[s]) && (n && !n(o, r, i) || (a.push(o), l && t.push(s))); return a } function ee(d, h, g, v, y, e) { return v && !v[S] && (v = ee(v)), y && !y[S] && (y = ee(y, e)), F(function (e, t, n, r) { var i, o, a, s, u = [], l = [], c = t.length, f = e || function (e, t, n) { for (var r = 0, i = t.length; r < i; r++)I(e, t[r], n); return n }(h || "*", n.nodeType ? [n] : n, []), p = !d || !e && h ? f : Z(f, u, d, n, r); if (g ? g(p, s = y || (e ? d : c || v) ? [] : t, n, r) : s = p, v) { i = Z(s, l), v(i, [], n, r), o = i.length; while (o--) (a = i[o]) && (s[l[o]] = !(p[l[o]] = a)) } if (e) { if (y || d) { if (y) { i = [], o = s.length; while (o--) (a = s[o]) && i.push(p[o] = a); y(null, s = [], i, r) } o = s.length; while (o--) (a = s[o]) && -1 < (i = y ? se.call(e, a) : u[o]) && (e[i] = !(t[i] = a)) } } else s = Z(s === t ? s.splice(c, s.length) : s), y ? y(null, t, s, r) : k.apply(t, s) }) } function te(e) { for (var i, t, n, r = e.length, o = b.relative[e[0].type], a = o || b.relative[" "], s = o ? 1 : 0, u = J(function (e) { return e === i }, a, !0), l = J(function (e) { return -1 < se.call(i, e) }, a, !0), c = [function (e, t, n) { var r = !o && (n || t != w) || ((i = t).nodeType ? u(e, t, n) : l(e, t, n)); return i = null, r }]; s < r; s++)if (t = b.relative[e[s].type]) c = [J(K(c), t)]; else { if ((t = b.filter[e[s].type].apply(null, e[s].matches))[S]) { for (n = ++s; n < r; n++)if (b.relative[e[n].type]) break; return ee(1 < s && K(c), 1 < s && Q(e.slice(0, s - 1).concat({ value: " " === e[s - 2].type ? "*" : "" })).replace(ve, "$1"), t, s < n && te(e.slice(s, n)), n < r && te(e = e.slice(n)), n < r && Q(e)) } c.push(t) } return K(c) } function ne(e, t) { var n, v, y, m, x, r, i = [], o = [], a = u[e + " "]; if (!a) { t || (t = Y(e)), n = t.length; while (n--) (a = te(t[n]))[S] ? i.push(a) : o.push(a); (a = u(e, (v = o, m = 0 < (y = i).length, x = 0 < v.length, r = function (e, t, n, r, i) { var o, a, s, u = 0, l = "0", c = e && [], f = [], p = w, d = e || x && b.find.TAG("*", i), h = E += null == p ? 1 : Math.random() || .1, g = d.length; for (i && (w = t == T || t || i); l !== g && null != (o = d[l]); l++) { if (x && o) { a = 0, t || o.ownerDocument == T || (V(o), n = !C); while (s = v[a++]) if (s(o, t || T, n)) { k.call(r, o); break } i && (E = h) } m && ((o = !s && o) && u--, e && c.push(o)) } if (u += l, m && l !== u) { a = 0; while (s = y[a++]) s(c, f, t, n); if (e) { if (0 < u) while (l--) c[l] || f[l] || (f[l] = pe.call(r)); f = Z(f) } k.apply(r, f), i && !e && 0 < f.length && 1 < u + y.length && ce.uniqueSort(r) } return i && (E = h, w = p), c }, m ? F(r) : r))).selector = e } return a } function re(e, t, n, r) { var i, o, a, s, u, l = "function" == typeof e && e, c = !r && Y(e = l.selector || e); if (n = n || [], 1 === c.length) { if (2 < (o = c[0] = c[0].slice(0)).length && "ID" === (a = o[0]).type && 9 === t.nodeType && C && b.relative[o[1].type]) { if (!(t = (b.find.ID(a.matches[0].replace(O, P), t) || [])[0])) return n; l && (t = t.parentNode), e = e.slice(o.shift().value.length) } i = D.needsContext.test(e) ? 0 : o.length; while (i--) { if (a = o[i], b.relative[s = a.type]) break; if ((u = b.find[s]) && (r = u(a.matches[0].replace(O, P), H.test(o[0].type) && U(t.parentNode) || t))) { if (o.splice(i, 1), !(e = r.length && Q(o))) return k.apply(n, r), n; break } } } return (l || ne(e, c))(r, t, !C, n, !t || H.test(e) && U(t.parentNode) || t), n } G.prototype = b.filters = b.pseudos, b.setFilters = new G, le.sortStable = S.split("").sort(l).join("") === S, V(), le.sortDetached = $(function (e) { return 1 & e.compareDocumentPosition(T.createElement("fieldset")) }), ce.find = I, ce.expr[":"] = ce.expr.pseudos, ce.unique = ce.uniqueSort, I.compile = ne, I.select = re, I.setDocument = V, I.tokenize = Y, I.escape = ce.escapeSelector, I.getText = ce.text, I.isXML = ce.isXMLDoc, I.selectors = ce.expr, I.support = ce.support, I.uniqueSort = ce.uniqueSort }(); var d = function (e, t, n) { var r = [], i = void 0 !== n; while ((e = e[t]) && 9 !== e.nodeType) if (1 === e.nodeType) { if (i && ce(e).is(n)) break; r.push(e) } return r }, h = function (e, t) { for (var n = []; e; e = e.nextSibling)1 === e.nodeType && e !== t && n.push(e); return n }, b = ce.expr.match.needsContext, w = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i; function T(e, n, r) { return v(n) ? ce.grep(e, function (e, t) { return !!n.call(e, t, e) !== r }) : n.nodeType ? ce.grep(e, function (e) { return e === n !== r }) : "string" != typeof n ? ce.grep(e, function (e) { return -1 < se.call(n, e) !== r }) : ce.filter(n, e, r) } ce.filter = function (e, t, n) { var r = t[0]; return n && (e = ":not(" + e + ")"), 1 === t.length && 1 === r.nodeType ? ce.find.matchesSelector(r, e) ? [r] : [] : ce.find.matches(e, ce.grep(t, function (e) { return 1 === e.nodeType })) }, ce.fn.extend({ find: function (e) { var t, n, r = this.length, i = this; if ("string" != typeof e) return this.pushStack(ce(e).filter(function () { for (t = 0; t < r; t++)if (ce.contains(i[t], this)) return !0 })); for (n = this.pushStack([]), t = 0; t < r; t++)ce.find(e, i[t], n); return 1 < r ? ce.uniqueSort(n) : n }, filter: function (e) { return this.pushStack(T(this, e || [], !1)) }, not: function (e) { return this.pushStack(T(this, e || [], !0)) }, is: function (e) { return !!T(this, "string" == typeof e && b.test(e) ? ce(e) : e || [], !1).length } }); var k, S = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/; (ce.fn.init = function (e, t, n) { var r, i; if (!e) return this; if (n = n || k, "string" == typeof e) { if (!(r = "<" === e[0] && ">" === e[e.length - 1] && 3 <= e.length ? [null, e, null] : S.exec(e)) || !r[1] && t) return !t || t.jquery ? (t || n).find(e) : this.constructor(t).find(e); if (r[1]) { if (t = t instanceof ce ? t[0] : t, ce.merge(this, ce.parseHTML(r[1], t && t.nodeType ? t.ownerDocument || t : C, !0)), w.test(r[1]) && ce.isPlainObject(t)) for (r in t) v(this[r]) ? this[r](t[r]) : this.attr(r, t[r]); return this } return (i = C.getElementById(r[2])) && (this[0] = i, this.length = 1), this } return e.nodeType ? (this[0] = e, this.length = 1, this) : v(e) ? void 0 !== n.ready ? n.ready(e) : e(ce) : ce.makeArray(e, this) }).prototype = ce.fn, k = ce(C); var E = /^(?:parents|prev(?:Until|All))/, j = { children: !0, contents: !0, next: !0, prev: !0 }; function A(e, t) { while ((e = e[t]) && 1 !== e.nodeType); return e } ce.fn.extend({ has: function (e) { var t = ce(e, this), n = t.length; return this.filter(function () { for (var e = 0; e < n; e++)if (ce.contains(this, t[e])) return !0 }) }, closest: function (e, t) { var n, r = 0, i = this.length, o = [], a = "string" != typeof e && ce(e); if (!b.test(e)) for (; r < i; r++)for (n = this[r]; n && n !== t; n = n.parentNode)if (n.nodeType < 11 && (a ? -1 < a.index(n) : 1 === n.nodeType && ce.find.matchesSelector(n, e))) { o.push(n); break } return this.pushStack(1 < o.length ? ce.uniqueSort(o) : o) }, index: function (e) { return e ? "string" == typeof e ? se.call(ce(e), this[0]) : se.call(this, e.jquery ? e[0] : e) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1 }, add: function (e, t) { return this.pushStack(ce.uniqueSort(ce.merge(this.get(), ce(e, t)))) }, addBack: function (e) { return this.add(null == e ? this.prevObject : this.prevObject.filter(e)) } }), ce.each({ parent: function (e) { var t = e.parentNode; return t && 11 !== t.nodeType ? t : null }, parents: function (e) { return d(e, "parentNode") }, parentsUntil: function (e, t, n) { return d(e, "parentNode", n) }, next: function (e) { return A(e, "nextSibling") }, prev: function (e) { return A(e, "previousSibling") }, nextAll: function (e) { return d(e, "nextSibling") }, prevAll: function (e) { return d(e, "previousSibling") }, nextUntil: function (e, t, n) { return d(e, "nextSibling", n) }, prevUntil: function (e, t, n) { return d(e, "previousSibling", n) }, siblings: function (e) { return h((e.parentNode || {}).firstChild, e) }, children: function (e) { return h(e.firstChild) }, contents: function (e) { return null != e.contentDocument && r(e.contentDocument) ? e.contentDocument : (fe(e, "template") && (e = e.content || e), ce.merge([], e.childNodes)) } }, function (r, i) { ce.fn[r] = function (e, t) { var n = ce.map(this, i, e); return "Until" !== r.slice(-5) && (t = e), t && "string" == typeof t && (n = ce.filter(t, n)), 1 < this.length && (j[r] || ce.uniqueSort(n), E.test(r) && n.reverse()), this.pushStack(n) } }); var D = /[^\x20\t\r\n\f]+/g; function N(e) { return e } function q(e) { throw e } function L(e, t, n, r) { var i; try { e && v(i = e.promise) ? i.call(e).done(t).fail(n) : e && v(i = e.then) ? i.call(e, t, n) : t.apply(void 0, [e].slice(r)) } catch (e) { n.apply(void 0, [e]) } } ce.Callbacks = function (r) { var e, n; r = "string" == typeof r ? (e = r, n = {}, ce.each(e.match(D) || [], function (e, t) { n[t] = !0 }), n) : ce.extend({}, r); var i, t, o, a, s = [], u = [], l = -1, c = function () { for (a = a || r.once, o = i = !0; u.length; l = -1) { t = u.shift(); while (++l < s.length) !1 === s[l].apply(t[0], t[1]) && r.stopOnFalse && (l = s.length, t = !1) } r.memory || (t = !1), i = !1, a && (s = t ? [] : "") }, f = { add: function () { return s && (t && !i && (l = s.length - 1, u.push(t)), function n(e) { ce.each(e, function (e, t) { v(t) ? r.unique && f.has(t) || s.push(t) : t && t.length && "string" !== x(t) && n(t) }) }(arguments), t && !i && c()), this }, remove: function () { return ce.each(arguments, function (e, t) { var n; while (-1 < (n = ce.inArray(t, s, n))) s.splice(n, 1), n <= l && l-- }), this }, has: function (e) { return e ? -1 < ce.inArray(e, s) : 0 < s.length }, empty: function () { return s && (s = []), this }, disable: function () { return a = u = [], s = t = "", this }, disabled: function () { return !s }, lock: function () { return a = u = [], t || i || (s = t = ""), this }, locked: function () { return !!a }, fireWith: function (e, t) { return a || (t = [e, (t = t || []).slice ? t.slice() : t], u.push(t), i || c()), this }, fire: function () { return f.fireWith(this, arguments), this }, fired: function () { return !!o } }; return f }, ce.extend({ Deferred: function (e) { var o = [["notify", "progress", ce.Callbacks("memory"), ce.Callbacks("memory"), 2], ["resolve", "done", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 1, "rejected"]], i = "pending", a = { state: function () { return i }, always: function () { return s.done(arguments).fail(arguments), this }, "catch": function (e) { return a.then(null, e) }, pipe: function () { var i = arguments; return ce.Deferred(function (r) { ce.each(o, function (e, t) { var n = v(i[t[4]]) && i[t[4]]; s[t[1]](function () { var e = n && n.apply(this, arguments); e && v(e.promise) ? e.promise().progress(r.notify).done(r.resolve).fail(r.reject) : r[t[0] + "With"](this, n ? [e] : arguments) }) }), i = null }).promise() }, then: function (t, n, r) { var u = 0; function l(i, o, a, s) { return function () { var n = this, r = arguments, e = function () { var e, t; if (!(i < u)) { if ((e = a.apply(n, r)) === o.promise()) throw new TypeError("Thenable self-resolution"); t = e && ("object" == typeof e || "function" == typeof e) && e.then, v(t) ? s ? t.call(e, l(u, o, N, s), l(u, o, q, s)) : (u++, t.call(e, l(u, o, N, s), l(u, o, q, s), l(u, o, N, o.notifyWith))) : (a !== N && (n = void 0, r = [e]), (s || o.resolveWith)(n, r)) } }, t = s ? e : function () { try { e() } catch (e) { ce.Deferred.exceptionHook && ce.Deferred.exceptionHook(e, t.error), u <= i + 1 && (a !== q && (n = void 0, r = [e]), o.rejectWith(n, r)) } }; i ? t() : (ce.Deferred.getErrorHook ? t.error = ce.Deferred.getErrorHook() : ce.Deferred.getStackHook && (t.error = ce.Deferred.getStackHook()), ie.setTimeout(t)) } } return ce.Deferred(function (e) { o[0][3].add(l(0, e, v(r) ? r : N, e.notifyWith)), o[1][3].add(l(0, e, v(t) ? t : N)), o[2][3].add(l(0, e, v(n) ? n : q)) }).promise() }, promise: function (e) { return null != e ? ce.extend(e, a) : a } }, s = {}; return ce.each(o, function (e, t) { var n = t[2], r = t[5]; a[t[1]] = n.add, r && n.add(function () { i = r }, o[3 - e][2].disable, o[3 - e][3].disable, o[0][2].lock, o[0][3].lock), n.add(t[3].fire), s[t[0]] = function () { return s[t[0] + "With"](this === s ? void 0 : this, arguments), this }, s[t[0] + "With"] = n.fireWith }), a.promise(s), e && e.call(s, s), s }, when: function (e) { var n = arguments.length, t = n, r = Array(t), i = ae.call(arguments), o = ce.Deferred(), a = function (t) { return function (e) { r[t] = this, i[t] = 1 < arguments.length ? ae.call(arguments) : e, --n || o.resolveWith(r, i) } }; if (n <= 1 && (L(e, o.done(a(t)).resolve, o.reject, !n), "pending" === o.state() || v(i[t] && i[t].then))) return o.then(); while (t--) L(i[t], a(t), o.reject); return o.promise() } }); var H = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/; ce.Deferred.exceptionHook = function (e, t) { ie.console && ie.console.warn && e && H.test(e.name) && ie.console.warn("jQuery.Deferred exception: " + e.message, e.stack, t) }, ce.readyException = function (e) { ie.setTimeout(function () { throw e }) }; var O = ce.Deferred(); function P() { C.removeEventListener("DOMContentLoaded", P), ie.removeEventListener("load", P), ce.ready() } ce.fn.ready = function (e) { return O.then(e)["catch"](function (e) { ce.readyException(e) }), this }, ce.extend({ isReady: !1, readyWait: 1, ready: function (e) { (!0 === e ? --ce.readyWait : ce.isReady) || (ce.isReady = !0) !== e && 0 < --ce.readyWait || O.resolveWith(C, [ce]) } }), ce.ready.then = O.then, "complete" === C.readyState || "loading" !== C.readyState && !C.documentElement.doScroll ? ie.setTimeout(ce.ready) : (C.addEventListener("DOMContentLoaded", P), ie.addEventListener("load", P)); var M = function (e, t, n, r, i, o, a) { var s = 0, u = e.length, l = null == n; if ("object" === x(n)) for (s in i = !0, n) M(e, t, s, n[s], !0, o, a); else if (void 0 !== r && (i = !0, v(r) || (a = !0), l && (a ? (t.call(e, r), t = null) : (l = t, t = function (e, t, n) { return l.call(ce(e), n) })), t)) for (; s < u; s++)t(e[s], n, a ? r : r.call(e[s], s, t(e[s], n))); return i ? e : l ? t.call(e) : u ? t(e[0], n) : o }, R = /^-ms-/, I = /-([a-z])/g; function W(e, t) { return t.toUpperCase() } function F(e) { return e.replace(R, "ms-").replace(I, W) } var $ = function (e) { return 1 === e.nodeType || 9 === e.nodeType || !+e.nodeType }; function B() { this.expando = ce.expando + B.uid++ } B.uid = 1, B.prototype = { cache: function (e) { var t = e[this.expando]; return t || (t = {}, $(e) && (e.nodeType ? e[this.expando] = t : Object.defineProperty(e, this.expando, { value: t, configurable: !0 }))), t }, set: function (e, t, n) { var r, i = this.cache(e); if ("string" == typeof t) i[F(t)] = n; else for (r in t) i[F(r)] = t[r]; return i }, get: function (e, t) { return void 0 === t ? this.cache(e) : e[this.expando] && e[this.expando][F(t)] }, access: function (e, t, n) { return void 0 === t || t && "string" == typeof t && void 0 === n ? this.get(e, t) : (this.set(e, t, n), void 0 !== n ? n : t) }, remove: function (e, t) { var n, r = e[this.expando]; if (void 0 !== r) { if (void 0 !== t) { n = (t = Array.isArray(t) ? t.map(F) : (t = F(t)) in r ? [t] : t.match(D) || []).length; while (n--) delete r[t[n]] } (void 0 === t || ce.isEmptyObject(r)) && (e.nodeType ? e[this.expando] = void 0 : delete e[this.expando]) } }, hasData: function (e) { var t = e[this.expando]; return void 0 !== t && !ce.isEmptyObject(t) } }; var _ = new B, z = new B, X = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, U = /[A-Z]/g; function V(e, t, n) { var r, i; if (void 0 === n && 1 === e.nodeType) if (r = "data-" + t.replace(U, "-$&").toLowerCase(), "string" == typeof (n = e.getAttribute(r))) { try { n = "true" === (i = n) || "false" !== i && ("null" === i ? null : i === +i + "" ? +i : X.test(i) ? JSON.parse(i) : i) } catch (e) { } z.set(e, t, n) } else n = void 0; return n } ce.extend({ hasData: function (e) { return z.hasData(e) || _.hasData(e) }, data: function (e, t, n) { return z.access(e, t, n) }, removeData: function (e, t) { z.remove(e, t) }, _data: function (e, t, n) { return _.access(e, t, n) }, _removeData: function (e, t) { _.remove(e, t) } }), ce.fn.extend({ data: function (n, e) { var t, r, i, o = this[0], a = o && o.attributes; if (void 0 === n) { if (this.length && (i = z.get(o), 1 === o.nodeType && !_.get(o, "hasDataAttrs"))) { t = a.length; while (t--) a[t] && 0 === (r = a[t].name).indexOf("data-") && (r = F(r.slice(5)), V(o, r, i[r])); _.set(o, "hasDataAttrs", !0) } return i } return "object" == typeof n ? this.each(function () { z.set(this, n) }) : M(this, function (e) { var t; if (o && void 0 === e) return void 0 !== (t = z.get(o, n)) ? t : void 0 !== (t = V(o, n)) ? t : void 0; this.each(function () { z.set(this, n, e) }) }, null, e, 1 < arguments.length, null, !0) }, removeData: function (e) { return this.each(function () { z.remove(this, e) }) } }), ce.extend({ queue: function (e, t, n) { var r; if (e) return t = (t || "fx") + "queue", r = _.get(e, t), n && (!r || Array.isArray(n) ? r = _.access(e, t, ce.makeArray(n)) : r.push(n)), r || [] }, dequeue: function (e, t) { t = t || "fx"; var n = ce.queue(e, t), r = n.length, i = n.shift(), o = ce._queueHooks(e, t); "inprogress" === i && (i = n.shift(), r--), i && ("fx" === t && n.unshift("inprogress"), delete o.stop, i.call(e, function () { ce.dequeue(e, t) }, o)), !r && o && o.empty.fire() }, _queueHooks: function (e, t) { var n = t + "queueHooks"; return _.get(e, n) || _.access(e, n, { empty: ce.Callbacks("once memory").add(function () { _.remove(e, [t + "queue", n]) }) }) } }), ce.fn.extend({ queue: function (t, n) { var e = 2; return "string" != typeof t && (n = t, t = "fx", e--), arguments.length < e ? ce.queue(this[0], t) : void 0 === n ? this : this.each(function () { var e = ce.queue(this, t, n); ce._queueHooks(this, t), "fx" === t && "inprogress" !== e[0] && ce.dequeue(this, t) }) }, dequeue: function (e) { return this.each(function () { ce.dequeue(this, e) }) }, clearQueue: function (e) { return this.queue(e || "fx", []) }, promise: function (e, t) { var n, r = 1, i = ce.Deferred(), o = this, a = this.length, s = function () { --r || i.resolveWith(o, [o]) }; "string" != typeof e && (t = e, e = void 0), e = e || "fx"; while (a--) (n = _.get(o[a], e + "queueHooks")) && n.empty && (r++, n.empty.add(s)); return s(), i.promise(t) } }); var G = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source, Y = new RegExp("^(?:([+-])=|)(" + G + ")([a-z%]*)$", "i"), Q = ["Top", "Right", "Bottom", "Left"], J = C.documentElement, K = function (e) { return ce.contains(e.ownerDocument, e) }, Z = { composed: !0 }; J.getRootNode && (K = function (e) { return ce.contains(e.ownerDocument, e) || e.getRootNode(Z) === e.ownerDocument }); var ee = function (e, t) { return "none" === (e = t || e).style.display || "" === e.style.display && K(e) && "none" === ce.css(e, "display") }; function te(e, t, n, r) { var i, o, a = 20, s = r ? function () { return r.cur() } : function () { return ce.css(e, t, "") }, u = s(), l = n && n[3] || (ce.cssNumber[t] ? "" : "px"), c = e.nodeType && (ce.cssNumber[t] || "px" !== l && +u) && Y.exec(ce.css(e, t)); if (c && c[3] !== l) { u /= 2, l = l || c[3], c = +u || 1; while (a--) ce.style(e, t, c + l), (1 - o) * (1 - (o = s() / u || .5)) <= 0 && (a = 0), c /= o; c *= 2, ce.style(e, t, c + l), n = n || [] } return n && (c = +c || +u || 0, i = n[1] ? c + (n[1] + 1) * n[2] : +n[2], r && (r.unit = l, r.start = c, r.end = i)), i } var ne = {}; function re(e, t) { for (var n, r, i, o, a, s, u, l = [], c = 0, f = e.length; c < f; c++)(r = e[c]).style && (n = r.style.display, t ? ("none" === n && (l[c] = _.get(r, "display") || null, l[c] || (r.style.display = "")), "" === r.style.display && ee(r) && (l[c] = (u = a = o = void 0, a = (i = r).ownerDocument, s = i.nodeName, (u = ne[s]) || (o = a.body.appendChild(a.createElement(s)), u = ce.css(o, "display"), o.parentNode.removeChild(o), "none" === u && (u = "block"), ne[s] = u)))) : "none" !== n && (l[c] = "none", _.set(r, "display", n))); for (c = 0; c < f; c++)null != l[c] && (e[c].style.display = l[c]); return e } ce.fn.extend({ show: function () { return re(this, !0) }, hide: function () { return re(this) }, toggle: function (e) { return "boolean" == typeof e ? e ? this.show() : this.hide() : this.each(function () { ee(this) ? ce(this).show() : ce(this).hide() }) } }); var xe, be, we = /^(?:checkbox|radio)$/i, Te = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i, Ce = /^$|^module$|\/(?:java|ecma)script/i; xe = C.createDocumentFragment().appendChild(C.createElement("div")), (be = C.createElement("input")).setAttribute("type", "radio"), be.setAttribute("checked", "checked"), be.setAttribute("name", "t"), xe.appendChild(be), le.checkClone = xe.cloneNode(!0).cloneNode(!0).lastChild.checked, xe.innerHTML = "<textarea>x</textarea>", le.noCloneChecked = !!xe.cloneNode(!0).lastChild.defaultValue, xe.innerHTML = "<option></option>", le.option = !!xe.lastChild; var ke = { thead: [1, "<table>", "</table>"], col: [2, "<table><colgroup>", "</colgroup></table>"], tr: [2, "<table><tbody>", "</tbody></table>"], td: [3, "<table><tbody><tr>", "</tr></tbody></table>"], _default: [0, "", ""] }; function Se(e, t) { var n; return n = "undefined" != typeof e.getElementsByTagName ? e.getElementsByTagName(t || "*") : "undefined" != typeof e.querySelectorAll ? e.querySelectorAll(t || "*") : [], void 0 === t || t && fe(e, t) ? ce.merge([e], n) : n } function Ee(e, t) { for (var n = 0, r = e.length; n < r; n++)_.set(e[n], "globalEval", !t || _.get(t[n], "globalEval")) } ke.tbody = ke.tfoot = ke.colgroup = ke.caption = ke.thead, ke.th = ke.td, le.option || (ke.optgroup = ke.option = [1, "<select multiple='multiple'>", "</select>"]); var je = /<|&#?\w+;/; function Ae(e, t, n, r, i) { for (var o, a, s, u, l, c, f = t.createDocumentFragment(), p = [], d = 0, h = e.length; d < h; d++)if ((o = e[d]) || 0 === o) if ("object" === x(o)) ce.merge(p, o.nodeType ? [o] : o); else if (je.test(o)) { a = a || f.appendChild(t.createElement("div")), s = (Te.exec(o) || ["", ""])[1].toLowerCase(), u = ke[s] || ke._default, a.innerHTML = u[1] + ce.htmlPrefilter(o) + u[2], c = u[0]; while (c--) a = a.lastChild; ce.merge(p, a.childNodes), (a = f.firstChild).textContent = "" } else p.push(t.createTextNode(o)); f.textContent = "", d = 0; while (o = p[d++]) if (r && -1 < ce.inArray(o, r)) i && i.push(o); else if (l = K(o), a = Se(f.appendChild(o), "script"), l && Ee(a), n) { c = 0; while (o = a[c++]) Ce.test(o.type || "") && n.push(o) } return f } var De = /^([^.]*)(?:\.(.+)|)/; function Ne() { return !0 } function qe() { return !1 } function Le(e, t, n, r, i, o) { var a, s; if ("object" == typeof t) { for (s in "string" != typeof n && (r = r || n, n = void 0), t) Le(e, s, n, r, t[s], o); return e } if (null == r && null == i ? (i = n, r = n = void 0) : null == i && ("string" == typeof n ? (i = r, r = void 0) : (i = r, r = n, n = void 0)), !1 === i) i = qe; else if (!i) return e; return 1 === o && (a = i, (i = function (e) { return ce().off(e), a.apply(this, arguments) }).guid = a.guid || (a.guid = ce.guid++)), e.each(function () { ce.event.add(this, t, i, r, n) }) } function He(e, r, t) { t ? (_.set(e, r, !1), ce.event.add(e, r, { namespace: !1, handler: function (e) { var t, n = _.get(this, r); if (1 & e.isTrigger && this[r]) { if (n) (ce.event.special[r] || {}).delegateType && e.stopPropagation(); else if (n = ae.call(arguments), _.set(this, r, n), this[r](), t = _.get(this, r), _.set(this, r, !1), n !== t) return e.stopImmediatePropagation(), e.preventDefault(), t } else n && (_.set(this, r, ce.event.trigger(n[0], n.slice(1), this)), e.stopPropagation(), e.isImmediatePropagationStopped = Ne) } })) : void 0 === _.get(e, r) && ce.event.add(e, r, Ne) } ce.event = { global: {}, add: function (t, e, n, r, i) { var o, a, s, u, l, c, f, p, d, h, g, v = _.get(t); if ($(t)) { n.handler && (n = (o = n).handler, i = o.selector), i && ce.find.matchesSelector(J, i), n.guid || (n.guid = ce.guid++), (u = v.events) || (u = v.events = Object.create(null)), (a = v.handle) || (a = v.handle = function (e) { return "undefined" != typeof ce && ce.event.triggered !== e.type ? ce.event.dispatch.apply(t, arguments) : void 0 }), l = (e = (e || "").match(D) || [""]).length; while (l--) d = g = (s = De.exec(e[l]) || [])[1], h = (s[2] || "").split(".").sort(), d && (f = ce.event.special[d] || {}, d = (i ? f.delegateType : f.bindType) || d, f = ce.event.special[d] || {}, c = ce.extend({ type: d, origType: g, data: r, handler: n, guid: n.guid, selector: i, needsContext: i && ce.expr.match.needsContext.test(i), namespace: h.join(".") }, o), (p = u[d]) || ((p = u[d] = []).delegateCount = 0, f.setup && !1 !== f.setup.call(t, r, h, a) || t.addEventListener && t.addEventListener(d, a)), f.add && (f.add.call(t, c), c.handler.guid || (c.handler.guid = n.guid)), i ? p.splice(p.delegateCount++, 0, c) : p.push(c), ce.event.global[d] = !0) } }, remove: function (e, t, n, r, i) { var o, a, s, u, l, c, f, p, d, h, g, v = _.hasData(e) && _.get(e); if (v && (u = v.events)) { l = (t = (t || "").match(D) || [""]).length; while (l--) if (d = g = (s = De.exec(t[l]) || [])[1], h = (s[2] || "").split(".").sort(), d) { f = ce.event.special[d] || {}, p = u[d = (r ? f.delegateType : f.bindType) || d] || [], s = s[2] && new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)"), a = o = p.length; while (o--) c = p[o], !i && g !== c.origType || n && n.guid !== c.guid || s && !s.test(c.namespace) || r && r !== c.selector && ("**" !== r || !c.selector) || (p.splice(o, 1), c.selector && p.delegateCount--, f.remove && f.remove.call(e, c)); a && !p.length && (f.teardown && !1 !== f.teardown.call(e, h, v.handle) || ce.removeEvent(e, d, v.handle), delete u[d]) } else for (d in u) ce.event.remove(e, d + t[l], n, r, !0); ce.isEmptyObject(u) && _.remove(e, "handle events") } }, dispatch: function (e) { var t, n, r, i, o, a, s = new Array(arguments.length), u = ce.event.fix(e), l = (_.get(this, "events") || Object.create(null))[u.type] || [], c = ce.event.special[u.type] || {}; for (s[0] = u, t = 1; t < arguments.length; t++)s[t] = arguments[t]; if (u.delegateTarget = this, !c.preDispatch || !1 !== c.preDispatch.call(this, u)) { a = ce.event.handlers.call(this, u, l), t = 0; while ((i = a[t++]) && !u.isPropagationStopped()) { u.currentTarget = i.elem, n = 0; while ((o = i.handlers[n++]) && !u.isImmediatePropagationStopped()) u.rnamespace && !1 !== o.namespace && !u.rnamespace.test(o.namespace) || (u.handleObj = o, u.data = o.data, void 0 !== (r = ((ce.event.special[o.origType] || {}).handle || o.handler).apply(i.elem, s)) && !1 === (u.result = r) && (u.preventDefault(), u.stopPropagation())) } return c.postDispatch && c.postDispatch.call(this, u), u.result } }, handlers: function (e, t) { var n, r, i, o, a, s = [], u = t.delegateCount, l = e.target; if (u && l.nodeType && !("click" === e.type && 1 <= e.button)) for (; l !== this; l = l.parentNode || this)if (1 === l.nodeType && ("click" !== e.type || !0 !== l.disabled)) { for (o = [], a = {}, n = 0; n < u; n++)void 0 === a[i = (r = t[n]).selector + " "] && (a[i] = r.needsContext ? -1 < ce(i, this).index(l) : ce.find(i, this, null, [l]).length), a[i] && o.push(r); o.length && s.push({ elem: l, handlers: o }) } return l = this, u < t.length && s.push({ elem: l, handlers: t.slice(u) }), s }, addProp: function (t, e) { Object.defineProperty(ce.Event.prototype, t, { enumerable: !0, configurable: !0, get: v(e) ? function () { if (this.originalEvent) return e(this.originalEvent) } : function () { if (this.originalEvent) return this.originalEvent[t] }, set: function (e) { Object.defineProperty(this, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) } }) }, fix: function (e) { return e[ce.expando] ? e : new ce.Event(e) }, special: { load: { noBubble: !0 }, click: { setup: function (e) { var t = this || e; return we.test(t.type) && t.click && fe(t, "input") && He(t, "click", !0), !1 }, trigger: function (e) { var t = this || e; return we.test(t.type) && t.click && fe(t, "input") && He(t, "click"), !0 }, _default: function (e) { var t = e.target; return we.test(t.type) && t.click && fe(t, "input") && _.get(t, "click") || fe(t, "a") } }, beforeunload: { postDispatch: function (e) { void 0 !== e.result && e.originalEvent && (e.originalEvent.returnValue = e.result) } } } }, ce.removeEvent = function (e, t, n) { e.removeEventListener && e.removeEventListener(t, n) }, ce.Event = function (e, t) { if (!(this instanceof ce.Event)) return new ce.Event(e, t); e && e.type ? (this.originalEvent = e, this.type = e.type, this.isDefaultPrevented = e.defaultPrevented || void 0 === e.defaultPrevented && !1 === e.returnValue ? Ne : qe, this.target = e.target && 3 === e.target.nodeType ? e.target.parentNode : e.target, this.currentTarget = e.currentTarget, this.relatedTarget = e.relatedTarget) : this.type = e, t && ce.extend(this, t), this.timeStamp = e && e.timeStamp || Date.now(), this[ce.expando] = !0 }, ce.Event.prototype = { constructor: ce.Event, isDefaultPrevented: qe, isPropagationStopped: qe, isImmediatePropagationStopped: qe, isSimulated: !1, preventDefault: function () { var e = this.originalEvent; this.isDefaultPrevented = Ne, e && !this.isSimulated && e.preventDefault() }, stopPropagation: function () { var e = this.originalEvent; this.isPropagationStopped = Ne, e && !this.isSimulated && e.stopPropagation() }, stopImmediatePropagation: function () { var e = this.originalEvent; this.isImmediatePropagationStopped = Ne, e && !this.isSimulated && e.stopImmediatePropagation(), this.stopPropagation() } }, ce.each({ altKey: !0, bubbles: !0, cancelable: !0, changedTouches: !0, ctrlKey: !0, detail: !0, eventPhase: !0, metaKey: !0, pageX: !0, pageY: !0, shiftKey: !0, view: !0, "char": !0, code: !0, charCode: !0, key: !0, keyCode: !0, button: !0, buttons: !0, clientX: !0, clientY: !0, offsetX: !0, offsetY: !0, pointerId: !0, pointerType: !0, screenX: !0, screenY: !0, targetTouches: !0, toElement: !0, touches: !0, which: !0 }, ce.event.addProp), ce.each({ focus: "focusin", blur: "focusout" }, function (r, i) { function o(e) { if (C.documentMode) { var t = _.get(this, "handle"), n = ce.event.fix(e); n.type = "focusin" === e.type ? "focus" : "blur", n.isSimulated = !0, t(e), n.target === n.currentTarget && t(n) } else ce.event.simulate(i, e.target, ce.event.fix(e)) } ce.event.special[r] = { setup: function () { var e; if (He(this, r, !0), !C.documentMode) return !1; (e = _.get(this, i)) || this.addEventListener(i, o), _.set(this, i, (e || 0) + 1) }, trigger: function () { return He(this, r), !0 }, teardown: function () { var e; if (!C.documentMode) return !1; (e = _.get(this, i) - 1) ? _.set(this, i, e) : (this.removeEventListener(i, o), _.remove(this, i)) }, _default: function (e) { return _.get(e.target, r) }, delegateType: i }, ce.event.special[i] = { setup: function () { var e = this.ownerDocument || this.document || this, t = C.documentMode ? this : e, n = _.get(t, i); n || (C.documentMode ? this.addEventListener(i, o) : e.addEventListener(r, o, !0)), _.set(t, i, (n || 0) + 1) }, teardown: function () { var e = this.ownerDocument || this.document || this, t = C.documentMode ? this : e, n = _.get(t, i) - 1; n ? _.set(t, i, n) : (C.documentMode ? this.removeEventListener(i, o) : e.removeEventListener(r, o, !0), _.remove(t, i)) } } }), ce.each({ mouseenter: "mouseover", mouseleave: "mouseout", pointerenter: "pointerover", pointerleave: "pointerout" }, function (e, i) { ce.event.special[e] = { delegateType: i, bindType: i, handle: function (e) { var t, n = e.relatedTarget, r = e.handleObj; return n && (n === this || ce.contains(this, n)) || (e.type = r.origType, t = r.handler.apply(this, arguments), e.type = i), t } } }), ce.fn.extend({ on: function (e, t, n, r) { return Le(this, e, t, n, r) }, one: function (e, t, n, r) { return Le(this, e, t, n, r, 1) }, off: function (e, t, n) { var r, i; if (e && e.preventDefault && e.handleObj) return r = e.handleObj, ce(e.delegateTarget).off(r.namespace ? r.origType + "." + r.namespace : r.origType, r.selector, r.handler), this; if ("object" == typeof e) { for (i in e) this.off(i, t, e[i]); return this } return !1 !== t && "function" != typeof t || (n = t, t = void 0), !1 === n && (n = qe), this.each(function () { ce.event.remove(this, e, n, t) }) } }); var Oe = /<script|<style|<link/i, Pe = /checked\s*(?:[^=]|=\s*.checked.)/i, Me = /^\s*<!\[CDATA\[|\]\]>\s*$/g; function Re(e, t) { return fe(e, "table") && fe(11 !== t.nodeType ? t : t.firstChild, "tr") && ce(e).children("tbody")[0] || e } function Ie(e) { return e.type = (null !== e.getAttribute("type")) + "/" + e.type, e } function We(e) { return "true/" === (e.type || "").slice(0, 5) ? e.type = e.type.slice(5) : e.removeAttribute("type"), e } function Fe(e, t) { var n, r, i, o, a, s; if (1 === t.nodeType) { if (_.hasData(e) && (s = _.get(e).events)) for (i in _.remove(t, "handle events"), s) for (n = 0, r = s[i].length; n < r; n++)ce.event.add(t, i, s[i][n]); z.hasData(e) && (o = z.access(e), a = ce.extend({}, o), z.set(t, a)) } } function $e(n, r, i, o) { r = g(r); var e, t, a, s, u, l, c = 0, f = n.length, p = f - 1, d = r[0], h = v(d); if (h || 1 < f && "string" == typeof d && !le.checkClone && Pe.test(d)) return n.each(function (e) { var t = n.eq(e); h && (r[0] = d.call(this, e, t.html())), $e(t, r, i, o) }); if (f && (t = (e = Ae(r, n[0].ownerDocument, !1, n, o)).firstChild, 1 === e.childNodes.length && (e = t), t || o)) { for (s = (a = ce.map(Se(e, "script"), Ie)).length; c < f; c++)u = e, c !== p && (u = ce.clone(u, !0, !0), s && ce.merge(a, Se(u, "script"))), i.call(n[c], u, c); if (s) for (l = a[a.length - 1].ownerDocument, ce.map(a, We), c = 0; c < s; c++)u = a[c], Ce.test(u.type || "") && !_.access(u, "globalEval") && ce.contains(l, u) && (u.src && "module" !== (u.type || "").toLowerCase() ? ce._evalUrl && !u.noModule && ce._evalUrl(u.src, { nonce: u.nonce || u.getAttribute("nonce") }, l) : m(u.textContent.replace(Me, ""), u, l)) } return n } function Be(e, t, n) { for (var r, i = t ? ce.filter(t, e) : e, o = 0; null != (r = i[o]); o++)n || 1 !== r.nodeType || ce.cleanData(Se(r)), r.parentNode && (n && K(r) && Ee(Se(r, "script")), r.parentNode.removeChild(r)); return e } ce.extend({ htmlPrefilter: function (e) { return e }, clone: function (e, t, n) { var r, i, o, a, s, u, l, c = e.cloneNode(!0), f = K(e); if (!(le.noCloneChecked || 1 !== e.nodeType && 11 !== e.nodeType || ce.isXMLDoc(e))) for (a = Se(c), r = 0, i = (o = Se(e)).length; r < i; r++)s = o[r], u = a[r], void 0, "input" === (l = u.nodeName.toLowerCase()) && we.test(s.type) ? u.checked = s.checked : "input" !== l && "textarea" !== l || (u.defaultValue = s.defaultValue); if (t) if (n) for (o = o || Se(e), a = a || Se(c), r = 0, i = o.length; r < i; r++)Fe(o[r], a[r]); else Fe(e, c); return 0 < (a = Se(c, "script")).length && Ee(a, !f && Se(e, "script")), c }, cleanData: function (e) { for (var t, n, r, i = ce.event.special, o = 0; void 0 !== (n = e[o]); o++)if ($(n)) { if (t = n[_.expando]) { if (t.events) for (r in t.events) i[r] ? ce.event.remove(n, r) : ce.removeEvent(n, r, t.handle); n[_.expando] = void 0 } n[z.expando] && (n[z.expando] = void 0) } } }), ce.fn.extend({ detach: function (e) { return Be(this, e, !0) }, remove: function (e) { return Be(this, e) }, text: function (e) { return M(this, function (e) { return void 0 === e ? ce.text(this) : this.empty().each(function () { 1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || (this.textContent = e) }) }, null, e, arguments.length) }, append: function () { return $e(this, arguments, function (e) { 1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || Re(this, e).appendChild(e) }) }, prepend: function () { return $e(this, arguments, function (e) { if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) { var t = Re(this, e); t.insertBefore(e, t.firstChild) } }) }, before: function () { return $e(this, arguments, function (e) { this.parentNode && this.parentNode.insertBefore(e, this) }) }, after: function () { return $e(this, arguments, function (e) { this.parentNode && this.parentNode.insertBefore(e, this.nextSibling) }) }, empty: function () { for (var e, t = 0; null != (e = this[t]); t++)1 === e.nodeType && (ce.cleanData(Se(e, !1)), e.textContent = ""); return this }, clone: function (e, t) { return e = null != e && e, t = null == t ? e : t, this.map(function () { return ce.clone(this, e, t) }) }, html: function (e) { return M(this, function (e) { var t = this[0] || {}, n = 0, r = this.length; if (void 0 === e && 1 === t.nodeType) return t.innerHTML; if ("string" == typeof e && !Oe.test(e) && !ke[(Te.exec(e) || ["", ""])[1].toLowerCase()]) { e = ce.htmlPrefilter(e); try { for (; n < r; n++)1 === (t = this[n] || {}).nodeType && (ce.cleanData(Se(t, !1)), t.innerHTML = e); t = 0 } catch (e) { } } t && this.empty().append(e) }, null, e, arguments.length) }, replaceWith: function () { var n = []; return $e(this, arguments, function (e) { var t = this.parentNode; ce.inArray(this, n) < 0 && (ce.cleanData(Se(this)), t && t.replaceChild(e, this)) }, n) } }), ce.each({ appendTo: "append", prependTo: "prepend", insertBefore: "before", insertAfter: "after", replaceAll: "replaceWith" }, function (e, a) { ce.fn[e] = function (e) { for (var t, n = [], r = ce(e), i = r.length - 1, o = 0; o <= i; o++)t = o === i ? this : this.clone(!0), ce(r[o])[a](t), s.apply(n, t.get()); return this.pushStack(n) } }); var _e = new RegExp("^(" + G + ")(?!px)[a-z%]+$", "i"), ze = /^--/, Xe = function (e) { var t = e.ownerDocument.defaultView; return t && t.opener || (t = ie), t.getComputedStyle(e) }, Ue = function (e, t, n) { var r, i, o = {}; for (i in t) o[i] = e.style[i], e.style[i] = t[i]; for (i in r = n.call(e), t) e.style[i] = o[i]; return r }, Ve = new RegExp(Q.join("|"), "i"); function Ge(e, t, n) { var r, i, o, a, s = ze.test(t), u = e.style; return (n = n || Xe(e)) && (a = n.getPropertyValue(t) || n[t], s && a && (a = a.replace(ve, "$1") || void 0), "" !== a || K(e) || (a = ce.style(e, t)), !le.pixelBoxStyles() && _e.test(a) && Ve.test(t) && (r = u.width, i = u.minWidth, o = u.maxWidth, u.minWidth = u.maxWidth = u.width = a, a = n.width, u.width = r, u.minWidth = i, u.maxWidth = o)), void 0 !== a ? a + "" : a } function Ye(e, t) { return { get: function () { if (!e()) return (this.get = t).apply(this, arguments); delete this.get } } } !function () { function e() { if (l) { u.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0", l.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%", J.appendChild(u).appendChild(l); var e = ie.getComputedStyle(l); n = "1%" !== e.top, s = 12 === t(e.marginLeft), l.style.right = "60%", o = 36 === t(e.right), r = 36 === t(e.width), l.style.position = "absolute", i = 12 === t(l.offsetWidth / 3), J.removeChild(u), l = null } } function t(e) { return Math.round(parseFloat(e)) } var n, r, i, o, a, s, u = C.createElement("div"), l = C.createElement("div"); l.style && (l.style.backgroundClip = "content-box", l.cloneNode(!0).style.backgroundClip = "", le.clearCloneStyle = "content-box" === l.style.backgroundClip, ce.extend(le, { boxSizingReliable: function () { return e(), r }, pixelBoxStyles: function () { return e(), o }, pixelPosition: function () { return e(), n }, reliableMarginLeft: function () { return e(), s }, scrollboxSize: function () { return e(), i }, reliableTrDimensions: function () { var e, t, n, r; return null == a && (e = C.createElement("table"), t = C.createElement("tr"), n = C.createElement("div"), e.style.cssText = "position:absolute;left:-11111px;border-collapse:separate", t.style.cssText = "box-sizing:content-box;border:1px solid", t.style.height = "1px", n.style.height = "9px", n.style.display = "block", J.appendChild(e).appendChild(t).appendChild(n), r = ie.getComputedStyle(t), a = parseInt(r.height, 10) + parseInt(r.borderTopWidth, 10) + parseInt(r.borderBottomWidth, 10) === t.offsetHeight, J.removeChild(e)), a } })) }(); var Qe = ["Webkit", "Moz", "ms"], Je = C.createElement("div").style, Ke = {}; function Ze(e) { var t = ce.cssProps[e] || Ke[e]; return t || (e in Je ? e : Ke[e] = function (e) { var t = e[0].toUpperCase() + e.slice(1), n = Qe.length; while (n--) if ((e = Qe[n] + t) in Je) return e }(e) || e) } var et = /^(none|table(?!-c[ea]).+)/, tt = { position: "absolute", visibility: "hidden", display: "block" }, nt = { letterSpacing: "0", fontWeight: "400" }; function rt(e, t, n) { var r = Y.exec(t); return r ? Math.max(0, r[2] - (n || 0)) + (r[3] || "px") : t } function it(e, t, n, r, i, o) { var a = "width" === t ? 1 : 0, s = 0, u = 0, l = 0; if (n === (r ? "border" : "content")) return 0; for (; a < 4; a += 2)"margin" === n && (l += ce.css(e, n + Q[a], !0, i)), r ? ("content" === n && (u -= ce.css(e, "padding" + Q[a], !0, i)), "margin" !== n && (u -= ce.css(e, "border" + Q[a] + "Width", !0, i))) : (u += ce.css(e, "padding" + Q[a], !0, i), "padding" !== n ? u += ce.css(e, "border" + Q[a] + "Width", !0, i) : s += ce.css(e, "border" + Q[a] + "Width", !0, i)); return !r && 0 <= o && (u += Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - o - u - s - .5)) || 0), u + l } function ot(e, t, n) { var r = Xe(e), i = (!le.boxSizingReliable() || n) && "border-box" === ce.css(e, "boxSizing", !1, r), o = i, a = Ge(e, t, r), s = "offset" + t[0].toUpperCase() + t.slice(1); if (_e.test(a)) { if (!n) return a; a = "auto" } return (!le.boxSizingReliable() && i || !le.reliableTrDimensions() && fe(e, "tr") || "auto" === a || !parseFloat(a) && "inline" === ce.css(e, "display", !1, r)) && e.getClientRects().length && (i = "border-box" === ce.css(e, "boxSizing", !1, r), (o = s in e) && (a = e[s])), (a = parseFloat(a) || 0) + it(e, t, n || (i ? "border" : "content"), o, r, a) + "px" } function at(e, t, n, r, i) { return new at.prototype.init(e, t, n, r, i) } ce.extend({ cssHooks: { opacity: { get: function (e, t) { if (t) { var n = Ge(e, "opacity"); return "" === n ? "1" : n } } } }, cssNumber: { animationIterationCount: !0, aspectRatio: !0, borderImageSlice: !0, columnCount: !0, flexGrow: !0, flexShrink: !0, fontWeight: !0, gridArea: !0, gridColumn: !0, gridColumnEnd: !0, gridColumnStart: !0, gridRow: !0, gridRowEnd: !0, gridRowStart: !0, lineHeight: !0, opacity: !0, order: !0, orphans: !0, scale: !0, widows: !0, zIndex: !0, zoom: !0, fillOpacity: !0, floodOpacity: !0, stopOpacity: !0, strokeMiterlimit: !0, strokeOpacity: !0 }, cssProps: {}, style: function (e, t, n, r) { if (e && 3 !== e.nodeType && 8 !== e.nodeType && e.style) { var i, o, a, s = F(t), u = ze.test(t), l = e.style; if (u || (t = Ze(s)), a = ce.cssHooks[t] || ce.cssHooks[s], void 0 === n) return a && "get" in a && void 0 !== (i = a.get(e, !1, r)) ? i : l[t]; "string" === (o = typeof n) && (i = Y.exec(n)) && i[1] && (n = te(e, t, i), o = "number"), null != n && n == n && ("number" !== o || u || (n += i && i[3] || (ce.cssNumber[s] ? "" : "px")), le.clearCloneStyle || "" !== n || 0 !== t.indexOf("background") || (l[t] = "inherit"), a && "set" in a && void 0 === (n = a.set(e, n, r)) || (u ? l.setProperty(t, n) : l[t] = n)) } }, css: function (e, t, n, r) { var i, o, a, s = F(t); return ze.test(t) || (t = Ze(s)), (a = ce.cssHooks[t] || ce.cssHooks[s]) && "get" in a && (i = a.get(e, !0, n)), void 0 === i && (i = Ge(e, t, r)), "normal" === i && t in nt && (i = nt[t]), "" === n || n ? (o = parseFloat(i), !0 === n || isFinite(o) ? o || 0 : i) : i } }), ce.each(["height", "width"], function (e, u) { ce.cssHooks[u] = { get: function (e, t, n) { if (t) return !et.test(ce.css(e, "display")) || e.getClientRects().length && e.getBoundingClientRect().width ? ot(e, u, n) : Ue(e, tt, function () { return ot(e, u, n) }) }, set: function (e, t, n) { var r, i = Xe(e), o = !le.scrollboxSize() && "absolute" === i.position, a = (o || n) && "border-box" === ce.css(e, "boxSizing", !1, i), s = n ? it(e, u, n, a, i) : 0; return a && o && (s -= Math.ceil(e["offset" + u[0].toUpperCase() + u.slice(1)] - parseFloat(i[u]) - it(e, u, "border", !1, i) - .5)), s && (r = Y.exec(t)) && "px" !== (r[3] || "px") && (e.style[u] = t, t = ce.css(e, u)), rt(0, t, s) } } }), ce.cssHooks.marginLeft = Ye(le.reliableMarginLeft, function (e, t) { if (t) return (parseFloat(Ge(e, "marginLeft")) || e.getBoundingClientRect().left - Ue(e, { marginLeft: 0 }, function () { return e.getBoundingClientRect().left })) + "px" }), ce.each({ margin: "", padding: "", border: "Width" }, function (i, o) { ce.cssHooks[i + o] = { expand: function (e) { for (var t = 0, n = {}, r = "string" == typeof e ? e.split(" ") : [e]; t < 4; t++)n[i + Q[t] + o] = r[t] || r[t - 2] || r[0]; return n } }, "margin" !== i && (ce.cssHooks[i + o].set = rt) }), ce.fn.extend({ css: function (e, t) { return M(this, function (e, t, n) { var r, i, o = {}, a = 0; if (Array.isArray(t)) { for (r = Xe(e), i = t.length; a < i; a++)o[t[a]] = ce.css(e, t[a], !1, r); return o } return void 0 !== n ? ce.style(e, t, n) : ce.css(e, t) }, e, t, 1 < arguments.length) } }), ((ce.Tween = at).prototype = { constructor: at, init: function (e, t, n, r, i, o) { this.elem = e, this.prop = n, this.easing = i || ce.easing._default, this.options = t, this.start = this.now = this.cur(), this.end = r, this.unit = o || (ce.cssNumber[n] ? "" : "px") }, cur: function () { var e = at.propHooks[this.prop]; return e && e.get ? e.get(this) : at.propHooks._default.get(this) }, run: function (e) { var t, n = at.propHooks[this.prop]; return this.options.duration ? this.pos = t = ce.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration) : this.pos = t = e, this.now = (this.end - this.start) * t + this.start, this.options.step && this.options.step.call(this.elem, this.now, this), n && n.set ? n.set(this) : at.propHooks._default.set(this), this } }).init.prototype = at.prototype, (at.propHooks = { _default: { get: function (e) { var t; return 1 !== e.elem.nodeType || null != e.elem[e.prop] && null == e.elem.style[e.prop] ? e.elem[e.prop] : (t = ce.css(e.elem, e.prop, "")) && "auto" !== t ? t : 0 }, set: function (e) { ce.fx.step[e.prop] ? ce.fx.step[e.prop](e) : 1 !== e.elem.nodeType || !ce.cssHooks[e.prop] && null == e.elem.style[Ze(e.prop)] ? e.elem[e.prop] = e.now : ce.style(e.elem, e.prop, e.now + e.unit) } } }).scrollTop = at.propHooks.scrollLeft = { set: function (e) { e.elem.nodeType && e.elem.parentNode && (e.elem[e.prop] = e.now) } }, ce.easing = { linear: function (e) { return e }, swing: function (e) { return .5 - Math.cos(e * Math.PI) / 2 }, _default: "swing" }, ce.fx = at.prototype.init, ce.fx.step = {}; var st, ut, lt, ct, ft = /^(?:toggle|show|hide)$/, pt = /queueHooks$/; function dt() { ut && (!1 === C.hidden && ie.requestAnimationFrame ? ie.requestAnimationFrame(dt) : ie.setTimeout(dt, ce.fx.interval), ce.fx.tick()) } function ht() { return ie.setTimeout(function () { st = void 0 }), st = Date.now() } function gt(e, t) { var n, r = 0, i = { height: e }; for (t = t ? 1 : 0; r < 4; r += 2 - t)i["margin" + (n = Q[r])] = i["padding" + n] = e; return t && (i.opacity = i.width = e), i } function vt(e, t, n) { for (var r, i = (yt.tweeners[t] || []).concat(yt.tweeners["*"]), o = 0, a = i.length; o < a; o++)if (r = i[o].call(n, t, e)) return r } function yt(o, e, t) { var n, a, r = 0, i = yt.prefilters.length, s = ce.Deferred().always(function () { delete u.elem }), u = function () { if (a) return !1; for (var e = st || ht(), t = Math.max(0, l.startTime + l.duration - e), n = 1 - (t / l.duration || 0), r = 0, i = l.tweens.length; r < i; r++)l.tweens[r].run(n); return s.notifyWith(o, [l, n, t]), n < 1 && i ? t : (i || s.notifyWith(o, [l, 1, 0]), s.resolveWith(o, [l]), !1) }, l = s.promise({ elem: o, props: ce.extend({}, e), opts: ce.extend(!0, { specialEasing: {}, easing: ce.easing._default }, t), originalProperties: e, originalOptions: t, startTime: st || ht(), duration: t.duration, tweens: [], createTween: function (e, t) { var n = ce.Tween(o, l.opts, e, t, l.opts.specialEasing[e] || l.opts.easing); return l.tweens.push(n), n }, stop: function (e) { var t = 0, n = e ? l.tweens.length : 0; if (a) return this; for (a = !0; t < n; t++)l.tweens[t].run(1); return e ? (s.notifyWith(o, [l, 1, 0]), s.resolveWith(o, [l, e])) : s.rejectWith(o, [l, e]), this } }), c = l.props; for (!function (e, t) { var n, r, i, o, a; for (n in e) if (i = t[r = F(n)], o = e[n], Array.isArray(o) && (i = o[1], o = e[n] = o[0]), n !== r && (e[r] = o, delete e[n]), (a = ce.cssHooks[r]) && "expand" in a) for (n in o = a.expand(o), delete e[r], o) n in e || (e[n] = o[n], t[n] = i); else t[r] = i }(c, l.opts.specialEasing); r < i; r++)if (n = yt.prefilters[r].call(l, o, c, l.opts)) return v(n.stop) && (ce._queueHooks(l.elem, l.opts.queue).stop = n.stop.bind(n)), n; return ce.map(c, vt, l), v(l.opts.start) && l.opts.start.call(o, l), l.progress(l.opts.progress).done(l.opts.done, l.opts.complete).fail(l.opts.fail).always(l.opts.always), ce.fx.timer(ce.extend(u, { elem: o, anim: l, queue: l.opts.queue })), l } ce.Animation = ce.extend(yt, { tweeners: { "*": [function (e, t) { var n = this.createTween(e, t); return te(n.elem, e, Y.exec(t), n), n }] }, tweener: function (e, t) { v(e) ? (t = e, e = ["*"]) : e = e.match(D); for (var n, r = 0, i = e.length; r < i; r++)n = e[r], yt.tweeners[n] = yt.tweeners[n] || [], yt.tweeners[n].unshift(t) }, prefilters: [function (e, t, n) { var r, i, o, a, s, u, l, c, f = "width" in t || "height" in t, p = this, d = {}, h = e.style, g = e.nodeType && ee(e), v = _.get(e, "fxshow"); for (r in n.queue || (null == (a = ce._queueHooks(e, "fx")).unqueued && (a.unqueued = 0, s = a.empty.fire, a.empty.fire = function () { a.unqueued || s() }), a.unqueued++, p.always(function () { p.always(function () { a.unqueued--, ce.queue(e, "fx").length || a.empty.fire() }) })), t) if (i = t[r], ft.test(i)) { if (delete t[r], o = o || "toggle" === i, i === (g ? "hide" : "show")) { if ("show" !== i || !v || void 0 === v[r]) continue; g = !0 } d[r] = v && v[r] || ce.style(e, r) } if ((u = !ce.isEmptyObject(t)) || !ce.isEmptyObject(d)) for (r in f && 1 === e.nodeType && (n.overflow = [h.overflow, h.overflowX, h.overflowY], null == (l = v && v.display) && (l = _.get(e, "display")), "none" === (c = ce.css(e, "display")) && (l ? c = l : (re([e], !0), l = e.style.display || l, c = ce.css(e, "display"), re([e]))), ("inline" === c || "inline-block" === c && null != l) && "none" === ce.css(e, "float") && (u || (p.done(function () { h.display = l }), null == l && (c = h.display, l = "none" === c ? "" : c)), h.display = "inline-block")), n.overflow && (h.overflow = "hidden", p.always(function () { h.overflow = n.overflow[0], h.overflowX = n.overflow[1], h.overflowY = n.overflow[2] })), u = !1, d) u || (v ? "hidden" in v && (g = v.hidden) : v = _.access(e, "fxshow", { display: l }), o && (v.hidden = !g), g && re([e], !0), p.done(function () { for (r in g || re([e]), _.remove(e, "fxshow"), d) ce.style(e, r, d[r]) })), u = vt(g ? v[r] : 0, r, p), r in v || (v[r] = u.start, g && (u.end = u.start, u.start = 0)) }], prefilter: function (e, t) { t ? yt.prefilters.unshift(e) : yt.prefilters.push(e) } }), ce.speed = function (e, t, n) { var r = e && "object" == typeof e ? ce.extend({}, e) : { complete: n || !n && t || v(e) && e, duration: e, easing: n && t || t && !v(t) && t }; return ce.fx.off ? r.duration = 0 : "number" != typeof r.duration && (r.duration in ce.fx.speeds ? r.duration = ce.fx.speeds[r.duration] : r.duration = ce.fx.speeds._default), null != r.queue && !0 !== r.queue || (r.queue = "fx"), r.old = r.complete, r.complete = function () { v(r.old) && r.old.call(this), r.queue && ce.dequeue(this, r.queue) }, r }, ce.fn.extend({ fadeTo: function (e, t, n, r) { return this.filter(ee).css("opacity", 0).show().end().animate({ opacity: t }, e, n, r) }, animate: function (t, e, n, r) { var i = ce.isEmptyObject(t), o = ce.speed(e, n, r), a = function () { var e = yt(this, ce.extend({}, t), o); (i || _.get(this, "finish")) && e.stop(!0) }; return a.finish = a, i || !1 === o.queue ? this.each(a) : this.queue(o.queue, a) }, stop: function (i, e, o) { var a = function (e) { var t = e.stop; delete e.stop, t(o) }; return "string" != typeof i && (o = e, e = i, i = void 0), e && this.queue(i || "fx", []), this.each(function () { var e = !0, t = null != i && i + "queueHooks", n = ce.timers, r = _.get(this); if (t) r[t] && r[t].stop && a(r[t]); else for (t in r) r[t] && r[t].stop && pt.test(t) && a(r[t]); for (t = n.length; t--;)n[t].elem !== this || null != i && n[t].queue !== i || (n[t].anim.stop(o), e = !1, n.splice(t, 1)); !e && o || ce.dequeue(this, i) }) }, finish: function (a) { return !1 !== a && (a = a || "fx"), this.each(function () { var e, t = _.get(this), n = t[a + "queue"], r = t[a + "queueHooks"], i = ce.timers, o = n ? n.length : 0; for (t.finish = !0, ce.queue(this, a, []), r && r.stop && r.stop.call(this, !0), e = i.length; e--;)i[e].elem === this && i[e].queue === a && (i[e].anim.stop(!0), i.splice(e, 1)); for (e = 0; e < o; e++)n[e] && n[e].finish && n[e].finish.call(this); delete t.finish }) } }), ce.each(["toggle", "show", "hide"], function (e, r) { var i = ce.fn[r]; ce.fn[r] = function (e, t, n) { return null == e || "boolean" == typeof e ? i.apply(this, arguments) : this.animate(gt(r, !0), e, t, n) } }), ce.each({ slideDown: gt("show"), slideUp: gt("hide"), slideToggle: gt("toggle"), fadeIn: { opacity: "show" }, fadeOut: { opacity: "hide" }, fadeToggle: { opacity: "toggle" } }, function (e, r) { ce.fn[e] = function (e, t, n) { return this.animate(r, e, t, n) } }), ce.timers = [], ce.fx.tick = function () { var e, t = 0, n = ce.timers; for (st = Date.now(); t < n.length; t++)(e = n[t])() || n[t] !== e || n.splice(t--, 1); n.length || ce.fx.stop(), st = void 0 }, ce.fx.timer = function (e) { ce.timers.push(e), ce.fx.start() }, ce.fx.interval = 13, ce.fx.start = function () { ut || (ut = !0, dt()) }, ce.fx.stop = function () { ut = null }, ce.fx.speeds = { slow: 600, fast: 200, _default: 400 }, ce.fn.delay = function (r, e) { return r = ce.fx && ce.fx.speeds[r] || r, e = e || "fx", this.queue(e, function (e, t) { var n = ie.setTimeout(e, r); t.stop = function () { ie.clearTimeout(n) } }) }, lt = C.createElement("input"), ct = C.createElement("select").appendChild(C.createElement("option")), lt.type = "checkbox", le.checkOn = "" !== lt.value, le.optSelected = ct.selected, (lt = C.createElement("input")).value = "t", lt.type = "radio", le.radioValue = "t" === lt.value; var mt, xt = ce.expr.attrHandle; ce.fn.extend({ attr: function (e, t) { return M(this, ce.attr, e, t, 1 < arguments.length) }, removeAttr: function (e) { return this.each(function () { ce.removeAttr(this, e) }) } }), ce.extend({ attr: function (e, t, n) { var r, i, o = e.nodeType; if (3 !== o && 8 !== o && 2 !== o) return "undefined" == typeof e.getAttribute ? ce.prop(e, t, n) : (1 === o && ce.isXMLDoc(e) || (i = ce.attrHooks[t.toLowerCase()] || (ce.expr.match.bool.test(t) ? mt : void 0)), void 0 !== n ? null === n ? void ce.removeAttr(e, t) : i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : (e.setAttribute(t, n + ""), n) : i && "get" in i && null !== (r = i.get(e, t)) ? r : null == (r = ce.find.attr(e, t)) ? void 0 : r) }, attrHooks: { type: { set: function (e, t) { if (!le.radioValue && "radio" === t && fe(e, "input")) { var n = e.value; return e.setAttribute("type", t), n && (e.value = n), t } } } }, removeAttr: function (e, t) { var n, r = 0, i = t && t.match(D); if (i && 1 === e.nodeType) while (n = i[r++]) e.removeAttribute(n) } }), mt = { set: function (e, t, n) { return !1 === t ? ce.removeAttr(e, n) : e.setAttribute(n, n), n } }, ce.each(ce.expr.match.bool.source.match(/\w+/g), function (e, t) { var a = xt[t] || ce.find.attr; xt[t] = function (e, t, n) { var r, i, o = t.toLowerCase(); return n || (i = xt[o], xt[o] = r, r = null != a(e, t, n) ? o : null, xt[o] = i), r } }); var bt = /^(?:input|select|textarea|button)$/i, wt = /^(?:a|area)$/i; function Tt(e) { return (e.match(D) || []).join(" ") } function Ct(e) { return e.getAttribute && e.getAttribute("class") || "" } function kt(e) { return Array.isArray(e) ? e : "string" == typeof e && e.match(D) || [] } ce.fn.extend({ prop: function (e, t) { return M(this, ce.prop, e, t, 1 < arguments.length) }, removeProp: function (e) { return this.each(function () { delete this[ce.propFix[e] || e] }) } }), ce.extend({ prop: function (e, t, n) { var r, i, o = e.nodeType; if (3 !== o && 8 !== o && 2 !== o) return 1 === o && ce.isXMLDoc(e) || (t = ce.propFix[t] || t, i = ce.propHooks[t]), void 0 !== n ? i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : e[t] = n : i && "get" in i && null !== (r = i.get(e, t)) ? r : e[t] }, propHooks: { tabIndex: { get: function (e) { var t = ce.find.attr(e, "tabindex"); return t ? parseInt(t, 10) : bt.test(e.nodeName) || wt.test(e.nodeName) && e.href ? 0 : -1 } } }, propFix: { "for": "htmlFor", "class": "className" } }), le.optSelected || (ce.propHooks.selected = { get: function (e) { var t = e.parentNode; return t && t.parentNode && t.parentNode.selectedIndex, null }, set: function (e) { var t = e.parentNode; t && (t.selectedIndex, t.parentNode && t.parentNode.selectedIndex) } }), ce.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function () { ce.propFix[this.toLowerCase()] = this }), ce.fn.extend({ addClass: function (t) { var e, n, r, i, o, a; return v(t) ? this.each(function (e) { ce(this).addClass(t.call(this, e, Ct(this))) }) : (e = kt(t)).length ? this.each(function () { if (r = Ct(this), n = 1 === this.nodeType && " " + Tt(r) + " ") { for (o = 0; o < e.length; o++)i = e[o], n.indexOf(" " + i + " ") < 0 && (n += i + " "); a = Tt(n), r !== a && this.setAttribute("class", a) } }) : this }, removeClass: function (t) { var e, n, r, i, o, a; return v(t) ? this.each(function (e) { ce(this).removeClass(t.call(this, e, Ct(this))) }) : arguments.length ? (e = kt(t)).length ? this.each(function () { if (r = Ct(this), n = 1 === this.nodeType && " " + Tt(r) + " ") { for (o = 0; o < e.length; o++) { i = e[o]; while (-1 < n.indexOf(" " + i + " ")) n = n.replace(" " + i + " ", " ") } a = Tt(n), r !== a && this.setAttribute("class", a) } }) : this : this.attr("class", "") }, toggleClass: function (t, n) { var e, r, i, o, a = typeof t, s = "string" === a || Array.isArray(t); return v(t) ? this.each(function (e) { ce(this).toggleClass(t.call(this, e, Ct(this), n), n) }) : "boolean" == typeof n && s ? n ? this.addClass(t) : this.removeClass(t) : (e = kt(t), this.each(function () { if (s) for (o = ce(this), i = 0; i < e.length; i++)r = e[i], o.hasClass(r) ? o.removeClass(r) : o.addClass(r); else void 0 !== t && "boolean" !== a || ((r = Ct(this)) && _.set(this, "__className__", r), this.setAttribute && this.setAttribute("class", r || !1 === t ? "" : _.get(this, "__className__") || "")) })) }, hasClass: function (e) { var t, n, r = 0; t = " " + e + " "; while (n = this[r++]) if (1 === n.nodeType && -1 < (" " + Tt(Ct(n)) + " ").indexOf(t)) return !0; return !1 } }); var St = /\r/g; ce.fn.extend({ val: function (n) { var r, e, i, t = this[0]; return arguments.length ? (i = v(n), this.each(function (e) { var t; 1 === this.nodeType && (null == (t = i ? n.call(this, e, ce(this).val()) : n) ? t = "" : "number" == typeof t ? t += "" : Array.isArray(t) && (t = ce.map(t, function (e) { return null == e ? "" : e + "" })), (r = ce.valHooks[this.type] || ce.valHooks[this.nodeName.toLowerCase()]) && "set" in r && void 0 !== r.set(this, t, "value") || (this.value = t)) })) : t ? (r = ce.valHooks[t.type] || ce.valHooks[t.nodeName.toLowerCase()]) && "get" in r && void 0 !== (e = r.get(t, "value")) ? e : "string" == typeof (e = t.value) ? e.replace(St, "") : null == e ? "" : e : void 0 } }), ce.extend({ valHooks: { option: { get: function (e) { var t = ce.find.attr(e, "value"); return null != t ? t : Tt(ce.text(e)) } }, select: { get: function (e) { var t, n, r, i = e.options, o = e.selectedIndex, a = "select-one" === e.type, s = a ? null : [], u = a ? o + 1 : i.length; for (r = o < 0 ? u : a ? o : 0; r < u; r++)if (((n = i[r]).selected || r === o) && !n.disabled && (!n.parentNode.disabled || !fe(n.parentNode, "optgroup"))) { if (t = ce(n).val(), a) return t; s.push(t) } return s }, set: function (e, t) { var n, r, i = e.options, o = ce.makeArray(t), a = i.length; while (a--) ((r = i[a]).selected = -1 < ce.inArray(ce.valHooks.option.get(r), o)) && (n = !0); return n || (e.selectedIndex = -1), o } } } }), ce.each(["radio", "checkbox"], function () { ce.valHooks[this] = { set: function (e, t) { if (Array.isArray(t)) return e.checked = -1 < ce.inArray(ce(e).val(), t) } }, le.checkOn || (ce.valHooks[this].get = function (e) { return null === e.getAttribute("value") ? "on" : e.value }) }); var Et = ie.location, jt = { guid: Date.now() }, At = /\?/; ce.parseXML = function (e) { var t, n; if (!e || "string" != typeof e) return null; try { t = (new ie.DOMParser).parseFromString(e, "text/xml") } catch (e) { } return n = t && t.getElementsByTagName("parsererror")[0], t && !n || ce.error("Invalid XML: " + (n ? ce.map(n.childNodes, function (e) { return e.textContent }).join("\n") : e)), t }; var Dt = /^(?:focusinfocus|focusoutblur)$/, Nt = function (e) { e.stopPropagation() }; ce.extend(ce.event, { trigger: function (e, t, n, r) { var i, o, a, s, u, l, c, f, p = [n || C], d = ue.call(e, "type") ? e.type : e, h = ue.call(e, "namespace") ? e.namespace.split(".") : []; if (o = f = a = n = n || C, 3 !== n.nodeType && 8 !== n.nodeType && !Dt.test(d + ce.event.triggered) && (-1 < d.indexOf(".") && (d = (h = d.split(".")).shift(), h.sort()), u = d.indexOf(":") < 0 && "on" + d, (e = e[ce.expando] ? e : new ce.Event(d, "object" == typeof e && e)).isTrigger = r ? 2 : 3, e.namespace = h.join("."), e.rnamespace = e.namespace ? new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, e.result = void 0, e.target || (e.target = n), t = null == t ? [e] : ce.makeArray(t, [e]), c = ce.event.special[d] || {}, r || !c.trigger || !1 !== c.trigger.apply(n, t))) { if (!r && !c.noBubble && !y(n)) { for (s = c.delegateType || d, Dt.test(s + d) || (o = o.parentNode); o; o = o.parentNode)p.push(o), a = o; a === (n.ownerDocument || C) && p.push(a.defaultView || a.parentWindow || ie) } i = 0; while ((o = p[i++]) && !e.isPropagationStopped()) f = o, e.type = 1 < i ? s : c.bindType || d, (l = (_.get(o, "events") || Object.create(null))[e.type] && _.get(o, "handle")) && l.apply(o, t), (l = u && o[u]) && l.apply && $(o) && (e.result = l.apply(o, t), !1 === e.result && e.preventDefault()); return e.type = d, r || e.isDefaultPrevented() || c._default && !1 !== c._default.apply(p.pop(), t) || !$(n) || u && v(n[d]) && !y(n) && ((a = n[u]) && (n[u] = null), ce.event.triggered = d, e.isPropagationStopped() && f.addEventListener(d, Nt), n[d](), e.isPropagationStopped() && f.removeEventListener(d, Nt), ce.event.triggered = void 0, a && (n[u] = a)), e.result } }, simulate: function (e, t, n) { var r = ce.extend(new ce.Event, n, { type: e, isSimulated: !0 }); ce.event.trigger(r, null, t) } }), ce.fn.extend({ trigger: function (e, t) { return this.each(function () { ce.event.trigger(e, t, this) }) }, triggerHandler: function (e, t) { var n = this[0]; if (n) return ce.event.trigger(e, t, n, !0) } }); var qt = /\[\]$/, Lt = /\r?\n/g, Ht = /^(?:submit|button|image|reset|file)$/i, Ot = /^(?:input|select|textarea|keygen)/i; function Pt(n, e, r, i) { var t; if (Array.isArray(e)) ce.each(e, function (e, t) { r || qt.test(n) ? i(n, t) : Pt(n + "[" + ("object" == typeof t && null != t ? e : "") + "]", t, r, i) }); else if (r || "object" !== x(e)) i(n, e); else for (t in e) Pt(n + "[" + t + "]", e[t], r, i) } ce.param = function (e, t) { var n, r = [], i = function (e, t) { var n = v(t) ? t() : t; r[r.length] = encodeURIComponent(e) + "=" + encodeURIComponent(null == n ? "" : n) }; if (null == e) return ""; if (Array.isArray(e) || e.jquery && !ce.isPlainObject(e)) ce.each(e, function () { i(this.name, this.value) }); else for (n in e) Pt(n, e[n], t, i); return r.join("&") }, ce.fn.extend({ serialize: function () { return ce.param(this.serializeArray()) }, serializeArray: function () { return this.map(function () { var e = ce.prop(this, "elements"); return e ? ce.makeArray(e) : this }).filter(function () { var e = this.type; return this.name && !ce(this).is(":disabled") && Ot.test(this.nodeName) && !Ht.test(e) && (this.checked || !we.test(e)) }).map(function (e, t) { var n = ce(this).val(); return null == n ? null : Array.isArray(n) ? ce.map(n, function (e) { return { name: t.name, value: e.replace(Lt, "\r\n") } }) : { name: t.name, value: n.replace(Lt, "\r\n") } }).get() } }); var Mt = /%20/g, Rt = /#.*$/, It = /([?&])_=[^&]*/, Wt = /^(.*?):[ \t]*([^\r\n]*)$/gm, Ft = /^(?:GET|HEAD)$/, $t = /^\/\//, Bt = {}, _t = {}, zt = "*/".concat("*"), Xt = C.createElement("a"); function Ut(o) { return function (e, t) { "string" != typeof e && (t = e, e = "*"); var n, r = 0, i = e.toLowerCase().match(D) || []; if (v(t)) while (n = i[r++]) "+" === n[0] ? (n = n.slice(1) || "*", (o[n] = o[n] || []).unshift(t)) : (o[n] = o[n] || []).push(t) } } function Vt(t, i, o, a) { var s = {}, u = t === _t; function l(e) { var r; return s[e] = !0, ce.each(t[e] || [], function (e, t) { var n = t(i, o, a); return "string" != typeof n || u || s[n] ? u ? !(r = n) : void 0 : (i.dataTypes.unshift(n), l(n), !1) }), r } return l(i.dataTypes[0]) || !s["*"] && l("*") } function Gt(e, t) { var n, r, i = ce.ajaxSettings.flatOptions || {}; for (n in t) void 0 !== t[n] && ((i[n] ? e : r || (r = {}))[n] = t[n]); return r && ce.extend(!0, e, r), e } Xt.href = Et.href, ce.extend({ active: 0, lastModified: {}, etag: {}, ajaxSettings: { url: Et.href, type: "GET", isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Et.protocol), global: !0, processData: !0, async: !0, contentType: "application/x-www-form-urlencoded; charset=UTF-8", accepts: { "*": zt, text: "text/plain", html: "text/html", xml: "application/xml, text/xml", json: "application/json, text/javascript" }, contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ }, responseFields: { xml: "responseXML", text: "responseText", json: "responseJSON" }, converters: { "* text": String, "text html": !0, "text json": JSON.parse, "text xml": ce.parseXML }, flatOptions: { url: !0, context: !0 } }, ajaxSetup: function (e, t) { return t ? Gt(Gt(e, ce.ajaxSettings), t) : Gt(ce.ajaxSettings, e) }, ajaxPrefilter: Ut(Bt), ajaxTransport: Ut(_t), ajax: function (e, t) { "object" == typeof e && (t = e, e = void 0), t = t || {}; var c, f, p, n, d, r, h, g, i, o, v = ce.ajaxSetup({}, t), y = v.context || v, m = v.context && (y.nodeType || y.jquery) ? ce(y) : ce.event, x = ce.Deferred(), b = ce.Callbacks("once memory"), w = v.statusCode || {}, a = {}, s = {}, u = "canceled", T = { readyState: 0, getResponseHeader: function (e) { var t; if (h) { if (!n) { n = {}; while (t = Wt.exec(p)) n[t[1].toLowerCase() + " "] = (n[t[1].toLowerCase() + " "] || []).concat(t[2]) } t = n[e.toLowerCase() + " "] } return null == t ? null : t.join(", ") }, getAllResponseHeaders: function () { return h ? p : null }, setRequestHeader: function (e, t) { return null == h && (e = s[e.toLowerCase()] = s[e.toLowerCase()] || e, a[e] = t), this }, overrideMimeType: function (e) { return null == h && (v.mimeType = e), this }, statusCode: function (e) { var t; if (e) if (h) T.always(e[T.status]); else for (t in e) w[t] = [w[t], e[t]]; return this }, abort: function (e) { var t = e || u; return c && c.abort(t), l(0, t), this } }; if (x.promise(T), v.url = ((e || v.url || Et.href) + "").replace($t, Et.protocol + "//"), v.type = t.method || t.type || v.method || v.type, v.dataTypes = (v.dataType || "*").toLowerCase().match(D) || [""], null == v.crossDomain) { r = C.createElement("a"); try { r.href = v.url, r.href = r.href, v.crossDomain = Xt.protocol + "//" + Xt.host != r.protocol + "//" + r.host } catch (e) { v.crossDomain = !0 } } if (v.data && v.processData && "string" != typeof v.data && (v.data = ce.param(v.data, v.traditional)), Vt(Bt, v, t, T), h) return T; for (i in (g = ce.event && v.global) && 0 == ce.active++ && ce.event.trigger("ajaxStart"), v.type = v.type.toUpperCase(), v.hasContent = !Ft.test(v.type), f = v.url.replace(Rt, ""), v.hasContent ? v.data && v.processData && 0 === (v.contentType || "").indexOf("application/x-www-form-urlencoded") && (v.data = v.data.replace(Mt, "+")) : (o = v.url.slice(f.length), v.data && (v.processData || "string" == typeof v.data) && (f += (At.test(f) ? "&" : "?") + v.data, delete v.data), !1 === v.cache && (f = f.replace(It, "$1"), o = (At.test(f) ? "&" : "?") + "_=" + jt.guid++ + o), v.url = f + o), v.ifModified && (ce.lastModified[f] && T.setRequestHeader("If-Modified-Since", ce.lastModified[f]), ce.etag[f] && T.setRequestHeader("If-None-Match", ce.etag[f])), (v.data && v.hasContent && !1 !== v.contentType || t.contentType) && T.setRequestHeader("Content-Type", v.contentType), T.setRequestHeader("Accept", v.dataTypes[0] && v.accepts[v.dataTypes[0]] ? v.accepts[v.dataTypes[0]] + ("*" !== v.dataTypes[0] ? ", " + zt + "; q=0.01" : "") : v.accepts["*"]), v.headers) T.setRequestHeader(i, v.headers[i]); if (v.beforeSend && (!1 === v.beforeSend.call(y, T, v) || h)) return T.abort(); if (u = "abort", b.add(v.complete), T.done(v.success), T.fail(v.error), c = Vt(_t, v, t, T)) { if (T.readyState = 1, g && m.trigger("ajaxSend", [T, v]), h) return T; v.async && 0 < v.timeout && (d = ie.setTimeout(function () { T.abort("timeout") }, v.timeout)); try { h = !1, c.send(a, l) } catch (e) { if (h) throw e; l(-1, e) } } else l(-1, "No Transport"); function l(e, t, n, r) { var i, o, a, s, u, l = t; h || (h = !0, d && ie.clearTimeout(d), c = void 0, p = r || "", T.readyState = 0 < e ? 4 : 0, i = 200 <= e && e < 300 || 304 === e, n && (s = function (e, t, n) { var r, i, o, a, s = e.contents, u = e.dataTypes; while ("*" === u[0]) u.shift(), void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type")); if (r) for (i in s) if (s[i] && s[i].test(r)) { u.unshift(i); break } if (u[0] in n) o = u[0]; else { for (i in n) { if (!u[0] || e.converters[i + " " + u[0]]) { o = i; break } a || (a = i) } o = o || a } if (o) return o !== u[0] && u.unshift(o), n[o] }(v, T, n)), !i && -1 < ce.inArray("script", v.dataTypes) && ce.inArray("json", v.dataTypes) < 0 && (v.converters["text script"] = function () { }), s = function (e, t, n, r) { var i, o, a, s, u, l = {}, c = e.dataTypes.slice(); if (c[1]) for (a in e.converters) l[a.toLowerCase()] = e.converters[a]; o = c.shift(); while (o) if (e.responseFields[o] && (n[e.responseFields[o]] = t), !u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)), u = o, o = c.shift()) if ("*" === o) o = u; else if ("*" !== u && u !== o) { if (!(a = l[u + " " + o] || l["* " + o])) for (i in l) if ((s = i.split(" "))[1] === o && (a = l[u + " " + s[0]] || l["* " + s[0]])) { !0 === a ? a = l[i] : !0 !== l[i] && (o = s[0], c.unshift(s[1])); break } if (!0 !== a) if (a && e["throws"]) t = a(t); else try { t = a(t) } catch (e) { return { state: "parsererror", error: a ? e : "No conversion from " + u + " to " + o } } } return { state: "success", data: t } }(v, s, T, i), i ? (v.ifModified && ((u = T.getResponseHeader("Last-Modified")) && (ce.lastModified[f] = u), (u = T.getResponseHeader("etag")) && (ce.etag[f] = u)), 204 === e || "HEAD" === v.type ? l = "nocontent" : 304 === e ? l = "notmodified" : (l = s.state, o = s.data, i = !(a = s.error))) : (a = l, !e && l || (l = "error", e < 0 && (e = 0))), T.status = e, T.statusText = (t || l) + "", i ? x.resolveWith(y, [o, l, T]) : x.rejectWith(y, [T, l, a]), T.statusCode(w), w = void 0, g && m.trigger(i ? "ajaxSuccess" : "ajaxError", [T, v, i ? o : a]), b.fireWith(y, [T, l]), g && (m.trigger("ajaxComplete", [T, v]), --ce.active || ce.event.trigger("ajaxStop"))) } return T }, getJSON: function (e, t, n) { return ce.get(e, t, n, "json") }, getScript: function (e, t) { return ce.get(e, void 0, t, "script") } }), ce.each(["get", "post"], function (e, i) { ce[i] = function (e, t, n, r) { return v(t) && (r = r || n, n = t, t = void 0), ce.ajax(ce.extend({ url: e, type: i, dataType: r, data: t, success: n }, ce.isPlainObject(e) && e)) } }), ce.ajaxPrefilter(function (e) { var t; for (t in e.headers) "content-type" === t.toLowerCase() && (e.contentType = e.headers[t] || "") }), ce._evalUrl = function (e, t, n) { return ce.ajax({ url: e, type: "GET", dataType: "script", cache: !0, async: !1, global: !1, converters: { "text script": function () { } }, dataFilter: function (e) { ce.globalEval(e, t, n) } }) }, ce.fn.extend({ wrapAll: function (e) { var t; return this[0] && (v(e) && (e = e.call(this[0])), t = ce(e, this[0].ownerDocument).eq(0).clone(!0), this[0].parentNode && t.insertBefore(this[0]), t.map(function () { var e = this; while (e.firstElementChild) e = e.firstElementChild; return e }).append(this)), this }, wrapInner: function (n) { return v(n) ? this.each(function (e) { ce(this).wrapInner(n.call(this, e)) }) : this.each(function () { var e = ce(this), t = e.contents(); t.length ? t.wrapAll(n) : e.append(n) }) }, wrap: function (t) { var n = v(t); return this.each(function (e) { ce(this).wrapAll(n ? t.call(this, e) : t) }) }, unwrap: function (e) { return this.parent(e).not("body").each(function () { ce(this).replaceWith(this.childNodes) }), this } }), ce.expr.pseudos.hidden = function (e) { return !ce.expr.pseudos.visible(e) }, ce.expr.pseudos.visible = function (e) { return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length) }, ce.ajaxSettings.xhr = function () { try { return new ie.XMLHttpRequest } catch (e) { } }; var Yt = { 0: 200, 1223: 204 }, Qt = ce.ajaxSettings.xhr(); le.cors = !!Qt && "withCredentials" in Qt, le.ajax = Qt = !!Qt, ce.ajaxTransport(function (i) { var o, a; if (le.cors || Qt && !i.crossDomain) return { send: function (e, t) { var n, r = i.xhr(); if (r.open(i.type, i.url, i.async, i.username, i.password), i.xhrFields) for (n in i.xhrFields) r[n] = i.xhrFields[n]; for (n in i.mimeType && r.overrideMimeType && r.overrideMimeType(i.mimeType), i.crossDomain || e["X-Requested-With"] || (e["X-Requested-With"] = "XMLHttpRequest"), e) r.setRequestHeader(n, e[n]); o = function (e) { return function () { o && (o = a = r.onload = r.onerror = r.onabort = r.ontimeout = r.onreadystatechange = null, "abort" === e ? r.abort() : "error" === e ? "number" != typeof r.status ? t(0, "error") : t(r.status, r.statusText) : t(Yt[r.status] || r.status, r.statusText, "text" !== (r.responseType || "text") || "string" != typeof r.responseText ? { binary: r.response } : { text: r.responseText }, r.getAllResponseHeaders())) } }, r.onload = o(), a = r.onerror = r.ontimeout = o("error"), void 0 !== r.onabort ? r.onabort = a : r.onreadystatechange = function () { 4 === r.readyState && ie.setTimeout(function () { o && a() }) }, o = o("abort"); try { r.send(i.hasContent && i.data || null) } catch (e) { if (o) throw e } }, abort: function () { o && o() } } }), ce.ajaxPrefilter(function (e) { e.crossDomain && (e.contents.script = !1) }), ce.ajaxSetup({ accepts: { script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript" }, contents: { script: /\b(?:java|ecma)script\b/ }, converters: { "text script": function (e) { return ce.globalEval(e), e } } }), ce.ajaxPrefilter("script", function (e) { void 0 === e.cache && (e.cache = !1), e.crossDomain && (e.type = "GET") }), ce.ajaxTransport("script", function (n) { var r, i; if (n.crossDomain || n.scriptAttrs) return { send: function (e, t) { r = ce("<script>").attr(n.scriptAttrs || {}).prop({ charset: n.scriptCharset, src: n.url }).on("load error", i = function (e) { r.remove(), i = null, e && t("error" === e.type ? 404 : 200, e.type) }), C.head.appendChild(r[0]) }, abort: function () { i && i() } } }); var Jt, Kt = [], Zt = /(=)\?(?=&|$)|\?\?/; ce.ajaxSetup({ jsonp: "callback", jsonpCallback: function () { var e = Kt.pop() || ce.expando + "_" + jt.guid++; return this[e] = !0, e } }), ce.ajaxPrefilter("json jsonp", function (e, t, n) { var r, i, o, a = !1 !== e.jsonp && (Zt.test(e.url) ? "url" : "string" == typeof e.data && 0 === (e.contentType || "").indexOf("application/x-www-form-urlencoded") && Zt.test(e.data) && "data"); if (a || "jsonp" === e.dataTypes[0]) return r = e.jsonpCallback = v(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback, a ? e[a] = e[a].replace(Zt, "$1" + r) : !1 !== e.jsonp && (e.url += (At.test(e.url) ? "&" : "?") + e.jsonp + "=" + r), e.converters["script json"] = function () { return o || ce.error(r + " was not called"), o[0] }, e.dataTypes[0] = "json", i = ie[r], ie[r] = function () { o = arguments }, n.always(function () { void 0 === i ? ce(ie).removeProp(r) : ie[r] = i, e[r] && (e.jsonpCallback = t.jsonpCallback, Kt.push(r)), o && v(i) && i(o[0]), o = i = void 0 }), "script" }), le.createHTMLDocument = ((Jt = C.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>", 2 === Jt.childNodes.length), ce.parseHTML = function (e, t, n) { return "string" != typeof e ? [] : ("boolean" == typeof t && (n = t, t = !1), t || (le.createHTMLDocument ? ((r = (t = C.implementation.createHTMLDocument("")).createElement("base")).href = C.location.href, t.head.appendChild(r)) : t = C), o = !n && [], (i = w.exec(e)) ? [t.createElement(i[1])] : (i = Ae([e], t, o), o && o.length && ce(o).remove(), ce.merge([], i.childNodes))); var r, i, o }, ce.fn.load = function (e, t, n) { var r, i, o, a = this, s = e.indexOf(" "); return -1 < s && (r = Tt(e.slice(s)), e = e.slice(0, s)), v(t) ? (n = t, t = void 0) : t && "object" == typeof t && (i = "POST"), 0 < a.length && ce.ajax({ url: e, type: i || "GET", dataType: "html", data: t }).done(function (e) { o = arguments, a.html(r ? ce("<div>").append(ce.parseHTML(e)).find(r) : e) }).always(n && function (e, t) { a.each(function () { n.apply(this, o || [e.responseText, t, e]) }) }), this }, ce.expr.pseudos.animated = function (t) { return ce.grep(ce.timers, function (e) { return t === e.elem }).length }, ce.offset = { setOffset: function (e, t, n) { var r, i, o, a, s, u, l = ce.css(e, "position"), c = ce(e), f = {}; "static" === l && (e.style.position = "relative"), s = c.offset(), o = ce.css(e, "top"), u = ce.css(e, "left"), ("absolute" === l || "fixed" === l) && -1 < (o + u).indexOf("auto") ? (a = (r = c.position()).top, i = r.left) : (a = parseFloat(o) || 0, i = parseFloat(u) || 0), v(t) && (t = t.call(e, n, ce.extend({}, s))), null != t.top && (f.top = t.top - s.top + a), null != t.left && (f.left = t.left - s.left + i), "using" in t ? t.using.call(e, f) : c.css(f) } }, ce.fn.extend({ offset: function (t) { if (arguments.length) return void 0 === t ? this : this.each(function (e) { ce.offset.setOffset(this, t, e) }); var e, n, r = this[0]; return r ? r.getClientRects().length ? (e = r.getBoundingClientRect(), n = r.ownerDocument.defaultView, { top: e.top + n.pageYOffset, left: e.left + n.pageXOffset }) : { top: 0, left: 0 } : void 0 }, position: function () { if (this[0]) { var e, t, n, r = this[0], i = { top: 0, left: 0 }; if ("fixed" === ce.css(r, "position")) t = r.getBoundingClientRect(); else { t = this.offset(), n = r.ownerDocument, e = r.offsetParent || n.documentElement; while (e && (e === n.body || e === n.documentElement) && "static" === ce.css(e, "position")) e = e.parentNode; e && e !== r && 1 === e.nodeType && ((i = ce(e).offset()).top += ce.css(e, "borderTopWidth", !0), i.left += ce.css(e, "borderLeftWidth", !0)) } return { top: t.top - i.top - ce.css(r, "marginTop", !0), left: t.left - i.left - ce.css(r, "marginLeft", !0) } } }, offsetParent: function () { return this.map(function () { var e = this.offsetParent; while (e && "static" === ce.css(e, "position")) e = e.offsetParent; return e || J }) } }), ce.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (t, i) { var o = "pageYOffset" === i; ce.fn[t] = function (e) { return M(this, function (e, t, n) { var r; if (y(e) ? r = e : 9 === e.nodeType && (r = e.defaultView), void 0 === n) return r ? r[i] : e[t]; r ? r.scrollTo(o ? r.pageXOffset : n, o ? n : r.pageYOffset) : e[t] = n }, t, e, arguments.length) } }), ce.each(["top", "left"], function (e, n) { ce.cssHooks[n] = Ye(le.pixelPosition, function (e, t) { if (t) return t = Ge(e, n), _e.test(t) ? ce(e).position()[n] + "px" : t }) }), ce.each({ Height: "height", Width: "width" }, function (a, s) { ce.each({ padding: "inner" + a, content: s, "": "outer" + a }, function (r, o) { ce.fn[o] = function (e, t) { var n = arguments.length && (r || "boolean" != typeof e), i = r || (!0 === e || !0 === t ? "margin" : "border"); return M(this, function (e, t, n) { var r; return y(e) ? 0 === o.indexOf("outer") ? e["inner" + a] : e.document.documentElement["client" + a] : 9 === e.nodeType ? (r = e.documentElement, Math.max(e.body["scroll" + a], r["scroll" + a], e.body["offset" + a], r["offset" + a], r["client" + a])) : void 0 === n ? ce.css(e, t, i) : ce.style(e, t, n, i) }, s, n ? e : void 0, n) } }) }), ce.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], function (e, t) { ce.fn[t] = function (e) { return this.on(t, e) } }), ce.fn.extend({ bind: function (e, t, n) { return this.on(e, null, t, n) }, unbind: function (e, t) { return this.off(e, null, t) }, delegate: function (e, t, n, r) { return this.on(t, e, n, r) }, undelegate: function (e, t, n) { return 1 === arguments.length ? this.off(e, "**") : this.off(t, e || "**", n) }, hover: function (e, t) { return this.on("mouseenter", e).on("mouseleave", t || e) } }), ce.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function (e, n) { ce.fn[n] = function (e, t) { return 0 < arguments.length ? this.on(n, null, e, t) : this.trigger(n) } }); var en = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g; ce.proxy = function (e, t) { var n, r, i; if ("string" == typeof t && (n = e[t], t = e, e = n), v(e)) return r = ae.call(arguments, 2), (i = function () { return e.apply(t || this, r.concat(ae.call(arguments))) }).guid = e.guid = e.guid || ce.guid++, i }, ce.holdReady = function (e) { e ? ce.readyWait++ : ce.ready(!0) }, ce.isArray = Array.isArray, ce.parseJSON = JSON.parse, ce.nodeName = fe, ce.isFunction = v, ce.isWindow = y, ce.camelCase = F, ce.type = x, ce.now = Date.now, ce.isNumeric = function (e) { var t = ce.type(e); return ("number" === t || "string" === t) && !isNaN(e - parseFloat(e)) }, ce.trim = function (e) { return null == e ? "" : (e + "").replace(en, "$1") }, "function" == typeof define && define.amd && define("jquery", [], function () { return ce }); var tn = ie.jQuery, nn = ie.$; return ce.noConflict = function (e) { return ie.$ === ce && (ie.$ = nn), e && ie.jQuery === ce && (ie.jQuery = tn), ce }, "undefined" == typeof e && (ie.jQuery = ie.$ = ce), ce });


// toastr 


/*
 * Note that this is toastr v2.1.3, the "latest" version in url has no more maintenance,
 * please go to https://cdnjs.com/libraries/toastr.js and pick a certain version you want to use,
 * make sure you copy the url from the website since the url may change between versions.
 * */
!function (e) { e(["jquery"], function (e) { return function () { function t(e, t, n) { return g({ type: O.error, iconClass: m().iconClasses.error, message: e, optionsOverride: n, title: t }) } function n(t, n) { return t || (t = m()), v = e("#" + t.containerId), v.length ? v : (n && (v = d(t)), v) } function o(e, t, n) { return g({ type: O.info, iconClass: m().iconClasses.info, message: e, optionsOverride: n, title: t }) } function s(e) { C = e } function i(e, t, n) { return g({ type: O.success, iconClass: m().iconClasses.success, message: e, optionsOverride: n, title: t }) } function a(e, t, n) { return g({ type: O.warning, iconClass: m().iconClasses.warning, message: e, optionsOverride: n, title: t }) } function r(e, t) { var o = m(); v || n(o), u(e, o, t) || l(o) } function c(t) { var o = m(); return v || n(o), t && 0 === e(":focus", t).length ? void h(t) : void (v.children().length && v.remove()) } function l(t) { for (var n = v.children(), o = n.length - 1; o >= 0; o--)u(e(n[o]), t) } function u(t, n, o) { var s = !(!o || !o.force) && o.force; return !(!t || !s && 0 !== e(":focus", t).length) && (t[n.hideMethod]({ duration: n.hideDuration, easing: n.hideEasing, complete: function () { h(t) } }), !0) } function d(t) { return v = e("<div/>").attr("id", t.containerId).addClass(t.positionClass), v.appendTo(e(t.target)), v } function p() { return { tapToDismiss: !0, toastClass: "toast", containerId: "toast-container", debug: !1, showMethod: "fadeIn", showDuration: 300, showEasing: "swing", onShown: void 0, hideMethod: "fadeOut", hideDuration: 1e3, hideEasing: "swing", onHidden: void 0, closeMethod: !1, closeDuration: !1, closeEasing: !1, closeOnHover: !0, extendedTimeOut: 1e3, iconClasses: { error: "toast-error", info: "toast-info", success: "toast-success", warning: "toast-warning" }, iconClass: "toast-info", positionClass: "toast-top-right", timeOut: 5e3, titleClass: "toast-title", messageClass: "toast-message", escapeHtml: !1, target: "body", closeHtml: '<button type="button">&times;</button>', closeClass: "toast-close-button", newestOnTop: !0, preventDuplicates: !1, progressBar: !1, progressClass: "toast-progress", rtl: !1 } } function f(e) { C && C(e) } function g(t) { function o(e) { return null == e && (e = ""), e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;") } function s() { c(), u(), d(), p(), g(), C(), l(), i() } function i() { var e = ""; switch (t.iconClass) { case "toast-success": case "toast-info": e = "polite"; break; default: e = "assertive" }I.attr("aria-live", e) } function a() { E.closeOnHover && I.hover(H, D), !E.onclick && E.tapToDismiss && I.click(b), E.closeButton && j && j.click(function (e) { e.stopPropagation ? e.stopPropagation() : void 0 !== e.cancelBubble && e.cancelBubble !== !0 && (e.cancelBubble = !0), E.onCloseClick && E.onCloseClick(e), b(!0) }), E.onclick && I.click(function (e) { E.onclick(e), b() }) } function r() { I.hide(), I[E.showMethod]({ duration: E.showDuration, easing: E.showEasing, complete: E.onShown }), E.timeOut > 0 && (k = setTimeout(b, E.timeOut), F.maxHideTime = parseFloat(E.timeOut), F.hideEta = (new Date).getTime() + F.maxHideTime, E.progressBar && (F.intervalId = setInterval(x, 10))) } function c() { t.iconClass && I.addClass(E.toastClass).addClass(y) } function l() { E.newestOnTop ? v.prepend(I) : v.append(I) } function u() { if (t.title) { var e = t.title; E.escapeHtml && (e = o(t.title)), M.append(e).addClass(E.titleClass), I.append(M) } } function d() { if (t.message) { var e = t.message; E.escapeHtml && (e = o(t.message)), B.append(e).addClass(E.messageClass), I.append(B) } } function p() { E.closeButton && (j.addClass(E.closeClass).attr("role", "button"), I.prepend(j)) } function g() { E.progressBar && (q.addClass(E.progressClass), I.prepend(q)) } function C() { E.rtl && I.addClass("rtl") } function O(e, t) { if (e.preventDuplicates) { if (t.message === w) return !0; w = t.message } return !1 } function b(t) { var n = t && E.closeMethod !== !1 ? E.closeMethod : E.hideMethod, o = t && E.closeDuration !== !1 ? E.closeDuration : E.hideDuration, s = t && E.closeEasing !== !1 ? E.closeEasing : E.hideEasing; if (!e(":focus", I).length || t) return clearTimeout(F.intervalId), I[n]({ duration: o, easing: s, complete: function () { h(I), clearTimeout(k), E.onHidden && "hidden" !== P.state && E.onHidden(), P.state = "hidden", P.endTime = new Date, f(P) } }) } function D() { (E.timeOut > 0 || E.extendedTimeOut > 0) && (k = setTimeout(b, E.extendedTimeOut), F.maxHideTime = parseFloat(E.extendedTimeOut), F.hideEta = (new Date).getTime() + F.maxHideTime) } function H() { clearTimeout(k), F.hideEta = 0, I.stop(!0, !0)[E.showMethod]({ duration: E.showDuration, easing: E.showEasing }) } function x() { var e = (F.hideEta - (new Date).getTime()) / F.maxHideTime * 100; q.width(e + "%") } var E = m(), y = t.iconClass || E.iconClass; if ("undefined" != typeof t.optionsOverride && (E = e.extend(E, t.optionsOverride), y = t.optionsOverride.iconClass || y), !O(E, t)) { T++, v = n(E, !0); var k = null, I = e("<div/>"), M = e("<div/>"), B = e("<div/>"), q = e("<div/>"), j = e(E.closeHtml), F = { intervalId: null, hideEta: null, maxHideTime: null }, P = { toastId: T, state: "visible", startTime: new Date, options: E, map: t }; return s(), r(), a(), f(P), E.debug && console && console.log(P), I } } function m() { return e.extend({}, p(), b.options) } function h(e) { v || (v = n()), e.is(":visible") || (e.remove(), e = null, 0 === v.children().length && (v.remove(), w = void 0)) } var v, C, w, T = 0, O = { error: "error", info: "info", success: "success", warning: "warning" }, b = { clear: r, remove: c, error: t, getContainer: n, info: o, options: {}, subscribe: s, success: i, version: "2.1.3", warning: a }; return b }() }) }("function" == typeof define && define.amd ? define : function (e, t) { "undefined" != typeof module && module.exports ? module.exports = t(require("jquery")) : window.toastr = t(window.jQuery) });

//# sourceMappingURL=toastr.js.map

$(function () {

    var fontLink = $('<link>', {
        rel: 'stylesheet',
        type: 'text/css',
        href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap'
    });

    // Append the link element to the head of the document
    $('head').append(fontLink);

    var urlLink = "https://api.hubresolution.com/api/connection/call-hub"
    var loader = $('<div class="loaderBg"><span class="loader"></span></div>')
    var userContactId = ''

    var startFlag = null;
    var endFlag = null;
    var selectedText = [];
    var hbContactList = [];
    var hbCompanyList = [];
    var header = $('<header>').addClass('header-section');
    var hs = $('<section>').addClass('hubSpot-section');
    var wrapper = $('<div>').addClass('wrapper');
    var headerSecInr = $('<div>').addClass('header-sec-inr');
    var hswrapper = $('<div>').addClass('wrapper');

    var hsInr = $('<div>').addClass('hubSpot-sec-inr');
    var headerTwoCol = $('<div>').addClass('header-two-col flex flex-wrap');
    var headerLeftCol = $('<div>').addClass('header-left-col');
    var headerRightCol = $('<div>').addClass('header-right-col');
    var leftul = $('<ul>').addClass('ul flex flex-wrap');
    var rightul = $('<ul>').addClass('ul flex flex-wrap');
    var chatHover = $('<div>').addClass('chatHover')
    var chatUl = $('<ul>').addClass('chatUl ul flex flex-wrap ')
    var a = $('<a>').attr('href', '#')
    var hsHeader = $('<div>').addClass('hs-header flex flex-wrap align-center');
    var hsHeaderLeft = $('<div>').addClass('hs-header-left')
    var hsHeaderLeftTitle = $('<h5>').text('HubSpot Integrations')
    var hsHeaderRight = $('<div>').addClass('hs-header-right')
    var hsHeaderRightclose = $('<a>').attr('href', '#')
    var hsConnectSec = $('<div>').addClass('hs-connect-sec')
    var hsConnectSecInr = $('<div>').addClass('hs-connect-sec-inr')
    var hsConnectHeader = $('<div>').addClass('hs-connect-header flex flex-wrap j-spacebw align-center')
    var hsLoginButton = $('<button class="hsLoginButton">Login</button>')
    var hsConnectLeft = $('<div>').addClass('hs-connect-sec-left flex flex-wrap')
    var hsConnectRight = $('<div>').addClass('hs-connect-sec-right')
    var hsConnectLeftLeft = $('<div>').addClass('hs-connect-left-left').append('<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" focusable="false" class="chakra-icon css-lwrqgk" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"> <path d="M267.4 211.6c-25.1 23.7-40.8 57.3-40.8 94.6 0 29.3 9.7 56.3 26 78L203.1 434c-4.4-1.6-9.1-2.5-14-2.5-10.8 0-20.9 4.2-28.5 11.8-7.6 7.6-11.8 17.8-11.8 28.6s4.2 20.9 11.8 28.5c7.6 7.6 17.8 11.6 28.5 11.6 10.8 0 20.9-3.9 28.6-11.6 7.6-7.6 11.8-17.8 11.8-28.5 0-4.2-.6-8.2-1.9-12.1l50-50.2c22 16.9 49.4 26.9 79.3 26.9 71.9 0 130-58.3 130-130.2 0-65.2-47.7-119.2-110.2-128.7V116c17.5-7.4 28.2-23.8 28.2-42.9 0-26.1-20.9-47.9-47-47.9S311.2 47 311.2 73.1c0 19.1 10.7 35.5 28.2 42.9v61.2c-15.2 2.1-29.6 6.7-42.7 13.6-27.6-20.9-117.5-85.7-168.9-124.8 1.2-4.4 2-9 2-13.8C129.8 23.4 106.3 0 77.4 0 48.6 0 25.2 23.4 25.2 52.2c0 28.9 23.4 52.3 52.2 52.3 9.8 0 18.9-2.9 26.8-7.6l163.2 114.7zm89.5 163.6c-38.1 0-69-30.9-69-69s30.9-69 69-69 69 30.9 69 69-30.9 69-69 69z"></path></svg>')
    var hsConnectLeftright = $('<div>').addClass('hs-connect-left-right')
    var hsConnectTitle = $('<div>').addClass('hs-connect-title')
    var hsConnectTitleText = $('<h4>').text('HubSpot')
    var hsConnectSubtitle = $('<div>').addClass('hs-connect-subtitle')
    var hsConnectContent = $('<div>').addClass('hs-connect-content')
    var hsConnectContentInr = $('<div>').addClass('hs-connect-content-inr')
    var hsConectInfo = $('<div>').addClass('hs-content-info')
    var hsConectinfoP = $('<p>').text('Automatically sync your WhatsApp chats to HubSpot. Save hours per day on administrative CRM work.')
    var hsContentList = $('<div>').addClass('hs-content-list')
    var hsContentListTitle = $('<div>').addClass('hs-content-list-title').append(' <p>With HubSpot integration, you can:</p>')
    var hsContentListInfo = $('<div>').addClass('hs-content-list-info')



    var cc = $('<section>').addClass('contact-section')
    var ccwrapper = $('<div>').addClass('wrapper');
    var ccInr = $('<div>').addClass('contact-sec-inr')
    var ccHeader = $('<div>').addClass('cc-header flex flex-wrap align-center');
    var ccHeaderLeft = $('<div>').addClass('cc-header-left')
    var ccHeaderLeftTitle = $('<h5>').text('Contact Creation')
    var ccHeaderRight = $('<div>').addClass('cc-header-right')
    var ccHeaderRightclose = $('<a>').attr('href', '#')
    var ccConnectSec = $('<div>').addClass('cc-connect-sec')
    var ccConnectSecInr = $('<div>').addClass('cc-connect-sec-inr')
    var ccConnectHeader = $('<div>').addClass('cc-connect-header flex flex-wrap j-spacebw align-center')
    var ccConnectLeft = $('<div>').addClass('cc-connect-sec-left flex flex-wrap')
    var ccConnectRight = $('<div>').addClass('cc-connect-sec-right')
    var ccConnectLeftLeft = $('<div>').addClass('cc-connect-left-left').append(' <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M20 22.621l-3.521-6.795c-.008.004-1.974.97-2.064 1.011-2.24 1.086-6.799-7.82-4.609-8.994l2.083-1.026-3.493-6.817-2.106 1.039c-7.202 3.755 4.233 25.982 11.6 22.615.121-.055 2.102-1.029 2.11-1.033z"/></svg>')
    var ccConnectLeftright = $('<div>').addClass('cc-connect-left-right')
    var ccConnectTitle = $('<div>').addClass('cc-connect-title')
    var ccConnectTitleText = $('<h4>').text('Contact')
    var ccConnectSubtitle = $('<div>').addClass('cc-connect-subtitle')
    var ccConnectContent = $('<div>').addClass('cc-connect-content')
    var ccConnectContentInr = $('<div>').addClass('cc-connect-content-inr')
    var ccConectInfo = $('<div>').addClass('cc-content-info')
    var ccConectinfoP = $('<p>').html("Sync WhatsApp chats and contacts into Hubspot CRMs with <span>Arch's CRM integrations.<span>")

    var ccFormSec = $('<div>').addClass('cc-contact-form')
    var ccFormTitle = $('<div>').addClass('cc-contact-form-title').append('<h3>Create Contact:</h3>')
    var ccForm = $('<div>').addClass('contact-form')
    var ccformMain = '';
    ccformMain += '<form>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="firstName">First Name :</label>'
    ccformMain += '<input type="text" name="firstName" id="firstName" tabindex="1" placeholder="Please enter First Name">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="lastName">Last Name :</label>'
    ccformMain += '<input type="text" name="lastName" id="lastName" placeholder="Please enter last Name">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="contact">Phone Number :</label>'
    ccformMain += '<input type="number" name="contact" id="contact" placeholder="Please enter Phone Number" readonly>'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="email">Email :</label>'
    ccformMain += '<input type="text" name="email" id="email" placeholder="Please enter Email">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="website">Website :</label>'
    ccformMain += '<input type="text" name="website" id="website" placeholder="Please enter Website">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<label for="company">Company :</label>'
    ccformMain += '<input type="text" name="company" id="company" placeholder="Please enter Company">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '<fieldset>'
    ccformMain += '<div class="field">'
    ccformMain += '<input type="submit" value="Create">'
    ccformMain += '</div>'
    ccformMain += '</fieldset>'
    ccformMain += '</form>'

    var ticketFormSec = $('<div>').addClass('cc-ticket-form accord')
    var ccTicketFormTitle = $('<div>').addClass('cc-ticket-form-title').append('<h3>Create ticket: </h3><button class="createticket accordButton">Create</button>')
    var ccTicketForm = $('<div>').addClass('ticket-form accordContent')
    var ticketFormMain = ''
    ticketFormMain += '<form>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field">'
    ticketFormMain += '<label for="ticketTitle">Title :</label>'
    ticketFormMain += '<input type="text" name="ticketTitle" id="ticketTitle" placeholder="Please enter ticket Title">'
    ticketFormMain += '</div>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field">'
    ticketFormMain += '<label for="ticketStatus">Status :</label>'
    ticketFormMain += ' <select name="ticketStatus" id="ticketStatus"><option value="OPEN">Open</option><option value="CLOSE">Close</option></select>'
    ticketFormMain += '</div>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field">'
    ticketFormMain += '<label for="tickpriority">Priority :</label>'
    ticketFormMain += '<select name="tickpriority" id="tickpriority"><option value="HIGH">High</option><option value="MEDIUM">Medium</option><option value="LOW">Low</option></select>'
    ticketFormMain += '</div>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field ">'
    ticketFormMain += '<label for="associateContact">Associate to contact :</label>'
    ticketFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    ticketFormMain += '</div>'
    ticketFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field ">'
    ticketFormMain += '<label for="associateCompany">Associate to company :</label>'
    ticketFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    ticketFormMain += '</div>'
    ticketFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '<fieldset>'
    ticketFormMain += '<div class="field">'
    ticketFormMain += '<input type="submit" value="Create ticket">'
    ticketFormMain += '</div>'
    ticketFormMain += '</fieldset>'
    ticketFormMain += '</form>'

    var logFormSec = $('<div>').addClass('cc-log-form accord')
    var cclogFormTitle = $('<div>').addClass('cc-log-form-title').append('<h3>Create log: </h3><button class="create log accordButton">Create</button>')
    var cclogForm = $('<div>').addClass('log-form accordContent')
    var cclogFormDetail = $('<div>').addClass('log-form-details').text('Please select the chat using Ctrl + click')
    var logFormMain = ''
    logFormMain += '<form>'
    logFormMain += '<fieldset>'
    logFormMain += '<div class="field ">'
    logFormMain += '<label for="associateContact">Associate to contact :</label>'
    logFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    logFormMain += '</div>'
    logFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    logFormMain += '</fieldset>'
    logFormMain += '<fieldset>'
    logFormMain += '<div class="field ">'
    logFormMain += '<label for="associateCompany">Associate to company :</label>'
    logFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    logFormMain += '</div>'
    logFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    logFormMain += '</fieldset>'
    logFormMain += '<fieldset class="logForm">'
    logFormMain += '<div class="field logFormField">'
    logFormMain += '<input type="button" class="resetButton" value="Reset log">'
    logFormMain += '</div>'
    logFormMain += '<div class="field logFormField">'
    logFormMain += '<input type="submit" value="Create log">'
    logFormMain += '</div>'
    logFormMain += '</fieldset>'
    logFormMain += '</form>'

    var taskFormSec = $('<div>').addClass('cc-task-form accord')
    var ccTaskFormTitle = $('<div>').addClass('cc-task-form-title').append('<h3>Create Task: </h3><button class="createtask accordButton">Create</button>')
    var ccTaskForm = $('<div>').addClass('task-form accordContent')
    var taskFormMain = ''
    taskFormMain += '<form>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field">'
    taskFormMain += '<label for="taskTitle">Title :</label>'
    taskFormMain += '<input type="text" name="taskTitle" id="taskTitle" placeholder="Please enter Task Title">'
    taskFormMain += '</div>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field">'
    taskFormMain += '<label for="taskDetails">Task Details :</label>'
    taskFormMain += '<textarea name="taskDetails" id="taskDetails" placeholder="Please enter Task Details"></textarea>'
    taskFormMain += '</div>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field">'
    taskFormMain += '<label for="status">Status :</label>'
    taskFormMain += ' <select name="status" id="status"><option value="WAITING">Waiting</option><option value="NOT_STARTED">Not started</option></select>'
    taskFormMain += '</div>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field">'
    taskFormMain += '<label for="priority">Priority :</label>'
    taskFormMain += ' <select name="priority" id="priority"><option value="HIGH">High</option><option value="MEDIUM">Medium</option><option value="LOW">Low</option></select>'
    taskFormMain += '</div>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field ">'
    taskFormMain += '<label for="associateContact">Associate to contact :</label>'
    taskFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    taskFormMain += '</div>'
    taskFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field ">'
    taskFormMain += '<label for="associateCompany">Associate to company :</label>'
    taskFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    taskFormMain += '</div>'
    taskFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    taskFormMain += '</fieldset>'
    taskFormMain += '<fieldset>'
    taskFormMain += '<div class="field">'
    taskFormMain += '<input type="submit" value="Create Task">'
    taskFormMain += '</div>'
    taskFormMain += '</fieldset>'
    taskFormMain += '</form>'




    var noteFormSec = $('<div>').addClass('cc-note-form accord')
    var ccNoteFormTitle = $('<div>').addClass('cc-note-form-title').append('<h3>Create Note: </h3><button class="createnote accordButton">Create</button>')
    var ccNoteForm = $('<div>').addClass('note-form accordContent')
    var noteFormMain = ''
    noteFormMain += '<form>'
    // noteFormMain += '<fieldset>'
    // noteFormMain += '<div class="field">'
    // noteFormMain += '<label for="noteTime">Date :</label>'
    // noteFormMain += '<input type="date" name="noteTime" id="noteTime">'
    // noteFormMain += '</div>'
    // noteFormMain += '</fieldset>'
    noteFormMain += '<fieldset>'
    noteFormMain += '<div class="field">'
    noteFormMain += '<label for="noteDetails">Note Details :</label>'
    noteFormMain += '<textarea name="noteDetails" id="noteDetails" placeholder="Please enter note Details"></textarea>'
    noteFormMain += '</div>'
    noteFormMain += '</fieldset>'

    noteFormMain += '<fieldset>'
    noteFormMain += '<div class="field ">'
    noteFormMain += '<label for="associateContact">Associate to contact :</label>'
    noteFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    noteFormMain += '</div>'
    noteFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    noteFormMain += '</fieldset>'
    noteFormMain += '<fieldset>'
    noteFormMain += '<div class="field ">'
    noteFormMain += '<label for="associateCompany">Associate to company :</label>'
    noteFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    noteFormMain += '</div>'
    noteFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    noteFormMain += '</fieldset>'
    noteFormMain += '<fieldset>'
    noteFormMain += '<div class="field">'
    noteFormMain += '<input type="submit" value="Create Note">'
    noteFormMain += '</div>'
    noteFormMain += '</fieldset>'
    noteFormMain += '</form>'


    var meetingFormSec = $('<div>').addClass('cc-meeting-form accord')
    var ccMeetingFormTitle = $('<div>').addClass('cc-meeting-form-title').append('<h3>Create Meeting: </h3><button class="createmeeting accordButton">Create</button>')
    var ccMeetingForm = $('<div>').addClass('meeting-form accordContent')
    var meetingFormMain = ''
    meetingFormMain += '<form>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field">'
    meetingFormMain += '<label for="meetingTitle">Title :</label>'
    meetingFormMain += '<input type="text" name="meetingTitle" id="meetingTitle" placeholder="Please enter Meeting Title">'
    meetingFormMain += '</div>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field">'
    meetingFormMain += '<label for="meetingDetails">Meeting Details :</label>'
    meetingFormMain += '<textarea name="meetingDetails" id="meetingDetails" placeholder="Please enter meeting Details"></textarea>'
    meetingFormMain += '</div>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field">'
    meetingFormMain += '<label for="meetingTime">Meeting Time :</label>'
    meetingFormMain += '<input type="datetime-local" name="meetingTime" id="meetingTime">'
    meetingFormMain += '</div>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field">'
    meetingFormMain += '<label for="meetingLink">Meeting Link :</label>'
    meetingFormMain += '<input type="text" name="meetingLink" id="meetingLink" placeholder="Please enter Meeting Link">'
    meetingFormMain += '</div>'
    meetingFormMain += '</fieldset>'

    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field ">'
    meetingFormMain += '<label for="associateContact">Associate to contact :</label>'
    meetingFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    meetingFormMain += '</div>'
    meetingFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field ">'
    meetingFormMain += '<label for="associateCompany">Associate to company :</label>'
    meetingFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    meetingFormMain += '</div>'
    meetingFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '<fieldset>'
    meetingFormMain += '<div class="field">'
    meetingFormMain += '<input type="submit" value="Create Meeting">'
    meetingFormMain += '</div>'
    meetingFormMain += '</fieldset>'
    meetingFormMain += '</form>'



    var dealFormSec = $('<div>').addClass('cc-deal-form accord')
    var ccDealFormTitle = $('<div>').addClass('cc-deal-form-title').append('<h3>Create deal: </h3><button class="createdeal accordButton">Create</button>')
    var ccDealForm = $('<div>').addClass('deal-form accordContent')
    var dealFormMain = ''
    dealFormMain += '<form>'
    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field">'
    dealFormMain += '<label for="dealTitle">Title :</label>'
    dealFormMain += '<input type="text" name="dealTitle" id="dealTitle" placeholder="Please enter deal Title">'
    dealFormMain += '</div>'
    dealFormMain += '</fieldset>'
    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field">'
    dealFormMain += '<label for="dealAmount">Amount :</label>'
    dealFormMain += '<input type="number" name="dealAmount" id="dealAmount" placeholder="Please enter deal Amount">'
    dealFormMain += '</div>'
    dealFormMain += '</fieldset>'
    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field">'
    dealFormMain += '<label for="dealClosingDate">Closing Date :</label>'
    dealFormMain += '<input type="date" name="dealClosingDate" id="dealClosingDate">'
    dealFormMain += '</div>'
    dealFormMain += '</fieldset>'

    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field ">'
    dealFormMain += '<label for="associateContact">Associate to contact :</label>'
    dealFormMain += '<div class="multiSelect"><select multiple="multiple" class="multiSelect_field" data-placeholder="Select contacts" id="associateContact"></select></div>'
    dealFormMain += '</div>'
    dealFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    dealFormMain += '</fieldset>'
    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field ">'
    dealFormMain += '<label for="associateCompany">Associate to company :</label>'
    dealFormMain += '<div class="multiSelectComp"><select multiple="multiple" class="multiSelectComp_field" data-placeholder="Select companies" id="associateCompany"></select></div>'
    dealFormMain += '</div>'
    dealFormMain += ' <svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="iconX"><g stroke-linecap="round" stroke-linejoin="round">            <line x1="18" y1="6" x2="6" y2="18"></line>            <line x1="6" y1="6" x2="18" y2="18"></line></g>    </symbol></svg>'
    dealFormMain += '</fieldset>'
    dealFormMain += '<fieldset>'
    dealFormMain += '<div class="field">'
    dealFormMain += '<input type="submit" value="Create deal">'
    dealFormMain += '</div>'
    dealFormMain += '</fieldset>'
    dealFormMain += '</form>'


    var contDetDiv = $('<div class="contactDetails">')
    var contDetDivTitle = $('<div class="contDetTitle">')
    var contDetDivTitletxt = $('<h2 class="contDetTitletxt">Contact Details</h2>')
    var contDetDivContent = $('<div class="contDetContent">')
    var contUl = $('<ul class="contList">')
    var contLi = ""
    var ccnote = $('<div>').addClass('cc-content-note')
    var ccnoteTitle = $('<div>').addClass('cc-content-note-title').append('<h6>Please note:</h6>')

    var ccnoteContent = $('<div>').addClass('cc-content-note-content').append('<p>Only HubSpot Super admins can connect HubSpot. Not Super admin? <a href="#">Invite your Super admin</a></p>')
    var ccfooter = $('<div>').addClass('cc-content-footer').append('<p>Only HubSpot Super admins can connect HubSpot. Not Super admin? <a href="#">Invite your Super admin</a></p>')


    var lgpp = $('<div>').addClass('lgpp')
    var lgppInr = $('<div>').addClass('lgppinr')
    var lgppTitle = $('<div>').addClass('lgppTitle').html('<h5>Are you sure want to log out..??</h5>')
    var lgppTwoCol = $('<div class="lgppTwoCol flex align-center j-end">')
    var lgppLeftCol = $('<div>').addClass('lgppLeftCol').html('<div class="lgppButton"><button class="cancel btns">Cancel</button></div>')
    var lgpprightCol = $('<div>').addClass('lgppRightCol').html('<div class="lgppRightCol"><div class="lgppButton"><button class="lgout btns">Log out</button></div></div>')

    var hsList = ('<div class="hs-content-list-info"><div class="hs-list-two-col flex align-center"><div class="hs-list-left-col"><ul class="ul flex"><li><svg width="800px" height="800px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"> <g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="Color-" transform="translate(-700.000000, -360.000000)" fill="#67C15E"> <path d="M723.993033,360 C710.762252,360 700,370.765287 700,383.999801 C700,389.248451 701.692661,394.116025 704.570026,398.066947 L701.579605,406.983798 L710.804449,404.035539 C714.598605,406.546975 719.126434,408 724.006967,408 C737.237748,408 748,397.234315 748,384.000199 C748,370.765685 737.237748,360.000398 724.006967,360.000398 L723.993033,360.000398 L723.993033,360 Z M717.29285,372.190836 C716.827488,371.07628 716.474784,371.034071 715.769774,371.005401 C715.529728,370.991464 715.262214,370.977527 714.96564,370.977527 C714.04845,370.977527 713.089462,371.245514 712.511043,371.838033 C711.806033,372.557577 710.056843,374.23638 710.056843,377.679202 C710.056843,381.122023 712.567571,384.451756 712.905944,384.917648 C713.258648,385.382743 717.800808,392.55031 724.853297,395.471492 C730.368379,397.757149 732.00491,397.545307 733.260074,397.27732 C735.093658,396.882308 737.393002,395.527239 737.971421,393.891043 C738.54984,392.25405 738.54984,390.857171 738.380255,390.560912 C738.211068,390.264652 737.745308,390.095816 737.040298,389.742615 C736.335288,389.389811 732.90737,387.696673 732.25849,387.470894 C731.623543,387.231179 731.017259,387.315995 730.537963,387.99333 C729.860819,388.938653 729.198006,389.89831 728.661785,390.476494 C728.238619,390.928051 727.547144,390.984595 726.969123,390.744481 C726.193254,390.420348 724.021298,389.657798 721.340985,387.273388 C719.267356,385.42535 717.856938,383.125756 717.448104,382.434484 C717.038871,381.729275 717.405907,381.319529 717.729948,380.938852 C718.082653,380.501232 718.421026,380.191036 718.77373,379.781688 C719.126434,379.372738 719.323884,379.160897 719.549599,378.681068 C719.789645,378.215575 719.62006,377.735746 719.450874,377.382942 C719.281687,377.030139 717.871269,373.587317 717.29285,372.190836 Z" id="Whatsapp"></path></g></g></svg></li><li><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" focusable="false" class="chakra-icon css-ech46c" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><g><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 13H4v-2h8V4l8 8-8 8z"></path></g></svg></li><li class="hubspot-icon"><svg stroke="currentColor" fill="currentColor" stroke-width="0"viewBox="0 0 512 512" focusable="false"class="chakra-icon css-12budfc" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"><path d="M267.4 211.6c-25.1 23.7-40.8 57.3-40.8 94.6 0 29.3 9.7 56.3 26 78L203.1 434c-4.4-1.6-9.1-2.5-14-2.5-10.8 0-20.9 4.2-28.5 11.8-7.6 7.6-11.8 17.8-11.8 28.6s4.2 20.9 11.8 28.5c7.6 7.6 17.8 11.6 28.5 11.6 10.8 0 20.9-3.9 28.6-11.6 7.6-7.6 11.8-17.8 11.8-28.5 0-4.2-.6-8.2-1.9-12.1l50-50.2c22 16.9 49.4 26.9 79.3 26.9 71.9 0 130-58.3 130-130.2 0-65.2-47.7-119.2-110.2-128.7V116c17.5-7.4 28.2-23.8 28.2-42.9 0-26.1-20.9-47.9-47-47.9S311.2 47 311.2 73.1c0 19.1 10.7 35.5 28.2 42.9v61.2c-15.2 2.1-29.6 6.7-42.7 13.6-27.6-20.9-117.5-85.7-168.9-124.8 1.2-4.4 2-9 2-13.8C129.8 23.4 106.3 0 77.4 0 48.6 0 25.2 23.4 25.2 52.2c0 28.9 23.4 52.3 52.2 52.3 9.8 0 18.9-2.9 26.8-7.6l163.2 114.7zm89.5 163.6c-38.1 0-69-30.9-69-69s30.9-69 69-69 69 30.9 69 69-30.9 69-69 69z"> </path></svg></li></ul></div><div class="hs-list-right-col"><p>Sync WhatsApp chats</p></div></div><div class="hs-list-two-col flex align-center"><div class="hs-list-left-col"><ul class="ul flex"><li><svg width="800px" height="800px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="Color-" transform="translate(-700.000000, -360.000000)"fill="#67C15E"><path d="M723.993033,360 C710.762252,360 700,370.765287 700,383.999801 C700,389.248451 701.692661,394.116025 704.570026,398.066947 L701.579605,406.983798 L710.804449,404.035539 C714.598605,406.546975 719.126434,408 724.006967,408 C737.237748,408 748,397.234315 748,384.000199 C748,370.765685 737.237748,360.000398 724.006967,360.000398 L723.993033,360.000398 L723.993033,360 Z M717.29285,372.190836 C716.827488,371.07628 716.474784,371.034071 715.769774,371.005401 C715.529728,370.991464 715.262214,370.977527 714.96564,370.977527 C714.04845,370.977527 713.089462,371.245514 712.511043,371.838033 C711.806033,372.557577 710.056843,374.23638 710.056843,377.679202 C710.056843,381.122023 712.567571,384.451756 712.905944,384.917648 C713.258648,385.382743 717.800808,392.55031 724.853297,395.471492 C730.368379,397.757149 732.00491,397.545307 733.260074,397.27732 C735.093658,396.882308 737.393002,395.527239 737.971421,393.891043 C738.54984,392.25405 738.54984,390.857171 738.380255,390.560912 C738.211068,390.264652 737.745308,390.095816 737.040298,389.742615 C736.335288,389.389811 732.90737,387.696673 732.25849,387.470894 C731.623543,387.231179 731.017259,387.315995 730.537963,387.99333 C729.860819,388.938653 729.198006,389.89831 728.661785,390.476494 C728.238619,390.928051 727.547144,390.984595 726.969123,390.744481 C726.193254,390.420348 724.021298,389.657798 721.340985,387.273388 C719.267356,385.42535 717.856938,383.125756 717.448104,382.434484 C717.038871,381.729275 717.405907,381.319529 717.729948,380.938852 C718.082653,380.501232 718.421026,380.191036 718.77373,379.781688 C719.126434,379.372738 719.323884,379.160897 719.549599,378.681068 C719.789645,378.215575 719.62006,377.735746 719.450874,377.382942 C719.281687,377.030139 717.871269,373.587317 717.29285,372.190836 Z" id="Whatsapp"></path></g></g></svg></li><li><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" focusable="false"class="chakra-icon css-ech46c" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"> <g><path fill="none" d="M0 0h24v24H0z"></path><path d="M16 16v-4l5 5-5 5v-4H4v-2h12zM8 2v3.999L20 6v2H8v4L3 7l5-5z"></path></g></svg></li><li class="hubspot-icon"><svg stroke="currentColor" fill="currentColor" stroke-width="0"viewBox="0 0 512 512" focusable="false" class="chakra-icon css-12budfc" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M267.4 211.6c-25.1 23.7-40.8 57.3-40.8 94.6 0 29.3 9.7 56.3 26 78L203.1 434c-4.4-1.6-9.1-2.5-14-2.5-10.8 0-20.9 4.2-28.5 11.8-7.6 7.6-11.8 17.8-11.8 28.6s4.2 20.9 11.8 28.5c7.6 7.6 17.8 11.6 28.5 11.6 10.8 0 20.9-3.9 28.6-11.6 7.6-7.6 11.8-17.8 11.8-28.5 0-4.2-.6-8.2-1.9-12.1l50-50.2c22 16.9 49.4 26.9 79.3 26.9 71.9 0 130-58.3 130-130.2 0-65.2-47.7-119.2-110.2-128.7V116c17.5-7.4 28.2-23.8 28.2-42.9 0-26.1-20.9-47.9-47-47.9S311.2 47 311.2 73.1c0 19.1 10.7 35.5 28.2 42.9v61.2c-15.2 2.1-29.6 6.7-42.7 13.6-27.6-20.9-117.5-85.7-168.9-124.8 1.2-4.4 2-9 2-13.8C129.8 23.4 106.3 0 77.4 0 48.6 0 25.2 23.4 25.2 52.2c0 28.9 23.4 52.3 52.2 52.3 9.8 0 18.9-2.9 26.8-7.6l163.2 114.7zm89.5 163.6c-38.1 0-69-30.9-69-69s30.9-69 69-69 69 30.9 69 69-30.9 69-69 69z"></path></svg></li></ul></div><div class="hs-list-right-col"><p>View and edit contacts</p></div></div><div class="hs-list-two-col flex align-center"><div class="hs-list-left-col"><ul class="ul flex"><li><svg width="800px" height="800px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="Color-" transform="translate(-700.000000, -360.000000)"fill="#67C15E"><path d="M723.993033,360 C710.762252,360 700,370.765287 700,383.999801 C700,389.248451 701.692661,394.116025 704.570026,398.066947 L701.579605,406.983798 L710.804449,404.035539 C714.598605,406.546975 719.126434,408 724.006967,408 C737.237748,408 748,397.234315 748,384.000199 C748,370.765685 737.237748,360.000398 724.006967,360.000398 L723.993033,360.000398 L723.993033,360 Z M717.29285,372.190836 C716.827488,371.07628 716.474784,371.034071 715.769774,371.005401 C715.529728,370.991464 715.262214,370.977527 714.96564,370.977527 C714.04845,370.977527 713.089462,371.245514 712.511043,371.838033 C711.806033,372.557577 710.056843,374.23638 710.056843,377.679202 C710.056843,381.122023 712.567571,384.451756 712.905944,384.917648 C713.258648,385.382743 717.800808,392.55031 724.853297,395.471492 C730.368379,397.757149 732.00491,397.545307 733.260074,397.27732 C735.093658,396.882308 737.393002,395.527239 737.971421,393.891043 C738.54984,392.25405 738.54984,390.857171 738.380255,390.560912 C738.211068,390.264652 737.745308,390.095816 737.040298,389.742615 C736.335288,389.389811 732.90737,387.696673 732.25849,387.470894 C731.623543,387.231179 731.017259,387.315995 730.537963,387.99333 C729.860819,388.938653 729.198006,389.89831 728.661785,390.476494 C728.238619,390.928051 727.547144,390.984595 726.969123,390.744481 C726.193254,390.420348 724.021298,389.657798 721.340985,387.273388 C719.267356,385.42535 717.856938,383.125756 717.448104,382.434484 C717.038871,381.729275 717.405907,381.319529 717.729948,380.938852 C718.082653,380.501232 718.421026,380.191036 718.77373,379.781688 C719.126434,379.372738 719.323884,379.160897 719.549599,378.681068 C719.789645,378.215575 719.62006,377.735746 719.450874,377.382942 C719.281687,377.030139 717.871269,373.587317 717.29285,372.190836 Z" id="Whatsapp"></path></g></g></svg></li><li><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" focusable="false"class="chakra-icon css-ech46c" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"><g><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 13H4v-2h8V4l8 8-8 8z"></path></g></svg></li><li class="hubspot-icon"><svg stroke="currentColor" fill="currentColor" stroke-width="0"viewBox="0 0 512 512" focusable="false"class="chakra-icon css-12budfc" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"><path d="M267.4 211.6c-25.1 23.7-40.8 57.3-40.8 94.6 0 29.3 9.7 56.3 26 78L203.1 434c-4.4-1.6-9.1-2.5-14-2.5-10.8 0-20.9 4.2-28.5 11.8-7.6 7.6-11.8 17.8-11.8 28.6s4.2 20.9 11.8 28.5c7.6 7.6 17.8 11.6 28.5 11.6 10.8 0 20.9-3.9 28.6-11.6 7.6-7.6 11.8-17.8 11.8-28.5 0-4.2-.6-8.2-1.9-12.1l50-50.2c22 16.9 49.4 26.9 79.3 26.9 71.9 0 130-58.3 130-130.2 0-65.2-47.7-119.2-110.2-128.7V116c17.5-7.4 28.2-23.8 28.2-42.9 0-26.1-20.9-47.9-47-47.9S311.2 47 311.2 73.1c0 19.1 10.7 35.5 28.2 42.9v61.2c-15.2 2.1-29.6 6.7-42.7 13.6-27.6-20.9-117.5-85.7-168.9-124.8 1.2-4.4 2-9 2-13.8C129.8 23.4 106.3 0 77.4 0 48.6 0 25.2 23.4 25.2 52.2c0 28.9 23.4 52.3 52.2 52.3 9.8 0 18.9-2.9 26.8-7.6l163.2 114.7zm89.5 163.6c-38.1 0-69-30.9-69-69s30.9-69 69-69 69 30.9 69 69-30.9 69-69 69z"></path d=></svg></li></ul></div><div class="hs-list-right-col"><p>Create deals, tickets, tasks and notes</p></div></div><div class="hs-list-two-col flex align-center"><div class="hs-list-left-col"><ul class="ul flex"><li><svg width="800px" height="800px" viewBox="0 0 48 48"version="1.1" xmlns="http://www.w3.org/2000/svg"xmlns:xlink="http://www.w3.org/1999/xlink"><g id="Icons" stroke="none" stroke-width="1" fill="none"fill-rule="evenodd"><g id="Color-"transform="translate(-700.000000, -360.000000)"fill="#67C15E"><path d="M723.993033,360 C710.762252,360 700,370.765287 700,383.999801 C700,389.248451 701.692661,394.116025 704.570026,398.066947 L701.579605,406.983798 L710.804449,404.035539 C714.598605,406.546975 719.126434,408 724.006967,408 C737.237748,408 748,397.234315 748,384.000199 C748,370.765685 737.237748,360.000398 724.006967,360.000398 L723.993033,360.000398 L723.993033,360 Z M717.29285,372.190836 C716.827488,371.07628 716.474784,371.034071 715.769774,371.005401 C715.529728,370.991464 715.262214,370.977527 714.96564,370.977527 C714.04845,370.977527 713.089462,371.245514 712.511043,371.838033 C711.806033,372.557577 710.056843,374.23638 710.056843,377.679202 C710.056843,381.122023 712.567571,384.451756 712.905944,384.917648 C713.258648,385.382743 717.800808,392.55031 724.853297,395.471492 C730.368379,397.757149 732.00491,397.545307 733.260074,397.27732 C735.093658,396.882308 737.393002,395.527239 737.971421,393.891043 C738.54984,392.25405 738.54984,390.857171 738.380255,390.560912 C738.211068,390.264652 737.745308,390.095816 737.040298,389.742615 C736.335288,389.389811 732.90737,387.696673 732.25849,387.470894 C731.623543,387.231179 731.017259,387.315995 730.537963,387.99333 C729.860819,388.938653 729.198006,389.89831 728.661785,390.476494 C728.238619,390.928051 727.547144,390.984595 726.969123,390.744481 C726.193254,390.420348 724.021298,389.657798 721.340985,387.273388 C719.267356,385.42535 717.856938,383.125756 717.448104,382.434484 C717.038871,381.729275 717.405907,381.319529 717.729948,380.938852 C718.082653,380.501232 718.421026,380.191036 718.77373,379.781688 C719.126434,379.372738 719.323884,379.160897 719.549599,378.681068 C719.789645,378.215575 719.62006,377.735746 719.450874,377.382942 C719.281687,377.030139 717.871269,373.587317 717.29285,372.190836 Z"id="Whatsapp"></path></g></g></svg></li><li><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" focusable="false"class="chakra-icon css-ech46c" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"><g><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 13H4v-2h8V4l8 8-8 8z"></path></g></svg></li><li class="hubspot-icon"><svg stroke="currentColor" fill="currentColor" stroke-width="0"viewBox="0 0 512 512" focusable="false"class="chakra-icon css-12budfc" height="1em" width="1em"xmlns="http://www.w3.org/2000/svg"><path d="M267.4 211.6c-25.1 23.7-40.8 57.3-40.8 94.6 0 29.3 9.7 56.3 26 78L203.1 434c-4.4-1.6-9.1-2.5-14-2.5-10.8 0-20.9 4.2-28.5 11.8-7.6 7.6-11.8 17.8-11.8 28.6s4.2 20.9 11.8 28.5c7.6 7.6 17.8 11.6 28.5 11.6 10.8 0 20.9-3.9 28.6-11.6 7.6-7.6 11.8-17.8 11.8-28.5 0-4.2-.6-8.2-1.9-12.1l50-50.2c22 16.9 49.4 26.9 79.3 26.9 71.9 0 130-58.3 130-130.2 0-65.2-47.7-119.2-110.2-128.7V116c17.5-7.4 28.2-23.8 28.2-42.9 0-26.1-20.9-47.9-47-47.9S311.2 47 311.2 73.1c0 19.1 10.7 35.5 28.2 42.9v61.2c-15.2 2.1-29.6 6.7-42.7 13.6-27.6-20.9-117.5-85.7-168.9-124.8 1.2-4.4 2-9 2-13.8C129.8 23.4 106.3 0 77.4 0 48.6 0 25.2 23.4 25.2 52.2c0 28.9 23.4 52.3 52.2 52.3 9.8 0 18.9-2.9 26.8-7.6l163.2 114.7zm89.5 163.6c-38.1 0-69-30.9-69-69s30.9-69 69-69 69 30.9 69 69-30.9 69-69 69z"></path></svg></li></ul></div><div class="hs-list-right-col"><p>Generate Sales activity reports and HubSpot workflows</p></div></div></div>')


    var hsnote = $('<div>').addClass('hs-content-note')
    var hsnoteTitle = $('<div>').addClass('hs-content-note-title').append('<h6>Please note:</h6>')

    var hsnoteContent = $('<div>').addClass('hs-content-note-content').append('<p>Only HubSpot Super admins can connect HubSpot. Not Super admin? <a href="#">Invite your Super admin</a></p>')
    var hsfooter = $('<div>').addClass('hs-content-footer').append('<p>Only HubSpot Super admins can connect HubSpot. Not Super admin? <a href="#">Invite your Super admin</a></p>')
    var chatData = []
    var groupData = []
    var chatname = ''

    var starIcon = a.append('<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 20 20" enable-background="new 0 0 20 20" xml:space="preserve"><path fill="#FEC007" d="M0.2,8c0-0.1,0-0.2,0-0.3c0.1-0.4,0.2-0.5,0.6-0.5C2,6.9,3.3,6.8,4.5,6.6c0.7-0.1,1.3-0.2,2-0.3 c0.1,0,0.2-0.1,0.3-0.2c0.5-1.1,1-2.2,1.6-3.3C8.6,2,9,1.3,9.3,0.6C9.4,0.3,9.7,0.2,10,0.2c0.3,0,0.5,0.1,0.7,0.4 c0.4,1,0.9,1.9,1.3,2.9c0.3,0.7,0.7,1.4,1,2.1c0,0.1,0.1,0.2,0.1,0.3c0.1,0.3,0.3,0.4,0.6,0.4c0.9,0.1,1.7,0.3,2.6,0.4 C17.2,6.8,18.1,7,19,7.1c0.2,0,0.4,0,0.5,0.2c0.3,0.2,0.3,0.8,0.1,1.1C19,9,18.4,9.6,17.8,10.3c-0.6,0.6-1.1,1.2-1.7,1.7 c-0.2,0.2-0.4,0.4-0.6,0.6c-0.1,0.1-0.1,0.2-0.1,0.4c0.1,0.9,0.3,1.7,0.4,2.6c0.2,1.1,0.4,2.2,0.6,3.4c0,0.1,0,0.3,0,0.4 c0,0.3-0.2,0.4-0.5,0.5c-0.1,0-0.2,0-0.2,0c-0.4,0-0.6-0.2-0.9-0.4c-0.8-0.4-1.6-0.9-2.4-1.3c-0.7-0.4-1.3-0.7-2-1.1 c-0.1-0.1-0.3-0.1-0.4,0c-1.1,0.6-2.1,1.2-3.2,1.8C6.1,19,5.5,19.3,5,19.6c-0.2,0.1-0.4,0.2-0.6,0.2c-0.1,0-0.2,0-0.2,0 c-0.4,0-0.6-0.2-0.6-0.6c0-0.4,0.1-0.8,0.2-1.2c0.2-1.1,0.3-2.1,0.5-3.2c0.1-0.6,0.2-1.2,0.3-1.8c0-0.2,0-0.3-0.1-0.4 c-0.6-0.6-1.2-1.2-1.8-1.9c-0.5-0.5-1-1-1.5-1.6C0.9,8.9,0.6,8.6,0.3,8.4C0.2,8.3,0.2,8.1,0.2,8z"/></svg>')
    var star = $('<div>').addClass('starr').append(starIcon)
    // a.click(function () {
    //     alert('star');
    // });

    var leftItems = [
        { text: 'Inbox', class: 'inbox', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M109.131 164.937C111.149 165.406 111.334 168.049 109.368 168.705L97.7612 172.525C68.5972 181.928 53.2437 174.067 43.7673 144.903L34.3642 115.887C24.9612 86.7219 32.7481 71.2957 61.9124 61.8922L67.0097 60.2042C69.4745 59.388 71.8548 61.8531 71.1232 64.3442C70.575 66.2107 70.0556 68.1855 69.5522 70.2667L62.3529 101.047C54.2722 135.647 66.0994 154.747 100.7 162.975L109.131 164.937Z" fill="#2D383F"/><path d="M142.133 41.9109L129.865 39.0459C105.329 33.2425 90.71 38.0175 82.1153 55.7951C79.9112 60.2762 78.1487 65.7121 76.6792 71.9564L69.48 102.737C62.2807 133.444 71.7576 148.576 102.39 155.849L114.732 158.788C118.993 159.816 122.96 160.477 126.633 160.771C149.553 162.975 161.747 152.249 167.918 125.73L175.117 95.0236C182.316 64.3167 172.913 49.1101 142.133 41.9109ZM128.323 116.254C127.661 118.751 125.458 120.367 122.96 120.367C122.519 120.367 122.078 120.294 121.564 120.22L100.187 114.784C97.2486 114.049 95.4855 111.038 96.2196 108.099C96.9543 105.161 99.9666 103.398 102.905 104.133L124.282 109.569C127.294 110.303 129.057 113.315 128.323 116.254ZM149.846 91.4239C149.186 93.9212 146.981 95.5375 144.484 95.5375C144.043 95.5375 143.602 95.464 143.088 95.3906L107.46 86.3549C104.521 85.6201 102.758 82.6084 103.492 79.6701C104.227 76.7312 107.239 74.9687 110.178 75.7028L145.806 84.7386C148.818 85.3999 150.581 88.4116 149.846 91.4239Z" fill="#175CFF"/></svg>' },
        { text: 'Starred', class: 'starred', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M147.567 73.9625C137.721 64.6958 124.4 58.9042 110.5 57.1667L122.083 34H167.837L147.567 73.9625ZM98.9167 57.1667L87.3333 34H41L60.6917 74.5417C71.1167 65.275 84.4375 58.9042 98.9167 57.1667Z" fill="#2D383F"/>        <path d="M104.708 68.75C75.75 68.75 52.5833 91.9167 52.5833 120.875C52.5833 149.833 75.75 173 104.708 173C133.667 173 156.833 149.833 156.833 120.875C156.833 91.9167 133.667 68.75 104.708 68.75ZM133.667 116.242L118.029 125.508L124.4 143.462L120.925 145.779L104.708 134.196L88.4917 146.938L85.0167 144.042L91.3875 125.508L75.75 116.242V111.608H96.6L102.392 91.3375H107.025L112.817 111.608H133.667V116.242Z" fill="#175CFF"/></svg>' },
        { text: 'Unread', class: 'unread', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M104.5 126.658C117.29 126.658 127.658 116.29 127.658 103.5C127.658 90.7102 117.29 80.342 104.5 80.342C91.7102 80.342 81.342 90.7102 81.342 103.5C81.342 116.29 91.7102 126.658 104.5 126.658Z" fill="#175CFF"/><path d="M169.754 88.5573C160.774 73.933 140.349 49.397 104.5 49.397C68.6513 49.397 48.2259 73.933 39.2463 88.5573C33.5847 97.7146 33.5847 109.285 39.2463 118.443C48.2259 133.067 68.6513 157.603 104.5 157.603C140.349 157.603 160.774 133.067 169.754 118.443C175.415 109.285 175.415 97.7146 169.754 88.5573ZM104.5 138.237C85.3154 138.237 69.7629 122.685 69.7629 103.5C69.7629 84.3154 85.3154 68.7629 104.5 68.7629C123.685 68.7629 139.237 84.3154 139.237 103.5C139.218 122.677 123.677 138.218 104.5 138.237Z" fill="#2D383F"/></svg>' },
        { text: 'Closed', class: 'closed', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M145.019 34.0141H63.9526C47.9624 34.0141 35 46.9765 35 62.9664C35 72.5604 42.7775 80.338 52.3715 80.338H156.601C165.746 80.4495 173.378 73.3842 173.972 64.2576C174.669 48.2669 162.271 34.7386 146.281 34.0415C145.86 34.0231 145.44 34.0141 145.019 34.0141Z" fill="#2D383F"/><path d="M162.391 91.919H46.5811C43.3831 91.919 40.7907 94.5115 40.7907 97.7095V144.034C40.8097 160.016 53.761 172.967 69.743 172.986H139.229C155.211 172.967 168.162 160.016 168.182 144.034V97.7095C168.182 94.5115 165.589 91.919 162.391 91.919ZM121.858 120.872H87.1145C83.9165 120.872 81.3241 118.279 81.3241 115.081C81.3241 111.883 83.9165 109.291 87.1145 109.291H121.858C125.056 109.291 127.648 111.883 127.648 115.081C127.648 118.279 125.056 120.872 121.858 120.872Z" fill="#175CFF"/></svg>' },
        { text: 'Snoozed', class: 'snoozed', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M144.758 167.208H144.567C141.607 167.162 138.792 165.905 136.783 163.733L125.674 152.839C123.45 150.54 123.502 146.874 125.802 144.65C125.808 144.644 125.813 144.638 125.819 144.632C128.118 142.426 131.767 142.49 133.985 144.771L144.764 155.33L164.114 135.98C166.372 133.721 170.044 133.721 172.303 135.98C174.562 138.238 174.562 141.91 172.303 144.169L152.49 163.982C150.451 166.05 147.665 167.214 144.758 167.208Z" fill="#175CFF"/><path d="M116.286 149.92C116.263 130.825 131.721 115.327 150.81 115.298C158.241 115.286 165.48 117.672 171.446 122.103C181.714 85.123 160.059 46.8227 123.085 36.5541C86.1115 26.2855 47.817 47.9347 37.5483 84.9145C27.2797 121.894 48.9348 160.2 85.9088 170.469C98.0713 173.846 110.923 173.846 123.085 170.469C118.672 164.527 116.286 157.322 116.286 149.92ZM110.292 103.627C110.292 105.168 109.678 106.639 108.589 107.728L91.185 125.138C88.8799 127.362 85.208 127.298 82.984 124.993C80.8121 122.746 80.8121 119.178 82.984 116.931L98.691 101.224V74.617C98.691 71.4142 101.286 68.8137 104.494 68.8137C107.697 68.8137 110.292 71.4142 110.292 74.617V103.627Z" fill="#2D383F"/></svg>' },
        { text: 'Followup', class: 'followup', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M35 80.3424V74.5598C35 58.5693 48.0041 45.5924 63.9674 45.5924H69.75V39.7826C69.75 36.6062 72.3291 34 75.5326 34C78.7361 34 81.3152 36.6062 81.3152 39.7826V45.5652H127.658V39.7826C127.658 36.5791 130.237 34 133.44 34C136.671 34 139.25 36.6062 139.25 39.7826V45.5652H145.033C160.996 45.5652 174 58.5693 174 74.5326V80.3152H35V80.3424Z" fill="#2D383F"/><path d="M35 91.9076V144.033C35 160.023 47.977 173 63.9674 173H145.06C161.023 173 174.027 160.023 174.027 144.033V91.9076H35ZM98.7174 149.842H69.75C66.5465 149.842 63.9674 147.236 63.9674 144.06C63.9674 140.856 66.5465 138.277 69.75 138.277H98.7174C101.921 138.277 104.5 140.883 104.5 144.06C104.5 147.236 101.921 149.842 98.7174 149.842ZM139.25 126.658H69.75C66.5465 126.658 63.9674 124.079 63.9674 120.875C63.9674 117.671 66.5465 115.092 69.75 115.092H139.25C142.454 115.092 145.033 117.671 145.033 120.875C145.033 124.079 142.454 126.658 139.25 126.658Z" fill="#175CFF"/></svg>' },
    ];
    var rightItems = [
        { text: 'setting', class: 'setting', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M40.7916 62.5146H56.6376C59.7651 74.0206 71.6287 80.813 83.1359 77.6858C90.5265 75.6773 96.2999 69.9045 98.3086 62.5146H168.208C171.407 62.5146 174 59.9219 174 56.7236C174 53.5253 171.407 50.9326 168.208 50.9326H98.3086C95.1811 39.4264 83.3175 32.634 71.8104 35.7612C64.4197 37.7697 58.6463 43.5425 56.6376 50.9324H40.7916C37.593 50.9324 35 53.5251 35 56.7234C35 59.9217 37.593 62.5146 40.7916 62.5146Z" fill="#2D383F"/><path d="M168.208 98.7089H152.362C149.241 87.2045 137.384 80.4083 125.878 83.529C118.482 85.5353 112.704 91.3127 110.697 98.7089H40.7916C37.593 98.7089 35 101.302 35 104.5C35 107.698 37.593 110.291 40.7916 110.291H110.697C113.818 121.795 125.675 128.591 137.181 125.471C144.578 123.464 150.356 117.687 152.362 110.291H168.208C171.407 110.291 174 107.698 174 104.5C174 101.302 171.407 98.7089 168.208 98.7089Z" fill="#2D383F"/><path d="M168.208 146.485H98.3086C95.1811 134.979 83.3175 128.187 71.8104 131.314C64.4197 133.323 58.6463 139.095 56.6376 146.485H40.7916C37.593 146.485 35 149.078 35 152.276C35 155.475 37.593 158.067 40.7916 158.067H56.6376C59.7651 169.573 71.6287 176.366 83.1359 173.239C90.5265 171.23 96.2999 165.457 98.3086 158.067H168.208C171.407 158.067 174 155.475 174 152.276C174 149.078 171.407 146.485 168.208 146.485Z" fill="#2D383F"/></svg>' },
        { text: 'notification', class: 'notification', iconPath: ' <svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M146.574 145.042H87.9627C80.144 145.042 72.7886 141.509 67.9236 135.427C63.0006 129.346 61.2052 121.412 62.8848 113.767L70.8194 83.65C75.6844 61.8154 94.6231 46.6412 116.979 46.6412C138.119 46.6412 156.884 60.8887 162.501 81.2754L171.421 112.724C173.564 120.311 171.942 128.535 167.077 134.964C162.154 141.451 154.683 145.158 146.574 145.158V145.042ZM94.6231 156.683C97.2294 166.645 106.206 174 116.979 174C127.751 174 136.729 166.645 139.335 156.683H94.6231ZM51.5331 111.218L59.5836 80.6383C64.4486 58.7458 81.2444 42.1237 102.442 36.7954C98.3298 35.6371 94.1019 35 89.7002 35C67.3444 35 48.3477 50.2321 43.5406 72.0087L35.6061 102.125C33.9265 109.77 35.7798 117.705 40.6448 123.786C43.8881 127.84 48.2319 130.736 53.039 132.242C50.6065 125.64 50.0273 118.342 51.5911 111.218H51.5331Z" fill="#2D383F"/></svg>' },
        { text: 'template', class: 'template', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M127.667 121.875C127.667 112.296 135.462 104.5 145.042 104.5H173.913C173.971 103.764 174 103.023 174 102.276V63.9583C174 47.9907 161.009 35 145.042 35H87.125C71.1574 35 58.1667 47.9907 58.1667 63.9583V121.875C58.1667 137.843 71.1574 150.833 87.125 150.833H127.667V121.875ZM145.042 116.083C141.845 116.083 139.25 118.678 139.25 121.875V147.839C141.045 146.82 142.719 145.546 144.219 144.045L165.515 122.75C167.519 120.746 169.193 118.504 170.508 116.083H145.042ZM121.875 174H87.125C58.3867 174 35 150.619 35 121.875V81.3333C35 78.1305 37.5947 75.5417 40.7917 75.5417C43.9887 75.5417 46.5833 78.1305 46.5833 81.3333V121.875C46.5833 144.225 64.7692 162.417 87.125 162.417H121.875C125.078 162.417 127.667 165.006 127.667 168.208C127.667 171.411 125.078 174 121.875 174Z" fill="#2D383F"/></svg>' },
        { text: 'hubspot', class: 'hubspot', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M139.21 79.2865C138.046 79.0079 137.72 78.5901 137.767 77.4759C137.813 72.2297 137.767 66.9371 137.86 61.6445C137.86 60.9481 138.372 60.0196 138.931 59.5554C141.631 57.3733 143.168 54.6342 143.354 51.1986C143.68 45.9989 140.141 41.217 135.159 39.8707C129.991 38.5243 124.637 40.9385 122.263 45.6739C119.935 50.363 121.145 56.027 125.335 59.2768C126.313 60.0196 126.686 60.7624 126.686 61.9695C126.593 66.9835 126.639 72.044 126.639 77.1045V78.9151C126.499 78.7758 126.36 78.6829 126.22 78.5437C122.775 79.9364 119.329 81.19 115.977 82.722C114.86 83.2327 114.254 83.1399 113.37 82.4899C99.5885 72.1368 85.8536 61.7838 72.0256 51.4772C71.0479 50.7344 70.6754 50.038 70.7685 48.7845C71.2341 42.4705 67.2766 36.6672 61.3636 34.7173C55.3576 32.721 48.7928 34.9959 45.3008 40.2421C41.8555 45.4418 42.3211 52.3129 46.4183 57.0019C50.6086 61.7838 57.3596 63.1766 63.0398 60.2982C64.1106 59.7411 64.7624 59.9268 65.6471 60.5767C78.637 70.3727 91.6269 80.0757 104.617 89.8717C105.129 90.2431 105.595 90.6609 106.06 91.0323C96.1897 103.707 96.1431 121.395 107.457 134.302C101.963 139.78 96.5621 145.165 91.1147 150.551C90.7423 150.876 89.9508 151.015 89.4386 150.922C84.6896 150.226 80.0337 152.547 77.7989 156.772C75.5641 161.089 76.3556 166.336 79.8009 169.771C83.1997 173.16 88.3678 173.996 92.6977 171.814C97.0277 169.678 99.4022 164.943 98.7504 160.114C98.6573 159.511 98.9366 158.629 99.4022 158.211C104.71 152.826 110.064 147.533 115.372 142.194C116.163 141.358 116.769 141.358 117.746 141.823C124.823 145.258 132.273 146.14 139.955 144.33C155.366 140.708 165.935 127.198 165.795 111.46C165.562 95.9999 154.668 82.722 139.21 79.2865ZM132.133 128.545C122.961 128.498 115.465 120.931 115.512 111.785C115.558 102.639 123.101 95.1642 132.319 95.2107C141.491 95.2571 148.987 102.778 148.941 111.971C148.894 121.116 141.352 128.591 132.133 128.545Z" fill="#2D383F"/></svg>' },
        { text: 'Log in', class: 'logIn', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12.451 17.337l-2.451 2.663h-2v2h-2v2h-6v-1.293l7.06-7.06c-.214-.26-.413-.533-.599-.815l-6.461 6.461v-2.293l6.865-6.949c1.08 2.424 3.095 4.336 5.586 5.286zm11.549-9.337c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zm-3-3c0-1.104-.896-2-2-2s-2 .896-2 2 .896 2 2 2 2-.896 2-2z"/></svg>' },
        { text: 'profile', class: 'profile', iconPath: '<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 0 208 208" fill="none"><path d="M184.912 172.977H131.202C130.53 172.978 129.871 172.79 129.298 172.433C128.725 172.077 128.261 171.566 127.957 170.957L104.073 123.294H103.776C70.4871 123.294 43.6435 149.43 30.2389 165.573H83.7889L76.5781 151.31C76.3329 150.875 76.177 150.395 76.1198 149.898C76.0626 149.401 76.1054 148.897 76.2454 148.417C76.3855 147.937 76.6199 147.491 76.9345 147.105C77.2492 146.72 77.6376 146.403 78.0761 146.175C78.5147 145.946 78.9944 145.81 79.4861 145.775C79.9778 145.74 80.4714 145.807 80.9371 145.971C81.4027 146.136 81.8308 146.394 82.1952 146.731C82.5597 147.068 82.853 147.477 83.0575 147.932L92.9881 167.592C93.2717 168.156 93.4079 168.785 93.3838 169.418C93.3596 170.051 93.176 170.667 92.8503 171.207C92.5247 171.748 92.0679 172.194 91.5238 172.504C90.9797 172.814 90.3665 172.976 89.7427 172.977H22.6395C21.9525 172.976 21.2797 172.777 20.6988 172.405C20.1179 172.032 19.6525 171.5 19.3562 170.871C19.06 170.241 18.945 169.539 19.0245 168.846C19.104 168.153 19.3747 167.497 19.8055 166.954C31.1188 151.96 61.0821 117.817 100.462 115.971L74.304 63.8055C73.956 63.1091 73.8338 62.3187 73.9549 61.5474C74.076 60.7762 74.4341 60.0636 74.9782 59.5116L99.0448 35.0708C99.4483 34.6663 99.9389 34.3626 100.478 34.1837C101.017 34.0049 101.589 33.9557 102.15 34.0401C102.711 34.1246 103.245 34.3403 103.709 34.6702C104.174 35.0001 104.557 35.4352 104.827 35.9412L146.778 115.519C147.003 115.946 147.143 116.415 147.19 116.897C147.237 117.38 147.19 117.867 147.051 118.331C146.913 118.794 146.686 119.226 146.383 119.601C146.08 119.976 145.708 120.286 145.287 120.515C144.866 120.744 144.405 120.886 143.93 120.933C143.455 120.981 142.975 120.933 142.518 120.792C142.061 120.652 141.636 120.421 141.267 120.114C140.898 119.806 140.592 119.428 140.367 119L100.725 43.8328L81.9948 62.8655L108.644 116.029L111.238 116.18C146.367 118.664 174.296 149.116 187.803 167.046C188.217 167.595 188.471 168.249 188.538 168.936C188.604 169.624 188.48 170.316 188.179 170.935C187.878 171.555 187.413 172.076 186.836 172.441C186.258 172.806 185.592 173 184.912 173V172.977ZM133.488 165.573H177.347C163.714 148.942 140.459 126.521 112.495 123.689L133.488 165.573Z" fill="#175CFF"/></svg>' },
    ];
    var chatHoverItems = [
        { class: 'closeChat', iconPath: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><g> <path fill="none" d="M0 0h24v24H0z"></path> <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path></g></svg>' },
        { class: 'snooze', iconPath: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"> <g> <path fill="none" d="M0 0h24v24H0z"></path> <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm1-8h4v2h-6V7h2v5z"></path> </g> </svg>' },
        { class: 'archieveChat', iconPath: '<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"> <g clip-path="url(#clip0_2155_2954)"> <path d="M3.3335 1.6665H12.6668C12.7703 1.6665 12.8743 1.6906 12.9668 1.73689C13.0594 1.78317 13.1381 1.85037 13.2002 1.93317L14.4302 3.38687C14.583 3.56743 14.6668 3.79629 14.6668 4.03281V13.3332C14.6668 13.51 14.5966 13.6815 14.4716 13.8065C14.3465 13.9315 14.177 13.9998 14.0002 13.9998H2.00016C1.82335 13.9998 1.65378 13.9315 1.52876 13.8065C1.40373 13.6815 1.3335 13.51 1.3335 13.3332V4.03281C1.3335 3.79629 1.41733 3.56743 1.57011 3.38687L2.80016 1.93317C2.86226 1.85037 2.94093 1.78317 3.0335 1.73689C3.12607 1.6906 3.23 1.6665 3.3335 1.6665ZM13.3335 4.99984H2.66683V12.6665H13.3335V4.99984ZM13.0002 3.6665L12.4002 2.99984H3.60016L3.00016 3.6665H13.0002Z" fill="currentColor"></path> <path d="M8.66683 8.99984H10.6668L8.00016 11.6665L5.3335 8.99984H7.3335V6.33317H8.66683V8.99984Z" fill="currentColor"></path> </g> <defs> <clipPath id="clip0_2155_2954"> <rect width="16" height="16" fill="white"></rect> </clipPath> </defs> </svg>' },
    ]


    header.append(wrapper);
    wrapper.append(headerSecInr);
    headerSecInr.append(headerTwoCol);
    headerTwoCol.append(headerLeftCol);
    headerTwoCol.append(headerRightCol)
    headerLeftCol.append(leftul);
    headerRightCol.append(rightul);
    chatHover.append(chatUl)


    hs.append(hswrapper)
    hswrapper.append(hsInr)
    hsInr.append(hsHeader)

    hsHeader.append(hsHeaderLeft)
    hsHeader.append(hsHeaderRight)

    hsHeaderLeft.append(hsHeaderLeftTitle)
    hsHeaderRight.append(hsHeaderRightclose)
    hsHeaderRightclose.append('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>')
    hsInr.append(hsConnectSec)
    hsConnectSec.append(hsConnectSecInr)
    hsConnectSecInr.append(hsConnectHeader)
    hsConnectHeader.append(hsConnectLeft)
    hsConnectHeader.append(hsConnectRight)


    hsConnectLeft.append(hsConnectLeftLeft)
    hsConnectLeft.append(hsConnectLeftright)
    hsConnectLeftright.append(hsConnectTitle)
    hsConnectTitle.append(hsConnectTitleText)
    hsConnectLeftright.append(hsConnectSubtitle)

    hsConnectSubtitle.append('<p><span><svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> <path d="m21 11.75c0-.414-.336-.75-.75-.75h-16.5c-.414 0-.75.336-.75.75s.336.75.75.75h16.5c.414 0 .75-.336.75-.75z" fill-rule="nonzero" /></svg></span>Not Connected<p>')
    hsConnectRight.append('<button class="hs-connect-button">Connect</button>')

    hsInr.append(hsConnectContent)

    hsConnectContent.append(hsConnectContentInr)
    hsConnectContentInr.append(hsConectInfo)
    hsConnectContentInr.append(hsContentList)
    hsConectInfo.append(hsConectinfoP)
    hsContentList.append(hsContentListTitle)
    hsContentList.append(hsContentListInfo)
    hsInr.append(hsList)


    hsInr.append(hsnote)
    hsnote.append(hsnoteTitle)
    hsnote.append(hsnoteContent)
    hsInr.append(hsfooter)
    hs.hide()



    cc.append(ccwrapper)
    cc.append(loader)
    loader.hide()
    ccwrapper.append(ccInr)
    ccInr.append(ccHeader)

    ccHeader.append(ccHeaderLeft)
    ccHeader.append(ccHeaderRight)

    ccHeaderLeft.append(ccHeaderLeftTitle)
    ccHeaderRight.append(ccHeaderRightclose)
    ccHeaderRightclose.append('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>')
    ccInr.append(ccConnectSec)

    ccConnectSec.append(ccConnectSecInr)
    ccConnectSecInr.append(ccConnectHeader)
    ccConnectHeader.append(ccConnectLeft)
    ccConnectRight.append('<button class="cc-connect-button">Create</button>')
    ccConnectHeader.append(ccConnectRight)
    ccConnectLeft.append(ccConnectLeftLeft)

    ccConnectLeft.append(ccConnectLeftright)
    ccConnectLeftright.append(ccConnectTitle)
    ccConnectTitle.append(ccConnectTitleText)
    ccConnectLeftright.append(ccConnectSubtitle)

    ccConnectSubtitle.append('<p><span><svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> <path d="m21 11.75c0-.414-.336-.75-.75-.75h-16.5c-.414 0-.75.336-.75.75s.336.75.75.75h16.5c.414 0 .75-.336.75-.75z" fill-rule="nonzero" /></svg></span>Not Created<p>')


    ccInr.append(ccConnectContent)

    ccConnectContent.append(ccConnectContentInr)
    ccConnectContentInr.append(ccConectInfo)
    ccConectInfo.append(ccConectinfoP)

    ccConnectContentInr.append(ccFormSec)
    ccFormSec.append(ccFormTitle)
    ccFormSec.append(ccForm)
    ccForm.append(ccformMain)
    ccFormSec.hide()

    ccConnectContentInr.append(logFormSec)
    logFormSec.append(cclogFormTitle)
    logFormSec.append(cclogForm)
    cclogForm.append(cclogFormDetail)
    cclogForm.append(logFormMain)
    cclogForm.hide()

    ccConnectContentInr.append(ticketFormSec)
    ticketFormSec.append(ccTicketFormTitle)
    ticketFormSec.append(ccTicketForm)
    ccTicketForm.append(ticketFormMain)
    ccTicketForm.hide()

    ccConnectContentInr.append(taskFormSec)
    taskFormSec.append(ccTaskFormTitle)
    taskFormSec.append(ccTaskForm)
    ccTaskForm.append(taskFormMain)
    ccTaskForm.hide()

    ccConnectContentInr.append(noteFormSec)
    noteFormSec.append(ccNoteFormTitle)
    noteFormSec.append(ccNoteForm)
    ccNoteForm.append(noteFormMain)
    ccNoteForm.hide()

    ccConnectContentInr.append(meetingFormSec)
    meetingFormSec.append(ccMeetingFormTitle)
    meetingFormSec.append(ccMeetingForm)
    ccMeetingForm.append(meetingFormMain)
    ccMeetingForm.hide()

    ccConnectContentInr.append(dealFormSec)
    dealFormSec.append(ccDealFormTitle)
    dealFormSec.append(ccDealForm)
    ccDealForm.append(dealFormMain)
    ccDealForm.hide()

    // taskFormSec.hide()
    ccInr.append(ccnote)
    ccnote.append(ccnoteTitle)
    ccnote.append(ccnoteContent)
    ccInr.append(ccfooter)
    cc.hide()


    lgppInr.append(lgppTitle)
    lgppTwoCol.append(lgppLeftCol)
    lgppTwoCol.append(lgpprightCol)
    lgppInr.append(lgppTwoCol)
    lgpp.append(lgppInr)

    leftItems.forEach(function (item) {
        var li = $('<li>');
        var a = $('<a>').attr('href', '#').addClass(item.class);
        var span = $('<span>');

        var svg = item.iconPath
        a.click(function () {
            // alert(item.text);
            $(document).find('.header-left-col ul li').removeClass('headerListActive');
            // Add the "active" class to the clicked item
            a.closest('li').addClass('headerListActive');
        });

        span.append(svg);
        a.append(span).append(item.text);
        li.append(a);
        leftul.append(li);
    });
    rightItems.forEach(function (item) {
        var li = $('<li>');
        var a = $('<a>').attr('href', '#').addClass(item.class);
        var span = $('<span>');



        if (item.class == "logIn") {
            if (localStorage.getItem('userData')) {
                a.addClass('logOut').removeClass('logIn');
                var svg = 'Log Out';


            } else {

                var svg = item.text;


            }
        } else {

            var svg = item.iconPath;
        }



        span.append(svg);
        a.append(span);
        li.append(a);
        rightul.append(li);
    });


    $(document).on('click', '.hubspot', function () {

        if ($('#main').find('header>div:eq(1) span').first().length) {

            formsToggle()
        } else {
            toastr.warning('Please open chat')

        }
    })
    chatHoverItems.forEach(function (item) {

        var li = $('<li>');
        var a = $('<a>').attr('href', '#').addClass(item.class);

        var svg = item.iconPath


        // a.click(function () {
        //     // alert(item.class)
        // })
        a.append(svg)

        li.append(a)
        chatUl.append(li)
    })

    function checkCondition() {
        // setTimeout(() => {
        if ($(document).find('.two._aigs').length > 0) {
            console.log(true);
            console.log('yes');

            // const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
            // console.log(isDarkMode);
            contactDatabase()
            groupDatabase()
            mainAllChatCount()
            mainmsgsData()
            getHubContacts()
            getHubCompnies()
            // if (localStorage.getItem('userData')) {
            //     let info = $(document).find('.logIn')
            //     // let info = $(document).find('.logIn').text('Log Out').addClass('logOut')
            //     console.log(info);
            // }
            $('#app div div').first().siblings('div').find('div:eq(3)').before(header)
            // $('#app div div').first().find('div:eq(3)').before(header)
            // $('#app div div').first().find('div:eq(2)').before(header)
            var hubs = $('#app div div').last().before(hs)
            var cont = $('#app div div').last().before(cc)

            $('#app div div').first().siblings('div').css('padding-top', '60px')
            $(document).find('#app').append(lgpp)
            lgpp.hide()
            $(document).find('.header-left-col ul li:first-child').addClass('headerListActive');

            $(document).find('#app [aria-label="Search results."] [role="listitem"] [role="row"] [role="gridcell"] , #app [aria-label="Chat list"] [role="listitem"] [role="row"] [role="gridcell"]').css('position', 'relative')

            var starLoc = $(document).find('#app [aria-label="Search results."] [role="listitem"] [role="row"] [role="gridcell"] > div:first-child , #app [aria-label="Chat list"] [role="listitem"] [role="row"] [role="gridcell"] > div:first-child').before(star).css('margin-left', '25px')



            $(document).on('click', '.starr a', function () {
                // alert('starred')
                $(this).closest('.starr').toggleClass('starSelected')

                $(this).closest('#app [aria-label="Search results."] > div , #app [aria-label="Chat list"] [role="listitem"]').addClass('starredd')
            })


            $(document).on('click', '.inbox', function () {
                let $listItems = $(document).find('#app [aria-label="Search results."] > div , #app [aria-label="Chat list"] [role="listitem"]');

                $listItems.show();

            })

            $(document).on('click', '.starred', function () {
                let $listItems = $(document).find('#app [aria-label="Search results."] > div , #app [aria-label="Chat list"] [role="listitem"]');
                $listItems.hide();

                let $starredListItems = $listItems.filter('.starredd');

                if ($starredListItems.length > 0) {
                    $starredListItems.show();
                } else {
                    $listItems.hide();
                }

            });


            $('#app').find('[aria-label="Chat list"] > div > div > div').hover(
                function () {
                    $(this).find('.chatHover').css('opacity', '1');
                },
                function () {
                    $(this).find('.chatHover').css('opacity', '0');
                }
            );

            $(document).on('click', '.hs-connect-button , .logIn', function () {
                const foo = window.open('https://apps.hubresolution.com');

                window.addEventListener('message', (event) => {

                    if (event.origin == 'https://apps.hubresolution.com') {

                        const receivedData = event.data;
                        localStorage.setItem('userData', JSON.stringify(receivedData.activeUser))
                        localStorage.setItem('token', JSON.stringify(receivedData.token))
                        formsToggle()
                        hsLoginButton.hide()

                        formsToggle()

                        $(document).find('.logIn').text('Log Out').addClass('logOut').removeClass('logIn')
                    }
                });


                // formsToggle()

                // $(document).find('.logIn').text('Log Out').addClass('logOut').removeClass('logIn')

            })
            // $('.hs-connect-button').click(function () {

            //     const foo = window.open('https://apps.hubresolution.com');

            //     window.addEventListener('message', (event) => {

            //         if (event.origin == 'https://apps.hubresolution.com') {

            //             const receivedData = event.data;
            //             localStorage.setItem('userData', JSON.stringify(receivedData.activeUser))
            //             localStorage.setItem('token', JSON.stringify(receivedData.token))
            //             console.log({ receivedData });
            //             formsToggle()
            //             hsLoginButton.hide()
            //         }
            //     });

            //     hs.hide()
            //     // cc.show()
            // })
            // $('.hs-header-right a').click(function () {
            //     hs.hide()
            //     hs.removeClass('transformActive')
            //     $('.hubspot').closest('li').removeClass('liActive')
            // });
            $(document).on('click', '.hs-header-right a', function () {
                hs.hide()
                hs.removeClass('transformActive')
                $('.hubspot').closest('li').removeClass('liActive')
            })

            // $('.cc-connect-button').click(function () {
            //     ccFormSec.toggle()
            // })
            $(document).on('click', '.cc-connect-button', function () {
                ccFormSec.toggle()

            })
            // $('.cc-header-right a').click(function () {
            //     cc.hide()
            //     cc.removeClass('transformActive')
            //     $('.hubspot').closest('li').removeClass('liActive')

            // });
            $(document).on('click', '.cc-header-right a', function () {
                cc.hide()
                cc.removeClass('transformActive')
                $('.hubspot').closest('li').removeClass('liActive')
            })
            $(document).on("click", ".accordButton", function () {

                startFlag = null;
                endFlag = null;
                selectedText = [];
                $('#app div div:last-child [role="row"]').removeClass('selectedRow');

                $(this).closest(".accord").toggleClass("active").siblings().removeClass("active");

                var isCCLogFormActive = $(this).closest(".accord")

                // $('.multiSelect_search_option').hide()
                $('.multiSelect').removeClass('active')
                $('.multiSelectComp').removeClass('active')

                // $('.multiSelectComp_search_option').hide()
                $('.multiSelect_list').removeClass('-open');
                $('.multiSelectComp_list').removeClass('-open');

                removeAllSelectedContacts()
                removeAllSelectedCompanies()
                if (isCCLogFormActive.hasClass('cc-log-form') && isCCLogFormActive.hasClass('active')) {
                    $(document).off('click', '#app div div:last-child [role="row"]');

                    $(document).on('click', '#app div div:last-child [role="row"]', function (e) {

                        if (e.ctrlKey) {
                            if (!startFlag && !endFlag) {
                                startFlag = $(this);
                                startFlag.addClass('start-flag');

                            } else if (startFlag && !endFlag) {
                                // } else if (startFlag && !endFlag && !$(this).hasClass('start-flag')) {

                                endFlag = $(this);
                                endFlag.addClass('end-flag');

                                selectTextBetweenFlags();
                            }
                        }

                    });
                } else {
                    $(document).off('click', '#app div div:last-child [role="row"]');

                    $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                    $('.start-flag').removeClass('start-flag');
                    $('.end-flag').removeClass('end-flag');
                    selectedText = []
                    startFlag = null
                    endFlag = null
                }



                $(this).text($(this).text() == 'Create' ? 'Close' : 'Create').closest(".accord").siblings().find(".accordButton").text('Create');

                $(this).closest(".accord").find(".accordContent").slideToggle();
                $(this).closest(".accord").siblings().find(".accordContent").slideUp();
            })


            $(document).on('click', '#app [aria-label="Search results."] > div , #app [aria-label="Chat list"] > div > div > div', function () {

                // showLoader();

                setTimeout(() => {
                    chatname = $('#main').find('header>div:eq(1) span').first().text()


                    $('form').each(function () {
                        this.reset();
                    });

                    formsToggle()

                    // hideLoader();

                }, 500)
            })

            setTimeout(() => {
                setIdforChats()
            }, 500);
        } else {
            setTimeout(checkCondition, 1000);

        }
        // }, 2000);
    }
    checkCondition()
    function handleDivClick(item) {

    }
    function showLoader() {
        loader.show()
    }

    function hideLoader() {
        loader.hide()
    }
    function mainAllChatCount() {
        let request2 = window.indexedDB.open("model-storage");
        let db;
        request2.onsuccess = (event) => {
            db = event.target.result;
            let transaction = db.transaction('chat', 'readonly');
            let objectStore = transaction.objectStore('chat');
            let getAllRequest = objectStore.getAll();
            getAllRequest.onsuccess = (event) => {
                const allDatacount = event.target.result;
            };
            transaction.onerror = (event) => {
                console.log("Transaction error:", event.target.error);
            };
        };
        request2.onerror = (event) => {
            console.log("IndexedDB error:", event.target.error);
        };
    }
    function mainmsgsData() {
        let request2 = window.indexedDB.open("model-storage");
        let db;
        request2.onsuccess = (event) => {
            db = event.target.result;
            let transaction = db.transaction('message', 'readonly');
            let objectStore = transaction.objectStore('message');
            let getAllRequest = objectStore.getAll();
            getAllRequest.onsuccess = (event) => {
                const msgData = event.target.result;
            };
            transaction.onerror = (event) => {
                console.log("Transaction error:", event.target.error);
            };
        };
        request2.onerror = (event) => {
            console.log("IndexedDB error:", event.target.error);
        };
    }
    function contactDatabase() {
        let request2 = window.indexedDB.open("model-storage");
        let db;
        request2.onsuccess = (event) => {
            db = event.target.result;
            let transaction = db.transaction('contact', 'readonly');
            let objectStore = transaction.objectStore('contact');
            let getAllRequest = objectStore.getAll();
            getAllRequest.onsuccess = (event) => {
                const chats = event.target.result;
                chatData = [...chats]
            };
            transaction.onerror = (event) => {
                console.log("Transaction error:", event.target.error);
            };
        };
        request2.onerror = (event) => {
            console.log("IndexedDB error:", event.target.error);
        };
    }

    function groupDatabase() {
        let request2 = window.indexedDB.open("model-storage");
        let db;
        request2.onsuccess = (event) => {
            db = event.target.result;

            let transaction = db.transaction('group-metadata', 'readonly');
            let objectStore = transaction.objectStore('group-metadata');
            let getAllRequest = objectStore.getAll();
            getAllRequest.onsuccess = (event) => {
                const grpData = event.target.result;

                groupData = [...grpData]
            };
            transaction.onerror = (event) => {
                console.log("Transaction error:", event.target.error);
            };
        };
        request2.onerror = (event) => {
            console.log("IndexedDB error:", event.target.error);
        };
    }
    function delay(callback, ms) {
        var timer = 0;
        return function () {
            var context = this, args = arguments;
            clearTimeout(timer);
            timer = setTimeout(function () {
                callback.apply(context, args);
            }, ms || 0);
        };
    }
    function formsToggle() {
        // var mainCenterSec = $(document).find('#app > div:first > div  div:last').prev().prev().prev()
        var mainCenterSec = $(document).find('.hubSpot-section').prev()


        if ($(mainCenterSec).find('#main').length > 0) {
            if (localStorage.getItem('userData')) {
                hs.hide()
                hs.removeClass('transformActive')
                cc.toggle()
                cc.toggleClass('transformActive')


                if ($(mainCenterSec).find('#main').length > 0) {
                    var noMatchFound = true;
                }

                chatData.forEach((datas) => {

                    if (datas.name == chatname) {

                        noMatchFound = false;
                        let dt = JSON.stringify({
                            method: "POST",
                            data: {
                                "filterGroups": [
                                    {
                                        "filters": [
                                            {
                                                "propertyName": "phone",
                                                "operator": "EQ",
                                                "value": `${datas.id.split('@')[0].slice(2)}`
                                            }
                                        ]
                                    }
                                ]
                            },

                            url: `https://api.hubapi.com/crm/v3/objects/contacts/search`
                        });
                        let phoneId = `${datas.id.split('@')[0].slice(2)}`

                        // window.WAPI.isValidNumber = async function whap(phoneId) {
                        //     isValid = window.Store.WapQuery.queryExist(phoneId).then(result => {
                        //         console.log(result);
                        //         return result.jid !== undefined;
                        //     }).catch((e) => {
                        //         return false;
                        //     });

                        //     return isValid;
                        // };
                        // whap(phoneId)

                        $.ajax({
                            url: urlLink,
                            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json; charset=utf-8",
                            data: dt,

                            success: function (data, status, xhr) {
                                if (data.data.results.length) {

                                    data.data.results.forEach(element => {

                                        // if (element) {
                                        if (localStorage.getItem('userData')) {


                                            // $('.accord').each(function(){

                                            //     $(this).removeClass('active');
                                            //     $(this).find(".accordContent").slideUp();
                                            // })

                                            hs.hide()
                                            cc.hide()
                                            cc.removeClass('transformActive')
                                            cc.toggle()
                                            cc.toggleClass('transformActive')
                                            $('.hubspot').closest('li').addClass('liActive')
                                            cc.find(".accord").removeClass('active');
                                            cc.find(".accord").find(".accordContent").slideUp();
                                            $(document).off('click', '#app div div:last-child [role="row"]');
                                            cc.find(".accordButton").text('Create')

                                            ccFormSec.hide()
                                            // taskFormSec.show()
                                            $('.cc-connect-button').addClass('cc-connect-button-c').text('Created')
                                            $('.cc-connect-button').prop('disabled', true)
                                            ccConnectSubtitle.empty().append('<p><span><svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="512" height="512"><path d="m12,0C5.383,0,0,5.383,0,12s5.383,12,12,12,12-5.383,12-12S18.617,0,12,0Zm-.091,15.419c-.387.387-.896.58-1.407.58s-1.025-.195-1.416-.585l-2.782-2.696,1.393-1.437,2.793,2.707,5.809-5.701,1.404,1.425-5.793,5.707Z"/></svg></span>Created<p>').addClass('cc-connect-subtitle-created')

                                            userContactId = element.id

                                            $(contLi).remove();
                                            contLi = $(`<li><span>Contact Name :- </span>${element.properties.firstname + " " + element.properties.lastname}</li><li><span>Contact Email :- </span>${element.properties.email}</li>`)

                                            $(".accord").removeClass("active")
                                            contDetDivTitle.append(contDetDivTitletxt)
                                            contDetDiv.append(contDetDivTitle)
                                            contDetDiv.append(contDetDivContent)
                                            contDetDivContent.append(contUl)

                                            contUl.append(contLi)
                                            ccConnectSecInr.append(contDetDiv)

                                            ticketFormSec.hide()
                                            taskFormSec.show()
                                            noteFormSec.show()
                                            meetingFormSec.show()
                                            logFormSec.show()
                                            dealFormSec.show()

                                        } else {

                                            cc.hide()
                                            cc.removeClass('transformActive')

                                            hs.toggle()
                                            hs.toggleClass('transformActive')

                                        }


                                    })
                                } else {

                                    cc.hide()
                                    cc.removeClass('transformActive')

                                    $('.hubspot').closest('li').addClass('liActive')
                                    cc.toggle()
                                    cc.toggleClass('transformActive')
                                    ccFormSec.show()
                                    $(contLi).text('')
                                    $(contLi).remove()
                                    contDetDiv.remove()
                                    $('.cc-connect-button').removeClass('cc-connect-button-c').text('Create')
                                    $('.cc-connect-button').prop('disabled', false)
                                    ccConnectSubtitle.empty().append('<p><span><svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> <path d="m21 11.75c0-.414-.336-.75-.75-.75h-16.5c-.414 0-.75.336-.75.75s.336.75.75.75h16.5c.414 0 .75-.336.75-.75z" fill-rule="nonzero" /></svg></span>Not Created<p>').removeClass('cc-connect-subtitle-created')
                                    ticketFormSec.hide()
                                    taskFormSec.hide()
                                    noteFormSec.hide()
                                    meetingFormSec.hide()
                                    logFormSec.hide()
                                    dealFormSec.hide()
                                    $('#contact').val(`${datas.id.split('@')[0].slice(2)}`)


                                }

                            },
                            error: function (xhr, status, error) {
                                // console.log(status);



                                if (xhr.status == 401) {
                                    localStorage.removeItem('userData')
                                    localStorage.removeItem('token')

                                    formsToggle()
                                }
                                // localStorage.removeItem('userData')
                            },
                        });


                    } else {

                        $('.hubspot').closest('li').removeClass('liActive')


                        cc.hide()
                        cc.removeClass('transformActive')

                    }
                })
                if (noMatchFound) {
                    toastr.warning("Can't create contact for this chat");
                }
            } else {

                cc.hide()
                cc.removeClass('transformActive')
                hs.hide()
                hs.removeClass('transformActive')

                hs.toggle()
                $('.hubspot').closest('li').toggleClass('liActive')

                hs.toggleClass('transformActive')

            }

        }
    }


    $(document).on('keydown', '.field input , .field input:disabled ,.field textarea', function (e) {
        if (e.key === 'Tab') {
            e.preventDefault();

            var nextInput = $(this).closest('fieldset').next().find('.field input');
            var nextInputDis = $(this).closest('fieldset').next().find('.field input:disabled');
            var nextTextarea = $(this).closest('fieldset').next().find('.field textarea');




            if (nextInput.length > 0 && !nextInputDis.length) {
                nextInput.focus();
            } else if (nextInputDis.length > 0) {

                $(this).closest('fieldset').next().next().find('.field input').focus();


            } else if (nextTextarea.length > 0) {
                nextTextarea.focus();
            } else {
                console.log('No next input found');
            }

        }
    });
    function selectTextBetweenFlags() {
        if (!startFlag || !endFlag) return;

        var rows = $('#app div div:last-child [role="row"]');
        rows.removeClass('selectedRow')
        var startIndex = rows.index(startFlag);

        var endIndex = rows.index(endFlag);

        selectedText = [];
        var start = Math.min(startIndex, endIndex);
        var end = Math.max(startIndex, endIndex);

        // for (var i = start; i <= end; i++) {
        //     var row = rows.eq(i);
        //     row.addClass('selectedRow')
        //     var dtdt = row.find('.copyable-text').data('pre-plain-text');
        //     var text = row.find('.selectable-text').text();
        //     var regex = /\]\s+(.*):/;

        //     var match = dtdt.match(regex);

        //     if (match) {
        //         var result = match[1];
        //         selectedText.push({ user: result, data: text });
        //     } else {
        //         console.log("No match found");
        //     }
        // }

        for (var i = start; i <= end; i++) {
            var row = rows.eq(i);
            row.addClass('selectedRow');
            var dtdt = row.find('.copyable-text').data('pre-plain-text');

            if (!dtdt) {
                continue;
            }
            var text = row.find('.selectable-text').text();

            var imgData = row.find('.selectable-text').find('img');

            if (imgData.length > 0) {
                continue;
            }
            var regex = /\]\s+(.*):/;

            var match = dtdt.match(regex);

            if (!match) {
                continue;
            }

            var result = match[1];
            selectedText.push({ user: result, data: text });
        }
        console.log(selectedText.length);

        $('.start-flag').removeClass('start-flag');
        $('.end-flag').removeClass('end-flag');

        startFlag = null;
        endFlag = null;
    }

    function setIdforChats() {
        let titles = [];


        let elements = $('#app [aria-label="Search results."] [role="listitem"] [role="row"] [role="gridcell"] div:nth-child(2) span:first-child, #app [aria-label="Chat list"] [role="listitem"] [role="row"] [role="gridcell"] div:nth-child(2) span:first-child');
        // console.log($('#app [aria-label="Chat list"] [role="listitem"] [role="row"] [role="gridcell"] div:nth-child(2)'));
        elements.each(function () {
            let title = $(this).attr('title');
            if (title) {
                titles.push(title);
            }

            for (let grp of groupData) {
                if (grp.subject == title) {
                    // $(this).attr('chatId', grp.id)
                    // console.log($(this),'grp');
                    let data = $(this).closest('[role="listitem"]').attr('chatId', grp.id)
                }
            }
            for (let cht of chatData) {
                if (cht.name == title) {
                    $(this).attr('chatId', cht.id)
                    // console.log($(this),'chat');

                    $(this).closest('[role="listitem"]').attr('chatId', cht.id)

                }
            }
        });

    }

    function getHubContacts() {
        let dt = JSON.stringify({
            method: "GET",
            url: `https://api.hubapi.com/crm/v3/objects/contacts?limit=10&archived=false`
        });
        $.ajax({
            url: urlLink,
            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: dt,

            success: function (data, status, xhr) {
                // toastr.success("contact ..!!");
                populateSelect(data);


                // $('.multiSelect').each(function (e) {
                var self = $('.multiSelect');
                var field = self.find('.multiSelect_field');
                // var fieldOption = field.find('option');
                var fieldOption = JSON.parse(data.data);
                var placeholder = field.attr('data-placeholder');
                $('.multiSelect_dropdown').remove();
                $('.multiSelect_placeholder').remove();
                $('.multiSelect_search_option').remove();
                field.hide().after(`<div class="multiSelect_dropdown">
                    <ul class="multiSelect_list"></ul>
                    <span class="multiSelect_arrow"></span></div>
                    <span class="multiSelect_placeholder">` + placeholder + `</span>
                    <div class="multiSelect_search_option">
                        <input type="text" class="contSearch" class="multiSelect_search" placeholder="Search..." />
                    </div>
                    `);



                fieldOption.results.forEach(function (element) {

                    $('.multiSelect_list').append(`<li class="multiSelect_option" data-value= ${element.id}> <a class="multiSelect_text">${element.properties.firstname} ${element.properties.lastname}</a>`)

                });

                $(".contSearch").on("keyup", delay(function (e) {
                    var value = $(this).val();

                    if (value != '') {
                        let dt = JSON.stringify({
                            method: "POST",
                            data: {
                                "filterGroups": [
                                    {
                                        "filters": [
                                            {
                                                "propertyName": "firstname",
                                                "operator": "EQ",
                                                "value": `${value}`
                                            },
                                        ]
                                    }
                                ]
                            },

                            url: `https://api.hubapi.com/crm/v3/objects/contacts/search`
                        });
                        $.ajax({
                            url: "https://api.hubresolution.com/api/connection/call-hub",
                            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json; charset=utf-8",
                            data: dt,

                            success: function (data, status, xhr) {
                                // var location =  xhr.getAllResponseHeaders();
                                // console.log(location);
                                populateSelect(data)
                            },
                            error: function (xhr, status, error) {
                                console.log(xhr, 'eerrrr');
                                console.log(status, 'eerrrr');
                                // console.log(status);
                                // var location =  xhr.getAllResponseHeaders();
                                // console.log(location);


                                if (xhr.status == 401) {
                                    localStorage.removeItem('userData')
                                    localStorage.removeItem('token')

                                    formsToggle()
                                }
                                // localStorage.removeItem('userData')
                            },
                        });
                    } else {
                        populateSelect('')
                        // hbContactList.forEach(function (element) {
                        //     console.log(element);
                        //     $('.multiSelect_list').empty(); // Clear the existing list

                        //     $('.multiSelect_list').append(`
                        //         <li class="multiSelect_option" data-value="${element.id}">
                        //             <a class="multiSelect_text">${element.properties.firstname} ${element.properties.lastname}</a>
                        //         </li>
                        //     `);
                        // });
                    }


                }, 1000));
                var dropdown = self.find('.multiSelect_dropdown');
                var list = self.find('.multiSelect_list');
                var option = self.find('.multiSelect_option');
                var optionText = self.find('.multiSelect_text');

                dropdown.attr('data-multiple', 'true');
                list.css('top', dropdown.height() + 72);


                $(document).on('click', '.multiSelect_option', function (e) {
                    // option.click(function (e) {
                    var self = $(this);
                    e.stopPropagation();
                    self.addClass('-selected');
                    field.find('option:contains(' + self.children().text() + ')').prop('selected', true);
                    $(this).closest('.accord.active').find(dropdown).append(function (e) {
                        return $(`<span class="multiSelect_choice" data-value = ${self.attr('data-value')}>` + self.children().text() + '<svg class="multiSelect_deselect -iconX"><use href="#iconX"></use></svg></span>').click(function (e) {
                            var self = $(this);
                            e.stopPropagation();
                            self.remove();
                            list.find('.multiSelect_option:contains(' + self.text() + ')').removeClass('-selected');
                            // list.find('.multiSelect_noselections').remove();
                            list.css('top', dropdown.height() + 40).find('.multiSelect_noselections').remove();
                            field.find('option:contains(' + self.text() + ')').prop('selected', false);

                            if (dropdown.find('.multiSelect_choice').length < 1) {
                                dropdown.removeClass('-hasValue');
                            }
                            // if (self.is(':visible') == false) {
                            //     dropdown.removeClass('-hasValue');
                            // }
                        });
                    }).addClass('-hasValue');

                    list.css('top', dropdown.height() + 40);
                    if (!option.not('.-selected').length) {
                        list.append('<h5 class="multiSelect_noselections">No Selections</h5>');
                    }
                });
                $(document).on('click', '.multiSelect_dropdown', function () {


                    // e.stopPropagation();
                    // e.preventDefault();
                    console.log($(this), 'clicked');
                    // $('.multiSelect_search_option').show()
                    // $('.multiSelect').removeClass('active')
                    $(document).find('.multiSelect').toggleClass('active')
                    // $('.multiSelect').toggleClass('active')
                    list.toggleClass('-open');
                    // list.toggleClass('-open').scrollTop(0).css('top', dropdown.height() + 40);
                });
                // $(document).on('click touch', function (e) {
                //     if (dropdown.hasClass('-open')) {
                //         dropdown.toggleClass('-open');
                //         list.removeClass('-open');
                //     }
                // });

                // });

            },
            error: function (xhr, status, error) {
                console.log(xhr);
                if (xhr.status == 401) {
                    localStorage.removeItem('userData')
                    localStorage.removeItem('token')
                    $(document).find('.logOut').addClass('logIn').removeClass('logOut')
                    // formsToggle()
                }
            },
        });
    }

    function removeAllSelectedContacts() {
        $('.multiSelect_option.-selected').removeClass('-selected');

        $('.multiSelect_field').find('option:selected').prop('selected', false);

        $('.multiSelect_choice').remove();

        $('.multiSelect_noselections').remove();

        $('.multiSelect_dropdown').removeClass('-hasValue');
    }
    function removeAllSelectedCompanies() {
        $('.multiSelectComp_option.-selected').removeClass('-selected');

        $('.multiSelectComp_field').find('option:selected').prop('selected', false);

        $('.multiSelectComp_choice').remove();

        $('.multiSelectComp_noselections').remove();

        $('.multiSelectComp_dropdown').removeClass('-hasValue');
    }


    function getHubCompnies() {
        let dt = JSON.stringify({
            method: "GET",
            url: `https://api.hubapi.com/crm/v3/objects/companies?limit=10&archived=false`
        });
        $.ajax({
            url: urlLink,
            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: dt,

            success: function (data, status, xhr) {
                // toastr.success("contact ..!!");
                populateSelectComp(data);


                // $('.multiSelectComp').each(function (e) {
                var self = $('.multiSelectComp');
                var field = self.find('.multiSelectComp_field');
                // var fieldOption = field.find('option');
                var fieldOption = JSON.parse(data.data);
                var placeholder = field.attr('data-placeholder');
                $('.multiSelectComp_dropdown').remove();
                $('.multiSelectComp_placeholder').remove();
                $('.multiSelectComp_search_option').remove();

                field.hide().after(`<div class="multiSelectComp_dropdown">
                    <ul class="multiSelectComp_list"></ul>
                    <span class="multiSelectComp_arrow"></span></div>
                    <span class="multiSelectComp_placeholder">` + placeholder + `</span>
                    <div class="multiSelectComp_search_option">
                        <input type="text" class="compSearch" class="multiSelectComp_search" placeholder="Search..." />
                    </div>
                    `);



                fieldOption.results.forEach(function (element) {

                    $('.multiSelectComp_list').append(`<li class="multiSelectComp_option" data-value= ${element.id}> <a class="multiSelectComp_text">${element.properties.name}</a>`)

                });
                $(".compSearch").on("keyup", delay(function (e) {
                    var value = $(this).val();

                    if (value != '') {
                        let dt = JSON.stringify({
                            method: "POST",
                            data: {
                                "filterGroups": [
                                    {
                                        "filters": [
                                            {
                                                "propertyName": "name",
                                                "operator": "EQ",
                                                "value": `${value}`
                                            },
                                        ]
                                    }
                                ]
                            },

                            url: `https://api.hubapi.com/crm/v3/objects/companies/search`
                        });
                        $.ajax({
                            url: "https://api.hubresolution.com/api/connection/call-hub",
                            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json; charset=utf-8",
                            data: dt,

                            success: function (data, status, xhr) {
                                populateSelectComp(data)
                            },
                            error: function (xhr, status, error) {
                                console.log(status);
                                // console.log(status);



                                if (xhr.status == 401) {
                                    localStorage.removeItem('userData')
                                    localStorage.removeItem('token')

                                    formsToggle()
                                }
                                // localStorage.removeItem('userData')
                            },
                        });
                    } else {
                        populateSelectComp('')
                        // hbContactList.forEach(function (element) {
                        //     console.log(element);
                        //     $('.multiSelectComp_list').empty(); // Clear the existing list

                        //     $('.multiSelectComp_list').append(`
                        //         <li class="multiSelectComp_option" data-value="${element.id}">
                        //             <a class="multiSelectComp_text">${element.properties.firstname} ${element.properties.lastname}</a>
                        //         </li>
                        //     `);
                        // });
                    }


                }, 1000));
                var dropdown = self.find('.multiSelectComp_dropdown');
                var list = self.find('.multiSelectComp_list');
                var option = self.find('.multiSelectComp_option');
                var optionText = self.find('.multiSelectComp_text');

                dropdown.attr('data-multiple', 'true');
                list.css('top', dropdown.height() + 72);

                $(document).on('click', '.multiSelectComp_option', function (e) {
                    // option.click(function (e) {
                    var self = $(this);
                    e.stopPropagation();
                    self.addClass('-selected');
                    field.find('option:contains(' + self.children().text() + ')').prop('selected', true);
                    // dropdown.append(function (e) {
                    //     return $(`<span class="multiSelectComp_choice" data-value = ${self.attr('data-value')}>` + self.children().text() + '<svg class="multiSelectComp_deselect -iconX"><use href="#iconX"></use></svg></span>')
                    // }).addClass('-hasValue');
                    $(this).closest('.accord.active').find(dropdown).append(function (e) {
                        return $(`<span class="multiSelectComp_choice" data-value = ${self.attr('data-value')}>` + self.children().text() + '<svg class="multiSelectComp_deselect -iconX"><use href="#iconX"></use></svg></span>').click(function (e) {
                            var self = $(this);
                            e.stopPropagation();
                            self.remove();
                            list.find('.multiSelectComp_option:contains(' + self.text() + ')').removeClass('-selected');
                            // list.find('.multiSelectComp_noselections').remove();
                            list.css('top', dropdown.height() + 40).find('.multiSelectComp_noselections').remove();
                            field.find('option:contains(' + self.text() + ')').prop('selected', false);
                            // if (self.is(':visible') == false) {
                            //     dropdown.removeClass('-hasValue');

                            // }
                            if (dropdown.find('.multiSelectComp_choice').length < 1) {
                                dropdown.removeClass('-hasValue');

                            }
                            // if (dropdown.children(':visible').length === 0) {
                            //     dropdown.removeClass('-hasValue');
                            // }
                        });
                    }).addClass('-hasValue');
                    list.css('top', dropdown.height() + 40);
                    if (!option.not('.-selected').length) {
                        list.append('<h5 class="multiSelectComp_noselections">No Selections</h5>');
                    }
                });

                // $(document).on('click','.multiSelectComp_choice',function(e){
                //     var self = $(this);
                //     e.stopPropagation();
                //     self.remove();
                //     var list = $('.multiSelectComp').find('.multiSelectComp_list');

                //     list.find('.multiSelectComp_option:contains(' + self.text() + ')').removeClass('-selected');
                //     list.find('.multiSelectComp_noselections').remove();
                //     // list.css('top', dropdown.height() + 40).find('.multiSelectComp_noselections').remove();
                //     field.find('option:contains(' + self.text() + ')').prop('selected', false);
                //     if()
                //     if (dropdown.children(':visible').length === 0) {
                //         console.log('yes no list available');
                //         dropdown.removeClass('-hasValue');
                //     }
                // })
                $(document).on('click', '.multiSelectComp_dropdown', function () {


                    // e.stopPropagation();
                    // e.preventDefault();
                    console.log($(this), 'clickedComp');

                    // $('.multiSelectComp_search_option').removeClass('active')
                    // $('.multiSelectComp_search_option').toggleClass('active')
                    $(document).find('.multiSelectComp').toggleClass('active')
                    // $('.multiSelectComp').toggleClass('active')

                    list.toggleClass('-open');
                    // list.toggleClass('-open').scrollTop(0).css('top', dropdown.height() + 40);
                });
                // $(document).on('click touch', function (e) {
                //     if (dropdown.hasClass('-open')) {
                //         dropdown.toggleClass('-open');
                //         list.removeClass('-open');
                //     }
                // });

                // });

            },
            error: function (xhr, status, error) {
                // toastr.error(status);
                console.log(xhr);


                if (xhr.status == 401) {
                    localStorage.removeItem('userData')
                    localStorage.removeItem('token')
                    $(document).find('.logOut').addClass('logIn').removeClass('logOut')
                    // formsToggle()
                }
            },
        });
    }
    function populateSelect(data) {
        // if (!data) {
        //     return;
        // }

        if (data == '') {
            $('.multiSelect_list').empty();

            hbContactList.forEach(function (element) {
                $('.multiSelect_list').append(`
                    <li class="multiSelect_option" data-value="${element.id}">
                        <a class="multiSelect_text">${element.properties.firstname} ${element.properties.lastname}</a>
                    </li>
                `);
            });
        }
        const select = $('#associateContact');
        select.empty();
        if (typeof (data.data) == 'object') {
            let searched = data.data
            // searched.results.forEach(function (element) {

            //     // select.append($(`<option value = "${element.id}">${element.properties.firstname + " " + element.properties.lastname}</option>`))
            //     select.append($('<option>', {
            //         value: element.id,
            //         text: element.properties.firstname + " " + element.properties.lastname
            //     }));
            //     console.log(element);
            //     console.log(element.properties.firstname + " " + element.properties.lastname);


            // })
            // if (!searched.results.length) {
            //     $('.multiSelect_list').empty();

            //     $('.multiSelect_list').append(`
            //         <li class="multiSelect_option">
            //             No data available
            //         </li>
            //     `);
            // }

            searched.results.forEach(function (element) {
                $('.multiSelect_list').empty(); // Clear the existing list

                $('.multiSelect_list').append(`
                        <li class="multiSelect_option" data-value="${element.id}">
                            <a class="multiSelect_text">${element.properties.firstname} ${element.properties.lastname}</a>
                        </li>
                    `);
            });


        } else if (typeof (data.data) == 'string') {
            let datass = JSON.parse(data.data)
            hbContactList = datass.results
            datass.results.forEach(function (element) {

                // select.append($(`<option value = "${element.id}">${element.properties.firstname + " " + element.properties.lastname}</option>`))
                select.append($('<option>', {
                    value: element.id,
                    text: element.properties.firstname + " " + element.properties.lastname
                }));
                // console.log(element);
                // console.log(element.properties.firstname + " " + element.properties.lastname);
            })

        }



    }
    function populateSelectComp(data) {
        // if (!data) {
        //     return;
        // }

        if (data == '') {
            $('.multiSelectComp_list').empty();

            hbCompanyList.forEach(function (element) {

                $('.multiSelectComp_list').append(`
                    <li class="multiSelectComp_option" data-value="${element.id}">
                        <a class="multiSelectComp_text">${element.properties.name}</a>
                    </li>
                `);
            });
        }
        const select = $('#associateCompany');
        select.empty();
        if (typeof (data.data) == 'object') {
            let searched = data.data
            // searched.results.forEach(function (element) {

            //     // select.append($(`<option value = "${element.id}">${element.properties.firstname + " " + element.properties.lastname}</option>`))
            //     select.append($('<option>', {
            //         value: element.id,
            //         text: element.properties.firstname + " " + element.properties.lastname
            //     }));
            //     console.log(element);
            //     console.log(element.properties.firstname + " " + element.properties.lastname);


            // })
            // if (!searched.results.length) {
            //     $('.multiSelect_list').append(`
            //         <li class="multiSelect_option">
            //             No data available
            //         </li>
            //     `);
            // }

            searched.results.forEach(function (element) {
                $('.multiSelectComp_list').empty();

                $('.multiSelectComp_list').append(`
                        <li class="multiSelectComp_option" data-value="${element.id}">
                            <a class="multiSelectComp_text">${element.properties.name}</a>
                        </li>
                    `);
            });

        } else if (typeof (data.data) == 'string') {
            let datass = JSON.parse(data.data)
            hbCompanyList = datass.results
            datass.results.forEach(function (element) {

                // select.append($(`<option value = "${element.id}">${element.properties.firstname + " " + element.properties.lastname}</option>`))
                select.append($('<option>', {
                    value: element.id,
                    text: element.properties.name
                }));
                // console.log(element);
                // console.log(element.properties.firstname + " " + element.properties.lastname);
            })
        }



    }


    $(document).on('click', '.logOut', function () {
        lgpp.show()
    })
    $(document).on('click', '.cancel', function () {
        lgpp.hide()
    })
    $(document).on('click', '.lgout', function () {
        localStorage.removeItem('userData')
        formsToggle()
        $(document).find('.logOut').text('Log In').removeClass('logOut').addClass('logIn')
        lgpp.hide()
    })


    $(document).on("submit", ".ticket-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()

        let isAnyValueNull = data.some(field => field.value === null || field.value === '');

        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");

            return;
        }
        $(this).closest('form')[0].reset();

        let dt = JSON.stringify({
            method: "POST",
            data: {
                "inputs": [
                    {
                        "properties": {
                            "subject": data[0].value,
                            // "hs_pipeline": "support_pipeline",
                            // "hubspot_owner_id": "910901",
                            "hs_pipeline_stage": data[1].value,
                            "hs_ticket_priority": data[2].value
                        },
                        "associations": [
                            {
                                to: {
                                    id: userContactId
                                },
                                types: [
                                    {
                                        associationCategory: "HUBSPOT_DEFINED",
                                        associationTypeId: 16
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            url: `https://api.hubapi.com/crm/v3/objects/tickets/batch/create`
        });
        $.ajax({
            url: urlLink,
            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: dt,

            success: function (data, status, xhr) {
                toastr.success("Ticket assigned successfully..!!");

            },
            error: function (xhr, status, error) {
                toastr.error(status);

                if (xhr.status == 401) {
                    localStorage.removeItem('userData')
                    localStorage.removeItem('token')
                    formsToggle()
                }
            },
        });

    })

    $(document).on("submit", ".log-form form", function (event) {
        event.preventDefault();

        let isAnyValueNull = selectedText.length;
        console.log(isAnyValueNull);
        if (isAnyValueNull == 0) {
            toastr.error("Please select chats");

            return;
        }

        let assoArray = []
        let assoCompArray = []
        $('.multiSelect_choice').closest('.accord.active').find('.multiSelect_choice').each(function () {
            assoArray.push($(this).attr('data-value'))
        })


        $('.multiSelectComp_choice').closest('.accord.active').find('.multiSelectComp_choice').each(function () {
            assoCompArray.push($(this).attr('data-value'))
        })
        if (!assoArray.length) {

            let payloads3 = selectedText.map(log => ({
                properties: {
                    "hs_communication_body": `${log.user} : ${log.data}`,
                    "hs_communication_logged_from": "CRM",
                    "hs_communication_channel_type": "WHATS_APP",
                    "hs_timestamp": new Date().toISOString()
                },
                associations: [
                    {
                        to: {
                            id: userContactId
                        },
                        types: [
                            {
                                associationCategory: "HUBSPOT_DEFINED",
                                associationTypeId: 81
                            }
                        ]
                    }
                ]
            }));
            let dt3 = JSON.stringify({
                method: "POST",

                data: {

                    "inputs": payloads3

                },

                url: `https://api.hubapi.com/crm/v3/objects/communications/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}`, 'loggedMessages': `${isAnyValueNull}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt3,

                success: function (data, status, xhr) {
                    toastr.success("Log assigned successfully..!!");

                    startFlag = null
                    endFlag = null
                    $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                    $('.start-flag').removeClass('start-flag');
                    $('.end-flag').removeClass('end-flag');
                    selectedText = []


                },
                error: function (xhr, status, error) {
                    toastr.error(status);
                    console.log(xhr);
                    console.log(error);
                    startFlag = null
                    endFlag = null
                    $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                    $('.start-flag').removeClass('start-flag');
                    $('.end-flag').removeClass('end-flag');
                    selectedText = []

                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });


            // toastr.error("Please select association contact");
            // return
        } else {

            let payloads = [];
            if (assoArray.includes(userContactId)) {

                assoArray.forEach((assoItem) => {
                    selectedText.forEach((log) => {
                        let payloadSinr = {
                            properties: {
                                "hs_communication_body": `${log.user} : ${log.data}`,
                                "hs_communication_logged_from": "CRM",
                                "hs_communication_channel_type": "WHATS_APP",
                                "hs_timestamp": new Date().toISOString(),
                            },
                            associations: [
                                {
                                    to: {
                                        id: assoItem,
                                    },
                                    types: [
                                        {
                                            associationCategory: "HUBSPOT_DEFINED",
                                            associationTypeId: 81,
                                        },
                                    ],
                                },
                            ],
                        };

                        payloads.push(payloadSinr);
                    });
                });

                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/communications/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}`, 'loggedMessages': `${isAnyValueNull}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Log assigned successfully..!!");

                        startFlag = null
                        endFlag = null
                        $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                        $('.start-flag').removeClass('start-flag');
                        $('.end-flag').removeClass('end-flag');
                        selectedText = []


                    },
                    error: function (xhr, status, error) {
                        toastr.error(status);
                        console.log(xhr);
                        console.log(error);
                        startFlag = null
                        endFlag = null
                        $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                        $('.start-flag').removeClass('start-flag');
                        $('.end-flag').removeClass('end-flag');
                        selectedText = []

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });

            } else {
                assoArray.push(userContactId)
                assoArray.forEach((assoItem) => {
                    selectedText.forEach((log) => {
                        let payloadSinr = {
                            properties: {
                                "hs_communication_body": `${log.user} : ${log.data}`,
                                "hs_communication_logged_from": "CRM",
                                "hs_communication_channel_type": "WHATS_APP",
                                "hs_timestamp": new Date().toISOString(),
                            },
                            associations: [
                                {
                                    to: {
                                        id: assoItem,
                                    },
                                    types: [
                                        {
                                            associationCategory: "HUBSPOT_DEFINED",
                                            associationTypeId: 81,
                                        },
                                    ],
                                },
                            ],
                        };

                        payloads.push(payloadSinr);
                    });
                });

                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/communications/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}`, 'loggedMessages': `${isAnyValueNull}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Log assigned successfully..!!");

                        startFlag = null
                        endFlag = null
                        $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                        $('.start-flag').removeClass('start-flag');
                        $('.end-flag').removeClass('end-flag');
                        selectedText = []


                    },
                    error: function (xhr, status, error) {
                        toastr.error(status);
                        console.log(xhr);
                        console.log(error);
                        startFlag = null
                        endFlag = null
                        $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                        $('.start-flag').removeClass('start-flag');
                        $('.end-flag').removeClass('end-flag');
                        selectedText = []

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });

            }
        }

        removeAllSelectedContacts()
        removeAllSelectedCompanies()
        $(this).closest('form')[0].reset();

        if (assoCompArray.length) {

            let payloadComp = []

            assoCompArray.forEach((assoItem) => {
                selectedText.forEach((log) => {
                    let payloadCompSinr = {
                        properties: {
                            "hs_communication_body": `${log.user} : ${log.data}`,
                            "hs_communication_logged_from": "CRM",
                            "hs_communication_channel_type": "WHATS_APP",
                            "hs_timestamp": new Date().toISOString(),
                        },
                        associations: [
                            {
                                to: {
                                    id: assoItem,
                                },
                                types: [
                                    {
                                        associationCategory: "HUBSPOT_DEFINED",
                                        associationTypeId: 87,
                                    },
                                ],
                            },
                        ],
                    };

                    payloadComp.push(payloadCompSinr);
                });
            });
            let dt2 = JSON.stringify({
                method: "POST",
                data: {

                    "inputs": payloadComp

                },

                url: `https://api.hubapi.com/crm/v3/objects/communications/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}`, 'loggedMessages': `${isAnyValueNull}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt2,

                success: function (data, status, xhr) {
                    toastr.success("Log assigned successfully..!!");

                    startFlag = null
                    endFlag = null
                    $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                    $('.start-flag').removeClass('start-flag');
                    $('.end-flag').removeClass('end-flag');
                    selectedText = []


                },
                error: function (xhr, status, error) {
                    toastr.error(status);
                    startFlag = null
                    endFlag = null
                    $('#app div div:last-child [role="row"]').removeClass('selectedRow')

                    $('.start-flag').removeClass('start-flag');
                    $('.end-flag').removeClass('end-flag');
                    selectedText = []

                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });
        }

    })

    $(document).on("submit", ".task-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()

        let isAnyValueNull = data.some(field => field.value === null || field.value === '');

        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");

            return;
        }
        let assoArray = []
        let assoCompArray = []
        $('.multiSelect_choice').closest('.accord.active').find('.multiSelect_choice').each(function () {
            assoArray.push($(this).attr('data-value'))
        })

        $('.multiSelectComp_choice').closest('.accord.active').find('.multiSelectComp_choice').each(function () {
            assoCompArray.push($(this).attr('data-value'))
        })

        if (!assoArray.length) {
            let dt3 = JSON.stringify({
                method: "POST",
                data: {
                    "inputs": [
                        {
                            "properties": {
                                "hs_task_body": data[1].value,
                                "hs_timestamp": new Date().toISOString(),
                                "hs_task_status": data[2].value,
                                "hs_task_subject": data[0].value,
                                "hs_task_priority": data[3].value,
                            },
                            "associations": [
                                {
                                    "to": {
                                        "id": userContactId
                                    },
                                    "types": [
                                        {
                                            "associationCategory": "HUBSPOT_DEFINED",
                                            "associationTypeId": 204
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },

                url: `https://api.hubapi.com/crm/v3/objects/tasks/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt3,

                success: function (data, status, xhr) {
                    toastr.success("Task assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status);

                    if (status == "Unauthorized") {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                    }
                },
            });
        } else {
            if (assoArray.includes(userContactId)) {
                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_task_body": data[1].value,
                        "hs_timestamp": new Date().toISOString(),
                        "hs_task_status": data[2].value,
                        "hs_task_subject": data[0].value,
                        "hs_task_priority": data[3].value,
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 204
                                }
                            ]
                        }
                    ]
                }));


                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads
                    },

                    url: `https://api.hubapi.com/crm/v3/objects/tasks/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Task assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status);

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            } else {
                assoArray.push(userContactId)

                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_task_body": data[1].value,
                        "hs_timestamp": new Date().toISOString(),
                        "hs_task_status": data[2].value,
                        "hs_task_subject": data[0].value,
                        "hs_task_priority": data[3].value,
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 204
                                }
                            ]
                        }
                    ]
                }));


                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads
                    },

                    url: `https://api.hubapi.com/crm/v3/objects/tasks/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Task assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status);

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            }
        }


        removeAllSelectedContacts()
        removeAllSelectedCompanies()
        $(this).closest('form')[0].reset();
        if (assoCompArray.length) {

            let payloadComp = assoCompArray.map(log => ({
                "properties": {
                    "hs_task_body": data[1].value,
                    "hs_timestamp": new Date().toISOString(),
                    "hs_task_status": data[2].value,
                    "hs_task_subject": data[0].value,
                    "hs_task_priority": data[3].value,
                },
                "associations": [
                    {
                        "to": {
                            "id": log
                        },
                        "types": [
                            {
                                "associationCategory": "HUBSPOT_DEFINED",
                                "associationTypeId": 192
                            }
                        ]
                    }
                ]
            }));


            let dt2 = JSON.stringify({
                method: "POST",
                data: {

                    "inputs": payloadComp
                },

                url: `https://api.hubapi.com/crm/v3/objects/tasks/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt2,

                success: function (data, status, xhr) {
                    toastr.success("Task assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status);

                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });
        }

    })

    $(document).on("submit", ".note-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()

        let isAnyValueNull = data.some(field => field.value === null || field.value === '');
        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");

            return;
        }

        let assoArray = []
        let assoCompArray = []

        $('.multiSelect_choice').closest('.accord.active').find('.multiSelect_choice').each(function () {
            assoArray.push($(this).attr('data-value'))
        })


        $('.multiSelectComp_choice').closest('.accord.active').find('.multiSelectComp_choice').each(function () {
            assoCompArray.push($(this).attr('data-value'))
        })

        if (!assoArray.length) {
            let dt3 = JSON.stringify({
                method: "POST",
                data: {
                    "inputs": [
                        {
                            "properties": {
                                "hs_note_body": data[0].value,
                                "hs_timestamp": new Date().toISOString(),
                            },
                            "associations": [
                                {
                                    "to": {
                                        "id": userContactId
                                    },
                                    "types": [
                                        {
                                            "associationCategory": "HUBSPOT_DEFINED",
                                            "associationTypeId": 202
                                        }
                                    ]
                                }
                            ]
                        },
                    ]
                },

                url: `https://api.hubapi.com/crm/v3/objects/notes/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt3,

                success: function (data, status, xhr) {
                    toastr.success("Notes assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    if (status == "Unauthorized") {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                    }
                },
            });
        } else {
            if (assoArray.includes(userContactId)) {
                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_note_body": data[0].value,
                        "hs_timestamp": new Date().toISOString(),
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 202
                                }
                            ]
                        }
                    ]
                }))

                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads
                    },

                    url: `https://api.hubapi.com/crm/v3/objects/notes/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Notes assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            } else {
                assoArray.push(userContactId)

                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_note_body": data[0].value,
                        "hs_timestamp": new Date().toISOString(),
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 202
                                }
                            ]
                        }
                    ]
                }))

                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads
                    },

                    url: `https://api.hubapi.com/crm/v3/objects/notes/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Notes assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            }
        }


        removeAllSelectedContacts()
        removeAllSelectedCompanies()
        $(this).closest('form')[0].reset();
        if (assoCompArray.length) {

            let payloadComp = assoCompArray.map(log => ({
                "properties": {
                    "hs_note_body": data[0].value,
                    "hs_timestamp": new Date().toISOString(),
                },
                "associations": [
                    {
                        "to": {
                            "id": log
                        },
                        "types": [
                            {
                                "associationCategory": "HUBSPOT_DEFINED",
                                "associationTypeId": 190
                            }
                        ]
                    }
                ]
            }))

            let dt2 = JSON.stringify({
                method: "POST",
                data: {

                    "inputs": payloadComp
                },

                url: `https://api.hubapi.com/crm/v3/objects/notes/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt2,

                success: function (data, status, xhr) {
                    toastr.success("Notes assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });
        }

    })

    $(document).on("submit", ".meeting-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()

        let isAnyValueNull = data.some(field => field.value === null || field.value === '');
        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");

            return;
        }
        let assoArray = []
        let assoCompArray = []

        $('.multiSelect_choice').closest('.accord.active').find('.multiSelect_choice').each(function () {
            assoArray.push($(this).attr('data-value'))
        })


        $('.multiSelectComp_choice').closest('.accord.active').find('.multiSelectComp_choice').each(function () {
            assoCompArray.push($(this).attr('data-value'))
        })


        if (!assoArray.length) {
            let dt3 = JSON.stringify({
                method: "POST",
                data: {
                    "inputs": [
                        {
                            "properties": {
                                "hs_timestamp": new Date().toISOString(),
                                "hs_meeting_body": data[1].value,
                                "hs_meeting_title": data[0].value,
                                // "hs_meeting_end_time": "2021-03-23T01:52:44.872Z",
                                // "hs_meeting_location": "Remote",
                                "hs_meeting_start_time": new Date(data[2].value).toISOString(),
                                "hs_meeting_external_url": data[3].value,
                                // "hs_internal_meeting_notes": "These are the meeting notes"
                            },
                            "associations": [
                                {
                                    "to": {
                                        "id": userContactId
                                    },
                                    "types": [
                                        {
                                            "associationCategory": "HUBSPOT_DEFINED",
                                            "associationTypeId": 200
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },

                url: `https://api.hubapi.com/crm/v3/objects/meetings/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt3,

                success: function (data, status, xhr) {
                    toastr.success("Meeting assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    if (status == "Unauthorized") {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                    }
                },
            });
        } else {
            if (assoArray.includes(userContactId)) {
                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_timestamp": new Date().toISOString(),
                        "hs_meeting_body": data[1].value,
                        "hs_meeting_title": data[0].value,
                        // "hs_meeting_end_time": "2021-03-23T01:52:44.872Z",
                        // "hs_meeting_location": "Remote",
                        "hs_meeting_start_time": new Date(data[2].value).toISOString(),
                        "hs_meeting_external_url": data[3].value,
                        // "hs_internal_meeting_notes": "These are the meeting notes"
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 200
                                }
                            ]
                        }
                    ]
                }))
                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/meetings/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Meeting assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        console.log(xhr);

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            } else {
                assoArray.push(userContactId)

                let payloads = assoArray.map(log => ({
                    "properties": {
                        "hs_timestamp": new Date().toISOString(),
                        "hs_meeting_body": data[1].value,
                        "hs_meeting_title": data[0].value,
                        // "hs_meeting_end_time": "2021-03-23T01:52:44.872Z",
                        // "hs_meeting_location": "Remote",
                        "hs_meeting_start_time": new Date(data[2].value).toISOString(),
                        "hs_meeting_external_url": data[3].value,
                        // "hs_internal_meeting_notes": "These are the meeting notes"
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 200
                                }
                            ]
                        }
                    ]
                }))
                let dt = JSON.stringify({
                    method: "POST",
                    data: {

                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/meetings/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Meeting assigned successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        console.log(xhr);

                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            }
        }



        removeAllSelectedContacts()
        removeAllSelectedCompanies()
        $(this).closest('form')[0].reset();
        if (assoCompArray.length) {
            let payloadComp = assoCompArray.map(log => ({
                "properties": {
                    "hs_timestamp": new Date().toISOString(),
                    "hs_meeting_body": data[1].value,
                    "hs_meeting_title": data[0].value,
                    // "hs_meeting_end_time": "2021-03-23T01:52:44.872Z",
                    // "hs_meeting_location": "Remote",
                    "hs_meeting_start_time": new Date(data[2].value).toISOString(),
                    "hs_meeting_external_url": data[3].value,
                    // "hs_internal_meeting_notes": "These are the meeting notes"
                },
                "associations": [
                    {
                        "to": {
                            "id": log
                        },
                        "types": [
                            {
                                "associationCategory": "HUBSPOT_DEFINED",
                                "associationTypeId": 188
                            }
                        ]
                    }
                ]
            }))
            let dt2 = JSON.stringify({
                method: "POST",
                data: {

                    "inputs": payloadComp

                },

                url: `https://api.hubapi.com/crm/v3/objects/meetings/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt2,

                success: function (data, status, xhr) {
                    toastr.success("Meeting assigned successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    console.log(xhr);
                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });
        }

    })


    $(document).on("submit", ".deal-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()

        let isAnyValueNull = data.some(field => field.value === null || field.value === '');
        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");
            return;
        }
        if (isNaN(data[1].value)) {
            toastr.error("Please enter amount in numbers")
            return
        }
        let assoArray = []
        let assoCompArray = []
        $('.multiSelect_choice').closest('.accord.active').find('.multiSelect_choice').each(function () {
            assoArray.push($(this).attr('data-value'))
        })

        $('.multiSelectComp_choice').closest('.accord.active').find('.multiSelectComp_choice').each(function () {
            assoCompArray.push($(this).attr('data-value'))
        })

        if (!assoArray.length) {
            let dt3 = JSON.stringify({
                method: "POST",
                data: {

                    "properties": {
                        "amount": data[1].value,
                        "dealname": data[0].value,
                        // "pipeline": "default",
                        "closedate": new Date(data[2].value).toISOString(),
                        // "dealstage": "presentationscheduled",
                        // "hubspot_owner_id": "910901"
                    },
                    "associations": [
                        {
                            "to": {
                                "id": userContactId
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 3
                                }
                            ]
                        }
                    ]

                },

                url: `https://api.hubapi.com/crm/v3/objects/deals`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt3,

                success: function (data, status, xhr) {
                    toastr.success("Deal Created successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    console.log(xhr);
                    console.log(status);
                    if (status == "Unauthorized") {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                    }
                },
            });
        } else {
            if (assoArray.includes(userContactId)) {
                let payloads = assoArray.map(log => ({
                    "properties": {
                        "amount": data[1].value,
                        "dealname": data[0].value,
                        // "pipeline": "default",
                        "closedate": new Date(data[2].value).toISOString(),
                        // "dealstage": "presentationscheduled",
                        // "hubspot_owner_id": "910901"
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 3
                                }
                            ]
                        }
                    ]

                }))


                let dt = JSON.stringify({
                    method: "POST",
                    data: {


                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/deals/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Deal Created successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        console.log(xhr);
                        console.log(status);
                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            } else {

                assoArray.push(userContactId)


                let payloads = assoArray.map(log => ({
                    "properties": {
                        "amount": data[1].value,
                        "dealname": data[0].value,
                        // "pipeline": "default",
                        "closedate": new Date(data[2].value).toISOString(),
                        // "dealstage": "presentationscheduled",
                        // "hubspot_owner_id": "910901"
                    },
                    "associations": [
                        {
                            "to": {
                                "id": log
                            },
                            "types": [
                                {
                                    "associationCategory": "HUBSPOT_DEFINED",
                                    "associationTypeId": 3
                                }
                            ]
                        }
                    ]

                }))


                let dt = JSON.stringify({
                    method: "POST",
                    data: {


                        "inputs": payloads

                    },

                    url: `https://api.hubapi.com/crm/v3/objects/deals/batch/create`
                });
                $.ajax({
                    url: urlLink,
                    headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: dt,

                    success: function (data, status, xhr) {
                        toastr.success("Deal Created successfully..!!");

                    },
                    error: function (xhr, status, error) {
                        toastr.error(status)
                        console.log(xhr);
                        console.log(status);
                        if (xhr.status == 401) {
                            localStorage.removeItem('userData')
                            localStorage.removeItem('token')
                            formsToggle()
                        }
                    },
                });
            }
        }


        removeAllSelectedContacts()
        removeAllSelectedCompanies()
        $(this).closest('form')[0].reset();

        if (assoCompArray.length) {

            let payloadComp = assoCompArray.map(log => ({
                "properties": {
                    "amount": data[1].value,
                    "dealname": data[0].value,
                    // "pipeline": "default",
                    "closedate": new Date(data[2].value).toISOString(),
                    // "dealstage": "presentationscheduled",
                    // "hubspot_owner_id": "910901"
                },
                "associations": [
                    {
                        "to": {
                            "id": log
                        },
                        "types": [
                            {
                                "associationCategory": "HUBSPOT_DEFINED",
                                "associationTypeId": 341
                            }
                        ]
                    }
                ]

            }))

            let dt2 = JSON.stringify({
                method: "POST",
                data: {

                    "inputs": payloadComp

                },

                url: `https://api.hubapi.com/crm/v3/objects/deals/batch/create`
            });
            $.ajax({
                url: urlLink,
                headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                data: dt2,

                success: function (data, status, xhr) {
                    toastr.success("Deal Created successfully..!!");

                },
                error: function (xhr, status, error) {
                    toastr.error(status)
                    console.log(xhr);
                    console.log(status);
                    if (xhr.status == 401) {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('token')
                        formsToggle()
                    }
                },
            });

        }

    })


    $(document).on("submit", ".contact-form form", function (event) {
        event.preventDefault();

        let data = $(this).serializeArray()
        let isAnyValueNull = data.some(field => field.value === null || field.value === '');

        if (isAnyValueNull) {
            toastr.error("Please fill up all fields");

            return;
        }
        console.log(data);
        let dt = JSON.stringify({
            method: "POST",
            data: {
                "properties": {
                    "email": data[3].value,
                    "phone": data[2].value,
                    "company": data[5].value,
                    "website": data[4].value,
                    "lastname": data[1].value,
                    "firstname": data[0].value
                }
            },
            url: "https://api.hubapi.com/crm/v3/objects/contacts"
        });
        $.ajax({
            url: urlLink,
            headers: { "Authorization": `Bearer ${JSON.parse(localStorage.getItem('token'))}` },
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: dt,

            success: function (data, status, xhr) {
                toastr.success("Contact created successfully..!!");

                // window.location.reload()
                // contactDatabase()
                showLoader();

                setTimeout(() => {
                    chatname = $('#main').find('header>div:eq(1) span').first().text()

                    $('form').each(function () {
                        this.reset();
                    });
                    startFlag = null;
                    endFlag = null;
                    formsToggle()
                    hideLoader();
                    getHubContacts()
                    getHubCompnies()

                }, 10000)
                // localStorage.setItem('contactCreated', JSON.stringify(data))
            },
            error: function (xhr, status, error) {
                toastr.error(status)
                console.log(JSON.parse(xhr.responseText).message);
                if (xhr.status == 401) {
                    localStorage.removeItem('userData')
                    localStorage.removeItem('token')
                    formsToggle()
                }
            },
        });
    })




    // $(document).on("reset", "form", function (event) {
    $(document).on("click", ".resetButton", function () {
        // event.preventDefault();
        var typeForm = $(this).closest(".log-form");
        if (typeForm) {
            startFlag = null
            endFlag = null
            $('#app div div:last-child [role="row"]').removeClass('selectedRow')

            $('.start-flag').removeClass('start-flag');
            $('.end-flag').removeClass('end-flag');
            selectedText = []

        }
    })
});