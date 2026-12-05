/* BioStat XIA page runtime: renders the screen template with Preact. */
(function () {
  var h = preact.h;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  var PAGE = { 'Main.dc.html': 'index.html' };
  function pageOf(href) {
    return String(href).replace(/(^|\/)([A-Za-z0-9_]+)\.dc\.html$/, function (m, a, n) { return a + (PAGE[n + '.dc.html'] || (n.toLowerCase() + '.html')); });
  }
  function resolve(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return parseFloat(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(text, scope) {
    return text.replace(HOLE, function (m, p) { var v = resolve(p, scope); return v == null ? '' : String(v); });
  }
  var RENAME = { onclick: 'onClick', readonly: 'readOnly', tabindex: 'tabIndex', inputmode: 'inputMode', 'for': 'htmlFor' };
  function props(el, scope) {
    var out = {};
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i], name = a.name, raw = a.value, val;
      if (name.indexOf('hint-') === 0) continue;
      var m = raw.match(WHOLE);
      val = m ? resolve(m[1], scope) : (raw.indexOf('{{') >= 0 ? interp(raw, scope) : raw);
      if (name === 'onchange') name = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? 'onInput' : 'onChange';
      else if (RENAME[name]) name = RENAME[name];
      if (name === 'href' && typeof val === 'string' && /\.dc\.html$/.test(val)) val = pageOf(val);
      if (name === 'readOnly' && (val === '' || val === 'readonly')) val = true;
      out[name] = val;
    }
    return out;
  }
  function kids(node, scope) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var r = conv(c, scope);
      if (Array.isArray(r)) Array.prototype.push.apply(out, r); else if (r != null) out.push(r);
    }
    return out;
  }
  function conv(node, scope) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (!t.trim() && /\n/.test(t)) return null;
      return t.indexOf('{{') >= 0 ? interp(t, scope) : t;
    }
    if (node.nodeType !== 1) return null;
    var tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      var m = (node.getAttribute('value') || '').match(WHOLE);
      return (m ? resolve(m[1], scope) : node.getAttribute('value')) ? kids(node, scope) : null;
    }
    if (tag === 'sc-for') {
      var lm = (node.getAttribute('list') || '').match(WHOLE), list = lm ? resolve(lm[1], scope) : [], as = node.getAttribute('as') || 'item', res = [];
      (list || []).forEach(function (item, i) {
        var s2 = Object.create(scope); s2[as] = item; s2.$index = i;
        Array.prototype.push.apply(res, kids(node, s2));
      });
      return res;
    }
    var p = props(node, scope), ch = kids(node, scope);
    if (tag === 'textarea') { ch = []; }
    return h.apply(null, [node.namespaceURI === 'http://www.w3.org/2000/svg' ? node.tagName : tag, p].concat(ch));
  }
  var tpl = document.getElementById('tpl').content;
  var root = tpl.firstElementChild;
  window.DCLogic = (function (Base) {
    function D(p) { Base.call(this, p); }
    D.prototype = Object.create(Base.prototype);
    D.prototype.constructor = D;
    D.prototype.render = function () { return conv(root, this.renderVals()); };
    return D;
  })(preact.Component);
  window.__mount = function (C) { preact.render(h(C, {}), document.getElementById('app')); };
})();
