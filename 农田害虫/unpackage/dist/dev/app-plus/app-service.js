if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global2 = uni.requireGlobal();
  ArrayBuffer = global2.ArrayBuffer;
  Int8Array = global2.Int8Array;
  Uint8Array = global2.Uint8Array;
  Uint8ClampedArray = global2.Uint8ClampedArray;
  Int16Array = global2.Int16Array;
  Uint16Array = global2.Uint16Array;
  Int32Array = global2.Int32Array;
  Uint32Array = global2.Uint32Array;
  Float32Array = global2.Float32Array;
  Float64Array = global2.Float64Array;
  BigInt64Array = global2.BigInt64Array;
  BigUint64Array = global2.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$u = {
    data() {
      return {};
    },
    onLoad() {
    },
    methods: {
      ToLogin() {
        uni.navigateTo({
          url: "/pages/login/login"
        });
      },
      ToRegist() {
        uni.navigateTo({
          url: "/pages/login/regist"
        });
      }
    }
  };
  function _sfc_render$t(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "back" }, [
      vue.createElementVNode("view", { class: "back_on" }, [
        vue.createElementVNode("view", { class: "login" }, [
          vue.createElementVNode("button", {
            onClick: _cache[0] || (_cache[0] = (...args) => $options.ToLogin && $options.ToLogin(...args))
          }, "登录"),
          vue.createElementVNode("button", {
            onClick: _cache[1] || (_cache[1] = (...args) => $options.ToRegist && $options.ToRegist(...args))
          }, "注册")
        ])
      ])
    ]);
  }
  const PagesLoginIndex = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["render", _sfc_render$t], ["__scopeId", "data-v-d08ef7d4"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/login/index.vue"]]);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  function bind(fn, thisArg) {
    return function wrap() {
      return fn.apply(thisArg, arguments);
    };
  }
  const { toString } = Object.prototype;
  const { getPrototypeOf } = Object;
  const kindOf = /* @__PURE__ */ ((cache) => (thing) => {
    const str = toString.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null));
  const kindOfTest = (type) => {
    type = type.toLowerCase();
    return (thing) => kindOf(thing) === type;
  };
  const typeOfTest = (type) => (thing) => typeof thing === type;
  const { isArray } = Array;
  const isUndefined = typeOfTest("undefined");
  function isBuffer(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction(val.constructor.isBuffer) && val.constructor.isBuffer(val);
  }
  const isArrayBuffer = kindOfTest("ArrayBuffer");
  function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
      result = ArrayBuffer.isView(val);
    } else {
      result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
  }
  const isString = typeOfTest("string");
  const isFunction = typeOfTest("function");
  const isNumber = typeOfTest("number");
  const isObject = (thing) => thing !== null && typeof thing === "object";
  const isBoolean = (thing) => thing === true || thing === false;
  const isPlainObject = (val) => {
    if (kindOf(val) !== "object") {
      return false;
    }
    const prototype2 = getPrototypeOf(val);
    return (prototype2 === null || prototype2 === Object.prototype || Object.getPrototypeOf(prototype2) === null) && !(Symbol.toStringTag in val) && !(Symbol.iterator in val);
  };
  const isDate = kindOfTest("Date");
  const isFile = kindOfTest("File");
  const isBlob = kindOfTest("Blob");
  const isFileList = kindOfTest("FileList");
  const isStream = (val) => isObject(val) && isFunction(val.pipe);
  const isFormData = (thing) => {
    let kind;
    return thing && (typeof FormData === "function" && thing instanceof FormData || isFunction(thing.append) && ((kind = kindOf(thing)) === "formdata" || // detect form-data instance
    kind === "object" && isFunction(thing.toString) && thing.toString() === "[object FormData]"));
  };
  const isURLSearchParams = kindOfTest("URLSearchParams");
  const [isReadableStream, isRequest, isResponse, isHeaders] = ["ReadableStream", "Request", "Response", "Headers"].map(kindOfTest);
  const trim = (str) => str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  function forEach(obj, fn, { allOwnKeys = false } = {}) {
    if (obj === null || typeof obj === "undefined") {
      return;
    }
    let i;
    let l;
    if (typeof obj !== "object") {
      obj = [obj];
    }
    if (isArray(obj)) {
      for (i = 0, l = obj.length; i < l; i++) {
        fn.call(null, obj[i], i, obj);
      }
    } else {
      const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
      const len = keys.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys[i];
        fn.call(null, obj[key], key, obj);
      }
    }
  }
  function findKey(obj, key) {
    key = key.toLowerCase();
    const keys = Object.keys(obj);
    let i = keys.length;
    let _key;
    while (i-- > 0) {
      _key = keys[i];
      if (key === _key.toLowerCase()) {
        return _key;
      }
    }
    return null;
  }
  const _global = (() => {
    if (typeof globalThis !== "undefined")
      return globalThis;
    return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
  })();
  const isContextDefined = (context) => !isUndefined(context) && context !== _global;
  function merge() {
    const { caseless } = isContextDefined(this) && this || {};
    const result = {};
    const assignValue = (val, key) => {
      const targetKey = caseless && findKey(result, key) || key;
      if (isPlainObject(result[targetKey]) && isPlainObject(val)) {
        result[targetKey] = merge(result[targetKey], val);
      } else if (isPlainObject(val)) {
        result[targetKey] = merge({}, val);
      } else if (isArray(val)) {
        result[targetKey] = val.slice();
      } else {
        result[targetKey] = val;
      }
    };
    for (let i = 0, l = arguments.length; i < l; i++) {
      arguments[i] && forEach(arguments[i], assignValue);
    }
    return result;
  }
  const extend = (a, b, thisArg, { allOwnKeys } = {}) => {
    forEach(b, (val, key) => {
      if (thisArg && isFunction(val)) {
        a[key] = bind(val, thisArg);
      } else {
        a[key] = val;
      }
    }, { allOwnKeys });
    return a;
  };
  const stripBOM = (content) => {
    if (content.charCodeAt(0) === 65279) {
      content = content.slice(1);
    }
    return content;
  };
  const inherits = (constructor, superConstructor, props, descriptors2) => {
    constructor.prototype = Object.create(superConstructor.prototype, descriptors2);
    constructor.prototype.constructor = constructor;
    Object.defineProperty(constructor, "super", {
      value: superConstructor.prototype
    });
    props && Object.assign(constructor.prototype, props);
  };
  const toFlatObject = (sourceObj, destObj, filter, propFilter) => {
    let props;
    let i;
    let prop;
    const merged = {};
    destObj = destObj || {};
    if (sourceObj == null)
      return destObj;
    do {
      props = Object.getOwnPropertyNames(sourceObj);
      i = props.length;
      while (i-- > 0) {
        prop = props[i];
        if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
          destObj[prop] = sourceObj[prop];
          merged[prop] = true;
        }
      }
      sourceObj = filter !== false && getPrototypeOf(sourceObj);
    } while (sourceObj && (!filter || filter(sourceObj, destObj)) && sourceObj !== Object.prototype);
    return destObj;
  };
  const endsWith = (str, searchString, position) => {
    str = String(str);
    if (position === void 0 || position > str.length) {
      position = str.length;
    }
    position -= searchString.length;
    const lastIndex = str.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  };
  const toArray = (thing) => {
    if (!thing)
      return null;
    if (isArray(thing))
      return thing;
    let i = thing.length;
    if (!isNumber(i))
      return null;
    const arr = new Array(i);
    while (i-- > 0) {
      arr[i] = thing[i];
    }
    return arr;
  };
  const isTypedArray = /* @__PURE__ */ ((TypedArray) => {
    return (thing) => {
      return TypedArray && thing instanceof TypedArray;
    };
  })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
  const forEachEntry = (obj, fn) => {
    const generator = obj && obj[Symbol.iterator];
    const iterator = generator.call(obj);
    let result;
    while ((result = iterator.next()) && !result.done) {
      const pair = result.value;
      fn.call(obj, pair[0], pair[1]);
    }
  };
  const matchAll = (regExp, str) => {
    let matches;
    const arr = [];
    while ((matches = regExp.exec(str)) !== null) {
      arr.push(matches);
    }
    return arr;
  };
  const isHTMLForm = kindOfTest("HTMLFormElement");
  const toCamelCase = (str) => {
    return str.toLowerCase().replace(
      /[-_\s]([a-z\d])(\w*)/g,
      function replacer(m, p1, p2) {
        return p1.toUpperCase() + p2;
      }
    );
  };
  const hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
  const isRegExp = kindOfTest("RegExp");
  const reduceDescriptors = (obj, reducer) => {
    const descriptors2 = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors2, (descriptor, name) => {
      let ret;
      if ((ret = reducer(descriptor, name, obj)) !== false) {
        reducedDescriptors[name] = ret || descriptor;
      }
    });
    Object.defineProperties(obj, reducedDescriptors);
  };
  const freezeMethods = (obj) => {
    reduceDescriptors(obj, (descriptor, name) => {
      if (isFunction(obj) && ["arguments", "caller", "callee"].indexOf(name) !== -1) {
        return false;
      }
      const value = obj[name];
      if (!isFunction(value))
        return;
      descriptor.enumerable = false;
      if ("writable" in descriptor) {
        descriptor.writable = false;
        return;
      }
      if (!descriptor.set) {
        descriptor.set = () => {
          throw Error("Can not rewrite read-only method '" + name + "'");
        };
      }
    });
  };
  const toObjectSet = (arrayOrString, delimiter) => {
    const obj = {};
    const define = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
    return obj;
  };
  const noop = () => {
  };
  const toFiniteNumber = (value, defaultValue) => {
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
  };
  const ALPHA = "abcdefghijklmnopqrstuvwxyz";
  const DIGIT = "0123456789";
  const ALPHABET = {
    DIGIT,
    ALPHA,
    ALPHA_DIGIT: ALPHA + ALPHA.toUpperCase() + DIGIT
  };
  const generateString = (size = 16, alphabet = ALPHABET.ALPHA_DIGIT) => {
    let str = "";
    const { length } = alphabet;
    while (size--) {
      str += alphabet[Math.random() * length | 0];
    }
    return str;
  };
  function isSpecCompliantForm(thing) {
    return !!(thing && isFunction(thing.append) && thing[Symbol.toStringTag] === "FormData" && thing[Symbol.iterator]);
  }
  const toJSONObject = (obj) => {
    const stack = new Array(10);
    const visit = (source, i) => {
      if (isObject(source)) {
        if (stack.indexOf(source) >= 0) {
          return;
        }
        if (!("toJSON" in source)) {
          stack[i] = source;
          const target = isArray(source) ? [] : {};
          forEach(source, (value, key) => {
            const reducedValue = visit(value, i + 1);
            !isUndefined(reducedValue) && (target[key] = reducedValue);
          });
          stack[i] = void 0;
          return target;
        }
      }
      return source;
    };
    return visit(obj, 0);
  };
  const isAsyncFn = kindOfTest("AsyncFunction");
  const isThenable = (thing) => thing && (isObject(thing) || isFunction(thing)) && isFunction(thing.then) && isFunction(thing.catch);
  const _setImmediate = ((setImmediateSupported, postMessageSupported) => {
    if (setImmediateSupported) {
      return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks) => {
      _global.addEventListener("message", ({ source, data }) => {
        if (source === _global && data === token) {
          callbacks.length && callbacks.shift()();
        }
      }, false);
      return (cb) => {
        callbacks.push(cb);
        _global.postMessage(token, "*");
      };
    })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
  })(
    typeof setImmediate === "function",
    isFunction(_global.postMessage)
  );
  const asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
  const utils$1 = {
    isArray,
    isArrayBuffer,
    isBuffer,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject,
    isPlainObject,
    isReadableStream,
    isRequest,
    isResponse,
    isHeaders,
    isUndefined,
    isDate,
    isFile,
    isBlob,
    isRegExp,
    isFunction,
    isStream,
    isURLSearchParams,
    isTypedArray,
    isFileList,
    forEach,
    merge,
    extend,
    trim,
    stripBOM,
    inherits,
    toFlatObject,
    kindOf,
    kindOfTest,
    endsWith,
    toArray,
    forEachEntry,
    matchAll,
    isHTMLForm,
    hasOwnProperty,
    hasOwnProp: hasOwnProperty,
    // an alias to avoid ESLint no-prototype-builtins detection
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop,
    toFiniteNumber,
    findKey,
    global: _global,
    isContextDefined,
    ALPHABET,
    generateString,
    isSpecCompliantForm,
    toJSONObject,
    isAsyncFn,
    isThenable,
    setImmediate: _setImmediate,
    asap
  };
  function AxiosError(message, code, config, request, response) {
    Error.call(this);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error().stack;
    }
    this.message = message;
    this.name = "AxiosError";
    code && (this.code = code);
    config && (this.config = config);
    request && (this.request = request);
    if (response) {
      this.response = response;
      this.status = response.status ? response.status : null;
    }
  }
  utils$1.inherits(AxiosError, Error, {
    toJSON: function toJSON() {
      return {
        // Standard
        message: this.message,
        name: this.name,
        // Microsoft
        description: this.description,
        number: this.number,
        // Mozilla
        fileName: this.fileName,
        lineNumber: this.lineNumber,
        columnNumber: this.columnNumber,
        stack: this.stack,
        // Axios
        config: utils$1.toJSONObject(this.config),
        code: this.code,
        status: this.status
      };
    }
  });
  const prototype$1 = AxiosError.prototype;
  const descriptors = {};
  [
    "ERR_BAD_OPTION_VALUE",
    "ERR_BAD_OPTION",
    "ECONNABORTED",
    "ETIMEDOUT",
    "ERR_NETWORK",
    "ERR_FR_TOO_MANY_REDIRECTS",
    "ERR_DEPRECATED",
    "ERR_BAD_RESPONSE",
    "ERR_BAD_REQUEST",
    "ERR_CANCELED",
    "ERR_NOT_SUPPORT",
    "ERR_INVALID_URL"
    // eslint-disable-next-line func-names
  ].forEach((code) => {
    descriptors[code] = { value: code };
  });
  Object.defineProperties(AxiosError, descriptors);
  Object.defineProperty(prototype$1, "isAxiosError", { value: true });
  AxiosError.from = (error, code, config, request, response, customProps) => {
    const axiosError = Object.create(prototype$1);
    utils$1.toFlatObject(error, axiosError, function filter(obj) {
      return obj !== Error.prototype;
    }, (prop) => {
      return prop !== "isAxiosError";
    });
    AxiosError.call(axiosError, error.message, code, config, request, response);
    axiosError.cause = error;
    axiosError.name = error.name;
    customProps && Object.assign(axiosError, customProps);
    return axiosError;
  };
  const httpAdapter = null;
  function isVisitable(thing) {
    return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
  }
  function removeBrackets(key) {
    return utils$1.endsWith(key, "[]") ? key.slice(0, -2) : key;
  }
  function renderKey(path, key, dots) {
    if (!path)
      return key;
    return path.concat(key).map(function each(token, i) {
      token = removeBrackets(token);
      return !dots && i ? "[" + token + "]" : token;
    }).join(dots ? "." : "");
  }
  function isFlatArray(arr) {
    return utils$1.isArray(arr) && !arr.some(isVisitable);
  }
  const predicates = utils$1.toFlatObject(utils$1, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
  });
  function toFormData(obj, formData, options) {
    if (!utils$1.isObject(obj)) {
      throw new TypeError("target must be an object");
    }
    formData = formData || new FormData();
    options = utils$1.toFlatObject(options, {
      metaTokens: true,
      dots: false,
      indexes: false
    }, false, function defined(option, source) {
      return !utils$1.isUndefined(source[option]);
    });
    const metaTokens = options.metaTokens;
    const visitor = options.visitor || defaultVisitor;
    const dots = options.dots;
    const indexes = options.indexes;
    const _Blob = options.Blob || typeof Blob !== "undefined" && Blob;
    const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
    if (!utils$1.isFunction(visitor)) {
      throw new TypeError("visitor must be a function");
    }
    function convertValue(value) {
      if (value === null)
        return "";
      if (utils$1.isDate(value)) {
        return value.toISOString();
      }
      if (!useBlob && utils$1.isBlob(value)) {
        throw new AxiosError("Blob is not supported. Use a Buffer instead.");
      }
      if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
        return useBlob && typeof Blob === "function" ? new Blob([value]) : Buffer.from(value);
      }
      return value;
    }
    function defaultVisitor(value, key, path) {
      let arr = value;
      if (value && !path && typeof value === "object") {
        if (utils$1.endsWith(key, "{}")) {
          key = metaTokens ? key : key.slice(0, -2);
          value = JSON.stringify(value);
        } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) && (arr = utils$1.toArray(value))) {
          key = removeBrackets(key);
          arr.forEach(function each(el, index) {
            !(utils$1.isUndefined(el) || el === null) && formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
              convertValue(el)
            );
          });
          return false;
        }
      }
      if (isVisitable(value)) {
        return true;
      }
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }
    const stack = [];
    const exposedHelpers = Object.assign(predicates, {
      defaultVisitor,
      convertValue,
      isVisitable
    });
    function build(value, path) {
      if (utils$1.isUndefined(value))
        return;
      if (stack.indexOf(value) !== -1) {
        throw Error("Circular reference detected in " + path.join("."));
      }
      stack.push(value);
      utils$1.forEach(value, function each(el, key) {
        const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(
          formData,
          el,
          utils$1.isString(key) ? key.trim() : key,
          path,
          exposedHelpers
        );
        if (result === true) {
          build(el, path ? path.concat(key) : [key]);
        }
      });
      stack.pop();
    }
    if (!utils$1.isObject(obj)) {
      throw new TypeError("data must be an object");
    }
    build(obj);
    return formData;
  }
  function encode$1(str) {
    const charMap = {
      "!": "%21",
      "'": "%27",
      "(": "%28",
      ")": "%29",
      "~": "%7E",
      "%20": "+",
      "%00": "\0"
    };
    return encodeURIComponent(str).replace(/[!'()~]|%20|%00/g, function replacer(match) {
      return charMap[match];
    });
  }
  function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData(params, this, options);
  }
  const prototype = AxiosURLSearchParams.prototype;
  prototype.append = function append(name, value) {
    this._pairs.push([name, value]);
  };
  prototype.toString = function toString2(encoder) {
    const _encode = encoder ? function(value) {
      return encoder.call(this, value, encode$1);
    } : encode$1;
    return this._pairs.map(function each(pair) {
      return _encode(pair[0]) + "=" + _encode(pair[1]);
    }, "").join("&");
  };
  function encode(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
  }
  function buildURL(url, params, options) {
    if (!params) {
      return url;
    }
    const _encode = options && options.encode || encode;
    if (utils$1.isFunction(options)) {
      options = {
        serialize: options
      };
    }
    const serializeFn = options && options.serialize;
    let serializedParams;
    if (serializeFn) {
      serializedParams = serializeFn(params, options);
    } else {
      serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, options).toString(_encode);
    }
    if (serializedParams) {
      const hashmarkIndex = url.indexOf("#");
      if (hashmarkIndex !== -1) {
        url = url.slice(0, hashmarkIndex);
      }
      url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
    }
    return url;
  }
  class InterceptorManager {
    constructor() {
      this.handlers = [];
    }
    /**
     * Add a new interceptor to the stack
     *
     * @param {Function} fulfilled The function to handle `then` for a `Promise`
     * @param {Function} rejected The function to handle `reject` for a `Promise`
     *
     * @return {Number} An ID used to remove interceptor later
     */
    use(fulfilled, rejected, options) {
      this.handlers.push({
        fulfilled,
        rejected,
        synchronous: options ? options.synchronous : false,
        runWhen: options ? options.runWhen : null
      });
      return this.handlers.length - 1;
    }
    /**
     * Remove an interceptor from the stack
     *
     * @param {Number} id The ID that was returned by `use`
     *
     * @returns {Boolean} `true` if the interceptor was removed, `false` otherwise
     */
    eject(id) {
      if (this.handlers[id]) {
        this.handlers[id] = null;
      }
    }
    /**
     * Clear all interceptors from the stack
     *
     * @returns {void}
     */
    clear() {
      if (this.handlers) {
        this.handlers = [];
      }
    }
    /**
     * Iterate over all the registered interceptors
     *
     * This method is particularly useful for skipping over any
     * interceptors that may have become `null` calling `eject`.
     *
     * @param {Function} fn The function to call for each interceptor
     *
     * @returns {void}
     */
    forEach(fn) {
      utils$1.forEach(this.handlers, function forEachHandler(h) {
        if (h !== null) {
          fn(h);
        }
      });
    }
  }
  const transitionalDefaults = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false
  };
  const URLSearchParams$1 = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams;
  const FormData$1 = typeof FormData !== "undefined" ? FormData : null;
  const Blob$1 = typeof Blob !== "undefined" ? Blob : null;
  const platform$1 = {
    isBrowser: true,
    classes: {
      URLSearchParams: URLSearchParams$1,
      FormData: FormData$1,
      Blob: Blob$1
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  };
  const hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
  const _navigator = typeof navigator === "object" && navigator || void 0;
  const hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
  const hasStandardBrowserWebWorkerEnv = (() => {
    return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
  })();
  const origin = hasBrowserEnv && window.location.href || "http://localhost";
  const utils = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    hasBrowserEnv,
    hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv,
    navigator: _navigator,
    origin
  }, Symbol.toStringTag, { value: "Module" }));
  const platform = {
    ...utils,
    ...platform$1
  };
  function toURLEncodedForm(data, options) {
    return toFormData(data, new platform.classes.URLSearchParams(), Object.assign({
      visitor: function(value, key, path, helpers) {
        if (platform.isNode && utils$1.isBuffer(value)) {
          this.append(key, value.toString("base64"));
          return false;
        }
        return helpers.defaultVisitor.apply(this, arguments);
      }
    }, options));
  }
  function parsePropPath(name) {
    return utils$1.matchAll(/\w+|\[(\w*)]/g, name).map((match) => {
      return match[0] === "[]" ? "" : match[1] || match[0];
    });
  }
  function arrayToObject(arr) {
    const obj = {};
    const keys = Object.keys(arr);
    let i;
    const len = keys.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys[i];
      obj[key] = arr[key];
    }
    return obj;
  }
  function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
      let name = path[index++];
      if (name === "__proto__")
        return true;
      const isNumericKey = Number.isFinite(+name);
      const isLast = index >= path.length;
      name = !name && utils$1.isArray(target) ? target.length : name;
      if (isLast) {
        if (utils$1.hasOwnProp(target, name)) {
          target[name] = [target[name], value];
        } else {
          target[name] = value;
        }
        return !isNumericKey;
      }
      if (!target[name] || !utils$1.isObject(target[name])) {
        target[name] = [];
      }
      const result = buildPath(path, value, target[name], index);
      if (result && utils$1.isArray(target[name])) {
        target[name] = arrayToObject(target[name]);
      }
      return !isNumericKey;
    }
    if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
      const obj = {};
      utils$1.forEachEntry(formData, (name, value) => {
        buildPath(parsePropPath(name), value, obj, 0);
      });
      return obj;
    }
    return null;
  }
  function stringifySafely(rawValue, parser, encoder) {
    if (utils$1.isString(rawValue)) {
      try {
        (parser || JSON.parse)(rawValue);
        return utils$1.trim(rawValue);
      } catch (e) {
        if (e.name !== "SyntaxError") {
          throw e;
        }
      }
    }
    return (encoder || JSON.stringify)(rawValue);
  }
  const defaults = {
    transitional: transitionalDefaults,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function transformRequest(data, headers) {
      const contentType = headers.getContentType() || "";
      const hasJSONContentType = contentType.indexOf("application/json") > -1;
      const isObjectPayload = utils$1.isObject(data);
      if (isObjectPayload && utils$1.isHTMLForm(data)) {
        data = new FormData(data);
      }
      const isFormData2 = utils$1.isFormData(data);
      if (isFormData2) {
        return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
      }
      if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (utils$1.isArrayBufferView(data)) {
        return data.buffer;
      }
      if (utils$1.isURLSearchParams(data)) {
        headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
        return data.toString();
      }
      let isFileList2;
      if (isObjectPayload) {
        if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
          return toURLEncodedForm(data, this.formSerializer).toString();
        }
        if ((isFileList2 = utils$1.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
          const _FormData = this.env && this.env.FormData;
          return toFormData(
            isFileList2 ? { "files[]": data } : data,
            _FormData && new _FormData(),
            this.formSerializer
          );
        }
      }
      if (isObjectPayload || hasJSONContentType) {
        headers.setContentType("application/json", false);
        return stringifySafely(data);
      }
      return data;
    }],
    transformResponse: [function transformResponse(data) {
      const transitional = this.transitional || defaults.transitional;
      const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
      const JSONRequested = this.responseType === "json";
      if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (data && utils$1.isString(data) && (forcedJSONParsing && !this.responseType || JSONRequested)) {
        const silentJSONParsing = transitional && transitional.silentJSONParsing;
        const strictJSONParsing = !silentJSONParsing && JSONRequested;
        try {
          return JSON.parse(data);
        } catch (e) {
          if (strictJSONParsing) {
            if (e.name === "SyntaxError") {
              throw AxiosError.from(e, AxiosError.ERR_BAD_RESPONSE, this, null, this.response);
            }
            throw e;
          }
        }
      }
      return data;
    }],
    /**
     * A timeout in milliseconds to abort a request. If set to 0 (default) a
     * timeout is not created.
     */
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
      FormData: platform.classes.FormData,
      Blob: platform.classes.Blob
    },
    validateStatus: function validateStatus(status) {
      return status >= 200 && status < 300;
    },
    headers: {
      common: {
        "Accept": "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
  utils$1.forEach(["delete", "get", "head", "post", "put", "patch"], (method) => {
    defaults.headers[method] = {};
  });
  const defaults$1 = defaults;
  const ignoreDuplicateOf = utils$1.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent"
  ]);
  const parseHeaders = (rawHeaders) => {
    const parsed = {};
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
      i = line.indexOf(":");
      key = line.substring(0, i).trim().toLowerCase();
      val = line.substring(i + 1).trim();
      if (!key || parsed[key] && ignoreDuplicateOf[key]) {
        return;
      }
      if (key === "set-cookie") {
        if (parsed[key]) {
          parsed[key].push(val);
        } else {
          parsed[key] = [val];
        }
      } else {
        parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
      }
    });
    return parsed;
  };
  const $internals = Symbol("internals");
  function normalizeHeader(header) {
    return header && String(header).trim().toLowerCase();
  }
  function normalizeValue(value) {
    if (value === false || value == null) {
      return value;
    }
    return utils$1.isArray(value) ? value.map(normalizeValue) : String(value);
  }
  function parseTokens(str) {
    const tokens = /* @__PURE__ */ Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while (match = tokensRE.exec(str)) {
      tokens[match[1]] = match[2];
    }
    return tokens;
  }
  const isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
  function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
    if (utils$1.isFunction(filter)) {
      return filter.call(this, value, header);
    }
    if (isHeaderNameFilter) {
      value = header;
    }
    if (!utils$1.isString(value))
      return;
    if (utils$1.isString(filter)) {
      return value.indexOf(filter) !== -1;
    }
    if (utils$1.isRegExp(filter)) {
      return filter.test(value);
    }
  }
  function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
  }
  function buildAccessors(obj, header) {
    const accessorName = utils$1.toCamelCase(" " + header);
    ["get", "set", "has"].forEach((methodName) => {
      Object.defineProperty(obj, methodName + accessorName, {
        value: function(arg1, arg2, arg3) {
          return this[methodName].call(this, header, arg1, arg2, arg3);
        },
        configurable: true
      });
    });
  }
  class AxiosHeaders {
    constructor(headers) {
      headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
      const self2 = this;
      function setHeader(_value, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          throw new Error("header name must be a non-empty string");
        }
        const key = utils$1.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[key || _header] = normalizeValue(_value);
        }
      }
      const setHeaders = (headers, _rewrite) => utils$1.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
      if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
        setHeaders(header, valueOrRewrite);
      } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
        setHeaders(parseHeaders(header), valueOrRewrite);
      } else if (utils$1.isHeaders(header)) {
        for (const [key, value] of header.entries()) {
          setHeader(value, key, rewrite);
        }
      } else {
        header != null && setHeader(valueOrRewrite, header, rewrite);
      }
      return this;
    }
    get(header, parser) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils$1.findKey(this, header);
        if (key) {
          const value = this[key];
          if (!parser) {
            return value;
          }
          if (parser === true) {
            return parseTokens(value);
          }
          if (utils$1.isFunction(parser)) {
            return parser.call(this, value, key);
          }
          if (utils$1.isRegExp(parser)) {
            return parser.exec(value);
          }
          throw new TypeError("parser must be boolean|regexp|function");
        }
      }
    }
    has(header, matcher) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils$1.findKey(this, header);
        return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
      }
      return false;
    }
    delete(header, matcher) {
      const self2 = this;
      let deleted = false;
      function deleteHeader(_header) {
        _header = normalizeHeader(_header);
        if (_header) {
          const key = utils$1.findKey(self2, _header);
          if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
            delete self2[key];
            deleted = true;
          }
        }
      }
      if (utils$1.isArray(header)) {
        header.forEach(deleteHeader);
      } else {
        deleteHeader(header);
      }
      return deleted;
    }
    clear(matcher) {
      const keys = Object.keys(this);
      let i = keys.length;
      let deleted = false;
      while (i--) {
        const key = keys[i];
        if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
          delete this[key];
          deleted = true;
        }
      }
      return deleted;
    }
    normalize(format) {
      const self2 = this;
      const headers = {};
      utils$1.forEach(this, (value, header) => {
        const key = utils$1.findKey(headers, header);
        if (key) {
          self2[key] = normalizeValue(value);
          delete self2[header];
          return;
        }
        const normalized = format ? formatHeader(header) : String(header).trim();
        if (normalized !== header) {
          delete self2[header];
        }
        self2[normalized] = normalizeValue(value);
        headers[normalized] = true;
      });
      return this;
    }
    concat(...targets) {
      return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
      const obj = /* @__PURE__ */ Object.create(null);
      utils$1.forEach(this, (value, header) => {
        value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(", ") : value);
      });
      return obj;
    }
    [Symbol.iterator]() {
      return Object.entries(this.toJSON())[Symbol.iterator]();
    }
    toString() {
      return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
    }
    get [Symbol.toStringTag]() {
      return "AxiosHeaders";
    }
    static from(thing) {
      return thing instanceof this ? thing : new this(thing);
    }
    static concat(first, ...targets) {
      const computed = new this(first);
      targets.forEach((target) => computed.set(target));
      return computed;
    }
    static accessor(header) {
      const internals = this[$internals] = this[$internals] = {
        accessors: {}
      };
      const accessors = internals.accessors;
      const prototype2 = this.prototype;
      function defineAccessor(_header) {
        const lHeader = normalizeHeader(_header);
        if (!accessors[lHeader]) {
          buildAccessors(prototype2, _header);
          accessors[lHeader] = true;
        }
      }
      utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
      return this;
    }
  }
  AxiosHeaders.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
  utils$1.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
    let mapped = key[0].toUpperCase() + key.slice(1);
    return {
      get: () => value,
      set(headerValue) {
        this[mapped] = headerValue;
      }
    };
  });
  utils$1.freezeMethods(AxiosHeaders);
  const AxiosHeaders$1 = AxiosHeaders;
  function transformData(fns, response) {
    const config = this || defaults$1;
    const context = response || config;
    const headers = AxiosHeaders$1.from(context.headers);
    let data = context.data;
    utils$1.forEach(fns, function transform(fn) {
      data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
    });
    headers.normalize();
    return data;
  }
  function isCancel(value) {
    return !!(value && value.__CANCEL__);
  }
  function CanceledError(message, config, request) {
    AxiosError.call(this, message == null ? "canceled" : message, AxiosError.ERR_CANCELED, config, request);
    this.name = "CanceledError";
  }
  utils$1.inherits(CanceledError, AxiosError, {
    __CANCEL__: true
  });
  function settle(resolve, reject, response) {
    const validateStatus = response.config.validateStatus;
    if (!response.status || !validateStatus || validateStatus(response.status)) {
      resolve(response);
    } else {
      reject(new AxiosError(
        "Request failed with status code " + response.status,
        [AxiosError.ERR_BAD_REQUEST, AxiosError.ERR_BAD_RESPONSE][Math.floor(response.status / 100) - 4],
        response.config,
        response.request,
        response
      ));
    }
  }
  function parseProtocol(url) {
    const match = /^([-+\w]{1,25})(:?\/\/|:)/.exec(url);
    return match && match[1] || "";
  }
  function speedometer(samplesCount, min) {
    samplesCount = samplesCount || 10;
    const bytes = new Array(samplesCount);
    const timestamps = new Array(samplesCount);
    let head = 0;
    let tail = 0;
    let firstSampleTS;
    min = min !== void 0 ? min : 1e3;
    return function push(chunkLength) {
      const now = Date.now();
      const startedAt = timestamps[tail];
      if (!firstSampleTS) {
        firstSampleTS = now;
      }
      bytes[head] = chunkLength;
      timestamps[head] = now;
      let i = tail;
      let bytesCount = 0;
      while (i !== head) {
        bytesCount += bytes[i++];
        i = i % samplesCount;
      }
      head = (head + 1) % samplesCount;
      if (head === tail) {
        tail = (tail + 1) % samplesCount;
      }
      if (now - firstSampleTS < min) {
        return;
      }
      const passed = startedAt && now - startedAt;
      return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
    };
  }
  function throttle(fn, freq) {
    let timestamp = 0;
    let threshold = 1e3 / freq;
    let lastArgs;
    let timer;
    const invoke = (args, now = Date.now()) => {
      timestamp = now;
      lastArgs = null;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      fn.apply(null, args);
    };
    const throttled = (...args) => {
      const now = Date.now();
      const passed = now - timestamp;
      if (passed >= threshold) {
        invoke(args, now);
      } else {
        lastArgs = args;
        if (!timer) {
          timer = setTimeout(() => {
            timer = null;
            invoke(lastArgs);
          }, threshold - passed);
        }
      }
    };
    const flush = () => lastArgs && invoke(lastArgs);
    return [throttled, flush];
  }
  const progressEventReducer = (listener, isDownloadStream, freq = 3) => {
    let bytesNotified = 0;
    const _speedometer = speedometer(50, 250);
    return throttle((e) => {
      const loaded = e.loaded;
      const total = e.lengthComputable ? e.total : void 0;
      const progressBytes = loaded - bytesNotified;
      const rate = _speedometer(progressBytes);
      const inRange = loaded <= total;
      bytesNotified = loaded;
      const data = {
        loaded,
        total,
        progress: total ? loaded / total : void 0,
        bytes: progressBytes,
        rate: rate ? rate : void 0,
        estimated: rate && total && inRange ? (total - loaded) / rate : void 0,
        event: e,
        lengthComputable: total != null,
        [isDownloadStream ? "download" : "upload"]: true
      };
      listener(data);
    }, freq);
  };
  const progressEventDecorator = (total, throttled) => {
    const lengthComputable = total != null;
    return [(loaded) => throttled[0]({
      lengthComputable,
      total,
      loaded
    }), throttled[1]];
  };
  const asyncDecorator = (fn) => (...args) => utils$1.asap(() => fn(...args));
  const isURLSameOrigin = platform.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2, isMSIE) => (url) => {
    url = new URL(url, platform.origin);
    return origin2.protocol === url.protocol && origin2.host === url.host && (isMSIE || origin2.port === url.port);
  })(
    new URL(platform.origin),
    platform.navigator && /(msie|trident)/i.test(platform.navigator.userAgent)
  ) : () => true;
  const cookies = platform.hasStandardBrowserEnv ? (
    // Standard browser envs support document.cookie
    {
      write(name, value, expires, path, domain, secure) {
        const cookie = [name + "=" + encodeURIComponent(value)];
        utils$1.isNumber(expires) && cookie.push("expires=" + new Date(expires).toGMTString());
        utils$1.isString(path) && cookie.push("path=" + path);
        utils$1.isString(domain) && cookie.push("domain=" + domain);
        secure === true && cookie.push("secure");
        document.cookie = cookie.join("; ");
      },
      read(name) {
        const match = document.cookie.match(new RegExp("(^|;\\s*)(" + name + ")=([^;]*)"));
        return match ? decodeURIComponent(match[3]) : null;
      },
      remove(name) {
        this.write(name, "", Date.now() - 864e5);
      }
    }
  ) : (
    // Non-standard browser env (web workers, react-native) lack needed support.
    {
      write() {
      },
      read() {
        return null;
      },
      remove() {
      }
    }
  );
  function isAbsoluteURL(url) {
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
  }
  function combineURLs(baseURL2, relativeURL) {
    return relativeURL ? baseURL2.replace(/\/?\/$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL2;
  }
  function buildFullPath(baseURL2, requestedURL) {
    if (baseURL2 && !isAbsoluteURL(requestedURL)) {
      return combineURLs(baseURL2, requestedURL);
    }
    return requestedURL;
  }
  const headersToObject = (thing) => thing instanceof AxiosHeaders$1 ? { ...thing } : thing;
  function mergeConfig(config1, config2) {
    config2 = config2 || {};
    const config = {};
    function getMergedValue(target, source, prop, caseless) {
      if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
        return utils$1.merge.call({ caseless }, target, source);
      } else if (utils$1.isPlainObject(source)) {
        return utils$1.merge({}, source);
      } else if (utils$1.isArray(source)) {
        return source.slice();
      }
      return source;
    }
    function mergeDeepProperties(a, b, prop, caseless) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(a, b, prop, caseless);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a, prop, caseless);
      }
    }
    function valueFromConfig2(a, b) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(void 0, b);
      }
    }
    function defaultToConfig2(a, b) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(void 0, b);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a);
      }
    }
    function mergeDirectKeys(a, b, prop) {
      if (prop in config2) {
        return getMergedValue(a, b);
      } else if (prop in config1) {
        return getMergedValue(void 0, a);
      }
    }
    const mergeMap = {
      url: valueFromConfig2,
      method: valueFromConfig2,
      data: valueFromConfig2,
      baseURL: defaultToConfig2,
      transformRequest: defaultToConfig2,
      transformResponse: defaultToConfig2,
      paramsSerializer: defaultToConfig2,
      timeout: defaultToConfig2,
      timeoutMessage: defaultToConfig2,
      withCredentials: defaultToConfig2,
      withXSRFToken: defaultToConfig2,
      adapter: defaultToConfig2,
      responseType: defaultToConfig2,
      xsrfCookieName: defaultToConfig2,
      xsrfHeaderName: defaultToConfig2,
      onUploadProgress: defaultToConfig2,
      onDownloadProgress: defaultToConfig2,
      decompress: defaultToConfig2,
      maxContentLength: defaultToConfig2,
      maxBodyLength: defaultToConfig2,
      beforeRedirect: defaultToConfig2,
      transport: defaultToConfig2,
      httpAgent: defaultToConfig2,
      httpsAgent: defaultToConfig2,
      cancelToken: defaultToConfig2,
      socketPath: defaultToConfig2,
      responseEncoding: defaultToConfig2,
      validateStatus: mergeDirectKeys,
      headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
    };
    utils$1.forEach(Object.keys(Object.assign({}, config1, config2)), function computeConfigValue(prop) {
      const merge2 = mergeMap[prop] || mergeDeepProperties;
      const configValue = merge2(config1[prop], config2[prop], prop);
      utils$1.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
    });
    return config;
  }
  const resolveConfig = (config) => {
    const newConfig = mergeConfig({}, config);
    let { data, withXSRFToken, xsrfHeaderName, xsrfCookieName, headers, auth } = newConfig;
    newConfig.headers = headers = AxiosHeaders$1.from(headers);
    newConfig.url = buildURL(buildFullPath(newConfig.baseURL, newConfig.url), config.params, config.paramsSerializer);
    if (auth) {
      headers.set(
        "Authorization",
        "Basic " + btoa((auth.username || "") + ":" + (auth.password ? unescape(encodeURIComponent(auth.password)) : ""))
      );
    }
    let contentType;
    if (utils$1.isFormData(data)) {
      if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv) {
        headers.setContentType(void 0);
      } else if ((contentType = headers.getContentType()) !== false) {
        const [type, ...tokens] = contentType ? contentType.split(";").map((token) => token.trim()).filter(Boolean) : [];
        headers.setContentType([type || "multipart/form-data", ...tokens].join("; "));
      }
    }
    if (platform.hasStandardBrowserEnv) {
      withXSRFToken && utils$1.isFunction(withXSRFToken) && (withXSRFToken = withXSRFToken(newConfig));
      if (withXSRFToken || withXSRFToken !== false && isURLSameOrigin(newConfig.url)) {
        const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies.read(xsrfCookieName);
        if (xsrfValue) {
          headers.set(xsrfHeaderName, xsrfValue);
        }
      }
    }
    return newConfig;
  };
  const isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
  const xhrAdapter = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
      const _config = resolveConfig(config);
      let requestData = _config.data;
      const requestHeaders = AxiosHeaders$1.from(_config.headers).normalize();
      let { responseType, onUploadProgress, onDownloadProgress } = _config;
      let onCanceled;
      let uploadThrottled, downloadThrottled;
      let flushUpload, flushDownload;
      function done() {
        flushUpload && flushUpload();
        flushDownload && flushDownload();
        _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
        _config.signal && _config.signal.removeEventListener("abort", onCanceled);
      }
      let request = new XMLHttpRequest();
      request.open(_config.method.toUpperCase(), _config.url, true);
      request.timeout = _config.timeout;
      function onloadend() {
        if (!request) {
          return;
        }
        const responseHeaders = AxiosHeaders$1.from(
          "getAllResponseHeaders" in request && request.getAllResponseHeaders()
        );
        const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
        const response = {
          data: responseData,
          status: request.status,
          statusText: request.statusText,
          headers: responseHeaders,
          config,
          request
        };
        settle(function _resolve(value) {
          resolve(value);
          done();
        }, function _reject(err) {
          reject(err);
          done();
        }, response);
        request = null;
      }
      if ("onloadend" in request) {
        request.onloadend = onloadend;
      } else {
        request.onreadystatechange = function handleLoad() {
          if (!request || request.readyState !== 4) {
            return;
          }
          if (request.status === 0 && !(request.responseURL && request.responseURL.indexOf("file:") === 0)) {
            return;
          }
          setTimeout(onloadend);
        };
      }
      request.onabort = function handleAbort() {
        if (!request) {
          return;
        }
        reject(new AxiosError("Request aborted", AxiosError.ECONNABORTED, config, request));
        request = null;
      };
      request.onerror = function handleError() {
        reject(new AxiosError("Network Error", AxiosError.ERR_NETWORK, config, request));
        request = null;
      };
      request.ontimeout = function handleTimeout() {
        let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional = _config.transitional || transitionalDefaults;
        if (_config.timeoutErrorMessage) {
          timeoutErrorMessage = _config.timeoutErrorMessage;
        }
        reject(new AxiosError(
          timeoutErrorMessage,
          transitional.clarifyTimeoutError ? AxiosError.ETIMEDOUT : AxiosError.ECONNABORTED,
          config,
          request
        ));
        request = null;
      };
      requestData === void 0 && requestHeaders.setContentType(null);
      if ("setRequestHeader" in request) {
        utils$1.forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
          request.setRequestHeader(key, val);
        });
      }
      if (!utils$1.isUndefined(_config.withCredentials)) {
        request.withCredentials = !!_config.withCredentials;
      }
      if (responseType && responseType !== "json") {
        request.responseType = _config.responseType;
      }
      if (onDownloadProgress) {
        [downloadThrottled, flushDownload] = progressEventReducer(onDownloadProgress, true);
        request.addEventListener("progress", downloadThrottled);
      }
      if (onUploadProgress && request.upload) {
        [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
        request.upload.addEventListener("progress", uploadThrottled);
        request.upload.addEventListener("loadend", flushUpload);
      }
      if (_config.cancelToken || _config.signal) {
        onCanceled = (cancel) => {
          if (!request) {
            return;
          }
          reject(!cancel || cancel.type ? new CanceledError(null, config, request) : cancel);
          request.abort();
          request = null;
        };
        _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
        if (_config.signal) {
          _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
        }
      }
      const protocol = parseProtocol(_config.url);
      if (protocol && platform.protocols.indexOf(protocol) === -1) {
        reject(new AxiosError("Unsupported protocol " + protocol + ":", AxiosError.ERR_BAD_REQUEST, config));
        return;
      }
      request.send(requestData || null);
    });
  };
  const composeSignals = (signals, timeout) => {
    const { length } = signals = signals ? signals.filter(Boolean) : [];
    if (timeout || length) {
      let controller = new AbortController();
      let aborted;
      const onabort = function(reason) {
        if (!aborted) {
          aborted = true;
          unsubscribe();
          const err = reason instanceof Error ? reason : this.reason;
          controller.abort(err instanceof AxiosError ? err : new CanceledError(err instanceof Error ? err.message : err));
        }
      };
      let timer = timeout && setTimeout(() => {
        timer = null;
        onabort(new AxiosError(`timeout ${timeout} of ms exceeded`, AxiosError.ETIMEDOUT));
      }, timeout);
      const unsubscribe = () => {
        if (signals) {
          timer && clearTimeout(timer);
          timer = null;
          signals.forEach((signal2) => {
            signal2.unsubscribe ? signal2.unsubscribe(onabort) : signal2.removeEventListener("abort", onabort);
          });
          signals = null;
        }
      };
      signals.forEach((signal2) => signal2.addEventListener("abort", onabort));
      const { signal } = controller;
      signal.unsubscribe = () => utils$1.asap(unsubscribe);
      return signal;
    }
  };
  const composeSignals$1 = composeSignals;
  const streamChunk = function* (chunk, chunkSize) {
    let len = chunk.byteLength;
    if (!chunkSize || len < chunkSize) {
      yield chunk;
      return;
    }
    let pos = 0;
    let end;
    while (pos < len) {
      end = pos + chunkSize;
      yield chunk.slice(pos, end);
      pos = end;
    }
  };
  const readBytes = async function* (iterable, chunkSize) {
    for await (const chunk of readStream(iterable)) {
      yield* streamChunk(chunk, chunkSize);
    }
  };
  const readStream = async function* (stream) {
    if (stream[Symbol.asyncIterator]) {
      yield* stream;
      return;
    }
    const reader = stream.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        yield value;
      }
    } finally {
      await reader.cancel();
    }
  };
  const trackStream = (stream, chunkSize, onProgress, onFinish) => {
    const iterator = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e) => {
      if (!done) {
        done = true;
        onFinish && onFinish(e);
      }
    };
    return new ReadableStream({
      async pull(controller) {
        try {
          const { done: done2, value } = await iterator.next();
          if (done2) {
            _onFinish();
            controller.close();
            return;
          }
          let len = value.byteLength;
          if (onProgress) {
            let loadedBytes = bytes += len;
            onProgress(loadedBytes);
          }
          controller.enqueue(new Uint8Array(value));
        } catch (err) {
          _onFinish(err);
          throw err;
        }
      },
      cancel(reason) {
        _onFinish(reason);
        return iterator.return();
      }
    }, {
      highWaterMark: 2
    });
  };
  const isFetchSupported = typeof fetch === "function" && typeof Request === "function" && typeof Response === "function";
  const isReadableStreamSupported = isFetchSupported && typeof ReadableStream === "function";
  const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Response(str).arrayBuffer()));
  const test = (fn, ...args) => {
    try {
      return !!fn(...args);
    } catch (e) {
      return false;
    }
  };
  const supportsRequestStream = isReadableStreamSupported && test(() => {
    let duplexAccessed = false;
    const hasContentType = new Request(platform.origin, {
      body: new ReadableStream(),
      method: "POST",
      get duplex() {
        duplexAccessed = true;
        return "half";
      }
    }).headers.has("Content-Type");
    return duplexAccessed && !hasContentType;
  });
  const DEFAULT_CHUNK_SIZE = 64 * 1024;
  const supportsResponseStream = isReadableStreamSupported && test(() => utils$1.isReadableStream(new Response("").body));
  const resolvers = {
    stream: supportsResponseStream && ((res) => res.body)
  };
  isFetchSupported && ((res) => {
    ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
      !resolvers[type] && (resolvers[type] = utils$1.isFunction(res[type]) ? (res2) => res2[type]() : (_, config) => {
        throw new AxiosError(`Response type '${type}' is not supported`, AxiosError.ERR_NOT_SUPPORT, config);
      });
    });
  })(new Response());
  const getBodyLength = async (body) => {
    if (body == null) {
      return 0;
    }
    if (utils$1.isBlob(body)) {
      return body.size;
    }
    if (utils$1.isSpecCompliantForm(body)) {
      const _request = new Request(platform.origin, {
        method: "POST",
        body
      });
      return (await _request.arrayBuffer()).byteLength;
    }
    if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
      return body.byteLength;
    }
    if (utils$1.isURLSearchParams(body)) {
      body = body + "";
    }
    if (utils$1.isString(body)) {
      return (await encodeText(body)).byteLength;
    }
  };
  const resolveBodyLength = async (headers, body) => {
    const length = utils$1.toFiniteNumber(headers.getContentLength());
    return length == null ? getBodyLength(body) : length;
  };
  const fetchAdapter = isFetchSupported && (async (config) => {
    let {
      url,
      method,
      data,
      signal,
      cancelToken,
      timeout,
      onDownloadProgress,
      onUploadProgress,
      responseType,
      headers,
      withCredentials = "same-origin",
      fetchOptions
    } = resolveConfig(config);
    responseType = responseType ? (responseType + "").toLowerCase() : "text";
    let composedSignal = composeSignals$1([signal, cancelToken && cancelToken.toAbortSignal()], timeout);
    let request;
    const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
      composedSignal.unsubscribe();
    });
    let requestContentLength;
    try {
      if (onUploadProgress && supportsRequestStream && method !== "get" && method !== "head" && (requestContentLength = await resolveBodyLength(headers, data)) !== 0) {
        let _request = new Request(url, {
          method: "POST",
          body: data,
          duplex: "half"
        });
        let contentTypeHeader;
        if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
          headers.setContentType(contentTypeHeader);
        }
        if (_request.body) {
          const [onProgress, flush] = progressEventDecorator(
            requestContentLength,
            progressEventReducer(asyncDecorator(onUploadProgress))
          );
          data = trackStream(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
        }
      }
      if (!utils$1.isString(withCredentials)) {
        withCredentials = withCredentials ? "include" : "omit";
      }
      const isCredentialsSupported = "credentials" in Request.prototype;
      request = new Request(url, {
        ...fetchOptions,
        signal: composedSignal,
        method: method.toUpperCase(),
        headers: headers.normalize().toJSON(),
        body: data,
        duplex: "half",
        credentials: isCredentialsSupported ? withCredentials : void 0
      });
      let response = await fetch(request);
      const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
      if (supportsResponseStream && (onDownloadProgress || isStreamResponse && unsubscribe)) {
        const options = {};
        ["status", "statusText", "headers"].forEach((prop) => {
          options[prop] = response[prop];
        });
        const responseContentLength = utils$1.toFiniteNumber(response.headers.get("content-length"));
        const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
          responseContentLength,
          progressEventReducer(asyncDecorator(onDownloadProgress), true)
        ) || [];
        response = new Response(
          trackStream(response.body, DEFAULT_CHUNK_SIZE, onProgress, () => {
            flush && flush();
            unsubscribe && unsubscribe();
          }),
          options
        );
      }
      responseType = responseType || "text";
      let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || "text"](response, config);
      !isStreamResponse && unsubscribe && unsubscribe();
      return await new Promise((resolve, reject) => {
        settle(resolve, reject, {
          data: responseData,
          headers: AxiosHeaders$1.from(response.headers),
          status: response.status,
          statusText: response.statusText,
          config,
          request
        });
      });
    } catch (err) {
      unsubscribe && unsubscribe();
      if (err && err.name === "TypeError" && /fetch/i.test(err.message)) {
        throw Object.assign(
          new AxiosError("Network Error", AxiosError.ERR_NETWORK, config, request),
          {
            cause: err.cause || err
          }
        );
      }
      throw AxiosError.from(err, err && err.code, config, request);
    }
  });
  const knownAdapters = {
    http: httpAdapter,
    xhr: xhrAdapter,
    fetch: fetchAdapter
  };
  utils$1.forEach(knownAdapters, (fn, value) => {
    if (fn) {
      try {
        Object.defineProperty(fn, "name", { value });
      } catch (e) {
      }
      Object.defineProperty(fn, "adapterName", { value });
    }
  });
  const renderReason = (reason) => `- ${reason}`;
  const isResolvedHandle = (adapter) => utils$1.isFunction(adapter) || adapter === null || adapter === false;
  const adapters = {
    getAdapter: (adapters2) => {
      adapters2 = utils$1.isArray(adapters2) ? adapters2 : [adapters2];
      const { length } = adapters2;
      let nameOrAdapter;
      let adapter;
      const rejectedReasons = {};
      for (let i = 0; i < length; i++) {
        nameOrAdapter = adapters2[i];
        let id;
        adapter = nameOrAdapter;
        if (!isResolvedHandle(nameOrAdapter)) {
          adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
          if (adapter === void 0) {
            throw new AxiosError(`Unknown adapter '${id}'`);
          }
        }
        if (adapter) {
          break;
        }
        rejectedReasons[id || "#" + i] = adapter;
      }
      if (!adapter) {
        const reasons = Object.entries(rejectedReasons).map(
          ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
        );
        let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
        throw new AxiosError(
          `There is no suitable adapter to dispatch the request ` + s,
          "ERR_NOT_SUPPORT"
        );
      }
      return adapter;
    },
    adapters: knownAdapters
  };
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new CanceledError(null, config);
    }
  }
  function dispatchRequest(config) {
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders$1.from(config.headers);
    config.data = transformData.call(
      config,
      config.transformRequest
    );
    if (["post", "put", "patch"].indexOf(config.method) !== -1) {
      config.headers.setContentType("application/x-www-form-urlencoded", false);
    }
    const adapter = adapters.getAdapter(config.adapter || defaults$1.adapter);
    return adapter(config).then(function onAdapterResolution(response) {
      throwIfCancellationRequested(config);
      response.data = transformData.call(
        config,
        config.transformResponse,
        response
      );
      response.headers = AxiosHeaders$1.from(response.headers);
      return response;
    }, function onAdapterRejection(reason) {
      if (!isCancel(reason)) {
        throwIfCancellationRequested(config);
        if (reason && reason.response) {
          reason.response.data = transformData.call(
            config,
            config.transformResponse,
            reason.response
          );
          reason.response.headers = AxiosHeaders$1.from(reason.response.headers);
        }
      }
      return Promise.reject(reason);
    });
  }
  const VERSION = "1.7.9";
  const validators$1 = {};
  ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
    validators$1[type] = function validator2(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  const deprecatedWarnings = {};
  validators$1.transitional = function transitional(validator2, version, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator2 === false) {
        throw new AxiosError(
          formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
          AxiosError.ERR_DEPRECATED
        );
      }
      if (version && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        formatAppLog(
          "warn",
          "at node_modules/axios/lib/helpers/validator.js:43",
          formatMessage(
            opt,
            " has been deprecated since v" + version + " and will be removed in the near future"
          )
        );
      }
      return validator2 ? validator2(value, opt, opts) : true;
    };
  };
  validators$1.spelling = function spelling(correctSpelling) {
    return (value, opt) => {
      formatAppLog("warn", "at node_modules/axios/lib/helpers/validator.js:58", `${opt} is likely a misspelling of ${correctSpelling}`);
      return true;
    };
  };
  function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== "object") {
      throw new AxiosError("options must be an object", AxiosError.ERR_BAD_OPTION_VALUE);
    }
    const keys = Object.keys(options);
    let i = keys.length;
    while (i-- > 0) {
      const opt = keys[i];
      const validator2 = schema[opt];
      if (validator2) {
        const value = options[opt];
        const result = value === void 0 || validator2(value, opt, options);
        if (result !== true) {
          throw new AxiosError("option " + opt + " must be " + result, AxiosError.ERR_BAD_OPTION_VALUE);
        }
        continue;
      }
      if (allowUnknown !== true) {
        throw new AxiosError("Unknown option " + opt, AxiosError.ERR_BAD_OPTION);
      }
    }
  }
  const validator = {
    assertOptions,
    validators: validators$1
  };
  const validators = validator.validators;
  class Axios {
    constructor(instanceConfig) {
      this.defaults = instanceConfig;
      this.interceptors = {
        request: new InterceptorManager(),
        response: new InterceptorManager()
      };
    }
    /**
     * Dispatch a request
     *
     * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
     * @param {?Object} config
     *
     * @returns {Promise} The Promise to be fulfilled
     */
    async request(configOrUrl, config) {
      try {
        return await this._request(configOrUrl, config);
      } catch (err) {
        if (err instanceof Error) {
          let dummy = {};
          Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
          const stack = dummy.stack ? dummy.stack.replace(/^.+\n/, "") : "";
          try {
            if (!err.stack) {
              err.stack = stack;
            } else if (stack && !String(err.stack).endsWith(stack.replace(/^.+\n.+\n/, ""))) {
              err.stack += "\n" + stack;
            }
          } catch (e) {
          }
        }
        throw err;
      }
    }
    _request(configOrUrl, config) {
      if (typeof configOrUrl === "string") {
        config = config || {};
        config.url = configOrUrl;
      } else {
        config = configOrUrl || {};
      }
      config = mergeConfig(this.defaults, config);
      const { transitional, paramsSerializer, headers } = config;
      if (transitional !== void 0) {
        validator.assertOptions(transitional, {
          silentJSONParsing: validators.transitional(validators.boolean),
          forcedJSONParsing: validators.transitional(validators.boolean),
          clarifyTimeoutError: validators.transitional(validators.boolean)
        }, false);
      }
      if (paramsSerializer != null) {
        if (utils$1.isFunction(paramsSerializer)) {
          config.paramsSerializer = {
            serialize: paramsSerializer
          };
        } else {
          validator.assertOptions(paramsSerializer, {
            encode: validators.function,
            serialize: validators.function
          }, true);
        }
      }
      validator.assertOptions(config, {
        baseUrl: validators.spelling("baseURL"),
        withXsrfToken: validators.spelling("withXSRFToken")
      }, true);
      config.method = (config.method || this.defaults.method || "get").toLowerCase();
      let contextHeaders = headers && utils$1.merge(
        headers.common,
        headers[config.method]
      );
      headers && utils$1.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (method) => {
          delete headers[method];
        }
      );
      config.headers = AxiosHeaders$1.concat(contextHeaders, headers);
      const requestInterceptorChain = [];
      let synchronousRequestInterceptors = true;
      this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
        if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
          return;
        }
        synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
        requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
      });
      const responseInterceptorChain = [];
      this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
        responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      });
      let promise;
      let i = 0;
      let len;
      if (!synchronousRequestInterceptors) {
        const chain = [dispatchRequest.bind(this), void 0];
        chain.unshift.apply(chain, requestInterceptorChain);
        chain.push.apply(chain, responseInterceptorChain);
        len = chain.length;
        promise = Promise.resolve(config);
        while (i < len) {
          promise = promise.then(chain[i++], chain[i++]);
        }
        return promise;
      }
      len = requestInterceptorChain.length;
      let newConfig = config;
      i = 0;
      while (i < len) {
        const onFulfilled = requestInterceptorChain[i++];
        const onRejected = requestInterceptorChain[i++];
        try {
          newConfig = onFulfilled(newConfig);
        } catch (error) {
          onRejected.call(this, error);
          break;
        }
      }
      try {
        promise = dispatchRequest.call(this, newConfig);
      } catch (error) {
        return Promise.reject(error);
      }
      i = 0;
      len = responseInterceptorChain.length;
      while (i < len) {
        promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
      }
      return promise;
    }
    getUri(config) {
      config = mergeConfig(this.defaults, config);
      const fullPath = buildFullPath(config.baseURL, config.url);
      return buildURL(fullPath, config.params, config.paramsSerializer);
    }
  }
  utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
    Axios.prototype[method] = function(url, config) {
      return this.request(mergeConfig(config || {}, {
        method,
        url,
        data: (config || {}).data
      }));
    };
  });
  utils$1.forEach(["post", "put", "patch"], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
      return function httpMethod(url, data, config) {
        return this.request(mergeConfig(config || {}, {
          method,
          headers: isForm ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url,
          data
        }));
      };
    }
    Axios.prototype[method] = generateHTTPMethod();
    Axios.prototype[method + "Form"] = generateHTTPMethod(true);
  });
  const Axios$1 = Axios;
  class CancelToken {
    constructor(executor) {
      if (typeof executor !== "function") {
        throw new TypeError("executor must be a function.");
      }
      let resolvePromise;
      this.promise = new Promise(function promiseExecutor(resolve) {
        resolvePromise = resolve;
      });
      const token = this;
      this.promise.then((cancel) => {
        if (!token._listeners)
          return;
        let i = token._listeners.length;
        while (i-- > 0) {
          token._listeners[i](cancel);
        }
        token._listeners = null;
      });
      this.promise.then = (onfulfilled) => {
        let _resolve;
        const promise = new Promise((resolve) => {
          token.subscribe(resolve);
          _resolve = resolve;
        }).then(onfulfilled);
        promise.cancel = function reject() {
          token.unsubscribe(_resolve);
        };
        return promise;
      };
      executor(function cancel(message, config, request) {
        if (token.reason) {
          return;
        }
        token.reason = new CanceledError(message, config, request);
        resolvePromise(token.reason);
      });
    }
    /**
     * Throws a `CanceledError` if cancellation has been requested.
     */
    throwIfRequested() {
      if (this.reason) {
        throw this.reason;
      }
    }
    /**
     * Subscribe to the cancel signal
     */
    subscribe(listener) {
      if (this.reason) {
        listener(this.reason);
        return;
      }
      if (this._listeners) {
        this._listeners.push(listener);
      } else {
        this._listeners = [listener];
      }
    }
    /**
     * Unsubscribe from the cancel signal
     */
    unsubscribe(listener) {
      if (!this._listeners) {
        return;
      }
      const index = this._listeners.indexOf(listener);
      if (index !== -1) {
        this._listeners.splice(index, 1);
      }
    }
    toAbortSignal() {
      const controller = new AbortController();
      const abort = (err) => {
        controller.abort(err);
      };
      this.subscribe(abort);
      controller.signal.unsubscribe = () => this.unsubscribe(abort);
      return controller.signal;
    }
    /**
     * Returns an object that contains a new `CancelToken` and a function that, when called,
     * cancels the `CancelToken`.
     */
    static source() {
      let cancel;
      const token = new CancelToken(function executor(c) {
        cancel = c;
      });
      return {
        token,
        cancel
      };
    }
  }
  const CancelToken$1 = CancelToken;
  function spread(callback) {
    return function wrap(arr) {
      return callback.apply(null, arr);
    };
  }
  function isAxiosError(payload) {
    return utils$1.isObject(payload) && payload.isAxiosError === true;
  }
  const HttpStatusCode = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511
  };
  Object.entries(HttpStatusCode).forEach(([key, value]) => {
    HttpStatusCode[value] = key;
  });
  const HttpStatusCode$1 = HttpStatusCode;
  function createInstance(defaultConfig) {
    const context = new Axios$1(defaultConfig);
    const instance = bind(Axios$1.prototype.request, context);
    utils$1.extend(instance, Axios$1.prototype, context, { allOwnKeys: true });
    utils$1.extend(instance, context, null, { allOwnKeys: true });
    instance.create = function create(instanceConfig) {
      return createInstance(mergeConfig(defaultConfig, instanceConfig));
    };
    return instance;
  }
  const axios = createInstance(defaults$1);
  axios.Axios = Axios$1;
  axios.CanceledError = CanceledError;
  axios.CancelToken = CancelToken$1;
  axios.isCancel = isCancel;
  axios.VERSION = VERSION;
  axios.toFormData = toFormData;
  axios.AxiosError = AxiosError;
  axios.Cancel = axios.CanceledError;
  axios.all = function all(promises) {
    return Promise.all(promises);
  };
  axios.spread = spread;
  axios.isAxiosError = isAxiosError;
  axios.mergeConfig = mergeConfig;
  axios.AxiosHeaders = AxiosHeaders$1;
  axios.formToJSON = (thing) => formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
  axios.getAdapter = adapters.getAdapter;
  axios.HttpStatusCode = HttpStatusCode$1;
  axios.default = axios;
  const baseURL = "http://localhost:8080";
  const myAxios = axios.create({
    baseURL,
    timeout: 1e4
  });
  myAxios.interceptors.request.use(
    (config) => {
      config.headers["Content-Type"] = "application/json;charset=UTF-8";
      const token = uni.getStorageSync("token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      formatAppLog("error", "at utils/request.js:23", "请求异常:", error);
      return Promise.reject(error);
    }
  );
  myAxios.interceptors.response.use(
    (response) => {
      const res = response.data;
      if (res.code !== 1 && res.code !== 0) {
        uni.showToast({
          title: res.message || "请求失败",
          icon: "none"
        });
        return Promise.reject(new Error(res.message || "请求失败"));
      }
      return res;
    },
    (error) => {
      formatAppLog("error", "at utils/request.js:42", "响应异常:", error.message);
      uni.showToast({
        title: "请求失败，请稍后重试",
        icon: "none"
      });
      return Promise.reject(error);
    }
  );
  const loginUser = async (data) => {
    return myAxios.post("/login", data);
  };
  const resetPassword$1 = async (data) => {
    return myAxios.put("/system/user/profile/updatePwd", data);
  };
  const sendCodeRegister = async (data) => {
    return myAxios.post("/captchaImage", data);
  };
  const _sfc_main$t = {
    data() {
      return {
        username: "",
        password: "",
        isLoading: false
      };
    },
    methods: {
      ToForget() {
        uni.navigateTo({
          url: "/pages/login/forget"
        });
      },
      // 登录
      async handleLogin(e) {
        e.preventDefault();
        if (this.isLoading)
          return;
        this.isLoading = true;
        if (!this.username || !this.password) {
          uni.showToast({
            title: "账号和密码不能为空",
            icon: "none"
          });
          this.isLoading = false;
          return;
        }
        if (this.username === "admin" && this.password === "123456") {
          uni.showToast({
            title: "登录成功",
            icon: "success"
          });
          uni.switchTab({
            url: "/pages/home/home",
            complete: () => {
              this.isLoading = false;
            }
          });
        } else {
          uni.showToast({
            title: "账号或密码错误",
            icon: "none"
          });
          this.isLoading = false;
        }
        const data = {
          "username": this.username,
          "password": this.password
        };
        const res = await loginUser(data);
        if (res.code === 200 && res.data) {
          const backendToken = res.data.token;
          uni.setStorage({
            key: "token",
            data: backendToken,
            success: function() {
              formatAppLog("log", "at pages/login/login.vue:93", "Token 存储成功");
            },
            fail: function(err) {
              formatAppLog("error", "at pages/login/login.vue:96", "Token 存储失败:", err);
            }
          });
          uni.showToast({
            title: "登录成功",
            icon: "success"
          });
          uni.switchTab({
            url: "/pages/home/home",
            complete: () => {
              this.isLoading = false;
            }
          });
        } else {
          uni.showToast({
            title: "账号或密码错误",
            icon: "none"
          });
          this.isLoading = false;
        }
      }
    }
  };
  function _sfc_render$s(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "back" }, [
      vue.createElementVNode(
        "form",
        {
          class: "form",
          onSubmit: _cache[4] || (_cache[4] = (...args) => $options.handleLogin && $options.handleLogin(...args))
        },
        [
          vue.createElementVNode("text", { class: "title" }, "登 录"),
          vue.createElementVNode("view", { class: "input-style" }, [
            vue.createElementVNode("view", null, [
              vue.createElementVNode("i", { class: "iconfont icon-user" })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                type: "text",
                placeholder: "请输入你的账号",
                class: "in",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.username = $event)
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.username]
            ])
          ]),
          vue.createElementVNode("view", { class: "input-style" }, [
            vue.createElementVNode("view", null, [
              vue.createElementVNode("i", { class: "iconfont icon-mima" })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                type: "password",
                placeholder: "请输入你的密码",
                class: "in",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.password = $event)
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.password]
            ])
          ]),
          vue.createElementVNode("text", {
            onClick: _cache[2] || (_cache[2] = (...args) => $options.ToForget && $options.ToForget(...args)),
            class: "forget"
          }, "忘记密码"),
          vue.createElementVNode("view", {
            class: "btn",
            type: "submit",
            disabled: $data.isLoading,
            onClick: _cache[3] || (_cache[3] = (...args) => $options.handleLogin && $options.handleLogin(...args))
          }, vue.toDisplayString($data.isLoading ? "登录中..." : "登 录"), 9, ["disabled"])
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesLoginLogin = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["render", _sfc_render$s], ["__scopeId", "data-v-e4e4508d"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/login/login.vue"]]);
  const _sfc_main$s = {
    data() {
      return {
        account: "",
        password: "",
        confirmPassword: "",
        email: "",
        verificationCode: "",
        isSendingCode: false,
        countdown: 60,
        timer: null
      };
    },
    computed: {
      isEmailValid() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
      }
    },
    methods: {
      async sendVerificationCode() {
        if (!this.isEmailValid) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none"
          });
          this.$refs.emailInput.focus();
          return;
        }
        const res = await sendCodeRegister(this.email);
        if (res.code === 200 && res.data) {
          this.isSendingCode = true;
          this.timer = setInterval(() => {
            if (this.countdown > 0) {
              this.countdown--;
            } else {
              clearInterval(this.timer);
              this.isSendingCode = false;
              this.countdown = 60;
            }
          }, 1e3);
          uni.showToast({
            title: "发送验证码成功",
            icon: "success"
          });
        } else {
          uni.showToast({
            title: res.msg,
            icon: "none"
          });
        }
      },
      async register() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.account.trim() === "") {
          uni.showToast({
            title: "请输入账号",
            icon: "none"
          });
          this.$refs.accountInput.focus();
          return;
        }
        if (this.password.trim() === "") {
          uni.showToast({
            title: "请输入密码",
            icon: "none"
          });
          this.$refs.passwordInput.focus();
          return;
        }
        if (this.confirmPassword.trim() === "") {
          uni.showToast({
            title: "请再次输入密码",
            icon: "none"
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (this.password !== this.confirmPassword) {
          uni.showToast({
            title: "两次输入的密码不一致",
            icon: "none"
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (!emailRegex.test(this.email)) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none"
          });
          this.$refs.emailInput.focus();
          return;
        }
        if (this.verificationCode.trim() === "") {
          uni.showToast({
            title: "请输入验证码",
            icon: "none"
          });
          this.$refs.verificationCodeInput.focus();
          return;
        }
        const data = {
          username: this.account,
          password: this.password,
          email: this.email,
          code: this.verificationCode
        };
        const res = resetPassword(data);
        if (res.code === 200 && res.data) {
          uni.showToast({
            title: "注册成功",
            icon: "success"
          });
          this.account = "";
          this.newPassword = "";
          this.confirmPassword = "";
          this.email = "";
          this.verificationCode = "";
          uni.switchTab({
            url: "/pages/login/login"
          });
        } else {
          uni.showToast({
            title: res.msg,
            icon: "none"
          });
        }
      }
    },
    beforeDestroy() {
      if (this.timer) {
        clearInterval(this.timer);
      }
    }
  };
  function _sfc_render$r(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "back" }, [
      vue.createElementVNode("form", { class: "from" }, [
        vue.createElementVNode("text", { class: "title" }, "注 册"),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-user" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "text",
              placeholder: "请输入你的账号",
              class: "in",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.account = $event),
              ref: "accountInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.account]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-mima" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "password",
              placeholder: "请输入你的密码",
              class: "in",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.password = $event),
              ref: "passwordInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.password]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-mima" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "password",
              placeholder: "请再次输入你的密码",
              class: "in",
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.confirmPassword = $event),
              ref: "confirmPasswordInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.confirmPassword]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-youxiang" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "text",
              placeholder: "请输入你的邮箱号",
              class: "in",
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.email = $event),
              ref: "emailInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.email]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", {
              class: "iconfont icon-yanzhengma",
              style: { "font-size": "26px" }
            })
          ]),
          vue.createElementVNode("view", { class: "email" }, [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                type: "text",
                placeholder: "请输入验证码",
                class: "email_in",
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $data.verificationCode = $event),
                ref: "verificationCodeInput"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.verificationCode]
            ]),
            vue.createElementVNode(
              "text",
              {
                class: "send",
                onClick: _cache[5] || (_cache[5] = (...args) => $options.sendVerificationCode && $options.sendVerificationCode(...args))
              },
              vue.toDisplayString($data.isSendingCode ? `${$data.countdown}s 后重试` : "发 送"),
              1
              /* TEXT */
            )
          ])
        ]),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[6] || (_cache[6] = (...args) => $options.register && $options.register(...args))
        }, "注 册")
      ])
    ]);
  }
  const PagesLoginRegist = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["render", _sfc_render$r], ["__scopeId", "data-v-65b7b383"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/login/regist.vue"]]);
  const _sfc_main$r = {
    data() {
      return {
        account: "",
        newPassword: "",
        confirmPassword: "",
        email: "",
        verificationCode: "",
        isSendingCode: false,
        countdown: 60,
        timer: null
      };
    },
    computed: {
      isEmailValid() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
      }
    },
    methods: {
      // 发送验证码
      async sendVerificationCode() {
        if (!this.isEmailValid) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none"
          });
          this.$refs.emailInput.focus();
          return;
        }
        const res = await sendCodeRegister(this.email);
        if (res.code === 200 && res.data) {
          this.isSendingCode = true;
          this.timer = setInterval(() => {
            if (this.countdown > 0) {
              this.countdown--;
            } else {
              clearInterval(this.timer);
              this.isSendingCode = false;
              this.countdown = 60;
            }
          }, 1e3);
          uni.showToast({
            title: "发送验证码成功",
            icon: "success"
          });
        } else {
          uni.showToast({
            title: res.msg,
            icon: "none"
          });
        }
      },
      // 重置密码
      async resetPassword() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.account.trim() === "") {
          uni.showToast({
            title: "请输入账号",
            icon: "none"
          });
          this.$refs.accountInput.focus();
          return;
        }
        if (this.newPassword.trim() === "") {
          uni.showToast({
            title: "请输入新密码",
            icon: "none"
          });
          this.$refs.newPasswordInput.focus();
          return;
        }
        if (this.confirmPassword.trim() === "") {
          uni.showToast({
            title: "请再次输入新密码",
            icon: "none"
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (this.newPassword !== this.confirmPassword) {
          uni.showToast({
            title: "两次输入的密码不一致",
            icon: "none"
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (!emailRegex.test(this.email)) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none"
          });
          this.$refs.emailInput.focus();
          return;
        }
        if (this.verificationCode.trim() === "") {
          uni.showToast({
            title: "请输入验证码",
            icon: "none"
          });
          this.$refs.verificationCodeInput.focus();
          return;
        }
        const data = {
          username: this.account,
          password: this.newPassword,
          email: this.email,
          code: this.verificationCode
        };
        const res = resetPassword$1(data);
        if (res.code === 200 && res.data) {
          uni.showToast({
            title: "重置密码成功",
            icon: "success"
          });
          this.account = "";
          this.newPassword = "";
          this.confirmPassword = "";
          this.email = "";
          this.verificationCode = "";
          uni.switchTab({
            url: "/pages/login/login"
          });
        } else {
          uni.showToast({
            title: res.msg,
            icon: "none"
          });
        }
      }
    },
    beforeDestroy() {
      if (this.timer) {
        clearInterval(this.timer);
      }
    }
  };
  function _sfc_render$q(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "back" }, [
      vue.createElementVNode("form", { class: "from" }, [
        vue.createElementVNode("text", { class: "title" }, "重 置 密 码"),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-user" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "text",
              placeholder: "请输入你的账号",
              class: "in",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.account = $event),
              ref: "accountInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.account]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-mima" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "password",
              placeholder: "请输入你的新密码",
              class: "in",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.newPassword = $event),
              ref: "passwordInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.newPassword]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-mima" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "password",
              placeholder: "请再次输入你的新密码",
              class: "in",
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.confirmPassword = $event),
              ref: "confirmPasswordInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.confirmPassword]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-youxiang" })
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "text",
              placeholder: "请输入你的邮箱号",
              class: "in",
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.email = $event),
              ref: "emailInput"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.email]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-style" }, [
          vue.createElementVNode("view", null, [
            vue.createElementVNode("i", { class: "iconfont icon-yanzhengma" })
          ]),
          vue.createElementVNode("view", { class: "email" }, [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                type: "text",
                placeholder: "请输入验证码",
                class: "email_in",
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $data.verificationCode = $event),
                ref: "verificationCodeInput"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.verificationCode]
            ]),
            vue.createElementVNode(
              "text",
              {
                class: "send",
                onClick: _cache[5] || (_cache[5] = (...args) => $options.sendVerificationCode && $options.sendVerificationCode(...args))
              },
              vue.toDisplayString($data.isSendingCode ? `${$data.countdown}s 后重试` : "发 送"),
              1
              /* TEXT */
            )
          ])
        ]),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[6] || (_cache[6] = (...args) => $options.resetPassword && $options.resetPassword(...args))
        }, "重 置 密 码")
      ])
    ]);
  }
  const PagesLoginForget = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["render", _sfc_render$q], ["__scopeId", "data-v-79044ba6"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/login/forget.vue"]]);
  const _sfc_main$q = {
    props: {
      navTitle: {
        type: String,
        default: "默认标题"
      }
    },
    data() {
      return {
        statusBarHeight: 0,
        // 状态栏高度
        navBarHeight: 40
        // 导航栏总高度
      };
    },
    mounted() {
      const systemInfo = uni.getSystemInfoSync();
      this.statusBarHeight = systemInfo.statusBarHeight;
    },
    methods: {
      // 可以在这里添加其他与导航栏计算相关的函数
    }
  };
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "navbar",
        style: vue.normalizeStyle({ height: $data.navBarHeight + "px", paddingTop: $data.statusBarHeight + "px" })
      },
      [
        vue.createElementVNode(
          "text",
          null,
          vue.toDisplayString($props.navTitle),
          1
          /* TEXT */
        )
      ],
      4
      /* STYLE */
    );
  }
  const NavBar = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$p], ["__scopeId", "data-v-2202255b"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/components/NavBar.vue"]]);
  const _sfc_main$p = {
    components: {
      NavBar
    },
    data() {
      return {
        newsList: [
          {
            id: 1,
            title: "现代农业发展新趋势",
            summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
            imageUrl: "/static/1.png"
          },
          {
            id: 2,
            title: "现代农业发展新趋势",
            summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
            imageUrl: "/static/1.png"
          },
          {
            id: 3,
            title: "现代农业发展新趋势",
            summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
            imageUrl: "/static/1.png"
          },
          {
            id: 4,
            title: "现代农业发展新趋势",
            summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
            imageUrl: "/static/1.png"
          }
          // 其他新闻数据...
        ],
        searchKeyword: "",
        filteredNews: []
      };
    },
    created() {
      this.filteredNews = this.newsList;
    },
    methods: {
      clearSearch() {
        this.searchKeyword = "";
        this.filterNews();
      },
      handleSearchInput() {
        this.filterNews();
      },
      filterNews() {
        if (this.searchKeyword) {
          this.filteredNews = this.newsList.filter((news) => {
            return news.title.includes(this.searchKeyword) || news.summary.includes(this.searchKeyword);
          });
        } else {
          this.filteredNews = this.newsList;
        }
      },
      goToNewsDetail(news) {
        uni.navigateTo({
          url: `/pages/home/newsDetail?id=${news.id}`
          // 假设新闻详情页路径为 /pages/news/detail
        });
      }
    }
  };
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 增强导航栏样式 "),
        vue.createVNode(_component_NavBar, {
          "nav-title": "新闻资讯",
          "show-back": false
        }),
        vue.createElementVNode("view", { class: "container" }, [
          vue.createCommentVNode(" 搜索框样式升级 "),
          vue.createElementVNode("view", { class: "search-container" }, [
            vue.createElementVNode("view", { class: "search-box" }, [
              vue.createElementVNode("text"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.searchKeyword = $event),
                  placeholder: "请输入关键词搜索",
                  "placeholder-class": "placeholder-style",
                  onInput: _cache[1] || (_cache[1] = (...args) => $options.handleSearchInput && $options.handleSearchInput(...args))
                },
                null,
                544
                /* NEED_HYDRATION, NEED_PATCH */
              ), [
                [vue.vModelText, $data.searchKeyword]
              ]),
              $data.searchKeyword ? (vue.openBlock(), vue.createElementBlock("text", {
                key: 0,
                onClick: _cache[2] || (_cache[2] = (...args) => $options.clearSearch && $options.clearSearch(...args))
              }, "X")) : vue.createCommentVNode("v-if", true)
            ])
          ]),
          vue.createCommentVNode(" 新闻列表视觉优化 "),
          vue.createElementVNode("scroll-view", {
            "scroll-y": "",
            class: "news-scroll"
          }, [
            vue.createElementVNode("view", { class: "news-list" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.filteredNews, (news) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "news-card",
                    key: news.id,
                    onClick: ($event) => $options.goToNewsDetail(news),
                    onTouchstart: _cache[3] || (_cache[3] = (...args) => _ctx.handleTouchStart && _ctx.handleTouchStart(...args)),
                    onTouchend: _cache[4] || (_cache[4] = (...args) => _ctx.handleTouchEnd && _ctx.handleTouchEnd(...args))
                  }, [
                    vue.createElementVNode("image", {
                      src: news.imageUrl,
                      mode: "aspectFill",
                      class: "news-image"
                    }, null, 8, ["src"]),
                    vue.createElementVNode("view", { class: "news-content" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "news-title" },
                        vue.toDisplayString(news.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "news-summary" },
                        vue.toDisplayString(news.summary),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "news-footer" }, [
                        vue.createElementVNode("text", { class: "read-more" }, "阅读全文"),
                        vue.createElementVNode("text", { class: "news-time" }, "3小时前")
                      ])
                    ])
                  ], 40, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])
        ])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["render", _sfc_render$o], ["__scopeId", "data-v-07e72d3c"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/home/home.vue"]]);
  const _sfc_main$o = {
    components: {},
    data() {
      return {
        news: {}
        // 存储新闻详情数据
      };
    },
    onLoad(options) {
      const newsId = parseInt(options.id);
      this.fetchNewsDetail(newsId);
    },
    methods: {
      fetchNewsDetail(newsId) {
        const allNews = [
          {
            id: 1,
            title: "现代农业发展新趋势",
            summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
            body: "详细内容：近年来，现代农业取得了快速发展，特别是在智慧农业领域，技术的应用使得农业生产效率得到了提升。物联网、人工智能、大数据等技术的结合，正在推动农业现代化进程...",
            imageUrl: "/static/1.png",
            time: "2025-02-16 12:00"
          },
          {
            id: 2,
            title: "数字化转型带来的商业革命",
            summary: "数字技术正在打破传统商业模式，创造新的商机...",
            body: "详细内容：在全球范围内，数字化转型成为推动经济发展的主要力量。通过技术创新，企业能够更好地适应市场需求和消费者偏好，进行更加精细化的经营管理...",
            imageUrl: "/static/2.png",
            time: "2025-02-16 14:30"
          }
          // 其他新闻数据...
        ];
        this.news = allNews.find((news) => news.id == newsId) || {};
      }
    }
  };
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("image", {
        src: $data.news.imageUrl,
        mode: "aspectFill",
        class: "news-image"
      }, null, 8, ["src"]),
      vue.createElementVNode("view", { class: "news-detail-container" }, [
        vue.createElementVNode("view", { class: "news-content" }, [
          vue.createElementVNode(
            "text",
            { class: "news-title" },
            vue.toDisplayString($data.news.title),
            1
            /* TEXT */
          ),
          vue.createTextVNode(),
          vue.createElementVNode("br"),
          vue.createElementVNode(
            "text",
            { class: "news-summary" },
            vue.toDisplayString($data.news.summary),
            1
            /* TEXT */
          ),
          vue.createElementVNode("br"),
          vue.createElementVNode(
            "text",
            { class: "news-body" },
            vue.toDisplayString($data.news.body),
            1
            /* TEXT */
          ),
          vue.createElementVNode("view", { class: "news-footer" }, [
            vue.createElementVNode(
              "text",
              { class: "news-time" },
              "发布于：" + vue.toDisplayString($data.news.time),
              1
              /* TEXT */
            )
          ])
        ])
      ])
    ]);
  }
  const PagesHomeNewsDetail = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__scopeId", "data-v-1e13f979"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/home/newsDetail.vue"]]);
  const _imports_0$2 = "/static/farm.mp4";
  const _sfc_main$n = {};
  function _sfc_render$m(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("cover-view", { class: "video-monitor" }, [
      vue.createCommentVNode(" 这里模拟视频画面，实际使用时可替换为 video 组件 "),
      vue.createElementVNode("video", {
        src: _imports_0$2,
        controls: ""
      })
    ]);
  }
  const videoMonitor = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__scopeId", "data-v-79e02cba"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/components/videoMonitor.vue"]]);
  const _sfc_main$m = {
    props: {
      pestScienceData: {
        type: Array,
        default: () => []
      }
    },
    data() {
      return {
        searchQuery: "",
        filteredPests: this.pestScienceData
      };
    },
    watch: {
      pestScienceData: {
        immediate: true,
        handler(newVal) {
          this.filteredPests = newVal;
        }
      }
    },
    methods: {
      goToDetail(id) {
        uni.navigateTo({
          url: `/pages/center/scienceDatail?id=${id}`
        });
      },
      searchPests() {
        const query = this.searchQuery.trim().toLowerCase();
        this.filteredPests = this.pestScienceData.filter(
          (pest) => pest.name.toLowerCase().includes(query) || pest.description.toLowerCase().includes(query)
        );
      }
    }
  };
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "pest-science" }, [
      vue.createElementVNode("view", { class: "search-bar" }, [
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            type: "text",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.searchQuery = $event),
            placeholder: "搜索害虫...",
            onInput: _cache[1] || (_cache[1] = (...args) => $options.searchPests && $options.searchPests(...args))
          },
          null,
          544
          /* NEED_HYDRATION, NEED_PATCH */
        ), [
          [vue.vModelText, $data.searchQuery]
        ])
      ]),
      vue.createElementVNode("view", { class: "pest-content-wrapper" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.filteredPests, (pest, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "pest-content",
              key: index,
              onClick: ($event) => $options.goToDetail(pest.id)
            }, [
              vue.createElementVNode("view", { class: "pest-image" }, [
                vue.createElementVNode("image", {
                  src: pest.imageUrl,
                  mode: "aspectFill"
                }, null, 8, ["src"])
              ]),
              vue.createElementVNode("view", { class: "pest-info" }, [
                vue.createElementVNode(
                  "view",
                  { class: "pest-name" },
                  vue.toDisplayString(pest.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "pest-description" },
                  vue.toDisplayString(pest.description),
                  1
                  /* TEXT */
                )
              ])
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesCenterScience = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-7d5b8b3d"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/center/science.vue"]]);
  const _imports_0$1 = "/static/1.png";
  const _sfc_main$l = {
    components: {
      videoMonitor,
      NavBar,
      PestScience: PagesCenterScience
    },
    data() {
      return {
        pageLoading: true,
        current: 0,
        is: true,
        tabs: [
          { name: "主页", id: "main" },
          { name: "害虫科普", id: "pest" }
        ],
        pestScienceData: [
          {
            id: "002",
            name: "蚜虫",
            latinName: "Aphidoidea",
            description: "蚜虫又称腻虫、蜜虫，是一类植食性昆虫...",
            imageUrl: "/static/aphid.jpg",
            images: ["/static/aphid.jpg"],
            morphology: "体长1-7毫米，体型较小，多为卵圆形或梨形，体色多样...",
            harm: "以刺吸式口器吸食植物汁液，导致植物生长发育不良，严重时造成死亡...",
            prevention: ["生物防治：利用瓢虫等天敌", "化学防治：喷洒高效低毒农药", "物理防治：设置黄板诱捕"],
            habits: {
              分布区域: "全球广泛分布",
              活动时间: "全天活动，以晴天为主",
              繁殖周期: "年繁殖10-20代",
              越冬方式: "以卵或成虫形式越冬"
            }
          },
          {
            id: "003",
            name: "红蜘蛛",
            latinName: "Tetranychus cinnabarinus",
            description: "红蜘蛛，又名棉红蜘蛛，俗称大蜘蛛...",
            imageUrl: "/static/red-spider.jpg",
            images: ["/static/red-spider.jpg"],
            morphology: "雌成螨体长0.4-0.5毫米，呈椭圆形，体色鲜红...",
            harm: "以刺吸式口器吸食植物表皮细胞，造成叶片失绿、黄化、干枯...",
            prevention: ["农业防治：加强田间管理", "生物防治：利用捕食螨", "化学防治：喷施专门杀螨剂"],
            habits: {
              分布区域: "全国各地普遍分布",
              活动时间: "春夏秋三季活动频繁",
              繁殖周期: "15-20天一代",
              越冬方式: "以成年雌螨在杂草或土壤中越冬"
            }
          }
        ],
        latestNews: [
          { date: "2024-02-15", title: "发现害虫***" },
          { date: "2024-02-10", title: "发现新型害虫防治方法" },
          { date: "2024-02-05", title: "设备添加功能优化升级" },
          { date: "2024-02-05", title: "设备添加功能优化升级" },
          { date: "2024-02-05", title: "设备添加功能优化升级" },
          { date: "2024-02-05", title: "设备添加功能优化升级" },
          { date: "2024-02-05", title: "设备添加功能优化升级" },
          { date: "2024-02-05", title: "设备添加功能优化升级" }
        ],
        currentNewsIndex: 0
      };
    },
    mounted() {
      setTimeout(() => {
        this.pageLoading = false;
      }, 800);
      this.startNewsSwitching();
    },
    methods: {
      switchTab(index) {
        this.current = index;
      },
      navigateToImageRecognition() {
        uni.navigateTo({ url: "/pages/center/identify" });
      },
      navigateToAddLiveDevice() {
        uni.navigateTo({ url: "/pages/center/addLiveDevice" });
      },
      startNewsSwitching() {
        setInterval(() => {
          this.currentNewsIndex = (this.currentNewsIndex + 1) % this.latestNews.length;
        }, 1500);
      }
    }
  };
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_load_more = vue.resolveComponent("uni-load-more");
    const _component_NavBar = vue.resolveComponent("NavBar");
    const _component_videoMonitor = vue.resolveComponent("videoMonitor");
    const _component_PestScience = vue.resolveComponent("PestScience");
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      vue.createCommentVNode(" 全局加载遮罩 "),
      $data.pageLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-mask"
      }, [
        vue.createVNode(_component_uni_load_more, { status: "loading" })
      ])) : vue.createCommentVNode("v-if", true),
      vue.createVNode(_component_NavBar, {
        "nav-title": "农田害虫",
        "show-back": false
      }),
      vue.createElementVNode("view", { class: "tab-bar" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.tabs, (tab, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: index,
              class: vue.normalizeClass(["tab-item", $data.current === index ? "active" : ""]),
              onClick: ($event) => $options.switchTab(index)
            }, vue.toDisplayString(tab.name), 11, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createCommentVNode(" 主页内容 "),
      $data.current === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "tab-content"
      }, [
        vue.createElementVNode("view", { class: "component-container" }, [
          $data.is ? (vue.openBlock(), vue.createBlock(_component_videoMonitor, { key: 0 })) : (vue.openBlock(), vue.createElementBlock("img", {
            key: 1,
            onClick: _cache[0] || (_cache[0] = ($event) => $data.is = true),
            src: _imports_0$1,
            class: "video-placeholder"
          }))
        ]),
        vue.createElementVNode("view", { class: "nav-buttons" }, [
          vue.createElementVNode("button", {
            onClick: _cache[1] || (_cache[1] = (...args) => $options.navigateToImageRecognition && $options.navigateToImageRecognition(...args)),
            class: "action-btn"
          }, " 图片识别 "),
          vue.createElementVNode("button", {
            onClick: _cache[2] || (_cache[2] = (...args) => $options.navigateToAddLiveDevice && $options.navigateToAddLiveDevice(...args)),
            class: "action-btn"
          }, " 添加设备 ")
        ]),
        vue.createElementVNode("view", { class: "latest-news" }, [
          vue.createElementVNode("h2", null, "最新动态"),
          vue.createElementVNode("view", { class: "news-list" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.latestNews, (news, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["news-item", { "active-news": index === $data.currentNewsIndex }])
                  },
                  [
                    vue.createElementVNode(
                      "text",
                      { class: "news-date" },
                      vue.toDisplayString(news.date),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "news-title" },
                      vue.toDisplayString(news.title),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" 害虫科普内容 "),
      $data.current === 1 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "tab-content"
      }, [
        vue.createElementVNode("view", { class: "slogan" }, [
          vue.createElementVNode("h3", null, "了解常见害虫，采取有效防治措施")
        ]),
        vue.createVNode(_component_PestScience, { pestScienceData: $data.pestScienceData }, null, 8, ["pestScienceData"])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesCenterCenter = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__scopeId", "data-v-3f122818"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/center/center.vue"]]);
  const _sfc_main$k = {
    data() {
      return {
        selectedImage: "",
        recognitionResult: "",
        isLoading: false,
        zoomAnimation: {},
        fadeAnimation: {}
      };
    },
    methods: {
      chooseImage() {
        uni.chooseImage({
          count: 1,
          success: async (res) => {
            this.selectedImage = res.tempFilePaths[0];
            this.isLoading = true;
            this.createAnimations();
            await new Promise((resolve) => setTimeout(resolve, 1500));
            this.recognitionResult = {
              species: "蚜虫",
              confidence: 92,
              dangerLevel: 3,
              solution: "使用吡虫啉喷雾，及时清除病叶"
            };
            this.isLoading = false;
          }
        });
      },
      createAnimations() {
        this.zoomAnimation = uni.createAnimation({
          duration: 800,
          timingFunction: "ease"
        }).scale(0.95).step().export();
        this.fadeAnimation = uni.createAnimation({
          duration: 1e3,
          timingFunction: "ease"
        }).opacity(1).step().export();
      }
    }
  };
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    return vue.openBlock(), vue.createElementBlock("view", { class: "image-recognition-container" }, [
      vue.createCommentVNode(" 顶部说明区域 "),
      vue.createElementVNode("view", { class: "instruction-section" }, [
        vue.createElementVNode("view", { class: "step-item" }, [
          vue.createVNode(_component_uni_icons, {
            type: "camera",
            size: "24",
            color: "#4CAF50"
          }),
          vue.createElementVNode("text", null, "1. 上传图片")
        ]),
        vue.createElementVNode("view", { class: "step-item" }, [
          vue.createVNode(_component_uni_icons, {
            type: "search",
            size: "24",
            color: "#4CAF50"
          }),
          vue.createElementVNode("text", null, "2. 智能识别")
        ]),
        vue.createElementVNode("view", { class: "step-item" }, [
          vue.createVNode(_component_uni_icons, {
            type: "info",
            size: "24",
            color: "#4CAF50"
          }),
          vue.createElementVNode("text", null, "3. 查看结果")
        ])
      ]),
      vue.createCommentVNode(" 上传按钮 "),
      vue.createElementVNode("view", { class: "upload-section" }, [
        vue.createElementVNode("button", {
          class: "upload-btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.chooseImage && $options.chooseImage(...args))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "plus",
            size: "20",
            color: "#fff"
          }),
          vue.createTextVNode(" 上传害虫图片 ")
        ]),
        vue.createElementVNode("text", { class: "upload-tip" }, "支持jpg/png格式，最大5M")
      ]),
      vue.createCommentVNode(" 图片预览区域 "),
      $data.selectedImage ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "preview-card"
      }, [
        vue.createElementVNode("view", { class: "card-header" }, "图片预览"),
        vue.createElementVNode("image", {
          src: $data.selectedImage,
          mode: "aspectFill",
          class: "preview-image",
          animation: $data.zoomAnimation
        }, null, 8, ["src", "animation"]),
        vue.createCommentVNode(" 加载状态 "),
        $data.isLoading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "loading-overlay"
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "spinner-cycle",
            size: "36",
            color: "#fff",
            class: "loading-icon"
          }),
          vue.createElementVNode("text", null, "识别中...")
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 识别结果 "),
        $data.recognitionResult ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "result-section",
          animation: $data.fadeAnimation
        }, [
          vue.createElementVNode("view", { class: "result-title" }, [
            vue.createVNode(_component_uni_icons, {
              type: "checkmark",
              size: "20",
              color: "#4CAF50"
            }),
            vue.createTextVNode(" 识别结果 ")
          ]),
          vue.createElementVNode("view", { class: "result-content" }, [
            vue.createElementVNode("view", { class: "tag-group" }, [
              vue.createElementVNode("text", { class: "species-tag" }, "害虫种类：蚜虫"),
              vue.createElementVNode("text", { class: "confidence-tag" }, "置信度：92%")
            ]),
            vue.createElementVNode("view", { class: "detail-list" }, [
              vue.createElementVNode("view", { class: "detail-item" }, [
                vue.createElementVNode("text", { class: "label" }, "危害等级："),
                vue.createElementVNode("text", { class: "value danger" }, "★★★")
              ]),
              vue.createElementVNode("view", { class: "detail-item" }, [
                vue.createElementVNode("text", { class: "label" }, "防治建议："),
                vue.createElementVNode("text", { class: "value" }, "使用吡虫啉喷雾，及时清除病叶")
              ])
            ])
          ])
        ], 8, ["animation"])) : vue.createCommentVNode("v-if", true)
      ])) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" 历史记录入口 "),
      vue.createElementVNode("view", { class: "history-entry" }, [
        vue.createElementVNode("navigator", { url: "/pages/history/history" }, [
          vue.createElementVNode("text", null, "查看识别历史"),
          vue.createVNode(_component_uni_icons, {
            type: "arrowright",
            size: "16"
          })
        ])
      ])
    ]);
  }
  const PagesCenterIdentify = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__scopeId", "data-v-d5dd9ed4"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/center/identify.vue"]]);
  const _sfc_main$j = {
    components: {
      NavBar
    }
  };
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "add-live-device-page" }, [
      vue.createElementVNode("view", { class: "content" }, [
        vue.createElementVNode("text", null, "添加直播设备相关内容"),
        vue.createCommentVNode(" 这里可以添加输入设备信息的表单，例如设备名称、IP 地址等 "),
        vue.createElementVNode("form", null, [
          vue.createElementVNode("label", { for: "deviceName" }, "设备名称:"),
          vue.createElementVNode("input", {
            type: "text",
            id: "deviceName",
            placeholder: "输入设备名称"
          }),
          vue.createElementVNode("label", { for: "ipAddress" }, "IP 地址:"),
          vue.createElementVNode("input", {
            type: "text",
            id: "ipAddress",
            placeholder: "输入 IP 地址"
          }),
          vue.createElementVNode("button", { type: "submit" }, "提交")
        ])
      ])
    ]);
  }
  const PagesCenterAddLiveDevice = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__scopeId", "data-v-fe2915d1"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/center/addLiveDevice.vue"]]);
  const pestData = [
    {
      id: "001",
      name: "草地贪夜蛾",
      latinName: "Spodoptera frugiperda",
      images: [
        "/static/pests/001-1.jpg",
        "/static/pests/001-2.jpg"
      ],
      morphology: "成虫翅展32-40mm，前翅深棕色...",
      harm: "主要危害玉米、水稻等作物...",
      prevention: [
        "农业防治：及时清除田间杂草",
        "化学防治：使用氯虫苯甲酰胺等药剂",
        "生物防治：释放天敌昆虫"
      ],
      habits: {
        分布区域: "全国主要农业区",
        活动时间: "夜间活动",
        繁殖周期: "每年2-4代",
        越冬方式: "以蛹在土壤中越冬"
      }
    },
    {
      id: "002",
      name: "蚜虫",
      latinName: "Aphidoidea",
      description: "蚜虫又称腻虫、蜜虫，是一类植食性昆虫...",
      imageUrl: "/static/aphid.jpg",
      images: ["/static/aphid.jpg"],
      morphology: "体长1-7毫米，体型较小，多为卵圆形或梨形，体色多样...",
      harm: "以刺吸式口器吸食植物汁液，导致植物生长发育不良，严重时造成死亡...",
      prevention: ["生物防治：利用瓢虫等天敌", "化学防治：喷洒高效低毒农药", "物理防治：设置黄板诱捕"],
      habits: {
        分布区域: "全球广泛分布",
        活动时间: "全天活动，以晴天为主",
        繁殖周期: "年繁殖10-20代",
        越冬方式: "以卵或成虫形式越冬"
      }
    },
    {
      id: "003",
      name: "红蜘蛛",
      latinName: "Tetranychus cinnabarinus",
      description: "红蜘蛛，又名棉红蜘蛛，俗称大蜘蛛...",
      imageUrl: "/static/red-spider.jpg",
      images: ["/static/red-spider.jpg"],
      morphology: "雌成螨体长0.4-0.5毫米，呈椭圆形，体色鲜红...",
      harm: "以刺吸式口器吸食植物表皮细胞，造成叶片失绿、黄化、干枯...",
      prevention: ["农业防治：加强田间管理", "生物防治：利用捕食螨", "化学防治：喷施专门杀螨剂"],
      habits: {
        分布区域: "全国各地普遍分布",
        活动时间: "春夏秋三季活动频繁",
        繁殖周期: "15-20天一代",
        越冬方式: "以成年雌螨在杂草或土壤中越冬"
      }
    }
  ];
  const _sfc_main$i = {
    data() {
      return {
        pestDetail: {},
        loading: true
      };
    },
    onLoad(options) {
      const id = options.id;
      if (!id) {
        uni.showToast({
          title: "参数错误",
          icon: "none"
        });
        return;
      }
      this.loadDetail(id);
    },
    methods: {
      loadDetail(id) {
        this.loading = true;
        try {
          formatAppLog("log", "at pages/center/scienceDatail.vue:77", "Loading pest detail with id:", id);
          formatAppLog("log", "at pages/center/scienceDatail.vue:78", "Available pest data:", pestData);
          const detail = pestData.find((item) => item.id === id);
          if (detail) {
            this.pestDetail = {
              id: detail.id,
              name: detail.name || "未知害虫",
              latinName: detail.latinName || "",
              images: detail.images || [],
              morphology: detail.morphology || "暂无形态特征描述",
              harm: detail.harm || "暂无危害特点描述",
              prevention: detail.prevention || ["暂无防治方法"],
              habits: detail.habits || {}
            };
            uni.setNavigationBarTitle({ title: this.pestDetail.name });
          } else {
            uni.showToast({
              title: "未找到相关害虫信息",
              icon: "none"
            });
            setTimeout(() => {
              uni.navigateBack();
            }, 1500);
          }
        } catch (error) {
          formatAppLog("error", "at pages/center/scienceDatail.vue:103", "加载害虫详情失败:", error);
          uni.showToast({
            title: "加载失败",
            icon: "none"
          });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        } finally {
          this.loading = false;
        }
      }
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_load_more = vue.resolveComponent("uni-load-more");
    return vue.openBlock(), vue.createElementBlock("view", { class: "pest-detail" }, [
      vue.createCommentVNode(" 全局加载遮罩 "),
      $data.loading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-mask"
      }, [
        vue.createVNode(_component_uni_load_more, { status: "loading" })
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "detail-container"
      }, [
        vue.createCommentVNode(" 图片区域 "),
        vue.createElementVNode("view", { class: "detail-header" }, [
          vue.createElementVNode("swiper", {
            class: "detail-swiper",
            autoplay: "",
            circular: ""
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.pestDetail.images, (img, index) => {
                return vue.openBlock(), vue.createElementBlock("swiper-item", { key: index }, [
                  vue.createElementVNode("image", {
                    src: img,
                    mode: "aspectFill",
                    class: "swiper-img"
                  }, null, 8, ["src"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.createElementVNode(
            "view",
            { class: "pest-title" },
            vue.toDisplayString($data.pestDetail.name),
            1
            /* TEXT */
          ),
          vue.createElementVNode(
            "view",
            { class: "pest-latin" },
            "（" + vue.toDisplayString($data.pestDetail.latinName) + "）",
            1
            /* TEXT */
          )
        ]),
        vue.createCommentVNode(" 详细信息 "),
        vue.createElementVNode("view", { class: "detail-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, "形态特征"),
          vue.createElementVNode(
            "text",
            { class: "section-content" },
            vue.toDisplayString($data.pestDetail.morphology),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "detail-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, "危害特点"),
          vue.createElementVNode(
            "text",
            { class: "section-content" },
            vue.toDisplayString($data.pestDetail.harm),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "detail-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, "防治方法"),
          vue.createElementVNode("view", { class: "prevention-list" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.pestDetail.prevention, (method, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: "prevention-item"
                  },
                  vue.toDisplayString(index + 1) + ". " + vue.toDisplayString(method),
                  1
                  /* TEXT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ]),
        vue.createElementVNode("view", { class: "detail-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, "生活习性"),
          vue.createElementVNode("view", { class: "habit-grid" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.pestDetail.habits, (habit, key) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "habit-item",
                  key
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "habit-key" },
                    vue.toDisplayString(key) + "：",
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "habit-value" },
                    vue.toDisplayString(habit),
                    1
                    /* TEXT */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])
      ])
    ]);
  }
  const PagesCenterScienceDatail = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__scopeId", "data-v-84d8c407"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/center/scienceDatail.vue"]]);
  const _sfc_main$h = {
    data() {
      return {
        books: [
          {
            id: 1,
            title: "农作物种植与管理指南",
            cover: "https://example.com/book1.jpg"
          },
          {
            id: 2,
            title: "蔬菜栽培实用技术",
            cover: "https://example.com/book2.jpg"
          },
          {
            id: 3,
            title: "果树修剪与养护秘籍",
            cover: "https://example.com/book3.jpg"
          },
          {
            id: 4,
            title: "农田灌溉与节水技术",
            cover: "https://example.com/book4.jpg"
          },
          {
            id: 5,
            title: "农业病虫害绿色防控",
            cover: "https://example.com/book5.jpg"
          }
        ]
      };
    },
    computed: {
      adjustedBooks() {
        const remainder = this.books.length % 3;
        return remainder === 2 ? [...this.books, {
          isPlaceholder: true
        }] : this.books;
      }
    },
    methods: {
      shouldLeftAlign(index) {
        const total = this.books.length;
        return index >= total - total % 3 && index % 3 === 0;
      },
      shouldCenterAlign(index) {
        const total = this.books.length;
        return index >= total - total % 3 && index % 3 === 1;
      },
      handleBookClick(book) {
        if (!book.isPlaceholder) {
          uni.navigateTo({
            url: `/pages/instruction/bookdetail?id=${book.id}`
          });
        }
      }
    }
  };
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 书籍列表 "),
      vue.createElementVNode("view", { class: "bookshelf" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($options.adjustedBooks, (book, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: book.id || index,
              class: vue.normalizeClass(["book-item", {
                "left-align": $options.shouldLeftAlign(index),
                "center-align": $options.shouldCenterAlign(index),
                "placeholder-item": book.isPlaceholder
              }]),
              onClick: ($event) => $options.handleBookClick(book)
            }, [
              vue.createCommentVNode(" 书籍封面容器 "),
              !book.isPlaceholder ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "book-cover"
              }, [
                vue.createElementVNode("image", {
                  src: book.cover,
                  mode: "aspectFill",
                  class: "cover-image"
                }, null, 8, ["src"]),
                vue.createElementVNode(
                  "text",
                  { class: "book-title" },
                  vue.toDisplayString(book.title),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true)
            ], 10, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesInstructionBooks = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__scopeId", "data-v-a9d23cfa"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/books.vue"]]);
  const _sfc_main$g = {
    data() {
      return {
        articles: [
          {
            id: 1,
            title: "常见农田害虫及防治方法",
            summary: "本文介绍了几种常见的农田害虫及其有效的防治措施。",
            time: "2024-10-01"
          },
          {
            id: 2,
            title: "如何预防农田害虫滋生",
            summary: "分享了一些预防农田害虫滋生的实用技巧。",
            time: "2024-10-02"
          }
        ]
      };
    },
    methods: {
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/instruction/article_detail?id=${articleId}`
        });
      }
    }
  };
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($data.articles, (article) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            class: "article-item",
            key: article.id,
            onClick: ($event) => $options.goToArticleDetail(article.id)
          }, [
            vue.createElementVNode(
              "text",
              { class: "article-title" },
              vue.toDisplayString(article.title),
              1
              /* TEXT */
            ),
            vue.createElementVNode("br"),
            vue.createElementVNode(
              "text",
              { class: "article-summary" },
              vue.toDisplayString(article.summary),
              1
              /* TEXT */
            ),
            vue.createElementVNode("br"),
            vue.createElementVNode(
              "text",
              { class: "article-time" },
              vue.toDisplayString(article.time),
              1
              /* TEXT */
            )
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const PagesInstructionArticles = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-f030f117"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/articles.vue"]]);
  const _sfc_main$f = {
    data() {
      return {
        videos: [
          {
            id: 1,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "农田害虫防治视频教程",
            showImg: true,
            videoContext: null
          },
          {
            id: 1,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "农田害虫防治视频教程",
            showImg: true,
            videoContext: null
          },
          {
            id: 1,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "农田害虫防治视频教程",
            showImg: true,
            videoContext: null
          }
          // 其他视频数据...
        ]
      };
    },
    onShow() {
      this.resetAllVideos();
    },
    onHide() {
      this.pauseAllVideos();
    },
    methods: {
      playVideo(index) {
        this.videos.forEach((video, i) => {
          if (i !== index && video.videoContext) {
            video.videoContext.pause();
            video.videoContext.seek(0);
            video.showImg = true;
          }
        });
        const currentVideo = this.videos[index];
        currentVideo.showImg = false;
        if (!currentVideo.videoContext) {
          currentVideo.videoContext = uni.createVideoContext("video" + index, this);
        }
        currentVideo.videoContext.play();
      },
      pauseHandler(index) {
        this.videos[index].showImg = true;
        this.videos[index].videoContext.seek(0);
      },
      endHandler(index) {
        this.videos[index].showImg = true;
        this.videos[index].videoContext.seek(0);
      },
      pauseAllVideos() {
        this.videos.forEach((video) => {
          if (video.videoContext) {
            video.videoContext.pause();
            video.videoContext.seek(0);
            video.showImg = true;
          }
        });
      },
      resetAllVideos() {
        this.videos = this.videos.map((video) => ({
          ...video,
          showImg: true,
          videoContext: null
        }));
      }
    }
  };
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($data.videos, (video, index) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            class: "video-item",
            key: video.id
          }, [
            vue.withDirectives(vue.createElementVNode("image", {
              src: video.imgUrl,
              onClick: ($event) => $options.playVideo(index),
              mode: "aspectFill"
            }, null, 8, ["src", "onClick"]), [
              [vue.vShow, video.showImg]
            ]),
            vue.withDirectives(vue.createElementVNode("video", {
              src: video.url,
              id: "video" + index,
              controls: "",
              onPause: ($event) => $options.pauseHandler(index),
              onEnded: ($event) => $options.endHandler(index)
            }, null, 40, ["src", "id", "onPause", "onEnded"]), [
              [vue.vShow, !video.showImg]
            ]),
            vue.createElementVNode(
              "text",
              { class: "video-title" },
              vue.toDisplayString(video.title),
              1
              /* TEXT */
            )
          ]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const PagesInstructionVideos = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__scopeId", "data-v-16573309"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/videos.vue"]]);
  const getAi = async (data) => {
    return myAxios.post("/api/qa/ask", data);
  };
  const _sfc_main$e = {
    data() {
      return {
        question: "",
        chatHistory: [],
        isLoading: false,
        userAvatar: "/static/1.png",
        // 用户头像地址
        aiAvatar: "/static/logo.png",
        // AI 头像地址
        chatHistoryHeight: 0
      };
    },
    onLoad() {
      this.setChatHistoryHeight();
    },
    onResize() {
      this.setChatHistoryHeight();
    },
    methods: {
      setChatHistoryHeight() {
        const systemInfo = uni.getSystemInfoSync();
        const inputContainerHeight = 70;
        const padding = 40;
        this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding;
      },
      async askAI() {
        if (this.question.trim() === "") {
          uni.showToast({
            title: "请输入问题",
            icon: "none"
          });
          return;
        }
        this.isLoading = true;
        const timestamp = (/* @__PURE__ */ new Date()).toLocaleString();
        this.chatHistory.push({
          text: this.question,
          isUser: true,
          timestamp
        });
        const data = {
          question: this.question
        };
        const res = await getAi(data);
        if (res.code === 200 && res.data) {
          setTimeout(() => {
            const aiAnswer = res.data;
            this.chatHistory.push({
              text: aiAnswer,
              isUser: false,
              timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
            });
            this.isLoading = false;
            this.scrollToBottom();
          }, 1500);
        } else {
          setTimeout(() => {
            const aiAnswer = "服务器繁忙，请稍后再试";
            this.chatHistory.push({
              text: aiAnswer,
              isUser: false,
              timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
            });
            this.isLoading = false;
            this.scrollToBottom();
          }, 1500);
        }
      },
      scrollToBottom() {
        setTimeout(() => {
          const query = uni.createSelectorQuery().in(this);
          query.select(".chat-history").boundingClientRect((rect) => {
            if (rect) {
              uni.pageScrollTo({
                scrollTop: rect.height,
                duration: 300
              });
            }
          }).exec();
        }, 100);
      },
      copyToClipboard(text) {
        uni.setClipboardData({
          data: text,
          success() {
            uni.showToast({
              title: "复制成功",
              icon: "success"
            });
          },
          fail() {
            uni.showToast({
              title: "复制失败",
              icon: "none"
            });
          }
        });
      },
      formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        const now = /* @__PURE__ */ new Date();
        if (date.toDateString() === now.toDateString()) {
          return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          });
        } else {
          return date.toLocaleDateString();
        }
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "ai-qa-container" }, [
      vue.createCommentVNode(" 聊天历史区域 "),
      vue.createElementVNode(
        "scroll-view",
        {
          class: "chat-history",
          "scroll-y": "true",
          style: vue.normalizeStyle({ height: $data.chatHistoryHeight + "px" })
        },
        [
          vue.createCommentVNode(" 欢迎信息 "),
          $data.chatHistory.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "welcome-message"
          }, [
            vue.createElementVNode("text", null, "欢迎使用智能问答系统！在这里，您可以随时提出任何问题，我会尽力为您解答。")
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            style: { "margin": "0 15px" }
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.chatHistory, (message, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    class: vue.normalizeClass(["chat-message", { "user-message": message.isUser, "ai-message": !message.isUser }]),
                    key: index
                  },
                  [
                    vue.createElementVNode("view", { class: "avatar" }, [
                      vue.createElementVNode("image", {
                        src: message.isUser ? $data.userAvatar : $data.aiAvatar,
                        mode: "aspectFit"
                      }, null, 8, ["src"])
                    ]),
                    vue.createElementVNode("view", { class: "message-content" }, [
                      vue.createElementVNode("view", { class: "message-text" }, [
                        vue.createElementVNode(
                          "text",
                          null,
                          vue.toDisplayString(message.text),
                          1
                          /* TEXT */
                        )
                      ]),
                      vue.createElementVNode("view", { class: "message-meta" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "timestamp" },
                          vue.toDisplayString($options.formatTimestamp(message.timestamp)),
                          1
                          /* TEXT */
                        ),
                        !message.isUser ? (vue.openBlock(), vue.createElementBlock("button", {
                          key: 0,
                          onClick: ($event) => $options.copyToClipboard(message.text),
                          class: "copy-button"
                        }, "复 制", 8, ["onClick"])) : vue.createCommentVNode("v-if", true)
                      ])
                    ])
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ],
        4
        /* STYLE */
      ),
      vue.createCommentVNode(" 输入区域 "),
      vue.createElementVNode("view", { class: "input-container" }, [
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.question = $event),
            placeholder: "请输入你的问题"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $data.question]
        ]),
        vue.createElementVNode("button", {
          onClick: _cache[1] || (_cache[1] = (...args) => $options.askAI && $options.askAI(...args)),
          class: "ask-button"
        }, [
          !$data.isLoading ? (vue.openBlock(), vue.createElementBlock("text", { key: 0 }, "提问")) : vue.createCommentVNode("v-if", true),
          $data.isLoading ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "loading-spinner"
          })) : vue.createCommentVNode("v-if", true)
        ])
      ])
    ]);
  }
  const PagesInstructionAiQa = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-4ea21d94"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/ai-qa.vue"]]);
  const _sfc_main$d = {
    components: {
      Books: PagesInstructionBooks,
      Articles: PagesInstructionArticles,
      Videos: PagesInstructionVideos,
      AIQa: PagesInstructionAiQa,
      NavBar
    },
    data() {
      return {
        current: 0,
        tabs: ["books", "articles", "videos", "ai-qa"],
        componentMap: {
          books: "Books",
          articles: "Articles",
          videos: "Videos",
          "ai-qa": "AIQa"
        },
        swiperHeight: 500,
        scrollLeft: 0,
        pageLoading: true,
        // 页面首次加载状态
        loadedTabs: [0]
        // 已加载的标签页索引
      };
    },
    mounted() {
      setTimeout(() => {
        this.pageLoading = false;
      }, 500);
      uni.getSystemInfo().then((res) => {
        this.swiperHeight = res.windowHeight - 50;
      });
    },
    methods: {
      switchTab(index) {
        if (this.current === index)
          return;
        if (!this.loadedTabs.includes(index)) {
          this.loadedTabs.push(index);
        }
        this.current = index;
        this.calculateScrollPosition(index);
      },
      swiperChange(e) {
        const newIndex = e.detail.current;
        if (!this.loadedTabs.includes(newIndex)) {
          this.loadedTabs.push(newIndex);
        }
        this.current = newIndex;
        this.calculateScrollPosition(newIndex);
      },
      async calculateScrollPosition(index) {
        const query = uni.createSelectorQuery().in(this);
        let left = 0;
        for (let i = 0; i < index; i++) {
          await new Promise((resolve) => {
            query.select(`.tab-item:nth-child(${i + 1})`).boundingClientRect((res) => {
              left += res.width || 0;
              resolve();
            }).exec();
          });
        }
        const {
          windowWidth
        } = uni.getSystemInfoSync();
        this.scrollLeft = Math.max(0, left - windowWidth / 2);
      },
      getTabName(tab) {
        const map = {
          books: "书籍",
          articles: "文章",
          videos: "视频",
          "ai-qa": "AI问答"
        };
        return map[tab];
      }
    }
  };
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    const _component_uni_load_more = vue.resolveComponent("uni-load-more");
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createVNode(_component_NavBar, { "nav-title": "农事指示" }),
      vue.createElementVNode("scroll-view", {
        "scroll-x": "",
        class: "tab-bar",
        "scroll-left": $data.scrollLeft,
        "scroll-with-animation": ""
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.tabs, (tab, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: index,
              class: vue.normalizeClass(["tab-item", $data.current === index ? "active" : ""]),
              onClick: ($event) => $options.switchTab(index)
            }, vue.toDisplayString($options.getTabName(tab)), 11, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ], 8, ["scroll-left"]),
      vue.createCommentVNode(" 全局加载遮罩 "),
      $data.pageLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-mask"
      }, [
        vue.createVNode(_component_uni_load_more, { status: "loading" })
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("swiper", {
        current: $data.current,
        onChange: _cache[0] || (_cache[0] = (...args) => $options.swiperChange && $options.swiperChange(...args)),
        duration: 0,
        style: vue.normalizeStyle({ height: $data.swiperHeight + "px" })
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.tabs, (tab, index) => {
            return vue.openBlock(), vue.createElementBlock("swiper-item", { key: index }, [
              vue.createElementVNode("scroll-view", {
                "scroll-y": "",
                style: { "height": "100%" }
              }, [
                vue.createCommentVNode(" 按需加载组件 "),
                $data.loadedTabs.includes(index) ? (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent($data.componentMap[tab]), { key: 0 })) : (vue.openBlock(), vue.createElementBlock("view", {
                  key: 1,
                  class: "loading-container"
                }, [
                  vue.createVNode(_component_uni_load_more, { status: "loading" })
                ]))
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ], 44, ["current"])
    ]);
  }
  const PagesInstructionInstruction = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-ef339763"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/instruction.vue"]]);
  const _imports_0 = "/static/directory.svg";
  const _sfc_main$c = {
    data() {
      return {
        book: {
          id: null,
          cover: "",
          title: "",
          author: "",
          description: "",
          chapters: []
        },
        showTOC: false,
        currentChapter: -1,
        isReading: false
      };
    },
    onLoad(options) {
      const bookId = parseInt(options.id);
      const books = [
        {
          id: 1,
          cover: "https://example.com/book1-cover.jpg",
          title: "《农田害虫防治大全》",
          author: "张三",
          description: "新书的重心在于“构建一个光怪陆离却合理有趣的仙侠世界”，对于一个崭新世界基础构建，即人与精怪鬼魅如何共处人间，会比较花力气和心思。当然，“传统”仙侠的套路，也会有，也是必然是不可或缺的。",
          chapters: [
            {
              title: "第一章 惊蛰",
              content: "在农田中，有许多常见的害虫会对农作物造成危害。例如，蚜虫是一种体型较小的害虫……"
            },
            {
              title: "第二章：防治方法概述",
              content: "针对不同的害虫，有多种防治方法可供选择。物理防治方法包括使用防虫网、诱捕器等……"
            }
          ]
        },
        {
          id: 2,
          cover: "https://example.com/book2-cover.jpg",
          title: "《农事知识宝典》",
          author: "李四",
          description: "涵盖了丰富的农事知识，从种植到养殖，应有尽有。",
          chapters: [
            {
              title: "第一章：种植基础",
              content: "种植农作物需要掌握一些基础的知识，比如土壤的选择、肥料的使用等……"
            },
            {
              title: "第二章：养殖要点",
              content: "养殖过程中，要注意动物的饮食、居住环境等方面……"
            }
          ]
        }
      ];
      const foundBook = books.find((book) => book.id === bookId);
      if (foundBook) {
        this.book = foundBook;
      }
    },
    methods: {
      toggleTOC() {
        this.showTOC = !this.showTOC;
      },
      goToChapter(index) {
        this.currentChapter = index;
        this.showTOC = false;
        this.isReading = true;
      },
      prevChapter() {
        if (this.currentChapter > 0) {
          this.currentChapter--;
        }
      },
      nextChapter() {
        if (this.currentChapter < this.book.chapters.length - 1) {
          this.currentChapter++;
        }
      },
      startReading() {
        this.isReading = true;
        this.currentChapter = 0;
        this.showTOC = false;
      }
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 在容器上添加了背景渐变色 "),
        vue.createElementVNode("view", { class: "book-detail-container" }, [
          vue.createCommentVNode(" 优化目录按钮样式 "),
          vue.createElementVNode("button", {
            class: "toc-button",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.toggleTOC && $options.toggleTOC(...args))
          }, [
            vue.createElementVNode("img", {
              src: _imports_0,
              alt: ""
            })
          ]),
          vue.createCommentVNode(" 目录列表添加滚动和阴影 "),
          $data.showTOC ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "toc-list"
          }, [
            vue.createElementVNode("scroll-view", {
              "scroll-y": "",
              class: "toc-scroll"
            }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.book.chapters, (chapter, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: index,
                    class: vue.normalizeClass(["toc-item", { active: $data.currentChapter === index }]),
                    onClick: ($event) => $options.goToChapter(index)
                  }, [
                    vue.createElementVNode(
                      "text",
                      { class: "chapter-index" },
                      "第" + vue.toDisplayString(index + 1) + "章",
                      1
                      /* TEXT */
                    ),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(chapter.title),
                      1
                      /* TEXT */
                    )
                  ], 10, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 添加书籍内容区域的卡片式设计 "),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["book-content", { "hide-before-read": !$data.isReading }])
            },
            [
              vue.createCommentVNode(" 封面添加阴影和悬停效果 "),
              !$data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "cover-wrapper"
              }, [
                vue.createElementVNode("image", {
                  src: $data.book.cover,
                  mode: "aspectFit",
                  class: "book-cover"
                }, null, 8, ["src"])
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 书籍信息排版优化 "),
              !$data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "book-meta"
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "book-title" },
                  vue.toDisplayString($data.book.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "book-author" },
                  vue.toDisplayString($data.book.author),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "divider" }),
                vue.createElementVNode(
                  "text",
                  { class: "book-description" },
                  vue.toDisplayString($data.book.description),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              !$data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 2,
                class: "star_btn",
                onClick: _cache[1] || (_cache[1] = (...args) => $options.startReading && $options.startReading(...args))
              }, "开始阅读")) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 章节内容卡片式设计 "),
              $data.currentChapter >= 0 && $data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 3,
                class: "chapter-card"
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "chapter-title" },
                  vue.toDisplayString($data.book.chapters[$data.currentChapter].title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("scroll-view", {
                  "scroll-y": "",
                  class: "chapter-scroll"
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "chapter-text" },
                    vue.toDisplayString($data.book.chapters[$data.currentChapter].content),
                    1
                    /* TEXT */
                  )
                ])
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 页码显示样式优化 "),
              $data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 4,
                class: "pagination"
              }, [
                vue.createElementVNode("view", { class: "page-indicator" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "current" },
                    vue.toDisplayString($data.currentChapter + 1),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("text", { class: "separator" }, "/"),
                  vue.createElementVNode(
                    "text",
                    { class: "total" },
                    vue.toDisplayString($data.book.chapters.length),
                    1
                    /* TEXT */
                  )
                ])
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 翻页按钮样式升级 "),
              $data.isReading ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 5,
                class: "action-buttons"
              }, [
                vue.createElementVNode("button", {
                  class: "btn prev-btn",
                  onClick: _cache[2] || (_cache[2] = (...args) => $options.prevChapter && $options.prevChapter(...args)),
                  disabled: $data.currentChapter === 0
                }, [
                  vue.createElementVNode("text", { class: "iconfont icon-arrow-left" }),
                  vue.createTextVNode(" 上一章 ")
                ], 8, ["disabled"]),
                vue.createElementVNode("button", {
                  class: "btn next-btn",
                  onClick: _cache[3] || (_cache[3] = (...args) => $options.nextChapter && $options.nextChapter(...args)),
                  disabled: $data.currentChapter === $data.book.chapters.length - 1
                }, [
                  vue.createTextVNode(" 下一章 "),
                  vue.createElementVNode("text", { class: "iconfont icon-arrow-right" })
                ], 8, ["disabled"])
              ])) : vue.createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          )
        ])
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const PagesInstructionBookdetail = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-a7f6e099"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/bookdetail.vue"]]);
  const _sfc_main$b = {
    data() {
      return {
        article: {
          id: null,
          title: "",
          summary: "",
          time: "",
          content: ""
        }
      };
    },
    onLoad(options) {
      const articleId = parseInt(options.id);
      const articles = [
        {
          id: 1,
          title: "常见农田害虫及防治方法",
          summary: "本文介绍了几种常见的农田害虫及其有效的防治措施。",
          time: "2024-10-01",
          content: "在农田中，常见的害虫有蚜虫、蝗虫等。对于蚜虫，可以使用生物防治方法，例如引入蚜虫的天敌瓢虫。而对于蝗虫，可以采用化学防治，使用合适的杀虫剂进行喷洒。同时，保持农田的清洁和合理的种植密度也有助于减少害虫的滋生。"
        },
        {
          id: 2,
          title: "如何预防农田害虫滋生",
          summary: "分享了一些预防农田害虫滋生的实用技巧。",
          time: "2024-10-02",
          content: "预防农田害虫滋生可以从多个方面入手。首先，要选择抗虫品种的种子进行种植。其次，定期清理农田中的杂草和残株，减少害虫的栖息地。另外，合理施肥和灌溉，增强农作物的抵抗力也是非常重要的。还可以采用轮作的方式，破坏害虫的生存环境。"
        }
      ];
      this.article = articles.find((article) => article.id === articleId);
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "article-detail" }, [
      vue.createElementVNode(
        "text",
        { class: "article-detail-title" },
        vue.toDisplayString($data.article.title),
        1
        /* TEXT */
      ),
      vue.createElementVNode("br"),
      vue.createElementVNode(
        "text",
        { class: "article-detail-time" },
        vue.toDisplayString($data.article.time),
        1
        /* TEXT */
      ),
      vue.createElementVNode("br"),
      vue.createElementVNode(
        "text",
        { class: "article-detail-content" },
        vue.toDisplayString($data.article.content),
        1
        /* TEXT */
      )
    ]);
  }
  const PagesInstructionArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__scopeId", "data-v-103a729d"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/instruction/article_detail.vue"]]);
  const _sfc_main$a = {
    components: {
      NavBar
    },
    data() {
      return {
        articles: [
          {
            id: 1,
            title: "第一篇文章标题",
            summary: "这是第一篇文章的简要内容。",
            publishTime: "2024-10-01"
          },
          {
            id: 2,
            title: "第二篇文章标题",
            summary: "这是第二篇文章的简要内容。",
            publishTime: "2024-10-02"
          }
        ]
      };
    },
    methods: {
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/community/articleDetail?id=${articleId}`
        });
      },
      goToPublishPage() {
        uni.navigateTo({
          url: "/pages/community/12"
        });
      }
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", null, [
          vue.createVNode(_component_NavBar, { "nav-title": "社区" }),
          vue.createElementVNode("view", { class: "container" }, [
            vue.createCommentVNode(" 文章列表 "),
            vue.createElementVNode("view", { class: "article-list" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.articles, (article) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "article-item",
                    key: article.id,
                    onClick: ($event) => $options.goToArticleDetail(article.id)
                  }, [
                    vue.createElementVNode(
                      "view",
                      { class: "article-title" },
                      vue.toDisplayString(article.title),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "view",
                      { class: "article-summary" },
                      vue.toDisplayString(article.summary),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "view",
                      { class: "article-time" },
                      vue.toDisplayString(article.publishTime),
                      1
                      /* TEXT */
                    )
                  ], 8, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            vue.createCommentVNode(" 发布文章按钮 "),
            vue.createElementVNode("button", {
              class: "publish-button",
              onClick: _cache[0] || (_cache[0] = (...args) => $options.goToPublishPage && $options.goToPublishPage(...args))
            }, [
              vue.createElementVNode("i", { class: "iconfont icon-yongyan" })
            ])
          ])
        ]),
        vue.createCommentVNode(" 导航栏 "),
        vue.createCommentVNode(" 使用导航栏组件并传递标题文字 ")
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const PagesCommunityCommunity = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-a6ef5318"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/community/community.vue"]]);
  const _sfc_main$9 = {
    data() {
      return {
        article: {
          title: "示例文章标题",
          content: "这是一篇示例文章的内容，包含了一些关于农事的相关信息，例如如何种植农作物、如何防治病虫害等。",
          isLiked: false,
          likes: 0,
          isCollected: false,
          comments: []
        },
        showCommentBox: false,
        newComment: ""
      };
    },
    methods: {
      likeArticle() {
        if (this.article.isLiked) {
          this.article.likes--;
        } else {
          this.article.likes++;
        }
        this.article.isLiked = !this.article.isLiked;
      },
      showCommentInput() {
        this.showCommentBox = true;
      },
      submitComment() {
        if (this.newComment.trim()) {
          this.article.comments.push(this.newComment);
          this.newComment = "";
          this.showCommentBox = false;
        }
      },
      toggleCollect() {
        this.article.isCollected = !this.article.isCollected;
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "article-content" }, [
        vue.createElementVNode(
          "view",
          { class: "article-title" },
          vue.toDisplayString($data.article.title),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "article-meta" }, [
          vue.createElementVNode("text", { class: "read-count" }, "阅读 1.2k"),
          vue.createElementVNode("text", { class: "publish-time" }, "2023-08-18")
        ]),
        vue.createElementVNode(
          "view",
          { class: "article-body" },
          vue.toDisplayString($data.article.content),
          1
          /* TEXT */
        ),
        vue.createCommentVNode(" 互动按钮组 "),
        vue.createElementVNode("view", { class: "interaction-buttons" }, [
          vue.createElementVNode(
            "button",
            {
              onClick: _cache[0] || (_cache[0] = (...args) => $options.likeArticle && $options.likeArticle(...args)),
              class: vue.normalizeClass(["action-btn", { "liked": $data.article.isLiked }]),
              style: vue.normalizeStyle({ animation: $data.article.isLiked ? "likeAnimation 0.3s" : "" })
            },
            [
              vue.createElementVNode("i", { class: "iconfont icon-dianzan" }),
              vue.createCommentVNode(" <span>{{ article.likes || '点赞' }}</span> ")
            ],
            6
            /* CLASS, STYLE */
          ),
          vue.createElementVNode(
            "button",
            {
              class: "action-btn",
              onClick: _cache[1] || (_cache[1] = (...args) => $options.showCommentInput && $options.showCommentInput(...args)),
              style: vue.normalizeStyle({ animation: $data.showCommentBox ? "bounceIn 0.3s" : "" })
            },
            [
              vue.createElementVNode("i", { class: "iconfont icon-pinglun" }),
              vue.createCommentVNode(" <span>评论</span> ")
            ],
            4
            /* STYLE */
          ),
          vue.createElementVNode(
            "button",
            {
              onClick: _cache[2] || (_cache[2] = (...args) => $options.toggleCollect && $options.toggleCollect(...args)),
              class: vue.normalizeClass(["action-btn", { "collected": $data.article.isCollected }]),
              style: vue.normalizeStyle({ animation: $data.article.isCollected ? "collectAnimation 0.3s" : "" })
            },
            [
              vue.createElementVNode("i", { class: "iconfont icon-shoucang" }),
              vue.createCommentVNode(" <span>{{ article.isCollected ? '已收藏' : '收藏' }}</span> ")
            ],
            6
            /* CLASS, STYLE */
          )
        ])
      ]),
      vue.createCommentVNode(" 评论输入 "),
      $data.showCommentBox ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "comment-input-box"
      }, [
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.newComment = $event),
            placeholder: "留下你的宝贵评论...",
            class: "comment-input",
            "placeholder-class": "input-placeholder"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $data.newComment]
        ]),
        vue.createElementVNode("text", {
          class: "submit-btn",
          onClick: _cache[4] || (_cache[4] = (...args) => $options.submitComment && $options.submitComment(...args))
        }, "发布")
      ])) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" 评论列表 "),
      vue.createElementVNode("view", { class: "comment-list" }, [
        vue.createElementVNode("view", { class: "section-title" }, [
          vue.createVNode(_component_uni_icons, {
            type: "chatboxes",
            size: "18",
            color: "#4CAF50"
          }),
          vue.createTextVNode(
            " 全部评论（" + vue.toDisplayString($data.article.comments.length) + "） ",
            1
            /* TEXT */
          )
        ]),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.article.comments, (comment, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "comment-item",
              key: index
            }, [
              vue.createElementVNode("view", { class: "comment-user" }, [
                vue.createVNode(_component_uni_icons, {
                  type: "person",
                  size: "16",
                  color: "#4CAF50"
                }),
                vue.createElementVNode(
                  "text",
                  { class: "username" },
                  "用户" + vue.toDisplayString(index + 1),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode(
                "text",
                { class: "comment-content" },
                vue.toDisplayString(comment),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesCommunityArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-05b0641b"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/community/articleDetail.vue"]]);
  const _sfc_main$8 = {
    data() {
      return {
        title: "",
        content: "",
        images: [],
        publishing: false
      };
    },
    methods: {
      async chooseImage() {
        try {
          const res = await uni.chooseImage({
            count: 9 - this.images.length,
            sizeType: ["compressed"],
            sourceType: ["album", "camera"]
          });
          const tempFiles = res.tempFilePaths.map((url) => {
            return { url, status: "uploading" };
          });
          this.images.push(...tempFiles);
          setTimeout(() => {
            this.images = this.images.map((img) => ({
              ...img,
              status: "success"
            }));
          }, 1500);
        } catch (err) {
          formatAppLog("error", "at pages/community/articlePublish.vue:127", "选择图片失败:", err);
        }
      },
      removeImage(index) {
        this.images.splice(index, 1);
      },
      insertText(syntax) {
        this.content += syntax;
        uni.pageScrollTo({ scrollTop: 9999, duration: 100 });
      },
      async publishArticle() {
        if (!this.title.trim() || !this.content.trim()) {
          return uni.showToast({ title: "请填写完整内容", icon: "none" });
        }
        this.publishing = true;
        try {
          await new Promise((resolve) => setTimeout(resolve, 1500));
          uni.showToast({ title: "发布成功" });
          setTimeout(() => uni.navigateBack(), 1500);
        } finally {
          this.publishing = false;
        }
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    return vue.openBlock(), vue.createElementBlock("view", { class: "publish-container" }, [
      vue.createCommentVNode(" 文章标题部分 "),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "section" }, [
          vue.createElementVNode("view", { class: "section-label" }, [
            vue.createElementVNode("text", { class: "label-text" }, "文章标题"),
            vue.createElementVNode("text", { class: "required" }, "*")
          ]),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.title = $event),
              placeholder: "请输入吸引人的标题...",
              class: "input-field title-input"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.title]
          ])
        ])
      ]),
      vue.createCommentVNode(" 图片上传部分 "),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "section" }, [
          vue.createElementVNode("view", { class: "section-label" }, [
            vue.createElementVNode("text", { class: "label-text" }, "添加图片"),
            vue.createElementVNode("text", { class: "tip" }, "(最多9张)")
          ]),
          vue.createElementVNode("view", { class: "image-uploader" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.images, (img, index) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: index,
                  class: "image-preview"
                }, [
                  vue.createElementVNode("image", {
                    src: img,
                    class: "preview-image",
                    mode: "aspectFill"
                  }, null, 8, ["src"]),
                  vue.createElementVNode("view", {
                    class: "delete-icon",
                    onClick: ($event) => $options.removeImage(index)
                  }, "×", 8, ["onClick"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            $data.images.length < 9 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "upload-button",
              onClick: _cache[1] || (_cache[1] = (...args) => $options.chooseImage && $options.chooseImage(...args))
            }, [
              vue.createVNode(_component_uni_icons, {
                type: "plusempty",
                size: "28",
                color: "#999"
              }),
              vue.createElementVNode("text", { class: "upload-text" }, "添加图片")
            ])) : vue.createCommentVNode("v-if", true)
          ])
        ])
      ]),
      vue.createCommentVNode(" 文章内容部分 "),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "section" }, [
          vue.createElementVNode("view", { class: "section-label" }, [
            vue.createElementVNode("text", { class: "label-text" }, "文章内容"),
            vue.createElementVNode("text", { class: "required" }, "*")
          ]),
          vue.withDirectives(vue.createElementVNode(
            "textarea",
            {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.content = $event),
              placeholder: "写下你的精彩内容...",
              class: "textarea-field",
              "show-confirm-bar": false,
              "adjust-position": false,
              "cursor-spacing": "20"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $data.content]
          ])
        ])
      ]),
      vue.createCommentVNode(" 工具栏 "),
      vue.createElementVNode("view", { class: "toolbar" }, [
        vue.createElementVNode("view", {
          class: "tool-item",
          onClick: _cache[3] || (_cache[3] = ($event) => $options.insertText("**加粗文字**"))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "compose",
            size: "20",
            color: "#666"
          })
        ]),
        vue.createElementVNode("view", {
          class: "tool-item",
          onClick: _cache[4] || (_cache[4] = ($event) => $options.insertText("*斜体文字*"))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "italic",
            size: "20",
            color: "#666"
          })
        ]),
        vue.createElementVNode("view", {
          class: "tool-item",
          onClick: _cache[5] || (_cache[5] = (...args) => $options.chooseImage && $options.chooseImage(...args))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "image",
            size: "20",
            color: "#666"
          })
        ])
      ]),
      vue.createCommentVNode(" 发布按钮 "),
      vue.createElementVNode("button", {
        onClick: _cache[6] || (_cache[6] = (...args) => $options.publishArticle && $options.publishArticle(...args)),
        disabled: $data.publishing,
        class: "publish-button",
        "hover-class": "publish-button-hover"
      }, vue.toDisplayString($data.publishing ? "发布中..." : "立即发布"), 9, ["disabled"]),
      vue.createCommentVNode(" 页面底部提示 "),
      vue.createElementVNode("view", { class: "footer" }, [
        vue.createElementVNode("text", null, "优质内容有机会被推荐首页哦~")
      ])
    ]);
  }
  const PagesCommunityArticlePublish = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-bea5ef3b"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/community/articlePublish.vue"]]);
  const _sfc_main$7 = {
    components: {
      NavBar
    },
    created() {
      this.avatarCroppedHandler = (url) => {
        formatAppLog("log", "at pages/mine/mine.vue:45", "收到裁剪后的头像:", url);
        this.avatarUrl = url;
        uni.showToast({
          title: "头像更新成功",
          icon: "success"
        });
      };
      uni.$on("avatarCropped", this.avatarCroppedHandler);
    },
    beforeDestroy() {
      uni.$off("avatarCropped", this.avatarCroppedHandler);
    },
    data() {
      return {
        // 可以在这里存储用户信息，后续可以从接口获取
        userInfo: {
          username: "张三",
          email: "zhangsan@example.com"
        },
        avatarUrl: "/static/1.png"
        // 存储头像的 URL
      };
    },
    methods: {
      // 处理头像点击事件
      handleAvatarClick() {
        uni.showActionSheet({
          itemList: ["查看头像", "更换头像"],
          success: (res) => {
            if (res.tapIndex === 0) {
              this.viewAvatar();
            } else if (res.tapIndex === 1) {
              this.changeAvatar();
            }
          },
          fail: (res) => {
            formatAppLog("log", "at pages/mine/mine.vue:81", res.errMsg);
          }
        });
      },
      // 查看头像
      viewAvatar() {
        uni.previewImage({
          urls: [this.avatarUrl]
        });
      },
      // 更换头像
      changeAvatar() {
        uni.chooseImage({
          count: 1,
          // success: (res) => {
          //     this.avatarUrl = res.tempFilePaths[0];
          //     // 这里可以添加上传头像到服务器的逻辑
          // },
          success: (res) => {
            uni.navigateTo({
              url: `/pages/mine/avatar?imgPath=${encodeURIComponent(res.tempFilePaths[0])}`
            });
          },
          fail: (res) => {
            formatAppLog("log", "at pages/mine/mine.vue:105", res.errMsg);
          }
        });
      },
      // 处理功能项点击事件
      handleFunctionClick(functionName) {
        formatAppLog("log", "at pages/mine/mine.vue:111", `点击了 ${functionName}`);
        if (functionName === "setting") {
          uni.navigateTo({
            url: "/pages/mine/setting"
            // 根据实际路径调整
          });
        } else if (functionName === "person") {
          uni.navigateTo({
            url: "/pages/mine/person"
            // 根据实际路径调整
          });
        } else if (functionName === "favourite") {
          uni.navigateTo({
            url: "/pages/mine/favourite"
            // 根据实际路径调整
          });
        } else if (functionName === "community") {
          uni.navigateTo({
            url: "/pages/mine/community"
            // 根据实际路径调整
          });
        }
      },
      // 处理退出登录事件
      handleLogout() {
        uni.showModal({
          title: "提示",
          content: "确定要退出登录吗？",
          success: (res) => {
            if (res.confirm) {
              formatAppLog("log", "at pages/mine/mine.vue:137", "用户点击确定");
              uni.clearStorageSync();
              uni.reLaunch({
                url: "/pages/login/index"
              });
            } else if (res.cancel) {
              formatAppLog("log", "at pages/mine/mine.vue:144", "用户点击取消");
            }
          }
        });
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "mine-container" }, [
      vue.createCommentVNode(" 导航栏 "),
      vue.createVNode(_component_NavBar, { "nav-title": "我的" }),
      vue.createCommentVNode(" 用户信息部分 "),
      vue.createElementVNode("view", { class: "user-info" }, [
        vue.createElementVNode("image", {
          class: "avatar",
          src: $data.avatarUrl,
          onClick: _cache[0] || (_cache[0] = (...args) => $options.handleAvatarClick && $options.handleAvatarClick(...args))
        }, null, 8, ["src"]),
        vue.createElementVNode("view", { class: "user-details" }, [
          vue.createElementVNode("text", { class: "username" }, "张三"),
          vue.createElementVNode("text", { class: "user-email" }, "zhangsan@example.com")
        ])
      ]),
      vue.createCommentVNode(" 功能列表 "),
      vue.createElementVNode("view", { class: "function-list" }, [
        vue.createElementVNode("view", {
          class: "function-item",
          onClick: _cache[1] || (_cache[1] = ($event) => $options.handleFunctionClick("setting"))
        }, [
          vue.createElementVNode("text", null, "账号设置")
        ]),
        vue.createElementVNode("view", {
          class: "function-item",
          onClick: _cache[2] || (_cache[2] = ($event) => $options.handleFunctionClick("person"))
        }, [
          vue.createElementVNode("text", null, "个人资料")
        ]),
        vue.createElementVNode("view", {
          class: "function-item",
          onClick: _cache[3] || (_cache[3] = ($event) => $options.handleFunctionClick("favourite"))
        }, [
          vue.createElementVNode("text", null, "我的收藏")
        ]),
        vue.createElementVNode("view", {
          class: "function-item",
          onClick: _cache[4] || (_cache[4] = ($event) => $options.handleFunctionClick("community"))
        }, [
          vue.createElementVNode("text", null, "社区动态")
        ])
      ]),
      vue.createCommentVNode(" 退出登录按钮 "),
      vue.createElementVNode("button", {
        class: "logout-btn",
        onClick: _cache[5] || (_cache[5] = (...args) => $options.handleLogout && $options.handleLogout(...args))
      }, "退出登录")
    ]);
  }
  const PagesMineMine = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-7c2ebfa5"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/mine.vue"]]);
  const _sfc_main$6 = {
    components: {},
    data() {
      return {
        userInfo: {
          username: "",
          account: "",
          gender: "",
          phone: "",
          email: "",
          introduction: "",
          signature: "",
          birthdate: ""
        },
        isEditingUsername: false,
        isEditingAccount: false,
        isEditingGender: false,
        isEditingPhone: false,
        isEditingEmail: false,
        isEditingIntroduction: false,
        isEditingSignature: false,
        isEditingBirthdate: false,
        genderOptions: ["男", "女", "其他"]
      };
    },
    methods: {
      startEditing(field) {
        Object.keys(this).forEach((key) => {
          if (key.startsWith("isEditing") && key !== `isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`) {
            this[key] = false;
          }
        });
        this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = true;
        this.$nextTick(() => {
          setTimeout(() => {
            const inputRef = this.$refs[`${field}Input`] || this.$refs[`${field}Textarea`];
            if (inputRef && typeof inputRef.focus === "function") {
              inputRef.focus();
            }
          }, 300);
        });
      },
      saveEditing(field) {
        this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = false;
        formatAppLog("log", "at pages/mine/person.vue:136", `保存 ${field}:`, this.userInfo[field]);
      },
      handleGenderChange(event) {
        this.userInfo.gender = this.genderOptions[event.detail.value];
        formatAppLog("log", "at pages/mine/person.vue:141", "选择的性别:", this.userInfo.gender);
        this.isEditingGender = false;
      },
      handleBirthdateChange(event) {
        this.userInfo.birthdate = event.detail.value;
        formatAppLog("log", "at pages/mine/person.vue:147", "选择的出生日期:", this.userInfo.birthdate);
        this.isEditingBirthdate = false;
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "personal-info-container" }, [
      vue.createElementVNode("view", { class: "info-section" }, [
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "用户名"),
          !$data.isEditingUsername ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[0] || (_cache[0] = ($event) => $options.startEditing("username"))
            },
            vue.toDisplayString($data.userInfo.username || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingUsername ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "input",
            {
              key: 1,
              ref: "usernameInput",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.userInfo.username = $event),
              class: "input",
              placeholder: "请输入用户名",
              onBlur: _cache[2] || (_cache[2] = ($event) => $options.saveEditing("username"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.username]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingUsername ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[3] || (_cache[3] = ($event) => $options.startEditing("username"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "账号"),
          !$data.isEditingAccount ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[4] || (_cache[4] = ($event) => $options.startEditing("account"))
            },
            vue.toDisplayString($data.userInfo.account || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingAccount ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "input",
            {
              key: 1,
              ref: "accountInput",
              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $data.userInfo.account = $event),
              class: "input",
              placeholder: "请输入账号",
              onBlur: _cache[6] || (_cache[6] = ($event) => $options.saveEditing("account"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.account]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingAccount ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[7] || (_cache[7] = ($event) => $options.startEditing("account"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "性别"),
          !$data.isEditingGender ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[8] || (_cache[8] = ($event) => $options.startEditing("gender"))
            },
            vue.toDisplayString($data.userInfo.gender || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingGender ? (vue.openBlock(), vue.createElementBlock("picker", {
            key: 1,
            value: $data.genderOptions.indexOf($data.userInfo.gender),
            range: $data.genderOptions,
            onChange: _cache[9] || (_cache[9] = (...args) => $options.handleGenderChange && $options.handleGenderChange(...args)),
            onBlur: _cache[10] || (_cache[10] = ($event) => $options.saveEditing("gender"))
          }, [
            vue.createElementVNode(
              "view",
              { class: "picker" },
              vue.toDisplayString($data.userInfo.gender || "请选择性别"),
              1
              /* TEXT */
            )
          ], 40, ["value", "range"])) : vue.createCommentVNode("v-if", true),
          !$data.isEditingGender ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[11] || (_cache[11] = ($event) => $options.startEditing("gender"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "电话"),
          !$data.isEditingPhone ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[12] || (_cache[12] = ($event) => $options.startEditing("phone"))
            },
            vue.toDisplayString($data.userInfo.phone || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingPhone ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "input",
            {
              key: 1,
              ref: "phoneInput",
              "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $data.userInfo.phone = $event),
              class: "input",
              placeholder: "请输入电话",
              onBlur: _cache[14] || (_cache[14] = ($event) => $options.saveEditing("phone"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.phone]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingPhone ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[15] || (_cache[15] = ($event) => $options.startEditing("phone"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "邮箱"),
          !$data.isEditingEmail ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[16] || (_cache[16] = ($event) => $options.startEditing("email"))
            },
            vue.toDisplayString($data.userInfo.email || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingEmail ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "input",
            {
              key: 1,
              ref: "emailInput",
              "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => $data.userInfo.email = $event),
              class: "input",
              placeholder: "请输入邮箱",
              onBlur: _cache[18] || (_cache[18] = ($event) => $options.saveEditing("email"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.email]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingEmail ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[19] || (_cache[19] = ($event) => $options.startEditing("email"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "个人简介"),
          !$data.isEditingIntroduction ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value break-word clickable",
              onClick: _cache[20] || (_cache[20] = ($event) => $options.startEditing("introduction"))
            },
            vue.toDisplayString($data.userInfo.introduction || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingIntroduction ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "textarea",
            {
              key: 1,
              ref: "introductionTextarea",
              "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => $data.userInfo.introduction = $event),
              class: "textarea break-word",
              placeholder: "请输入个人简介",
              onBlur: _cache[22] || (_cache[22] = ($event) => $options.saveEditing("introduction"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.introduction]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingIntroduction ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[23] || (_cache[23] = ($event) => $options.startEditing("introduction"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "个性签名"),
          !$data.isEditingSignature ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value break-word clickable",
              onClick: _cache[24] || (_cache[24] = ($event) => $options.startEditing("signature"))
            },
            vue.toDisplayString($data.userInfo.signature || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingSignature ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
            "textarea",
            {
              key: 1,
              ref: "signatureTextarea",
              "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => $data.userInfo.signature = $event),
              class: "textarea break-word",
              placeholder: "请输入个性签名",
              onBlur: _cache[26] || (_cache[26] = ($event) => $options.saveEditing("signature"))
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )), [
            [vue.vModelText, $data.userInfo.signature]
          ]) : vue.createCommentVNode("v-if", true),
          !$data.isEditingSignature ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[27] || (_cache[27] = ($event) => $options.startEditing("signature"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "info-item" }, [
          vue.createElementVNode("text", { class: "label" }, "出生日期"),
          !$data.isEditingBirthdate ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "value clickable",
              onClick: _cache[28] || (_cache[28] = ($event) => $options.startEditing("birthdate"))
            },
            vue.toDisplayString($data.userInfo.birthdate || "未填写"),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          $data.isEditingBirthdate ? (vue.openBlock(), vue.createElementBlock("picker", {
            key: 1,
            mode: "date",
            value: $data.userInfo.birthdate,
            start: "1900-01-01",
            end: "2100-12-31",
            onChange: _cache[29] || (_cache[29] = (...args) => $options.handleBirthdateChange && $options.handleBirthdateChange(...args)),
            onBlur: _cache[30] || (_cache[30] = ($event) => $options.saveEditing("birthdate"))
          }, [
            vue.createElementVNode(
              "view",
              { class: "picker" },
              vue.toDisplayString($data.userInfo.birthdate || "请选择出生日期"),
              1
              /* TEXT */
            )
          ], 40, ["value"])) : vue.createCommentVNode("v-if", true),
          !$data.isEditingBirthdate ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 2,
            class: "edit-icon",
            onClick: _cache[31] || (_cache[31] = ($event) => $options.startEditing("birthdate"))
          }, ">")) : vue.createCommentVNode("v-if", true)
        ])
      ])
    ]);
  }
  const PagesMinePerson = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-29744a94"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/person.vue"]]);
  const _sfc_main$5 = {
    components: {},
    data() {
      return {
        newEmail: "",
        oldPassword: "",
        newPassword: "",
        appVersion: "1.0.0",
        // 假设应用版本为 1.0.0
        messageNotification: true,
        // 消息通知默认开启
        showPasswordInput: false,
        // 控制密码输入框显示状态
        showEmailInput: false
        // 控制邮箱输入框显示状态
      };
    },
    methods: {
      changeEmail() {
        formatAppLog("log", "at pages/mine/setting.vue:71", "修改邮箱为:", this.newEmail);
        uni.showToast({
          title: "邮箱修改成功",
          icon: "success"
        });
        this.newEmail = "";
        this.showEmailInput = false;
      },
      changePassword() {
        formatAppLog("log", "at pages/mine/setting.vue:81", "旧密码:", this.oldPassword, "新密码:", this.newPassword);
        uni.showToast({
          title: "密码修改成功",
          icon: "success"
        });
        this.oldPassword = "";
        this.newPassword = "";
        this.showPasswordInput = false;
      },
      clearCache() {
        uni.clearStorageSync();
        uni.showToast({
          title: "缓存清除成功",
          icon: "success"
        });
      },
      deleteAccount() {
        uni.showModal({
          title: "提示",
          content: "确定要注销账号吗？此操作不可逆！",
          success: (res) => {
            if (res.confirm) {
              formatAppLog("log", "at pages/mine/setting.vue:105", "用户点击确定，执行账号注销操作");
              uni.showToast({
                title: "账号注销成功",
                icon: "success"
              });
              uni.reLaunch({
                url: "/pages/login/index"
              });
            } else if (res.cancel) {
              formatAppLog("log", "at pages/mine/setting.vue:115", "用户点击取消");
            }
          }
        });
      },
      toggleMessageNotification() {
        formatAppLog("log", "at pages/mine/setting.vue:121", "消息通知状态:", this.messageNotification);
        uni.showToast({
          title: this.messageNotification ? "消息通知已开启" : "消息通知已关闭",
          icon: "success"
        });
      },
      togglePasswordInput() {
        this.showPasswordInput = !this.showPasswordInput;
      },
      toggleEmailInput() {
        this.showEmailInput = !this.showEmailInput;
      },
      sendVerificationCode() {
        formatAppLog("log", "at pages/mine/setting.vue:135", "发送验证码到邮箱:", this.newEmail);
        uni.showToast({
          title: "验证码已发送",
          icon: "success"
        });
      }
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "settings-container" }, [
      vue.createCommentVNode(" 密码修改 "),
      vue.createElementVNode("view", { class: "setting-item" }, [
        vue.createElementVNode("view", { class: "title-button-row" }, [
          vue.createElementVNode("text", { class: "item-label" }, "密码修改"),
          vue.createElementVNode(
            "button",
            {
              onClick: _cache[0] || (_cache[0] = (...args) => $options.togglePasswordInput && $options.togglePasswordInput(...args)),
              class: "seeting"
            },
            vue.toDisplayString($data.showPasswordInput ? "取消" : "编辑"),
            1
            /* TEXT */
          )
        ]),
        $data.showPasswordInput ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: vue.normalizeClass(["input-container", { "fade-in": $data.showPasswordInput, "fade-out": !$data.showPasswordInput }])
          },
          [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.oldPassword = $event),
                type: "password",
                placeholder: "请输入旧密码",
                class: "input-field"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.oldPassword]
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.newPassword = $event),
                type: "password",
                placeholder: "请输入新密码",
                class: "input-field"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.newPassword]
            ]),
            vue.createElementVNode("button", {
              onClick: _cache[3] || (_cache[3] = (...args) => $options.changePassword && $options.changePassword(...args)),
              class: "action-button"
            }, "修 改")
          ],
          2
          /* CLASS */
        )) : vue.createCommentVNode("v-if", true)
      ]),
      vue.createCommentVNode(" 邮箱修改 "),
      vue.createElementVNode("view", { class: "setting-item" }, [
        vue.createElementVNode("view", { class: "title-button-row" }, [
          vue.createElementVNode("text", { class: "item-label" }, "邮箱修改"),
          vue.createElementVNode(
            "button",
            {
              onClick: _cache[4] || (_cache[4] = (...args) => $options.toggleEmailInput && $options.toggleEmailInput(...args)),
              class: "seeting"
            },
            vue.toDisplayString($data.showEmailInput ? "取消" : "编辑"),
            1
            /* TEXT */
          )
        ]),
        $data.showEmailInput ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: vue.normalizeClass(["input-container", { "fade-in": $data.showEmailInput, "fade-out": !$data.showEmailInput }])
          },
          [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $data.newEmail = $event),
                placeholder: "请输入新邮箱",
                class: "input-field"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $data.newEmail]
            ]),
            vue.createElementVNode("view", { class: "send" }, [
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $data.newEmail = $event),
                  placeholder: "请输入验证码",
                  class: "input-field"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $data.newEmail]
              ]),
              vue.createElementVNode("text", {
                onClick: _cache[7] || (_cache[7] = (...args) => $options.sendVerificationCode && $options.sendVerificationCode(...args))
              }, "发 送")
            ]),
            vue.createElementVNode("button", {
              onClick: _cache[8] || (_cache[8] = (...args) => $options.changeEmail && $options.changeEmail(...args)),
              class: "action-button"
            }, "修 改")
          ],
          2
          /* CLASS */
        )) : vue.createCommentVNode("v-if", true)
      ]),
      vue.createCommentVNode(" 清除缓存 "),
      vue.createElementVNode("view", { class: "setting-item" }, [
        vue.createElementVNode("text", { class: "item-label" }, "清除缓存"),
        vue.createElementVNode("button", {
          onClick: _cache[9] || (_cache[9] = (...args) => $options.clearCache && $options.clearCache(...args)),
          class: "action-button"
        }, "清 除")
      ]),
      vue.createCommentVNode(" 账号注销 "),
      vue.createElementVNode("view", { class: "setting-item" }, [
        vue.createElementVNode("text", { class: "item-label" }, "账号注销"),
        vue.createElementVNode("button", {
          onClick: _cache[10] || (_cache[10] = (...args) => $options.deleteAccount && $options.deleteAccount(...args)),
          class: "action-button danger-button"
        }, "注销")
      ]),
      vue.createCommentVNode(" 版本展示 "),
      vue.createElementVNode("view", { class: "setting-item version" }, [
        vue.createElementVNode("text", { class: "item-label" }, "版本信息"),
        vue.createElementVNode(
          "text",
          { class: "item-value" },
          vue.toDisplayString($data.appVersion),
          1
          /* TEXT */
        )
      ])
    ]);
  }
  const PagesMineSetting = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-0bb48146"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/setting.vue"]]);
  const _sfc_main$4 = {
    data() {
      return {
        articles: [
          {
            id: 1,
            title: "第一篇文章标题",
            summary: "这是第一篇文章的简要内容。",
            publishTime: "2024-10-01"
          },
          {
            id: 2,
            title: "第二篇文章标题",
            summary: "这是第二篇文章的简要内容。",
            publishTime: "2024-10-02"
          }
        ]
      };
    },
    methods: {
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/community/articleDetail?id=${articleId}`
        });
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 文章列表 "),
      vue.createElementVNode("view", { class: "article-list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.articles, (article) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "article-item",
              key: article.id,
              onClick: ($event) => $options.goToArticleDetail(article.id)
            }, [
              vue.createElementVNode(
                "view",
                { class: "article-title" },
                vue.toDisplayString(article.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "article-summary" },
                vue.toDisplayString(article.summary),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "article-time" },
                vue.toDisplayString(article.publishTime),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesMineFavourite = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-8e4ff433"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/favourite.vue"]]);
  const _sfc_main$3 = {
    data() {
      return {
        articles: [
          {
            id: 1,
            title: "第一篇文章标题",
            summary: "这是第一篇文章的简要内容。",
            publishTime: "2024-10-01"
          },
          {
            id: 2,
            title: "第二篇文章标题",
            summary: "这是第二篇文章的简要内容。",
            publishTime: "2024-10-02"
          }
        ]
      };
    },
    methods: {
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/community/articleDetail?id=${articleId}`
        });
      }
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 文章列表 "),
      vue.createElementVNode("view", { class: "article-list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.articles, (article) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "article-item",
              key: article.id,
              onClick: ($event) => $options.goToArticleDetail(article.id)
            }, [
              vue.createElementVNode(
                "view",
                { class: "article-title" },
                vue.toDisplayString(article.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "article-summary" },
                vue.toDisplayString(article.summary),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "article-time" },
                vue.toDisplayString(article.publishTime),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesMineCommunity = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-d05b716c"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/community.vue"]]);
  const _sfc_main$2 = {
    data() {
      return {
        readOnly: false,
        formats: {}
      };
    },
    onLoad() {
      uni.loadFontFace({
        family: "Pacifico",
        source: 'url("https://sungd.github.io/Pacifico.ttf")'
      });
    },
    methods: {
      readOnlyChange() {
        this.readOnly = !this.readOnly;
      },
      onEditorReady() {
        uni.createSelectorQuery().select("#editor").context((res) => {
          this.editorCtx = res.context;
        }).exec();
      },
      undo() {
        this.editorCtx.undo();
      },
      redo() {
        this.editorCtx.redo();
      },
      format(e) {
        let {
          name,
          value
        } = e.target.dataset;
        if (!name)
          return;
        this.editorCtx.format(name, value);
      },
      onStatusChange(e) {
        const formats = e.detail;
        this.formats = formats;
      },
      insertDivider() {
        this.editorCtx.insertDivider({
          success: function() {
            formatAppLog("log", "at pages/community/12.vue:201", "insert divider success");
          }
        });
      },
      clear() {
        uni.showModal({
          title: "清空编辑器",
          content: "确定清空编辑器全部内容？",
          success: (res) => {
            if (res.confirm) {
              this.editorCtx.clear({
                success: function(res2) {
                  formatAppLog("log", "at pages/community/12.vue:213", "clear success");
                }
              });
            }
          }
        });
      },
      removeFormat() {
        this.editorCtx.removeFormat();
      },
      insertDate() {
        const date = /* @__PURE__ */ new Date();
        const formatDate = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
        this.editorCtx.insertText({
          text: formatDate
        });
      },
      insertImage() {
        uni.chooseImage({
          count: 1,
          success: (res) => {
            this.editorCtx.insertImage({
              src: res.tempFilePaths[0],
              alt: "图像",
              success: function() {
                formatAppLog("log", "at pages/community/12.vue:238", "insert image success");
              }
            });
          }
        });
      },
      handleSubmit() {
        this.editorCtx.getContents({
          success: (res) => {
            formatAppLog("log", "at pages/community/12.vue:247", "提交内容:", res.html);
            uni.showToast({
              title: "提交成功",
              icon: "success"
            });
            setTimeout(() => uni.navigateBack(), 1500);
          }
        });
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-body" }, [
      vue.createElementVNode("view", { class: "submit-footer" }, [
        vue.createElementVNode("view", {
          class: "submit-btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.handleSubmit && $options.handleSubmit(...args))
        }, "提交内容")
      ]),
      vue.createElementVNode("view", { class: "wrapper" }, [
        vue.createElementVNode("view", {
          class: "toolbar",
          onClick: _cache[8] || (_cache[8] = (...args) => $options.format && $options.format(...args)),
          style: { "height": "120px", "overflow-y": "auto" }
        }, [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.bold ? "ql-active" : "", "iconfont icon-zitijiacu"]),
              "data-name": "bold"
            },
            [
              vue.createElementVNode("text", null, "加粗")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.italic ? "ql-active" : "", "iconfont icon-zitixieti"]),
              "data-name": "italic"
            },
            [
              vue.createElementVNode("text", null, "斜体")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.underline ? "ql-active" : "", "iconfont icon-zitixiahuaxian"]),
              "data-name": "underline"
            },
            [
              vue.createElementVNode("text", null, "下划线")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.strike ? "ql-active" : "", "iconfont icon-zitishanchuxian"]),
              "data-name": "strike"
            },
            [
              vue.createElementVNode("text", null, "删除线")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.align === "left" ? "ql-active" : "", "iconfont icon-zuoduiqi"]),
              "data-name": "align",
              "data-value": "left"
            },
            [
              vue.createElementVNode("text", null, "左对齐")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.align === "center" ? "ql-active" : "", "iconfont icon-juzhongduiqi"]),
              "data-name": "align",
              "data-value": "center"
            },
            [
              vue.createElementVNode("text", null, "居中对齐")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.align === "right" ? "ql-active" : "", "iconfont icon-youduiqi"]),
              "data-name": "align",
              "data-value": "right"
            },
            [
              vue.createElementVNode("text", null, "右对齐")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.align === "justify" ? "ql-active" : "", "iconfont icon-zuoyouduiqi"]),
              "data-name": "align",
              "data-value": "justify"
            },
            [
              vue.createElementVNode("text", null, "两端对齐")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.lineHeight ? "ql-active" : "", "iconfont icon-line-height"]),
              "data-name": "lineHeight",
              "data-value": "2"
            },
            [
              vue.createElementVNode("text", null, "设置行高")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.letterSpacing ? "ql-active" : "", "iconfont icon-Character-Spacing"]),
              "data-name": "letterSpacing",
              "data-value": "2em"
            },
            [
              vue.createElementVNode("text", null, "设置字间距")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.marginTop ? "ql-active" : "", "iconfont icon-722bianjiqi_duanqianju"]),
              "data-name": "marginTop",
              "data-value": "20px"
            },
            [
              vue.createElementVNode("text", null, "设置段前距")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.marginBottom ? "ql-active" : "", "iconfont icon-723bianjiqi_duanhouju"]),
              "data-name": "marginBottom",
              "data-value": "20px"
            },
            [
              vue.createElementVNode("text", null, "设置段后距")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("view", {
            class: "iconfont icon-clearedformat",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.removeFormat && $options.removeFormat(...args))
          }, [
            vue.createElementVNode("text", null, "清除格式")
          ]),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.fontFamily ? "ql-active" : "", "iconfont icon-font"]),
              "data-name": "fontFamily",
              "data-value": "Pacifico"
            },
            [
              vue.createElementVNode("text", null, "设置字体")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.fontSize === "24px" ? "ql-active" : "", "iconfont icon-fontsize"]),
              "data-name": "fontSize",
              "data-value": "24px"
            },
            [
              vue.createElementVNode("text", null, "设置字体大小")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.color === "#0000ff" ? "ql-active" : "", "iconfont icon-text_color"]),
              "data-name": "color",
              "data-value": "#0000ff"
            },
            [
              vue.createElementVNode("text", null, "设置文字颜色")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.backgroundColor === "#00ff00" ? "ql-active" : "", "iconfont icon-fontbgcolor"]),
              "data-name": "backgroundColor",
              "data-value": "#00ff00"
            },
            [
              vue.createElementVNode("text", null, "设置背景颜色")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("view", {
            class: "iconfont icon-date",
            onClick: _cache[2] || (_cache[2] = (...args) => $options.insertDate && $options.insertDate(...args))
          }, [
            vue.createElementVNode("text", null, "插入日期")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon--checklist",
            "data-name": "list",
            "data-value": "check"
          }, [
            vue.createElementVNode("text", null, "复选框列表")
          ]),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.list === "ordered" ? "ql-active" : "", "iconfont icon-youxupailie"]),
              "data-name": "list",
              "data-value": "ordered"
            },
            [
              vue.createElementVNode("text", null, "有序列表")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.list === "bullet" ? "ql-active" : "", "iconfont icon-wuxupailie"]),
              "data-name": "list",
              "data-value": "bullet"
            },
            [
              vue.createElementVNode("text", null, "无序列表")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("view", {
            class: "iconfont icon-undo",
            onClick: _cache[3] || (_cache[3] = (...args) => $options.undo && $options.undo(...args))
          }, [
            vue.createElementVNode("text", null, "撤销")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon-redo",
            onClick: _cache[4] || (_cache[4] = (...args) => $options.redo && $options.redo(...args))
          }, [
            vue.createElementVNode("text", null, "重做")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon-outdent",
            "data-name": "indent",
            "data-value": "-1"
          }, [
            vue.createElementVNode("text", null, "减少缩进")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon-indent",
            "data-name": "indent",
            "data-value": "+1"
          }, [
            vue.createElementVNode("text", null, "增加缩进")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon-fengexian",
            onClick: _cache[5] || (_cache[5] = (...args) => $options.insertDivider && $options.insertDivider(...args))
          }, [
            vue.createElementVNode("text", null, "插入分隔线")
          ]),
          vue.createElementVNode("view", {
            class: "iconfont icon-charutupian",
            onClick: _cache[6] || (_cache[6] = (...args) => $options.insertImage && $options.insertImage(...args))
          }, [
            vue.createElementVNode("text", null, "插入图片")
          ]),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.header === 1 ? "ql-active" : "", "iconfont icon-format-header-1"]),
              "data-name": "header",
              "data-value": 1
            },
            [
              vue.createElementVNode("text", null, "标题 1")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.script === "sub" ? "ql-active" : "", "iconfont icon-zitixiabiao"]),
              "data-name": "script",
              "data-value": "sub"
            },
            [
              vue.createElementVNode("text", null, "下标")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.script === "super" ? "ql-active" : "", "iconfont icon-zitishangbiao"]),
              "data-name": "script",
              "data-value": "super"
            },
            [
              vue.createElementVNode("text", null, "上标")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("view", {
            class: "iconfont icon-shanchu",
            onClick: _cache[7] || (_cache[7] = (...args) => $options.clear && $options.clear(...args))
          }, [
            vue.createElementVNode("text", null, "清除内容")
          ]),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass([$data.formats.direction === "rtl" ? "ql-active" : "", "iconfont icon-direction-rtl"]),
              "data-name": "direction",
              "data-value": "rtl"
            },
            [
              vue.createElementVNode("text", null, "文字方向从右到左")
            ],
            2
            /* CLASS */
          )
        ])
      ]),
      vue.createElementVNode("view", { class: "title" }, [
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => _ctx.title = $event),
            placeholder: "请输入吸引人的标题...",
            class: "input-field title-input"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, _ctx.title]
        ])
      ]),
      vue.createElementVNode("view", { class: "editor-wrapper" }, [
        vue.createElementVNode("editor", {
          id: "editor",
          class: "ql-container",
          placeholder: "开始输入...",
          "show-img-size": "",
          "show-img-toolbar": "",
          "show-img-resize": "",
          onStatuschange: _cache[10] || (_cache[10] = (...args) => $options.onStatusChange && $options.onStatusChange(...args)),
          "read-only": $data.readOnly,
          onReady: _cache[11] || (_cache[11] = (...args) => $options.onEditorReady && $options.onEditorReady(...args))
        }, null, 40, ["read-only"])
      ])
    ]);
  }
  const PagesCommunity12 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-55b9318c"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/community/12.vue"]]);
  const _sfc_main$1 = {
    data() {
      return {
        sourcePath: "",
        canvasWidth: 375,
        canvasHeight: 375,
        frameSize: 200,
        frameX: 0,
        frameY: 0,
        imageRatio: 1,
        scale: 1,
        offsetX: 0,
        offsetY: 0,
        imageWidth: 0,
        imageHeight: 0,
        minFrameSize: 100,
        maxFrameSize: 375,
        frameStartX: 0,
        // 新增X轴起始点
        frameStartY: 0,
        isMovingFrame: false
      };
    },
    onLoad(options) {
      this.initScreenSize();
      this.canvasContext = uni.createCanvasContext("mainCanvas", this);
      if (options.imgPath) {
        this.initCanvas(decodeURIComponent(options.imgPath));
      }
    },
    methods: {
      initScreenSize() {
        const systemInfo = uni.getSystemInfoSync();
        this.canvasWidth = systemInfo.windowWidth;
        this.canvasHeight = systemInfo.windowHeight - 100;
        this.maxFrameSize = this.canvasWidth;
      },
      async initCanvas(imgPath) {
        this.sourcePath = imgPath;
        const { width, height } = await this.getImageInfo(imgPath);
        this.imageWidth = width;
        this.imageHeight = height;
        this.imageRatio = width / height;
        const viewportRatio = this.canvasWidth / this.canvasHeight;
        this.scale = this.imageRatio > viewportRatio ? this.canvasWidth / width : this.canvasHeight / height;
        this.offsetX = (this.canvasWidth - width * this.scale) / 2;
        this.offsetY = (this.canvasHeight - height * this.scale) / 2;
        this.frameSize = Math.min(this.maxFrameSize, this.canvasWidth * 0.8);
        this.frameX = (this.canvasWidth - this.frameSize) / 2;
        this.frameY = (this.canvasHeight - this.frameSize) / 2;
        this.drawImage();
      },
      drawImage() {
        this.canvasContext.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
        this.canvasContext.save();
        this.canvasContext.translate(this.offsetX, this.offsetY);
        this.canvasContext.scale(this.scale, this.scale);
        this.canvasContext.drawImage(
          this.sourcePath,
          0,
          0,
          this.imageWidth,
          this.imageHeight
        );
        this.canvasContext.restore();
        this.canvasContext.draw();
      },
      handleTouchStart(e) {
        if (this.isMovingFrame)
          return;
        const touch = e.touches[0];
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
      },
      handleTouchMove(e) {
        if (this.isMovingFrame)
          return;
        const touch = e.touches[0];
        const deltaX = touch.clientX - this.touchStartX;
        const deltaY = touch.clientY - this.touchStartY;
        const scaledWidth = this.imageWidth * this.scale;
        const scaledHeight = this.imageHeight * this.scale;
        const maxOffsetX = Math.max(0, (scaledWidth - this.canvasWidth) / 2);
        const maxOffsetY = Math.max(0, (scaledHeight - this.canvasHeight) / 2);
        this.offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, this.offsetX + deltaX));
        this.offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, this.offsetY + deltaY));
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
        this.drawImage();
      },
      // 修改后的框体触摸处理
      handleFrameTouchStart(e) {
        this.isMovingFrame = true;
        const touch = e.touches[0];
        this.frameStartX = touch.clientX;
        this.frameStartY = touch.clientY;
      },
      handleFrameTouchMove(e) {
        if (!this.isMovingFrame)
          return;
        const touch = e.touches[0];
        const deltaX = touch.clientX - this.frameStartX;
        const deltaY = touch.clientY - this.frameStartY;
        const newX = Math.max(0, Math.min(
          this.canvasWidth - this.frameSize,
          this.frameX + deltaX
        ));
        const newY = Math.max(0, Math.min(
          this.canvasHeight - this.frameSize,
          this.frameY + deltaY
        ));
        this.frameX = newX;
        this.frameY = newY;
        this.frameStartX = touch.clientX;
        this.frameStartY = touch.clientY;
      },
      // 修改后的尺寸调整方法
      handleSizeChange(e) {
        const oldCenterX = this.frameX + this.frameSize / 2;
        this.frameSize = Math.min(e.detail.value, this.canvasWidth);
        this.frameX = oldCenterX - this.frameSize / 2;
        this.frameX = Math.max(0, Math.min(
          this.canvasWidth - this.frameSize,
          this.frameX
        ));
      },
      async handleConfirm() {
        try {
          const res = await new Promise((resolve, reject) => {
            uni.canvasToTempFilePath({
              canvasId: "mainCanvas",
              x: this.frameX - this.offsetX,
              y: this.frameY - this.offsetY,
              width: this.frameSize,
              height: this.frameSize,
              destWidth: 800,
              destHeight: 800,
              fileType: "png",
              quality: 0.9,
              success: resolve,
              fail: reject
            }, this);
          });
          uni.$emit("avatarCropped", res.tempFilePath);
          uni.navigateBack();
        } catch (error) {
          uni.showToast({ title: "裁剪失败", icon: "none" });
        }
      },
      getImageInfo(path) {
        return new Promise((resolve) => {
          uni.getImageInfo({ src: path, success: resolve });
        });
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "cropper-page" }, [
      vue.createElementVNode("view", { class: "canvas-wrapper" }, [
        vue.createElementVNode(
          "canvas",
          {
            "canvas-id": "mainCanvas",
            style: vue.normalizeStyle({ width: $data.canvasWidth + "px", height: $data.canvasHeight + "px" }),
            onTouchstart: _cache[0] || (_cache[0] = (...args) => $options.handleTouchStart && $options.handleTouchStart(...args)),
            onTouchmove: _cache[1] || (_cache[1] = (...args) => $options.handleTouchMove && $options.handleTouchMove(...args)),
            onTouchend: _cache[2] || (_cache[2] = (...args) => _ctx.handleTouchEnd && _ctx.handleTouchEnd(...args))
          },
          null,
          36
          /* STYLE, NEED_HYDRATION */
        ),
        vue.createElementVNode(
          "view",
          {
            class: "crop-mask",
            onTouchstart: _cache[3] || (_cache[3] = (...args) => $options.handleFrameTouchStart && $options.handleFrameTouchStart(...args)),
            onTouchmove: _cache[4] || (_cache[4] = (...args) => $options.handleFrameTouchMove && $options.handleFrameTouchMove(...args))
          },
          [
            vue.createElementVNode(
              "view",
              {
                class: "crop-frame",
                style: vue.normalizeStyle({
                  width: $data.frameSize + "px",
                  height: $data.frameSize + "px",
                  left: $data.frameX + "px",
                  top: $data.frameY + "px"
                })
              },
              null,
              4
              /* STYLE */
            )
          ],
          32
          /* NEED_HYDRATION */
        )
      ]),
      vue.createElementVNode("view", { class: "controls" }, [
        vue.createElementVNode("slider", {
          value: $data.frameSize,
          min: $data.minFrameSize,
          max: $data.maxFrameSize,
          onChanging: _cache[5] || (_cache[5] = (...args) => $options.handleSizeChange && $options.handleSizeChange(...args)),
          activeColor: "#4CD964",
          class: "size-slider"
        }, null, 40, ["value", "min", "max"]),
        vue.createElementVNode("button", {
          class: "confirm-btn",
          onClick: _cache[6] || (_cache[6] = (...args) => $options.handleConfirm && $options.handleConfirm(...args))
        }, "完成裁剪")
      ])
    ]);
  }
  const PagesMineAvatar = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-6f5de06a"], ["__file", "C:/Users/HP/Desktop/farmland/农田害虫/pages/mine/avatar.vue"]]);
  __definePage("pages/login/index", PagesLoginIndex);
  __definePage("pages/login/login", PagesLoginLogin);
  __definePage("pages/login/regist", PagesLoginRegist);
  __definePage("pages/login/forget", PagesLoginForget);
  __definePage("pages/home/home", PagesHomeHome);
  __definePage("pages/home/newsDetail", PagesHomeNewsDetail);
  __definePage("pages/center/center", PagesCenterCenter);
  __definePage("pages/center/identify", PagesCenterIdentify);
  __definePage("pages/center/addLiveDevice", PagesCenterAddLiveDevice);
  __definePage("pages/center/science", PagesCenterScience);
  __definePage("pages/center/scienceDatail", PagesCenterScienceDatail);
  __definePage("pages/instruction/instruction", PagesInstructionInstruction);
  __definePage("pages/instruction/books", PagesInstructionBooks);
  __definePage("pages/instruction/bookdetail", PagesInstructionBookdetail);
  __definePage("pages/instruction/articles", PagesInstructionArticles);
  __definePage("pages/instruction/article_detail", PagesInstructionArticleDetail);
  __definePage("pages/instruction/videos", PagesInstructionVideos);
  __definePage("pages/instruction/ai-qa", PagesInstructionAiQa);
  __definePage("pages/community/community", PagesCommunityCommunity);
  __definePage("pages/community/articleDetail", PagesCommunityArticleDetail);
  __definePage("pages/community/articlePublish", PagesCommunityArticlePublish);
  __definePage("pages/mine/mine", PagesMineMine);
  __definePage("pages/mine/person", PagesMinePerson);
  __definePage("pages/mine/setting", PagesMineSetting);
  __definePage("pages/mine/favourite", PagesMineFavourite);
  __definePage("pages/mine/community", PagesMineCommunity);
  __definePage("pages/community/12", PagesCommunity12);
  __definePage("pages/mine/avatar", PagesMineAvatar);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "C:/Users/HP/Desktop/farmland/农田害虫/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
