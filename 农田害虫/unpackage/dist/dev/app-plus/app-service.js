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
  const _sfc_main$v = {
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
  function _sfc_render$u(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesLoginIndex = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["render", _sfc_render$u], ["__scopeId", "data-v-d08ef7d4"], ["__file", "G:/桌面/farmland/农田害虫/pages/login/index.vue"]]);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const baseURL = "http://123.249.36.252:8082";
  const pendingRequests = /* @__PURE__ */ new Map();
  const generateRequestKey = (config) => {
    const { url, method, data } = config;
    return `${method}_${url}_${JSON.stringify(data || {})}`;
  };
  const addPendingRequest = (config, requestTask) => {
    const requestKey = generateRequestKey(config);
    pendingRequests.set(requestKey, requestTask);
  };
  const removePendingRequest = (config) => {
    const requestKey = generateRequestKey(config);
    pendingRequests.delete(requestKey);
  };
  const cancelDuplicateRequest = (config) => {
    const requestKey = generateRequestKey(config);
    if (pendingRequests.has(requestKey)) {
      const requestTask = pendingRequests.get(requestKey);
      requestTask.abort();
      pendingRequests.delete(requestKey);
    }
  };
  const handleError = (error, reject) => {
    formatAppLog("error", "at utils/request.js:55", "请求失败详情:", error);
    let message = "网络请求失败";
    if (error.errMsg) {
      if (error.errMsg.includes("timeout")) {
        message = "请求超时，请检查网络";
      } else if (error.errMsg.includes("fail")) {
        message = "网络连接失败，请检查网络设置";
      }
    }
    uni.showToast({
      title: message,
      icon: "none",
      duration: 2e3
    });
    reject(error);
  };
  const request = (options) => {
    const config = {
      url: options.url,
      method: options.method || "GET",
      data: options.data,
      timeout: options.timeout || 3e4,
      // 默认30秒超时
      cancelDuplicate: options.cancelDuplicate !== false,
      // 默认取消重复请求
      showLoading: options.showLoading || false,
      // 是否显示loading
      loadingText: options.loadingText || "加载中...",
      // loading文字
      retry: options.retry || 0,
      // 重试次数
      retryDelay: options.retryDelay || 1e3,
      // 重试延迟
      cache: options.cache || false
      // 是否缓存结果
    };
    const fullUrl = baseURL + config.url;
    formatAppLog("log", "at utils/request.js:100", `[请求开始] ${config.method} ${fullUrl}`, config.data || "");
    if (config.cache) {
      const cacheKey = `request_cache_${generateRequestKey(config)}`;
      const cacheData = uni.getStorageSync(cacheKey);
      if (cacheData) {
        const { data, expireTime } = JSON.parse(cacheData);
        if (expireTime > Date.now()) {
          formatAppLog("log", "at utils/request.js:109", `[请求缓存] 使用缓存数据: ${config.url}`);
          return Promise.resolve(data);
        } else {
          uni.removeStorageSync(cacheKey);
        }
      }
    }
    if (config.showLoading) {
      uni.showLoading({
        title: config.loadingText,
        mask: true
      });
    }
    return new Promise((resolve, reject) => {
      if (config.cancelDuplicate) {
        cancelDuplicateRequest(config);
      }
      const token = uni.getStorageSync("token");
      const requestTask = uni.request({
        url: fullUrl,
        method: config.method,
        data: config.data,
        timeout: config.timeout,
        header: {
          "Content-Type": "application/json;charset=UTF-8",
          "Authorization": token ? `Bearer ${token}` : ""
        },
        success: (res) => {
          removePendingRequest(config);
          if (config.showLoading) {
            uni.hideLoading();
          }
          formatAppLog("log", "at utils/request.js:153", `[请求成功] ${config.method} ${fullUrl}`, res);
          if (res.statusCode === 200) {
            if (res.data.code === 200) {
              if (config.cache) {
                const cacheKey = `request_cache_${generateRequestKey(config)}`;
                const cacheData = {
                  data: res.data,
                  expireTime: Date.now() + 5 * 60 * 1e3
                  // 默认缓存5分钟
                };
                uni.setStorageSync(cacheKey, JSON.stringify(cacheData));
              }
              resolve(res.data);
            } else {
              formatAppLog("error", "at utils/request.js:169", `[业务错误] ${res.data.message || "请求失败"}`, res.data);
              uni.showToast({
                title: res.data.message || "请求失败",
                icon: "none"
              });
              reject(res.data);
            }
          } else if (res.statusCode === 401) {
            uni.removeStorageSync("token");
            uni.showToast({
              title: "登录状态已过期，请重新登录",
              icon: "none",
              duration: 2e3
            });
            setTimeout(() => {
              uni.reLaunch({
                url: "/pages/login/login"
              });
            }, 1e3);
            reject(res);
          } else {
            handleError({
              statusCode: res.statusCode,
              errMsg: `HTTP错误 ${res.statusCode}`
            }, reject);
          }
        },
        fail: (err) => {
          removePendingRequest(config);
          if (config.showLoading) {
            uni.hideLoading();
          }
          if (config.retry > 0) {
            config.retry--;
            formatAppLog("log", "at utils/request.js:212", `[请求重试] 剩余次数: ${config.retry}`);
            setTimeout(() => {
              request(config).then(resolve).catch(reject);
            }, config.retryDelay);
            return;
          }
          handleError(err, reject);
        },
        complete: () => {
          formatAppLog("log", "at utils/request.js:223", `[请求完成] ${config.method} ${fullUrl}`);
        }
      });
      addPendingRequest(config, requestTask);
    });
  };
  request.get = (url, data, options = {}) => {
    return request({
      url,
      method: "GET",
      data,
      ...options
    });
  };
  request.post = (url, data, options = {}) => {
    return request({
      url,
      method: "POST",
      data,
      ...options
    });
  };
  request.put = (url, data, options = {}) => {
    return request({
      url,
      method: "PUT",
      data,
      ...options
    });
  };
  request.delete = (url, data, options = {}) => {
    return request({
      url,
      method: "DELETE",
      data,
      ...options
    });
  };
  const registerUser = async (data) => {
    return request.post("/register", data);
  };
  const loginUser = async (data) => {
    return request.post("/login", data, {
      showLoading: true,
      loadingText: "登录中..."
    });
  };
  const resetPassword = async (data) => {
    return request.post("/system/forget/resetPwd", data);
  };
  const sendCodeRegister = async (data) => {
    return request.post("/captchaImage", data);
  };
  const verifyCaptcha = async (data) => {
    return await request.post("/verifyCaptcha", data);
  };
  const getInfo = async () => {
    return request.get("/getInfo");
  };
  var isVue2 = false;
  function set(target, key, val) {
    if (Array.isArray(target)) {
      target.length = Math.max(target.length, key);
      target.splice(key, 1, val);
      return val;
    }
    target[key] = val;
    return val;
  }
  function del(target, key) {
    if (Array.isArray(target)) {
      target.splice(key, 1);
      return;
    }
    delete target[key];
  }
  function getDevtoolsGlobalHook() {
    return getTarget().__VUE_DEVTOOLS_GLOBAL_HOOK__;
  }
  function getTarget() {
    return typeof navigator !== "undefined" && typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {};
  }
  const isProxyAvailable = typeof Proxy === "function";
  const HOOK_SETUP = "devtools-plugin:setup";
  const HOOK_PLUGIN_SETTINGS_SET = "plugin:settings:set";
  let supported;
  let perf;
  function isPerformanceSupported() {
    var _a;
    if (supported !== void 0) {
      return supported;
    }
    if (typeof window !== "undefined" && window.performance) {
      supported = true;
      perf = window.performance;
    } else if (typeof global !== "undefined" && ((_a = global.perf_hooks) === null || _a === void 0 ? void 0 : _a.performance)) {
      supported = true;
      perf = global.perf_hooks.performance;
    } else {
      supported = false;
    }
    return supported;
  }
  function now$2() {
    return isPerformanceSupported() ? perf.now() : Date.now();
  }
  class ApiProxy {
    constructor(plugin, hook) {
      this.target = null;
      this.targetQueue = [];
      this.onQueue = [];
      this.plugin = plugin;
      this.hook = hook;
      const defaultSettings = {};
      if (plugin.settings) {
        for (const id in plugin.settings) {
          const item = plugin.settings[id];
          defaultSettings[id] = item.defaultValue;
        }
      }
      const localSettingsSaveId = `__vue-devtools-plugin-settings__${plugin.id}`;
      let currentSettings = Object.assign({}, defaultSettings);
      try {
        const raw = localStorage.getItem(localSettingsSaveId);
        const data = JSON.parse(raw);
        Object.assign(currentSettings, data);
      } catch (e) {
      }
      this.fallbacks = {
        getSettings() {
          return currentSettings;
        },
        setSettings(value) {
          try {
            localStorage.setItem(localSettingsSaveId, JSON.stringify(value));
          } catch (e) {
          }
          currentSettings = value;
        },
        now() {
          return now$2();
        }
      };
      if (hook) {
        hook.on(HOOK_PLUGIN_SETTINGS_SET, (pluginId, value) => {
          if (pluginId === this.plugin.id) {
            this.fallbacks.setSettings(value);
          }
        });
      }
      this.proxiedOn = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target.on[prop];
          } else {
            return (...args) => {
              this.onQueue.push({
                method: prop,
                args
              });
            };
          }
        }
      });
      this.proxiedTarget = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target[prop];
          } else if (prop === "on") {
            return this.proxiedOn;
          } else if (Object.keys(this.fallbacks).includes(prop)) {
            return (...args) => {
              this.targetQueue.push({
                method: prop,
                args,
                resolve: () => {
                }
              });
              return this.fallbacks[prop](...args);
            };
          } else {
            return (...args) => {
              return new Promise((resolve) => {
                this.targetQueue.push({
                  method: prop,
                  args,
                  resolve
                });
              });
            };
          }
        }
      });
    }
    async setRealTarget(target) {
      this.target = target;
      for (const item of this.onQueue) {
        this.target.on[item.method](...item.args);
      }
      for (const item of this.targetQueue) {
        item.resolve(await this.target[item.method](...item.args));
      }
    }
  }
  function setupDevtoolsPlugin(pluginDescriptor, setupFn) {
    const descriptor = pluginDescriptor;
    const target = getTarget();
    const hook = getDevtoolsGlobalHook();
    const enableProxy = isProxyAvailable && descriptor.enableEarlyProxy;
    if (hook && (target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !enableProxy)) {
      hook.emit(HOOK_SETUP, pluginDescriptor, setupFn);
    } else {
      const proxy = enableProxy ? new ApiProxy(descriptor, hook) : null;
      const list = target.__VUE_DEVTOOLS_PLUGINS__ = target.__VUE_DEVTOOLS_PLUGINS__ || [];
      list.push({
        pluginDescriptor: descriptor,
        setupFn,
        proxy
      });
      if (proxy)
        setupFn(proxy.proxiedTarget);
    }
  }
  /*!
   * pinia v2.1.7
   * (c) 2023 Eduardo San Martin Morote
   * @license MIT
   */
  let activePinia;
  const setActivePinia = (pinia) => activePinia = pinia;
  const piniaSymbol = Symbol("pinia");
  function isPlainObject(o) {
    return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
  }
  var MutationType;
  (function(MutationType2) {
    MutationType2["direct"] = "direct";
    MutationType2["patchObject"] = "patch object";
    MutationType2["patchFunction"] = "patch function";
  })(MutationType || (MutationType = {}));
  const IS_CLIENT = typeof window !== "undefined";
  const USE_DEVTOOLS = IS_CLIENT;
  const _global = /* @__PURE__ */ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof global === "object" && global.global === global ? global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
  function bom(blob, { autoBom = false } = {}) {
    if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
      return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
    }
    return blob;
  }
  function download(url, name, opts) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.responseType = "blob";
    xhr.onload = function() {
      saveAs(xhr.response, name, opts);
    };
    xhr.onerror = function() {
      console.error("could not download file");
    };
    xhr.send();
  }
  function corsEnabled(url) {
    const xhr = new XMLHttpRequest();
    xhr.open("HEAD", url, false);
    try {
      xhr.send();
    } catch (e) {
    }
    return xhr.status >= 200 && xhr.status <= 299;
  }
  function click(node) {
    try {
      node.dispatchEvent(new MouseEvent("click"));
    } catch (e) {
      const evt = document.createEvent("MouseEvents");
      evt.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null);
      node.dispatchEvent(evt);
    }
  }
  const _navigator = typeof navigator === "object" ? navigator : { userAgent: "" };
  const isMacOSWebView = /* @__PURE__ */ (() => /Macintosh/.test(_navigator.userAgent) && /AppleWebKit/.test(_navigator.userAgent) && !/Safari/.test(_navigator.userAgent))();
  const saveAs = !IS_CLIENT ? () => {
  } : (
    // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView or mini program
    typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : (
      // Use msSaveOrOpenBlob as a second approach
      "msSaveOrOpenBlob" in _navigator ? msSaveAs : (
        // Fallback to using FileReader and a popup
        fileSaverSaveAs
      )
    )
  );
  function downloadSaveAs(blob, name = "download", opts) {
    const a = document.createElement("a");
    a.download = name;
    a.rel = "noopener";
    if (typeof blob === "string") {
      a.href = blob;
      if (a.origin !== location.origin) {
        if (corsEnabled(a.href)) {
          download(blob, name, opts);
        } else {
          a.target = "_blank";
          click(a);
        }
      } else {
        click(a);
      }
    } else {
      a.href = URL.createObjectURL(blob);
      setTimeout(function() {
        URL.revokeObjectURL(a.href);
      }, 4e4);
      setTimeout(function() {
        click(a);
      }, 0);
    }
  }
  function msSaveAs(blob, name = "download", opts) {
    if (typeof blob === "string") {
      if (corsEnabled(blob)) {
        download(blob, name, opts);
      } else {
        const a = document.createElement("a");
        a.href = blob;
        a.target = "_blank";
        setTimeout(function() {
          click(a);
        });
      }
    } else {
      navigator.msSaveOrOpenBlob(bom(blob, opts), name);
    }
  }
  function fileSaverSaveAs(blob, name, opts, popup) {
    popup = popup || open("", "_blank");
    if (popup) {
      popup.document.title = popup.document.body.innerText = "downloading...";
    }
    if (typeof blob === "string")
      return download(blob, name, opts);
    const force = blob.type === "application/octet-stream";
    const isSafari = /constructor/i.test(String(_global.HTMLElement)) || "safari" in _global;
    const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
    if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onloadend = function() {
        let url = reader.result;
        if (typeof url !== "string") {
          popup = null;
          throw new Error("Wrong reader.result type");
        }
        url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
        if (popup) {
          popup.location.href = url;
        } else {
          location.assign(url);
        }
        popup = null;
      };
      reader.readAsDataURL(blob);
    } else {
      const url = URL.createObjectURL(blob);
      if (popup)
        popup.location.assign(url);
      else
        location.href = url;
      popup = null;
      setTimeout(function() {
        URL.revokeObjectURL(url);
      }, 4e4);
    }
  }
  function toastMessage(message, type) {
    const piniaMessage = "🍍 " + message;
    if (typeof __VUE_DEVTOOLS_TOAST__ === "function") {
      __VUE_DEVTOOLS_TOAST__(piniaMessage, type);
    } else if (type === "error") {
      console.error(piniaMessage);
    } else if (type === "warn") {
      console.warn(piniaMessage);
    } else {
      console.log(piniaMessage);
    }
  }
  function isPinia(o) {
    return "_a" in o && "install" in o;
  }
  function checkClipboardAccess() {
    if (!("clipboard" in navigator)) {
      toastMessage(`Your browser doesn't support the Clipboard API`, "error");
      return true;
    }
  }
  function checkNotFocusedError(error) {
    if (error instanceof Error && error.message.toLowerCase().includes("document is not focused")) {
      toastMessage('You need to activate the "Emulate a focused page" setting in the "Rendering" panel of devtools.', "warn");
      return true;
    }
    return false;
  }
  async function actionGlobalCopyState(pinia) {
    if (checkClipboardAccess())
      return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(pinia.state.value));
      toastMessage("Global state copied to clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to serialize the state. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalPasteState(pinia) {
    if (checkClipboardAccess())
      return;
    try {
      loadStoresState(pinia, JSON.parse(await navigator.clipboard.readText()));
      toastMessage("Global state pasted from clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to deserialize the state from clipboard. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalSaveState(pinia) {
    try {
      saveAs(new Blob([JSON.stringify(pinia.state.value)], {
        type: "text/plain;charset=utf-8"
      }), "pinia-state.json");
    } catch (error) {
      toastMessage(`Failed to export the state as JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  let fileInput;
  function getFileOpener() {
    if (!fileInput) {
      fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = ".json";
    }
    function openFile() {
      return new Promise((resolve, reject) => {
        fileInput.onchange = async () => {
          const files = fileInput.files;
          if (!files)
            return resolve(null);
          const file = files.item(0);
          if (!file)
            return resolve(null);
          return resolve({ text: await file.text(), file });
        };
        fileInput.oncancel = () => resolve(null);
        fileInput.onerror = reject;
        fileInput.click();
      });
    }
    return openFile;
  }
  async function actionGlobalOpenStateFile(pinia) {
    try {
      const open2 = getFileOpener();
      const result = await open2();
      if (!result)
        return;
      const { text, file } = result;
      loadStoresState(pinia, JSON.parse(text));
      toastMessage(`Global state imported from "${file.name}".`);
    } catch (error) {
      toastMessage(`Failed to import the state from JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  function loadStoresState(pinia, state) {
    for (const key in state) {
      const storeState = pinia.state.value[key];
      if (storeState) {
        Object.assign(storeState, state[key]);
      } else {
        pinia.state.value[key] = state[key];
      }
    }
  }
  function formatDisplay(display) {
    return {
      _custom: {
        display
      }
    };
  }
  const PINIA_ROOT_LABEL = "🍍 Pinia (root)";
  const PINIA_ROOT_ID = "_root";
  function formatStoreForInspectorTree(store) {
    return isPinia(store) ? {
      id: PINIA_ROOT_ID,
      label: PINIA_ROOT_LABEL
    } : {
      id: store.$id,
      label: store.$id
    };
  }
  function formatStoreForInspectorState(store) {
    if (isPinia(store)) {
      const storeNames = Array.from(store._s.keys());
      const storeMap = store._s;
      const state2 = {
        state: storeNames.map((storeId) => ({
          editable: true,
          key: storeId,
          value: store.state.value[storeId]
        })),
        getters: storeNames.filter((id) => storeMap.get(id)._getters).map((id) => {
          const store2 = storeMap.get(id);
          return {
            editable: false,
            key: id,
            value: store2._getters.reduce((getters, key) => {
              getters[key] = store2[key];
              return getters;
            }, {})
          };
        })
      };
      return state2;
    }
    const state = {
      state: Object.keys(store.$state).map((key) => ({
        editable: true,
        key,
        value: store.$state[key]
      }))
    };
    if (store._getters && store._getters.length) {
      state.getters = store._getters.map((getterName) => ({
        editable: false,
        key: getterName,
        value: store[getterName]
      }));
    }
    if (store._customProperties.size) {
      state.customProperties = Array.from(store._customProperties).map((key) => ({
        editable: true,
        key,
        value: store[key]
      }));
    }
    return state;
  }
  function formatEventData(events) {
    if (!events)
      return {};
    if (Array.isArray(events)) {
      return events.reduce((data, event) => {
        data.keys.push(event.key);
        data.operations.push(event.type);
        data.oldValue[event.key] = event.oldValue;
        data.newValue[event.key] = event.newValue;
        return data;
      }, {
        oldValue: {},
        keys: [],
        operations: [],
        newValue: {}
      });
    } else {
      return {
        operation: formatDisplay(events.type),
        key: formatDisplay(events.key),
        oldValue: events.oldValue,
        newValue: events.newValue
      };
    }
  }
  function formatMutationType(type) {
    switch (type) {
      case MutationType.direct:
        return "mutation";
      case MutationType.patchFunction:
        return "$patch";
      case MutationType.patchObject:
        return "$patch";
      default:
        return "unknown";
    }
  }
  let isTimelineActive = true;
  const componentStateTypes = [];
  const MUTATIONS_LAYER_ID = "pinia:mutations";
  const INSPECTOR_ID = "pinia";
  const { assign: assign$1 } = Object;
  const getStoreType = (id) => "🍍 " + id;
  function registerPiniaDevtools(app, pinia) {
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app
    }, (api) => {
      if (typeof api.now !== "function") {
        toastMessage("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
      }
      api.addTimelineLayer({
        id: MUTATIONS_LAYER_ID,
        label: `Pinia 🍍`,
        color: 15064968
      });
      api.addInspector({
        id: INSPECTOR_ID,
        label: "Pinia 🍍",
        icon: "storage",
        treeFilterPlaceholder: "Search stores",
        actions: [
          {
            icon: "content_copy",
            action: () => {
              actionGlobalCopyState(pinia);
            },
            tooltip: "Serialize and copy the state"
          },
          {
            icon: "content_paste",
            action: async () => {
              await actionGlobalPasteState(pinia);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Replace the state with the content of your clipboard"
          },
          {
            icon: "save",
            action: () => {
              actionGlobalSaveState(pinia);
            },
            tooltip: "Save the state as a JSON file"
          },
          {
            icon: "folder_open",
            action: async () => {
              await actionGlobalOpenStateFile(pinia);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Import the state from a JSON file"
          }
        ],
        nodeActions: [
          {
            icon: "restore",
            tooltip: 'Reset the state (with "$reset")',
            action: (nodeId) => {
              const store = pinia._s.get(nodeId);
              if (!store) {
                toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
              } else if (typeof store.$reset !== "function") {
                toastMessage(`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`, "warn");
              } else {
                store.$reset();
                toastMessage(`Store "${nodeId}" reset.`);
              }
            }
          }
        ]
      });
      api.on.inspectComponent((payload, ctx) => {
        const proxy = payload.componentInstance && payload.componentInstance.proxy;
        if (proxy && proxy._pStores) {
          const piniaStores = payload.componentInstance.proxy._pStores;
          Object.values(piniaStores).forEach((store) => {
            payload.instanceData.state.push({
              type: getStoreType(store.$id),
              key: "state",
              editable: true,
              value: store._isOptionsAPI ? {
                _custom: {
                  value: vue.toRaw(store.$state),
                  actions: [
                    {
                      icon: "restore",
                      tooltip: "Reset the state of this store",
                      action: () => store.$reset()
                    }
                  ]
                }
              } : (
                // NOTE: workaround to unwrap transferred refs
                Object.keys(store.$state).reduce((state, key) => {
                  state[key] = store.$state[key];
                  return state;
                }, {})
              )
            });
            if (store._getters && store._getters.length) {
              payload.instanceData.state.push({
                type: getStoreType(store.$id),
                key: "getters",
                editable: false,
                value: store._getters.reduce((getters, key) => {
                  try {
                    getters[key] = store[key];
                  } catch (error) {
                    getters[key] = error;
                  }
                  return getters;
                }, {})
              });
            }
          });
        }
      });
      api.on.getInspectorTree((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          let stores = [pinia];
          stores = stores.concat(Array.from(pinia._s.values()));
          payload.rootNodes = (payload.filter ? stores.filter((store) => "$id" in store ? store.$id.toLowerCase().includes(payload.filter.toLowerCase()) : PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase())) : stores).map(formatStoreForInspectorTree);
        }
      });
      api.on.getInspectorState((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
          if (!inspectedStore) {
            return;
          }
          if (inspectedStore) {
            payload.state = formatStoreForInspectorState(inspectedStore);
          }
        }
      });
      api.on.editInspectorState((payload, ctx) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
          if (!inspectedStore) {
            return toastMessage(`store "${payload.nodeId}" not found`, "error");
          }
          const { path } = payload;
          if (!isPinia(inspectedStore)) {
            if (path.length !== 1 || !inspectedStore._customProperties.has(path[0]) || path[0] in inspectedStore.$state) {
              path.unshift("$state");
            }
          } else {
            path.unshift("state");
          }
          isTimelineActive = false;
          payload.set(inspectedStore, path, payload.state.value);
          isTimelineActive = true;
        }
      });
      api.on.editComponentState((payload) => {
        if (payload.type.startsWith("🍍")) {
          const storeId = payload.type.replace(/^🍍\s*/, "");
          const store = pinia._s.get(storeId);
          if (!store) {
            return toastMessage(`store "${storeId}" not found`, "error");
          }
          const { path } = payload;
          if (path[0] !== "state") {
            return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
          }
          path[0] = "$state";
          isTimelineActive = false;
          payload.set(store, path, payload.state.value);
          isTimelineActive = true;
        }
      });
    });
  }
  function addStoreToDevtools(app, store) {
    if (!componentStateTypes.includes(getStoreType(store.$id))) {
      componentStateTypes.push(getStoreType(store.$id));
    }
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app,
      settings: {
        logStoreChanges: {
          label: "Notify about new/deleted stores",
          type: "boolean",
          defaultValue: true
        }
        // useEmojis: {
        //   label: 'Use emojis in messages ⚡️',
        //   type: 'boolean',
        //   defaultValue: true,
        // },
      }
    }, (api) => {
      const now2 = typeof api.now === "function" ? api.now.bind(api) : Date.now;
      store.$onAction(({ after, onError, name, args }) => {
        const groupId = runningActionId++;
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🛫 " + name,
            subtitle: "start",
            data: {
              store: formatDisplay(store.$id),
              action: formatDisplay(name),
              args
            },
            groupId
          }
        });
        after((result) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              title: "🛬 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                result
              },
              groupId
            }
          });
        });
        onError((error) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              logType: "error",
              title: "💥 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                error
              },
              groupId
            }
          });
        });
      }, true);
      store._customProperties.forEach((name) => {
        vue.watch(() => vue.unref(store[name]), (newValue, oldValue) => {
          api.notifyComponentUpdate();
          api.sendInspectorState(INSPECTOR_ID);
          if (isTimelineActive) {
            api.addTimelineEvent({
              layerId: MUTATIONS_LAYER_ID,
              event: {
                time: now2(),
                title: "Change",
                subtitle: name,
                data: {
                  newValue,
                  oldValue
                },
                groupId: activeAction
              }
            });
          }
        }, { deep: true });
      });
      store.$subscribe(({ events, type }, state) => {
        api.notifyComponentUpdate();
        api.sendInspectorState(INSPECTOR_ID);
        if (!isTimelineActive)
          return;
        const eventData = {
          time: now2(),
          title: formatMutationType(type),
          data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
          groupId: activeAction
        };
        if (type === MutationType.patchFunction) {
          eventData.subtitle = "⤵️";
        } else if (type === MutationType.patchObject) {
          eventData.subtitle = "🧩";
        } else if (events && !Array.isArray(events)) {
          eventData.subtitle = events.type;
        }
        if (events) {
          eventData.data["rawEvent(s)"] = {
            _custom: {
              display: "DebuggerEvent",
              type: "object",
              tooltip: "raw DebuggerEvent[]",
              value: events
            }
          };
        }
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: eventData
        });
      }, { detached: true, flush: "sync" });
      const hotUpdate = store._hotUpdate;
      store._hotUpdate = vue.markRaw((newStore) => {
        hotUpdate(newStore);
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🔥 " + store.$id,
            subtitle: "HMR update",
            data: {
              store: formatDisplay(store.$id),
              info: formatDisplay(`HMR update`)
            }
          }
        });
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
      });
      const { $dispose } = store;
      store.$dispose = () => {
        $dispose();
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
        api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store 🗑`);
      };
      api.notifyComponentUpdate();
      api.sendInspectorTree(INSPECTOR_ID);
      api.sendInspectorState(INSPECTOR_ID);
      api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed 🆕`);
    });
  }
  let runningActionId = 0;
  let activeAction;
  function patchActionForGrouping(store, actionNames, wrapWithProxy) {
    const actions = actionNames.reduce((storeActions, actionName) => {
      storeActions[actionName] = vue.toRaw(store)[actionName];
      return storeActions;
    }, {});
    for (const actionName in actions) {
      store[actionName] = function() {
        const _actionId = runningActionId;
        const trackedStore = wrapWithProxy ? new Proxy(store, {
          get(...args) {
            activeAction = _actionId;
            return Reflect.get(...args);
          },
          set(...args) {
            activeAction = _actionId;
            return Reflect.set(...args);
          }
        }) : store;
        activeAction = _actionId;
        const retValue = actions[actionName].apply(trackedStore, arguments);
        activeAction = void 0;
        return retValue;
      };
    }
  }
  function devtoolsPlugin({ app, store, options }) {
    if (store.$id.startsWith("__hot:")) {
      return;
    }
    store._isOptionsAPI = !!options.state;
    patchActionForGrouping(store, Object.keys(options.actions), store._isOptionsAPI);
    const originalHotUpdate = store._hotUpdate;
    vue.toRaw(store)._hotUpdate = function(newStore) {
      originalHotUpdate.apply(this, arguments);
      patchActionForGrouping(store, Object.keys(newStore._hmrPayload.actions), !!store._isOptionsAPI);
    };
    addStoreToDevtools(
      app,
      // FIXME: is there a way to allow the assignment from Store<Id, S, G, A> to StoreGeneric?
      store
    );
  }
  function createPinia() {
    const scope = vue.effectScope(true);
    const state = scope.run(() => vue.ref({}));
    let _p = [];
    let toBeInstalled = [];
    const pinia = vue.markRaw({
      install(app) {
        setActivePinia(pinia);
        {
          pinia._a = app;
          app.provide(piniaSymbol, pinia);
          app.config.globalProperties.$pinia = pinia;
          if (USE_DEVTOOLS) {
            registerPiniaDevtools(app, pinia);
          }
          toBeInstalled.forEach((plugin) => _p.push(plugin));
          toBeInstalled = [];
        }
      },
      use(plugin) {
        if (!this._a && !isVue2) {
          toBeInstalled.push(plugin);
        } else {
          _p.push(plugin);
        }
        return this;
      },
      _p,
      // it's actually undefined here
      // @ts-expect-error
      _a: null,
      _e: scope,
      _s: /* @__PURE__ */ new Map(),
      state
    });
    if (USE_DEVTOOLS && typeof Proxy !== "undefined") {
      pinia.use(devtoolsPlugin);
    }
    return pinia;
  }
  function patchObject(newState, oldState) {
    for (const key in oldState) {
      const subPatch = oldState[key];
      if (!(key in newState)) {
        continue;
      }
      const targetValue = newState[key];
      if (isPlainObject(targetValue) && isPlainObject(subPatch) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        newState[key] = patchObject(targetValue, subPatch);
      } else {
        {
          newState[key] = subPatch;
        }
      }
    }
    return newState;
  }
  const noop = () => {
  };
  function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
    subscriptions.push(callback);
    const removeSubscription = () => {
      const idx = subscriptions.indexOf(callback);
      if (idx > -1) {
        subscriptions.splice(idx, 1);
        onCleanup();
      }
    };
    if (!detached && vue.getCurrentScope()) {
      vue.onScopeDispose(removeSubscription);
    }
    return removeSubscription;
  }
  function triggerSubscriptions(subscriptions, ...args) {
    subscriptions.slice().forEach((callback) => {
      callback(...args);
    });
  }
  const fallbackRunWithContext = (fn) => fn();
  function mergeReactiveObjects(target, patchToApply) {
    if (target instanceof Map && patchToApply instanceof Map) {
      patchToApply.forEach((value, key) => target.set(key, value));
    }
    if (target instanceof Set && patchToApply instanceof Set) {
      patchToApply.forEach(target.add, target);
    }
    for (const key in patchToApply) {
      if (!patchToApply.hasOwnProperty(key))
        continue;
      const subPatch = patchToApply[key];
      const targetValue = target[key];
      if (isPlainObject(targetValue) && isPlainObject(subPatch) && target.hasOwnProperty(key) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        target[key] = mergeReactiveObjects(targetValue, subPatch);
      } else {
        target[key] = subPatch;
      }
    }
    return target;
  }
  const skipHydrateSymbol = Symbol("pinia:skipHydration");
  function shouldHydrate(obj) {
    return !isPlainObject(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
  }
  const { assign } = Object;
  function isComputed(o) {
    return !!(vue.isRef(o) && o.effect);
  }
  function createOptionsStore(id, options, pinia, hot) {
    const { state, actions, getters } = options;
    const initialState = pinia.state.value[id];
    let store;
    function setup() {
      if (!initialState && !hot) {
        {
          pinia.state.value[id] = state ? state() : {};
        }
      }
      const localState = hot ? (
        // use ref() to unwrap refs inside state TODO: check if this is still necessary
        vue.toRefs(vue.ref(state ? state() : {}).value)
      ) : vue.toRefs(pinia.state.value[id]);
      return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
        if (name in localState) {
          console.warn(`[🍍]: A getter cannot have the same name as another state property. Rename one of them. Found with "${name}" in store "${id}".`);
        }
        computedGetters[name] = vue.markRaw(vue.computed(() => {
          setActivePinia(pinia);
          const store2 = pinia._s.get(id);
          return getters[name].call(store2, store2);
        }));
        return computedGetters;
      }, {}));
    }
    store = createSetupStore(id, setup, options, pinia, hot, true);
    return store;
  }
  function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
    let scope;
    const optionsForPlugin = assign({ actions: {} }, options);
    if (!pinia._e.active) {
      throw new Error("Pinia destroyed");
    }
    const $subscribeOptions = {
      deep: true
      // flush: 'post',
    };
    {
      $subscribeOptions.onTrigger = (event) => {
        if (isListening) {
          debuggerEvents = event;
        } else if (isListening == false && !store._hotUpdating) {
          if (Array.isArray(debuggerEvents)) {
            debuggerEvents.push(event);
          } else {
            console.error("🍍 debuggerEvents should be an array. This is most likely an internal Pinia bug.");
          }
        }
      };
    }
    let isListening;
    let isSyncListening;
    let subscriptions = [];
    let actionSubscriptions = [];
    let debuggerEvents;
    const initialState = pinia.state.value[$id];
    if (!isOptionsStore && !initialState && !hot) {
      {
        pinia.state.value[$id] = {};
      }
    }
    const hotState = vue.ref({});
    let activeListener;
    function $patch(partialStateOrMutator) {
      let subscriptionMutation;
      isListening = isSyncListening = false;
      {
        debuggerEvents = [];
      }
      if (typeof partialStateOrMutator === "function") {
        partialStateOrMutator(pinia.state.value[$id]);
        subscriptionMutation = {
          type: MutationType.patchFunction,
          storeId: $id,
          events: debuggerEvents
        };
      } else {
        mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
        subscriptionMutation = {
          type: MutationType.patchObject,
          payload: partialStateOrMutator,
          storeId: $id,
          events: debuggerEvents
        };
      }
      const myListenerId = activeListener = Symbol();
      vue.nextTick().then(() => {
        if (activeListener === myListenerId) {
          isListening = true;
        }
      });
      isSyncListening = true;
      triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
    }
    const $reset = isOptionsStore ? function $reset2() {
      const { state } = options;
      const newState = state ? state() : {};
      this.$patch(($state) => {
        assign($state, newState);
      });
    } : (
      /* istanbul ignore next */
      () => {
        throw new Error(`🍍: Store "${$id}" is built using the setup syntax and does not implement $reset().`);
      }
    );
    function $dispose() {
      scope.stop();
      subscriptions = [];
      actionSubscriptions = [];
      pinia._s.delete($id);
    }
    function wrapAction(name, action) {
      return function() {
        setActivePinia(pinia);
        const args = Array.from(arguments);
        const afterCallbackList = [];
        const onErrorCallbackList = [];
        function after(callback) {
          afterCallbackList.push(callback);
        }
        function onError(callback) {
          onErrorCallbackList.push(callback);
        }
        triggerSubscriptions(actionSubscriptions, {
          args,
          name,
          store,
          after,
          onError
        });
        let ret;
        try {
          ret = action.apply(this && this.$id === $id ? this : store, args);
        } catch (error) {
          triggerSubscriptions(onErrorCallbackList, error);
          throw error;
        }
        if (ret instanceof Promise) {
          return ret.then((value) => {
            triggerSubscriptions(afterCallbackList, value);
            return value;
          }).catch((error) => {
            triggerSubscriptions(onErrorCallbackList, error);
            return Promise.reject(error);
          });
        }
        triggerSubscriptions(afterCallbackList, ret);
        return ret;
      };
    }
    const _hmrPayload = /* @__PURE__ */ vue.markRaw({
      actions: {},
      getters: {},
      state: [],
      hotState
    });
    const partialStore = {
      _p: pinia,
      // _s: scope,
      $id,
      $onAction: addSubscription.bind(null, actionSubscriptions),
      $patch,
      $reset,
      $subscribe(callback, options2 = {}) {
        const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
        const stopWatcher = scope.run(() => vue.watch(() => pinia.state.value[$id], (state) => {
          if (options2.flush === "sync" ? isSyncListening : isListening) {
            callback({
              storeId: $id,
              type: MutationType.direct,
              events: debuggerEvents
            }, state);
          }
        }, assign({}, $subscribeOptions, options2)));
        return removeSubscription;
      },
      $dispose
    };
    const store = vue.reactive(assign(
      {
        _hmrPayload,
        _customProperties: vue.markRaw(/* @__PURE__ */ new Set())
        // devtools custom properties
      },
      partialStore
      // must be added later
      // setupStore
    ));
    pinia._s.set($id, store);
    const runWithContext = pinia._a && pinia._a.runWithContext || fallbackRunWithContext;
    const setupStore = runWithContext(() => pinia._e.run(() => (scope = vue.effectScope()).run(setup)));
    for (const key in setupStore) {
      const prop = setupStore[key];
      if (vue.isRef(prop) && !isComputed(prop) || vue.isReactive(prop)) {
        if (hot) {
          set(hotState.value, key, vue.toRef(setupStore, key));
        } else if (!isOptionsStore) {
          if (initialState && shouldHydrate(prop)) {
            if (vue.isRef(prop)) {
              prop.value = initialState[key];
            } else {
              mergeReactiveObjects(prop, initialState[key]);
            }
          }
          {
            pinia.state.value[$id][key] = prop;
          }
        }
        {
          _hmrPayload.state.push(key);
        }
      } else if (typeof prop === "function") {
        const actionValue = hot ? prop : wrapAction(key, prop);
        {
          setupStore[key] = actionValue;
        }
        {
          _hmrPayload.actions[key] = prop;
        }
        optionsForPlugin.actions[key] = prop;
      } else {
        if (isComputed(prop)) {
          _hmrPayload.getters[key] = isOptionsStore ? (
            // @ts-expect-error
            options.getters[key]
          ) : prop;
          if (IS_CLIENT) {
            const getters = setupStore._getters || // @ts-expect-error: same
            (setupStore._getters = vue.markRaw([]));
            getters.push(key);
          }
        }
      }
    }
    {
      assign(store, setupStore);
      assign(vue.toRaw(store), setupStore);
    }
    Object.defineProperty(store, "$state", {
      get: () => hot ? hotState.value : pinia.state.value[$id],
      set: (state) => {
        if (hot) {
          throw new Error("cannot set hotState");
        }
        $patch(($state) => {
          assign($state, state);
        });
      }
    });
    {
      store._hotUpdate = vue.markRaw((newStore) => {
        store._hotUpdating = true;
        newStore._hmrPayload.state.forEach((stateKey) => {
          if (stateKey in store.$state) {
            const newStateTarget = newStore.$state[stateKey];
            const oldStateSource = store.$state[stateKey];
            if (typeof newStateTarget === "object" && isPlainObject(newStateTarget) && isPlainObject(oldStateSource)) {
              patchObject(newStateTarget, oldStateSource);
            } else {
              newStore.$state[stateKey] = oldStateSource;
            }
          }
          set(store, stateKey, vue.toRef(newStore.$state, stateKey));
        });
        Object.keys(store.$state).forEach((stateKey) => {
          if (!(stateKey in newStore.$state)) {
            del(store, stateKey);
          }
        });
        isListening = false;
        isSyncListening = false;
        pinia.state.value[$id] = vue.toRef(newStore._hmrPayload, "hotState");
        isSyncListening = true;
        vue.nextTick().then(() => {
          isListening = true;
        });
        for (const actionName in newStore._hmrPayload.actions) {
          const action = newStore[actionName];
          set(store, actionName, wrapAction(actionName, action));
        }
        for (const getterName in newStore._hmrPayload.getters) {
          const getter = newStore._hmrPayload.getters[getterName];
          const getterValue = isOptionsStore ? (
            // special handling of options api
            vue.computed(() => {
              setActivePinia(pinia);
              return getter.call(store, store);
            })
          ) : getter;
          set(store, getterName, getterValue);
        }
        Object.keys(store._hmrPayload.getters).forEach((key) => {
          if (!(key in newStore._hmrPayload.getters)) {
            del(store, key);
          }
        });
        Object.keys(store._hmrPayload.actions).forEach((key) => {
          if (!(key in newStore._hmrPayload.actions)) {
            del(store, key);
          }
        });
        store._hmrPayload = newStore._hmrPayload;
        store._getters = newStore._getters;
        store._hotUpdating = false;
      });
    }
    if (USE_DEVTOOLS) {
      const nonEnumerable = {
        writable: true,
        configurable: true,
        // avoid warning on devtools trying to display this property
        enumerable: false
      };
      ["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((p) => {
        Object.defineProperty(store, p, assign({ value: store[p] }, nonEnumerable));
      });
    }
    pinia._p.forEach((extender) => {
      if (USE_DEVTOOLS) {
        const extensions = scope.run(() => extender({
          store,
          app: pinia._a,
          pinia,
          options: optionsForPlugin
        }));
        Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
        assign(store, extensions);
      } else {
        assign(store, scope.run(() => extender({
          store,
          app: pinia._a,
          pinia,
          options: optionsForPlugin
        })));
      }
    });
    if (store.$state && typeof store.$state === "object" && typeof store.$state.constructor === "function" && !store.$state.constructor.toString().includes("[native code]")) {
      console.warn(`[🍍]: The "state" must be a plain object. It cannot be
	state: () => new MyClass()
Found in store "${store.$id}".`);
    }
    if (initialState && isOptionsStore && options.hydrate) {
      options.hydrate(store.$state, initialState);
    }
    isListening = true;
    isSyncListening = true;
    return store;
  }
  function defineStore(idOrOptions, setup, setupOptions) {
    let id;
    let options;
    const isSetupStore = typeof setup === "function";
    if (typeof idOrOptions === "string") {
      id = idOrOptions;
      options = isSetupStore ? setupOptions : setup;
    } else {
      options = idOrOptions;
      id = idOrOptions.id;
      if (typeof id !== "string") {
        throw new Error(`[🍍]: "defineStore()" must be passed a store id as its first argument.`);
      }
    }
    function useStore(pinia, hot) {
      const hasContext = vue.hasInjectionContext();
      pinia = // in test mode, ignore the argument provided as we can always retrieve a
      // pinia instance with getActivePinia()
      pinia || (hasContext ? vue.inject(piniaSymbol, null) : null);
      if (pinia)
        setActivePinia(pinia);
      if (!activePinia) {
        throw new Error(`[🍍]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?
See https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.
This will fail in production.`);
      }
      pinia = activePinia;
      if (!pinia._s.has(id)) {
        if (isSetupStore) {
          createSetupStore(id, setup, options, pinia);
        } else {
          createOptionsStore(id, options, pinia);
        }
        {
          useStore._pinia = pinia;
        }
      }
      const store = pinia._s.get(id);
      if (hot) {
        const hotId = "__hot:" + id;
        const newStore = isSetupStore ? createSetupStore(hotId, setup, options, pinia, true) : createOptionsStore(hotId, assign({}, options), pinia, true);
        hot._hotUpdate(newStore);
        delete pinia.state.value[hotId];
        pinia._s.delete(hotId);
      }
      if (IS_CLIENT) {
        const currentInstance = vue.getCurrentInstance();
        if (currentInstance && currentInstance.proxy && // avoid adding stores that are just built for hot module replacement
        !hot) {
          const vm = currentInstance.proxy;
          const cache = "_pStores" in vm ? vm._pStores : vm._pStores = {};
          cache[id] = store;
        }
      }
      return store;
    }
    useStore.$id = id;
    return useStore;
  }
  const useAccountStore = defineStore("account", () => {
    const account = vue.ref(uni.getStorageSync("storedAccount") || "");
    const setAccount = (newAccount) => {
      account.value = newAccount;
      uni.setStorageSync("storedAccount", newAccount);
    };
    const getAccount = () => {
      return account.value;
    };
    const clearAccount = () => {
      account.value = "";
      uni.removeStorageSync("storedAccount");
    };
    return {
      account,
      setAccount,
      clearAccount,
      getAccount
    };
  });
  const useUserIdStore = defineStore("userId", () => {
    const userId = vue.ref(uni.getStorageSync("userId") || "");
    const getUserId = () => {
      return userId.value;
    };
    const setUserId = (id) => {
      userId.value = id;
    };
    const clearUserId = () => {
      userId.value = "";
    };
    return {
      userId,
      getUserId,
      setUserId,
      clearUserId
    };
  });
  const _sfc_main$u = {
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
        try {
          const data = {
            "username": this.username,
            "password": this.password
          };
          const res = await loginUser(data);
          if (res.code === 200) {
            const backendToken = res.token;
            uni.setStorage({
              key: "token",
              data: backendToken,
              success: function() {
                formatAppLog("log", "at pages/login/login.vue:79", "Token 存储成功");
              },
              fail: function(err) {
                formatAppLog("error", "at pages/login/login.vue:82", "Token 存储失败:", err);
              }
            });
            const accountStore = useAccountStore();
            accountStore.setAccount(this.username);
            formatAppLog("log", "at pages/login/login.vue:89", "用户信息已存储到 Pinia");
            const userIdStore = useUserIdStore();
            const Info = await getInfo();
            if (Info.code === 200) {
              userIdStore.setUserId(Info.user.userId);
              formatAppLog("log", "at pages/login/login.vue:96", "用户ID已存储到 Pinia");
              formatAppLog("log", "at pages/login/login.vue:97", userIdStore.getUserId());
            }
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
          }
        } catch (error) {
          formatAppLog("error", "at pages/login/login.vue:117", "登录失败:", error);
          uni.showToast({
            title: error.msg,
            icon: "none"
          });
        } finally {
          this.isLoading = false;
        }
      }
    }
  };
  function _sfc_render$t(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesLoginLogin = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["render", _sfc_render$t], ["__scopeId", "data-v-e4e4508d"], ["__file", "G:/桌面/farmland/农田害虫/pages/login/login.vue"]]);
  const _sfc_main$t = {
    data() {
      return {
        account: "",
        password: "",
        confirmPassword: "",
        email: "",
        verificationCode: "",
        isSendingCode: false,
        isSending: false,
        countdown: 60,
        timer: null,
        uuid: ""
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
            icon: "none",
            duration: 2e3
          });
          this.$refs.emailInput.focus();
          return;
        }
        try {
          this.isSending = true;
          const res = await sendCodeRegister({ email: this.email });
          this.isSending = false;
          if (res.code === 200) {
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
            this.uuid = res.uuid;
            uni.showToast({
              title: "验证码已发送到您的邮箱",
              icon: "success",
              duration: 2e3
            });
          } else {
            uni.showToast({
              title: res.msg || "发送验证码失败",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          this.isSending = false;
          uni.showToast({
            title: error.msg,
            icon: "none",
            duration: 2e3
          });
        }
      },
      async register() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.account.trim() === "") {
          uni.showToast({
            title: "请输入账号",
            icon: "none",
            duration: 2e3
          });
          this.$refs.accountInput.focus();
          return;
        }
        if (this.password.trim() === "") {
          uni.showToast({
            title: "请输入密码",
            icon: "none",
            duration: 2e3
          });
          this.$refs.passwordInput.focus();
          return;
        }
        if (this.password.length < 5 || this.password.length > 12) {
          uni.showToast({
            title: "密码长度必须在5-12位之间",
            icon: "none",
            duration: 2e3
          });
          this.$refs.passwordInput.focus();
          return;
        }
        if (this.confirmPassword.trim() === "") {
          uni.showToast({
            title: "请再次输入密码",
            icon: "none",
            duration: 2e3
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (this.password !== this.confirmPassword) {
          uni.showToast({
            title: "两次输入的密码不一致",
            icon: "none",
            duration: 2e3
          });
          this.$refs.confirmPasswordInput.focus();
          return;
        }
        if (!emailRegex.test(this.email)) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none",
            duration: 2e3
          });
          this.$refs.emailInput.focus();
          return;
        }
        if (this.verificationCode.trim() === "") {
          uni.showToast({
            title: "请输入验证码",
            icon: "none",
            duration: 2e3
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
        const codeData = {
          code: this.verificationCode,
          uuid: this.uuid
        };
        try {
          const resCode = await verifyCaptcha(codeData);
          if (resCode.code === 200) {
            const res = await registerUser(data);
            if (res.code === 200) {
              uni.showToast({
                title: "注册成功",
                icon: "success",
                duration: 2e3
              });
              this.account = "";
              this.password = "";
              this.confirmPassword = "";
              this.email = "";
              this.verificationCode = "";
              setTimeout(() => {
                uni.navigateTo({
                  url: "/pages/login/login"
                });
              }, 1500);
            } else {
              uni.showToast({
                title: res.msg || "注册失败，请重试",
                icon: "none",
                duration: 2e3
              });
            }
          } else {
            uni.showToast({
              title: resCode.msg || "验证码错误",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          uni.showToast({
            title: error.msg,
            icon: "none",
            duration: 2e3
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
  function _sfc_render$s(_ctx, _cache, $props, $setup, $data, $options) {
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
                class: vue.normalizeClass(["send", { "disabled": $data.isSendingCode || $data.isSending }]),
                onClick: _cache[5] || (_cache[5] = ($event) => !$data.isSendingCode && !$data.isSending && $options.sendVerificationCode())
              },
              vue.toDisplayString($data.isSending ? "发送中..." : $data.isSendingCode ? `${$data.countdown}s` : "发 送"),
              3
              /* TEXT, CLASS */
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
  const PagesLoginRegist = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["render", _sfc_render$s], ["__scopeId", "data-v-65b7b383"], ["__file", "G:/桌面/farmland/农田害虫/pages/login/regist.vue"]]);
  const _sfc_main$s = {
    data() {
      return {
        account: "",
        newPassword: "",
        confirmPassword: "",
        email: "",
        verificationCode: "",
        isSendingCode: false,
        isSending: false,
        countdown: 60,
        timer: null,
        uuid: ""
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
            icon: "none",
            duration: 2e3
          });
          this.$refs.emailInput.focus();
          return;
        }
        try {
          this.isSending = true;
          const res = await sendCodeRegister({ email: this.email });
          this.isSending = false;
          if (res.code === 200) {
            this.uuid = res.uuid;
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
              title: "验证码已发送到您的邮箱",
              icon: "success",
              duration: 2e3
            });
          } else {
            uni.showToast({
              title: res.msg || "发送验证码失败",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          this.isSending = false;
          uni.showToast({
            title: error.msg,
            icon: "none",
            duration: 2e3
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
          newPassword: this.newPassword,
          email: this.email,
          code: this.verificationCode,
          uuid: this.uuid
        };
        try {
          const res = await resetPassword(data);
          if (res.code === 200) {
            uni.showToast({
              title: "重置密码成功",
              icon: "success",
              duration: 2e3
            });
            this.account = "";
            this.newPassword = "";
            this.confirmPassword = "";
            this.email = "";
            this.verificationCode = "";
            setTimeout(() => {
              uni.navigateTo({
                url: "/pages/login/login"
              });
            }, 2e3);
          } else {
            uni.showToast({
              title: res.msg || "重置密码失败，请重试",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          uni.showToast({
            title: error.msg,
            icon: "none",
            duration: 2e3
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
                class: vue.normalizeClass(["send", { "disabled": $data.isSendingCode || $data.isSending }]),
                onClick: _cache[5] || (_cache[5] = ($event) => !$data.isSendingCode && !$data.isSending && $options.sendVerificationCode())
              },
              vue.toDisplayString($data.isSending ? "发送中..." : $data.isSendingCode ? `${$data.countdown}s` : "发 送"),
              3
              /* TEXT, CLASS */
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
  const PagesLoginForget = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["render", _sfc_render$r], ["__scopeId", "data-v-79044ba6"], ["__file", "G:/桌面/farmland/农田害虫/pages/login/forget.vue"]]);
  const getNewsInfo = () => {
    return request({
      url: "/news/table/list",
      method: "get"
    });
  };
  const useNewsStore = defineStore("news", () => {
    const newsList = vue.ref([]);
    const getNewsList = () => {
      formatAppLog("log", "at stores/news.js:9", newsList.value);
      return newsList.value;
    };
    const setNewsList = (list) => {
      newsList.value = list;
    };
    const getNewsDetail = (id) => {
      return newsList.value.find((item) => item.nid === id);
    };
    return {
      getNewsList,
      setNewsList,
      getNewsDetail
    };
  });
  const _sfc_main$r = {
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
  function _sfc_render$q(_ctx, _cache, $props, $setup, $data, $options) {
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
  const NavBar = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["render", _sfc_render$q], ["__scopeId", "data-v-2202255b"], ["__file", "G:/桌面/farmland/农田害虫/components/NavBar.vue"]]);
  const _sfc_main$q = {
    components: {
      NavBar
    },
    data() {
      return {
        newsList: [
          // {
          //     nid: 0,
          //     title: "现代农业发展新趋势",
          //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
          //     imageUrl: "/static/1.png"
          // },
          // {
          //     id: 1,
          //     title: "现代农业发展新趋势",
          //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
          //     imageUrl: "/static/1.png"
          // },
          // {
          //     id: 2,
          //     title: "现代农业发展新趋势",
          //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
          //     imageUrl: "/static/1.png"
          // },
          // {
          //     id: 3,
          //     title: "现代农业发展新趋势",
          //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
          //     imageUrl: "/static/1.png"
          // },
          // // 其他新闻数据...
        ],
        searchKeyword: "",
        filteredNews: []
      };
    },
    created() {
      this.filteredNews = this.newsList;
    },
    async onLoad() {
      try {
        const newsStore = useNewsStore();
        const res = await getNewsInfo();
        formatAppLog("log", "at pages/home/home.vue:89", res);
        if (res.code === 200) {
          newsStore.setNewsList(res.rows);
          formatAppLog("log", "at pages/home/home.vue:92", "设置新闻列表");
          formatAppLog("log", "at pages/home/home.vue:93", newsStore.getNewsList());
        }
        res.rows.forEach((item) => {
          formatAppLog("log", "at pages/home/home.vue:96", item);
          this.newsList.push(item);
        });
      } catch (error) {
        formatAppLog("log", "at pages/home/home.vue:100", error);
      }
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
          url: `/pages/home/newsDetail?id=${news.nid}`
        });
      }
    }
  };
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-wrapper" }, [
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
              onClick: _cache[2] || (_cache[2] = (...args) => $options.clearSearch && $options.clearSearch(...args)),
              class: "cancle-btn"
            }, "×")) : vue.createCommentVNode("v-if", true)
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
                  key: news.id || news.nid,
                  onClick: ($event) => $options.goToNewsDetail(news),
                  onTouchstart: _cache[3] || (_cache[3] = (...args) => _ctx.handleTouchStart && _ctx.handleTouchStart(...args)),
                  onTouchend: _cache[4] || (_cache[4] = (...args) => _ctx.handleTouchEnd && _ctx.handleTouchEnd(...args))
                }, [
                  vue.createElementVNode("image", {
                    src: news.imageUrl || "/static/1.png",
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
                      vue.toDisplayString(news.content ? news.content.substring(0, 100) + "..." : ""),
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
    ]);
  }
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$p], ["__scopeId", "data-v-07e72d3c"], ["__file", "G:/桌面/farmland/农田害虫/pages/home/home.vue"]]);
  const _sfc_main$p = {
    components: {},
    data() {
      return {
        news: {},
        // 存储新闻详情数据
        newsId: 0,
        formattedContent: ""
      };
    },
    onLoad(options) {
      this.newsId = parseInt(options.id);
      formatAppLog("log", "at pages/home/newsDetail.vue:37", "新闻ID:", this.newsId);
      this.fetchNewsDetail();
    },
    methods: {
      fetchNewsDetail() {
        const newsStore = useNewsStore();
        const newsDetail = newsStore.getNewsDetail(this.newsId);
        formatAppLog("log", "at pages/home/newsDetail.vue:45", "获取到的新闻详情:", newsDetail);
        if (newsDetail) {
          this.news = newsDetail;
          if (!this.news.imageUrl) {
            this.news.imageUrl = "/static/1.png";
          }
          this.formatContent();
        } else {
          uni.showToast({
            title: "未找到该新闻",
            icon: "none"
          });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        }
      },
      // 格式化内容，添加段落缩进
      formatContent() {
        if (!this.news.content) {
          this.formattedContent = "";
          return;
        }
        const paragraphs = this.news.content.split("\n").filter((p) => p.trim());
        let htmlContent = "";
        paragraphs.forEach((paragraph) => {
          htmlContent += `<p style="text-indent: 2em; margin-bottom: 20rpx; line-height: 1.8;">${paragraph.trim()}</p>`;
        });
        this.formattedContent = htmlContent;
      },
      // 返回上一页
      goBack() {
        uni.navigateBack();
      }
    }
  };
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 内容滚动区域 "),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "news-scroll",
        "show-scrollbar": "true"
      }, [
        vue.createCommentVNode(" 图片在滚动区域内 "),
        vue.createElementVNode("image", {
          src: $data.news.imageUrl || "/static/1.png",
          mode: "aspectFill",
          class: "header-image"
        }, null, 8, ["src"]),
        vue.createElementVNode("view", { class: "news-detail-container" }, [
          vue.createElementVNode(
            "text",
            { class: "news-title" },
            vue.toDisplayString($data.news.title),
            1
            /* TEXT */
          ),
          vue.createElementVNode("view", { class: "news-time-bar" }, [
            vue.createElementVNode(
              "text",
              { class: "news-time" },
              "发布于：" + vue.toDisplayString($data.news.createTime || "最近更新"),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("rich-text", {
            nodes: $data.formattedContent,
            class: "news-body"
          }, null, 8, ["nodes"]),
          vue.createCommentVNode(" 添加底部安全区域 "),
          vue.createElementVNode("view", { class: "safe-bottom-area" })
        ])
      ])
    ]);
  }
  const PagesHomeNewsDetail = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["render", _sfc_render$o], ["__scopeId", "data-v-1e13f979"], ["__file", "G:/桌面/farmland/农田害虫/pages/home/newsDetail.vue"]]);
  const _imports_0$3 = "/static/farm.mp4";
  const _sfc_main$o = {};
  function _sfc_render$n(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("cover-view", { class: "video-monitor" }, [
      vue.createCommentVNode(" 这里模拟视频画面，实际使用时可替换为 video 组件 "),
      vue.createElementVNode("video", {
        src: _imports_0$3,
        controls: ""
      })
    ]);
  }
  const videoMonitor = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__scopeId", "data-v-79e02cba"], ["__file", "G:/桌面/farmland/农田害虫/components/videoMonitor.vue"]]);
  const _sfc_main$n = {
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
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesCenterScience = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__scopeId", "data-v-7d5b8b3d"], ["__file", "G:/桌面/farmland/农田害虫/pages/center/science.vue"]]);
  const _imports_0$2 = "/static/1.png";
  const _sfc_main$m = {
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
            id: "001",
            name: "蝗虫",
            latinName: "Locusta migratoria",
            description: "东亚飞蝗，成群啃食作物叶片茎秆",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg"],
            morphology: "体长40-60mm，绿色或褐色，后足发达，前翅狭长",
            harm: "成群啃食叶片、茎秆，导致作物绝收",
            prevention: [
              "生物防治：绿僵菌、微孢子虫制剂；放养鸡鸭捕食",
              "化学防治：高效氯氰菊酯、马拉硫磷喷雾",
              "物理防治：诱虫灯、挖卵沟阻隔蝗蝻"
            ],
            habits: {
              分布区域: "亚洲、非洲温带和热带地区",
              活动时间: "白天活动，夏季高发",
              繁殖周期: "1年2代",
              越冬方式: "以卵在土壤中越冬"
            }
          },
          {
            id: "002",
            name: "稻飞虱",
            latinName: "Nilaparvata lugens",
            description: "褐飞虱，刺吸水稻汁液并传播病毒",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg"],
            morphology: "体长3-5mm，褐色，后足胫节有刺",
            harm: "刺吸水稻汁液，传播病毒病",
            prevention: [
              "生物防治：稻田养鸭、释放缨小蜂",
              "化学防治：吡虫啉、噻虫嗪喷雾",
              "物理防治：黄色粘虫板、灯光诱杀"
            ],
            habits: {
              分布区域: "亚洲水稻种植区",
              活动时间: "夜间迁飞，夏季繁殖",
              繁殖周期: "1年4-6代",
              越冬方式: "南方终年繁殖，北方无法越冬"
            }
          },
          {
            id: "003",
            name: "玉米螟",
            latinName: "Ostrinia furnacalis",
            description: "蛀食玉米茎秆和穗部的主要害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg"],
            morphology: "幼虫淡黄色，背部有暗线，成虫黄褐色翅展25-35mm",
            harm: "蛀食玉米茎秆和穗部",
            prevention: [
              "生物防治：释放赤眼蜂寄生卵、Bt制剂喷雾",
              "化学防治：氯虫苯甲酰胺（康宽）灌心叶",
              "物理防治：粉碎秸秆减少越冬虫源、性诱剂诱杀成虫"
            ],
            habits: {
              分布区域: "全球温带玉米产区",
              活动时间: "成虫夜间活动",
              繁殖周期: "1年2-3代",
              越冬方式: "幼虫在秸秆中越冬"
            }
          },
          {
            id: "004",
            name: "棉铃虫",
            latinName: "Helicoverpa armigera",
            description: "蛀食棉花、番茄等果实的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg"],
            morphology: "幼虫多色（绿/褐），成虫前翅灰黄色",
            harm: "蛀食棉花、番茄等果实",
            prevention: [
              "生物防治：核型多角体病毒（NPV）、草蛉捕食幼虫",
              "化学防治：甲维盐、茚虫威喷雾",
              "物理防治：性诱剂诱捕器、人工摘除虫卵"
            ],
            habits: {
              分布区域: "全球热带至温带",
              活动时间: "成虫夜间活动",
              繁殖周期: "1年4-6代",
              越冬方式: "蛹在土壤中越冬"
            }
          },
          {
            id: "005",
            name: "蚜虫",
            latinName: "Myzus persicae",
            description: "桃蚜，吸汁导致卷叶并传播病毒",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg"],
            morphology: "体小（1-3mm），绿色或黑色，群集嫩叶",
            harm: "吸汁导致卷叶，传播病毒",
            prevention: [
              "生物防治：瓢虫、食蚜蝇、蚜茧蜂",
              "化学防治：吡虫啉、啶虫脒喷雾",
              "物理防治：银色地膜驱蚜、黄板诱杀"
            ],
            habits: {
              分布区域: "全球广泛分布",
              活动时间: "春秋季活跃",
              繁殖周期: "1年10-30代（孤雌生殖）",
              越冬方式: "卵或成虫在杂草上越冬"
            }
          },
          {
            id: "006",
            name: "小菜蛾",
            latinName: "Plutella xylostella",
            description: "啃食十字花科叶片成网状的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg"],
            morphology: "幼虫绿色，成虫灰褐色，翅展12-15mm",
            harm: "啃食十字花科叶片成网状",
            prevention: [
              "生物防治：苏云金杆菌（Bt）、短稳杆菌",
              "化学防治：多杀菌素（艾绿士）、虫螨腈",
              "物理防治：防虫网覆盖、性诱剂诱杀"
            ],
            habits: {
              分布区域: "全球性害虫",
              活动时间: "昼夜活动",
              繁殖周期: "1年10-12代",
              越冬方式: "蛹在残叶上越冬"
            }
          },
          {
            id: "007",
            name: "红蜘蛛",
            latinName: "Tetranychus urticae",
            description: "叶螨，吸食叶片汁液导致黄化",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg"],
            morphology: "体微小（0.5mm），红色或黄色",
            harm: "吸食叶片汁液导致黄化",
            prevention: [
              "生物防治：捕食螨（如智利小植绥螨）",
              "化学防治：阿维菌素、联苯肼酯",
              "物理防治：喷水增湿、清除田间杂草"
            ],
            habits: {
              分布区域: "全球性",
              活动时间: "干燥高温时活跃",
              繁殖周期: "1年10-20代",
              越冬方式: "成虫在树皮裂缝越冬"
            }
          },
          {
            id: "008",
            name: "稻纵卷叶螟",
            latinName: "Cnaphalocrocis medinalis",
            description: "幼虫卷叶取食水稻叶片的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg"],
            morphology: "幼虫黄绿色，成虫翅展15-20mm，前翅有褐色纹",
            harm: "幼虫卷叶取食",
            prevention: [
              "生物防治：释放赤眼蜂、稻螟赤眼蜂",
              "化学防治：氯虫苯甲酰胺、甲维盐",
              "物理防治：灯光诱杀成虫"
            ],
            habits: {
              分布区域: "亚洲水稻区",
              活动时间: "成虫夜间迁飞",
              繁殖周期: "1年4-5代",
              越冬方式: "华南地区终年繁殖"
            }
          },
          {
            id: "009",
            name: "天牛",
            latinName: "Anoplophora chinensis",
            description: "星天牛，蛀食果树、林木树干",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg"],
            morphology: "黑色带白斑，触角长，幼虫乳白色",
            harm: "蛀食果树、林木树干",
            prevention: [
              "生物防治：花绒寄甲幼虫寄生",
              "化学防治：树干注射噻虫啉、毒死蜱",
              "物理防治：铁丝钩杀幼虫、树干涂白防产卵"
            ],
            habits: {
              分布区域: "东亚、北美",
              活动时间: "成虫夏季白天活动",
              繁殖周期: "1-2年1代",
              越冬方式: "幼虫在树干内越冬"
            }
          },
          {
            id: "010",
            name: "蛴螬",
            latinName: "Scarabaeoidea larvae",
            description: "金龟子幼虫，咬断作物根系的地下害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg"],
            morphology: '幼虫白色"C"形，成虫鞘翅坚硬',
            harm: "咬断作物根系",
            prevention: [
              "生物防治：白僵菌、绿僵菌拌土",
              "化学防治：辛硫磷颗粒剂土壤处理",
              "物理防治：黑光灯诱杀成虫、深耕翻土曝晒幼虫"
            ],
            habits: {
              分布区域: "全球土壤中",
              活动时间: "夜间出土（成虫）",
              繁殖周期: "1-3年1代",
              越冬方式: "幼虫在深土中越冬"
            }
          },
          {
            id: "011",
            name: "白粉虱",
            latinName: "Trialeurodes vaporariorum",
            description: "温室白粉虱，刺吸植物汁液并传播病毒",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg"],
            morphology: "成虫体长1-2mm，白色，翅覆盖白色蜡粉；幼虫扁平椭圆形，淡黄色",
            harm: "刺吸植物汁液，分泌蜜露诱发煤污病，传播病毒病",
            prevention: [
              "生物防治：释放丽蚜小蜂",
              "化学防治：螺虫乙酯、噻虫嗪喷雾",
              "物理防治：黄色粘虫板诱杀成虫，温室防虫网阻隔"
            ],
            habits: {
              分布区域: "全球温室及温暖地区",
              活动时间: "白天活动，喜温暖潮湿",
              繁殖周期: "1年10-12代（温室终年繁殖）",
              越冬方式: "成虫或卵在杂草、温室作物上越冬"
            }
          },
          {
            id: "012",
            name: "蓟马",
            latinName: "Frankliniella occidentalis",
            description: "西花蓟马，锉吸叶片花朵并传播病毒",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg"],
            morphology: "成虫体长1-2mm，淡黄色至褐色，翅缘有长缨毛；幼虫体型小，淡黄色",
            harm: "锉吸叶片、花朵，导致银白色斑痕，传播番茄斑萎病毒",
            prevention: [
              "生物防治：捕食螨（如巴氏新小绥螨）",
              "化学防治：乙基多杀菌素、阿维菌素",
              "物理防治：蓝色粘虫板诱杀，清除田间杂草"
            ],
            habits: {
              分布区域: "全球广泛分布",
              活动时间: "高温干燥季节活跃",
              繁殖周期: "1年15-20代（孤雌生殖为主）",
              越冬方式: "成虫在土壤缝隙或残株中越冬"
            }
          },
          {
            id: "013",
            name: "米象",
            latinName: "Sitophilus zeamais",
            description: "玉米象，蛀空仓储粮食的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg"],
            morphology: "成虫体长2-4mm，深褐色，喙细长；幼虫乳白色，无足，蛀食粮粒",
            harm: "蛀空仓储粮食（稻谷、玉米），导致霉变",
            prevention: [
              "生物防治：仓储用寄生蜂",
              "化学防治：磷化铝熏蒸，马拉硫磷喷雾",
              "物理防治：低温（-18℃冷冻24小时）、密封储存"
            ],
            habits: {
              分布区域: "全球仓储环境",
              活动时间: "终年活动（温度>15℃）",
              繁殖周期: "1年4-5代",
              越冬方式: "成虫在粮堆缝隙中越冬"
            }
          },
          {
            id: "014",
            name: "潜叶蝇",
            latinName: "Liriomyza sativae",
            description: "美洲斑潜蝇，幼虫潜食叶肉导致叶片早衰",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png"],
            morphology: "成虫体长2mm，黑色带黄斑；幼虫蛆状，在叶内蛀食形成蛇形白斑",
            harm: "幼虫潜食叶肉，导致叶片早衰",
            prevention: [
              "生物防治：潜蝇姬小蜂",
              "化学防治：灭蝇胺、阿维菌素喷雾",
              "物理防治：及时清除受害叶片，悬挂黄色粘板"
            ],
            habits: {
              分布区域: "全球温带至热带",
              活动时间: "成虫白天活动",
              繁殖周期: "1年10-15代",
              越冬方式: "蛹在土壤或残叶中越冬"
            }
          },
          {
            id: "015",
            name: "黏虫",
            latinName: "Mythimna separata",
            description: "东方黏虫，暴食性群体迁移害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg"],
            morphology: '幼虫体色多变（绿至黑），头部有"八"字纹；成虫灰褐色，翅展35-40mm',
            harm: "暴食性，群体迁移啃食禾本科作物叶片",
            prevention: [
              "生物防治：鸟类（如麻雀）、寄生蜂",
              "化学防治：高效氯氟氰菊酯、甲维盐",
              "物理防治：糖醋液（3:1:6糖:醋:水）诱杀成虫"
            ],
            habits: {
              分布区域: "亚洲、大洋洲",
              活动时间: "成虫夜间迁飞，幼虫昼伏夜出",
              繁殖周期: "1年3-4代",
              越冬方式: "华南地区终年繁殖，北方成虫迁飞而来"
            }
          },
          {
            id: "016",
            name: "稻绿蝽",
            latinName: "Nezara viridula",
            description: "刺吸水稻、豆类汁液的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg"],
            morphology: "成虫体长12-15mm，绿色盾形；若虫绿色带红斑",
            harm: "刺吸水稻、豆类汁液，导致籽粒空瘪",
            prevention: [
              "生物防治：黄猄蚁捕食、卵寄生蜂",
              "化学防治：氟啶虫胺腈、噻虫嗪",
              "物理防治：人工振落捕杀若虫"
            ],
            habits: {
              分布区域: "全球热带至温带",
              活动时间: "白天活动",
              繁殖周期: "1年2-3代",
              越冬方式: "成虫在杂草丛中越冬"
            }
          },
          {
            id: "017",
            name: "枣尺蠖",
            latinName: "Sucra jujuba",
            description: "枣尺蛾，幼虫食枣树叶片的害虫",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg"],
            morphology: "幼虫模拟枣枝，体色灰褐；成虫翅展30-40mm，前翅有波浪纹",
            harm: "幼虫食枣树叶片，严重时整树光秃",
            prevention: [
              "生物防治：枣尺蠖肿腿蜂",
              "化学防治：甲维盐、虫螨腈",
              "物理防治：树干绑塑料环阻隔雌虫上树"
            ],
            habits: {
              分布区域: "中国北方枣区",
              活动时间: "幼虫4-6月危害",
              繁殖周期: "1年1代",
              越冬方式: "蛹在土壤中越冬"
            }
          },
          {
            id: "018",
            name: "柑橘木虱",
            latinName: "Diaphorina citri",
            description: "亚洲柑橘木虱，传播柑橘黄龙病",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg"],
            morphology: "成虫体长3mm，青灰色，停歇时呈45°角；若虫黄色分泌蜜露",
            harm: "传播柑橘黄龙病（HLB），致果树死亡",
            prevention: [
              "生物防治：跳小蜂",
              "化学防治：噻虫啉、吡虫啉",
              "物理防治：修剪病枝减少虫源"
            ],
            habits: {
              分布区域: "亚洲、美洲柑橘产区",
              活动时间: "温暖季节活跃",
              繁殖周期: "1年8-10代",
              越冬方式: "成虫在叶片背面越冬"
            }
          },
          {
            id: "019",
            name: "二十八星瓢虫",
            latinName: "Henosepilachna vigintioctopunctata",
            description: "茄二十八星瓢虫，啃食茄科作物叶片",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg"],
            morphology: "成虫半球形，黄褐色鞘翅有28个黑斑；幼虫纺锤形带枝刺",
            harm: "啃食茄科作物（茄子、马铃薯）叶片成网状",
            prevention: [
              "生物防治：寄生蜂",
              "化学防治：溴氰菊酯、高效氯氰菊酯",
              "物理防治：人工捕捉成虫"
            ],
            habits: {
              分布区域: "亚洲、大洋洲",
              活动时间: "白天活动",
              繁殖周期: "1年3-4代",
              越冬方式: "成虫在土缝或残叶下越冬"
            }
          },
          {
            id: "020",
            name: "地老虎",
            latinName: "Agrotis ipsilon",
            description: "小地老虎，夜间咬断幼苗茎基部",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg",
            images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg"],
            morphology: "幼虫灰黑色，体表颗粒状；成虫灰褐色，翅展40-50mm",
            harm: "夜间咬断幼苗茎基部，造成缺苗",
            prevention: [
              "生物防治：夜蛾黑卵蜂",
              "化学防治：毒死蜱灌根、辛硫磷毒饵",
              "物理防治：傍晚堆鲜草诱杀幼虫"
            ],
            habits: {
              分布区域: "全球温带至热带",
              活动时间: "幼虫夜间出土危害",
              繁殖周期: "1年2-5代（南方）",
              越冬方式: "幼虫或蛹在土壤中越冬"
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
      navigateToForecast() {
        uni.navigateTo({ url: "/pages/center/forecast" });
      },
      startNewsSwitching() {
        setInterval(() => {
          this.currentNewsIndex = (this.currentNewsIndex + 1) % this.latestNews.length;
        }, 1500);
      }
    }
  };
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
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
            src: _imports_0$2,
            class: "video-placeholder"
          }))
        ]),
        vue.createElementVNode("view", { class: "nav-buttons" }, [
          vue.createElementVNode("button", {
            onClick: _cache[1] || (_cache[1] = (...args) => $options.navigateToImageRecognition && $options.navigateToImageRecognition(...args)),
            class: "action-btn"
          }, " 图片识别 "),
          vue.createElementVNode("button", {
            onClick: _cache[2] || (_cache[2] = (...args) => $options.navigateToForecast && $options.navigateToForecast(...args)),
            class: "action-btn"
          }, " 害虫预报 "),
          vue.createElementVNode("button", {
            onClick: _cache[3] || (_cache[3] = (...args) => $options.navigateToAddLiveDevice && $options.navigateToAddLiveDevice(...args)),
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
  const PagesCenterCenter = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-3f122818"], ["__file", "G:/桌面/farmland/农田害虫/pages/center/center.vue"]]);
  const _sfc_main$l = {
    data() {
      return {
        selectedImage: "",
        recognitionResult: "",
        isLoading: false,
        zoomAnimation: {},
        fadeAnimation: {},
        apiError: null
      };
    },
    methods: {
      chooseImage() {
        uni.chooseImage({
          count: 1,
          success: async (res) => {
            this.selectedImage = res.tempFilePaths[0];
            this.isLoading = true;
            this.apiError = null;
            this.createAnimations();
            try {
              const base64 = await this.imageToBase64(this.selectedImage);
              const result = await this.recognizeImage(base64);
              if (result) {
                this.recognitionResult = {
                  species: result.pestName,
                  confidence: result.confidence,
                  dangerLevel: result.dangerLevel,
                  solution: result.solution
                };
                this.saveHistory({
                  image: this.selectedImage,
                  result: this.recognitionResult,
                  time: (/* @__PURE__ */ new Date()).getTime()
                });
              } else {
                throw new Error("识别失败，未返回有效结果");
              }
            } catch (error) {
              formatAppLog("error", "at pages/center/identify.vue:126", "识别过程出错:", error);
              this.apiError = error.message || "识别失败，请重试";
              uni.showToast({
                title: this.apiError,
                icon: "none"
              });
              this.recognitionResult = null;
            } finally {
              this.isLoading = false;
            }
          },
          fail: (err) => {
            formatAppLog("error", "at pages/center/identify.vue:138", "选择图片失败:", err);
            uni.showToast({
              title: "选择图片失败",
              icon: "none"
            });
          }
        });
      },
      // 图片转base64
      imageToBase64(filePath) {
        return new Promise((resolve, reject) => {
          try {
            if (typeof uni.getFileSystemManager === "function") {
              uni.getFileSystemManager().readFile({
                filePath,
                encoding: "base64",
                success: (res) => resolve(res.data),
                fail: (err) => {
                  formatAppLog("warn", "at pages/center/identify.vue:158", "小程序文件系统读取失败，尝试其他方法", err);
                  this.imageUrlToBase64(filePath).then(resolve).catch(reject);
                }
              });
            } else {
              this.imageUrlToBase64(filePath).then(resolve).catch(reject);
            }
          } catch (err) {
            formatAppLog("error", "at pages/center/identify.vue:168", "转换base64错误:", err);
            reject(new Error("图片转换失败"));
          }
        });
      },
      // 通过canvas转换图片为base64
      imageUrlToBase64(url) {
        return new Promise((resolve, reject) => {
          const image = new Image();
          image.setAttribute("crossOrigin", "anonymous");
          image.src = url;
          image.onload = () => {
            try {
              const canvas = document.createElement("canvas");
              const MAX_WIDTH = 800;
              const MAX_HEIGHT = 800;
              let width = image.width;
              let height = image.height;
              if (width > MAX_WIDTH || height > MAX_HEIGHT) {
                const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height);
                width = Math.floor(width * ratio);
                height = Math.floor(height * ratio);
              }
              canvas.width = width;
              canvas.height = height;
              const ctx = canvas.getContext("2d");
              ctx.drawImage(image, 0, 0, width, height);
              const dataURL = canvas.toDataURL("image/jpeg", 0.8);
              const base64 = dataURL.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");
              resolve(base64);
            } catch (error) {
              formatAppLog("error", "at pages/center/identify.vue:212", "Canvas转换失败:", error);
              reject(new Error("Canvas转换图片失败"));
            }
          };
          image.onerror = () => {
            reject(new Error("加载图片失败"));
          };
        });
      },
      // 调用OpenRouter API识别图片
      async recognizeImage(base64Image) {
        const apiKey = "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";
        try {
          const USE_MOCK_DATA = false;
          if (USE_MOCK_DATA)
            ;
          formatAppLog("log", "at pages/center/identify.vue:243", "准备调用API，图片长度:", base64Image.length);
          if (base64Image.length > 1e6) {
            formatAppLog("warn", "at pages/center/identify.vue:246", "图片数据超过1MB，可能导致API请求失败");
          }
          const response = await uni.request({
            url: "https://openrouter.ai/api/v1/chat/completions",
            method: "POST",
            header: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${apiKey}`,
              "HTTP-Referer": "https://farmland-app.example.com"
            },
            data: {
              // 使用正确的OpenRouter免费模型ID
              model: "openai/gpt-3.5-turbo",
              messages: [
                {
                  role: "system",
                  content: 'You are an expert in agricultural pest identification. Analyze the image and identify any pests. Provide the pest name, damage level (1-3), and control methods. Return ONLY JSON format: {"pestName":"pest name","confidence":confidence level(1-100),"dangerLevel":damage level(1-3),"solution":"prevention methods"}. If unidentifiable, return {"pestName":"Unknown pest","confidence":0,"dangerLevel":1,"solution":"Cannot determine"}'
                },
                {
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: "Identify the agricultural pest in this image and return the result in JSON format."
                    },
                    {
                      type: "image_url",
                      image_url: {
                        url: `data:image/jpeg;base64,${base64Image}`
                      }
                    }
                  ]
                }
              ],
              max_tokens: 500
            },
            timeout: 3e4
            // 30秒超时
          });
          formatAppLog("log", "at pages/center/identify.vue:287", "API响应状态码:", response.statusCode);
          if (response.statusCode === 200 && response.data && response.data.choices && response.data.choices.length > 0) {
            formatAppLog("log", "at pages/center/identify.vue:290", "API响应成功");
            const content = response.data.choices[0].message.content;
            formatAppLog("log", "at pages/center/identify.vue:292", "返回内容:", content);
            try {
              const jsonMatch = content.match(/\{[\s\S]*\}/);
              if (jsonMatch) {
                const jsonStr = jsonMatch[0];
                formatAppLog("log", "at pages/center/identify.vue:300", "提取的JSON:", jsonStr);
                const result = JSON.parse(jsonStr);
                if (result.pestName && !this.isChineseChar(result.pestName)) {
                  result.pestName = this.translatePestName(result.pestName);
                }
                return result;
              } else {
                formatAppLog("warn", "at pages/center/identify.vue:310", "无法从API响应中解析JSON，返回模拟结果");
                return this.getFallbackResult();
              }
            } catch (error) {
              formatAppLog("error", "at pages/center/identify.vue:314", "解析API返回的JSON失败:", error);
              return this.getFallbackResult();
            }
          } else {
            formatAppLog("error", "at pages/center/identify.vue:319", "API请求失败，状态码:", response.statusCode);
            if (response.data && response.data.error && (response.data.error.code === 402 || response.data.error.message && response.data.error.message.includes("credits"))) {
              formatAppLog("error", "at pages/center/identify.vue:325", "API积分不足，需要充值或使用模拟数据");
              return {
                pestName: "演示模式",
                confidence: 85,
                dangerLevel: 2,
                solution: "注意：API积分不足，显示模拟数据。实际使用需充值API或使用自己的API密钥。建议使用噻虫嗪等药剂防治。"
              };
            }
            if (response.data && response.data.error && response.data.error.message && response.data.error.message.includes("not a valid model ID")) {
              formatAppLog("error", "at pages/center/identify.vue:338", "模型ID无效，请查看OpenRouter支持的模型列表");
              return {
                pestName: "演示模式",
                confidence: 88,
                dangerLevel: 2,
                solution: "注意：API模型配置错误，显示模拟数据。请使用OpenRouter支持的正确模型ID。"
              };
            }
            if (response.data && response.data.error) {
              formatAppLog("error", "at pages/center/identify.vue:348", "错误详情:", response.data.error);
            }
            return this.getFallbackResult();
          }
        } catch (error) {
          formatAppLog("error", "at pages/center/identify.vue:353", "调用OpenRouter API失败:", error);
          return this.getFallbackResult("API请求异常，请检查网络连接");
        }
      },
      // 检查是否包含中文字符
      isChineseChar(str) {
        const reg = /[\u4e00-\u9fa5]/;
        return reg.test(str);
      },
      // 将英文害虫名称翻译为中文
      translatePestName(name) {
        const pestDict = {
          "aphid": "蚜虫",
          "aphids": "蚜虫",
          "mite": "螨虫",
          "mites": "螨虫",
          "whitefly": "粉虱",
          "whiteflies": "粉虱",
          "thrips": "蓟马",
          "leafhopper": "叶蝉",
          "leafhoppers": "叶蝉",
          "planthopper": "飞虱",
          "planthoppers": "飞虱",
          "caterpillar": "毛虫",
          "caterpillars": "毛虫",
          "bollworm": "棉铃虫",
          "armyworm": "粘虫",
          "armyworms": "粘虫",
          "corn borer": "玉米螟",
          "rice planthopper": "稻飞虱",
          "brown planthopper": "褐飞虱",
          "unknown pest": "未知害虫",
          "cannot identify": "无法识别",
          "cannot determine": "无法确定"
        };
        const lowerName = name.toLowerCase();
        for (const [eng, chn] of Object.entries(pestDict)) {
          if (lowerName.includes(eng)) {
            return chn;
          }
        }
        return name;
      },
      // 获取备用识别结果
      getFallbackResult(message = "请重新上传清晰的害虫图片，或联系农业专家进行人工识别") {
        return {
          pestName: "识别失败-请重试",
          confidence: 0,
          dangerLevel: 1,
          solution: message
        };
      },
      // 保存识别历史
      saveHistory(record) {
        try {
          const historyStr = uni.getStorageSync("pest_recognition_history") || "[]";
          const history = JSON.parse(historyStr);
          history.unshift(record);
          if (history.length > 20) {
            history.pop();
          }
          uni.setStorageSync("pest_recognition_history", JSON.stringify(history));
        } catch (e) {
          formatAppLog("error", "at pages/center/identify.vue:430", "保存历史记录失败:", e);
        }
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
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    return vue.openBlock(), vue.createElementBlock("scroll-view", {
      "scroll-y": "",
      class: "page-container"
    }, [
      vue.createElementVNode("view", { class: "image-recognition-container" }, [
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
                vue.createElementVNode(
                  "text",
                  { class: "species-tag" },
                  "害虫种类：" + vue.toDisplayString($data.recognitionResult.species),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "confidence-tag" },
                  "置信度：" + vue.toDisplayString($data.recognitionResult.confidence) + "%",
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "detail-list" }, [
                vue.createElementVNode("view", { class: "detail-item" }, [
                  vue.createElementVNode("text", { class: "label" }, "危害等级："),
                  vue.createElementVNode(
                    "text",
                    { class: "value danger" },
                    vue.toDisplayString($data.recognitionResult.dangerLevel === 1 ? "★" : $data.recognitionResult.dangerLevel === 2 ? "★★" : "★★★"),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "detail-item" }, [
                  vue.createElementVNode("text", { class: "label" }, "防治建议："),
                  vue.createElementVNode(
                    "text",
                    { class: "value" },
                    vue.toDisplayString($data.recognitionResult.solution),
                    1
                    /* TEXT */
                  )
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
      ])
    ]);
  }
  const PagesCenterIdentify = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__scopeId", "data-v-d5dd9ed4"], ["__file", "G:/桌面/farmland/农田害虫/pages/center/identify.vue"]]);
  const _sfc_main$k = {
    components: {
      NavBar
    }
  };
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesCenterAddLiveDevice = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__scopeId", "data-v-fe2915d1"], ["__file", "G:/桌面/farmland/农田害虫/pages/center/addLiveDevice.vue"]]);
  const pestData = [
    {
      id: "001",
      name: "蝗虫",
      latinName: "Locusta migratoria",
      description: "东亚飞蝗，成群啃食作物叶片茎秆",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg"],
      morphology: "体长40-60mm，绿色或褐色，后足发达，前翅狭长",
      harm: "成群啃食叶片、茎秆，导致作物绝收",
      prevention: [
        "生物防治：绿僵菌、微孢子虫制剂；放养鸡鸭捕食",
        "化学防治：高效氯氰菊酯、马拉硫磷喷雾",
        "物理防治：诱虫灯、挖卵沟阻隔蝗蝻"
      ],
      habits: {
        分布区域: "亚洲、非洲温带和热带地区",
        活动时间: "白天活动，夏季高发",
        繁殖周期: "1年2代",
        越冬方式: "以卵在土壤中越冬"
      }
    },
    {
      id: "002",
      name: "稻飞虱",
      latinName: "Nilaparvata lugens",
      description: "褐飞虱，刺吸水稻汁液并传播病毒",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg"],
      morphology: "体长3-5mm，褐色，后足胫节有刺",
      harm: "刺吸水稻汁液，传播病毒病",
      prevention: [
        "生物防治：稻田养鸭、释放缨小蜂",
        "化学防治：吡虫啉、噻虫嗪喷雾",
        "物理防治：黄色粘虫板、灯光诱杀"
      ],
      habits: {
        分布区域: "亚洲水稻种植区",
        活动时间: "夜间迁飞，夏季繁殖",
        繁殖周期: "1年4-6代",
        越冬方式: "南方终年繁殖，北方无法越冬"
      }
    },
    {
      id: "003",
      name: "玉米螟",
      latinName: "Ostrinia furnacalis",
      description: "蛀食玉米茎秆和穗部的主要害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg"],
      morphology: "幼虫淡黄色，背部有暗线，成虫黄褐色翅展25-35mm",
      harm: "蛀食玉米茎秆和穗部",
      prevention: [
        "生物防治：释放赤眼蜂寄生卵、Bt制剂喷雾",
        "化学防治：氯虫苯甲酰胺（康宽）灌心叶",
        "物理防治：粉碎秸秆减少越冬虫源、性诱剂诱杀成虫"
      ],
      habits: {
        分布区域: "全球温带玉米产区",
        活动时间: "成虫夜间活动",
        繁殖周期: "1年2-3代",
        越冬方式: "幼虫在秸秆中越冬"
      }
    },
    {
      id: "004",
      name: "棉铃虫",
      latinName: "Helicoverpa armigera",
      description: "蛀食棉花、番茄等果实的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg"],
      morphology: "幼虫多色（绿/褐），成虫前翅灰黄色",
      harm: "蛀食棉花、番茄等果实",
      prevention: [
        "生物防治：核型多角体病毒（NPV）、草蛉捕食幼虫",
        "化学防治：甲维盐、茚虫威喷雾",
        "物理防治：性诱剂诱捕器、人工摘除虫卵"
      ],
      habits: {
        分布区域: "全球热带至温带",
        活动时间: "成虫夜间活动",
        繁殖周期: "1年4-6代",
        越冬方式: "蛹在土壤中越冬"
      }
    },
    {
      id: "005",
      name: "蚜虫",
      latinName: "Myzus persicae",
      description: "桃蚜，吸汁导致卷叶并传播病毒",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg"],
      morphology: "体小（1-3mm），绿色或黑色，群集嫩叶",
      harm: "吸汁导致卷叶，传播病毒",
      prevention: [
        "生物防治：瓢虫、食蚜蝇、蚜茧蜂",
        "化学防治：吡虫啉、啶虫脒喷雾",
        "物理防治：银色地膜驱蚜、黄板诱杀"
      ],
      habits: {
        分布区域: "全球广泛分布",
        活动时间: "春秋季活跃",
        繁殖周期: "1年10-30代（孤雌生殖）",
        越冬方式: "卵或成虫在杂草上越冬"
      }
    },
    {
      id: "006",
      name: "小菜蛾",
      latinName: "Plutella xylostella",
      description: "啃食十字花科叶片成网状的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg"],
      morphology: "幼虫绿色，成虫灰褐色，翅展12-15mm",
      harm: "啃食十字花科叶片成网状",
      prevention: [
        "生物防治：苏云金杆菌（Bt）、短稳杆菌",
        "化学防治：多杀菌素（艾绿士）、虫螨腈",
        "物理防治：防虫网覆盖、性诱剂诱杀"
      ],
      habits: {
        分布区域: "全球性害虫",
        活动时间: "昼夜活动",
        繁殖周期: "1年10-12代",
        越冬方式: "蛹在残叶上越冬"
      }
    },
    {
      id: "007",
      name: "红蜘蛛",
      latinName: "Tetranychus urticae",
      description: "叶螨，吸食叶片汁液导致黄化",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg"],
      morphology: "体微小（0.5mm），红色或黄色",
      harm: "吸食叶片汁液导致黄化",
      prevention: [
        "生物防治：捕食螨（如智利小植绥螨）",
        "化学防治：阿维菌素、联苯肼酯",
        "物理防治：喷水增湿、清除田间杂草"
      ],
      habits: {
        分布区域: "全球性",
        活动时间: "干燥高温时活跃",
        繁殖周期: "1年10-20代",
        越冬方式: "成虫在树皮裂缝越冬"
      }
    },
    {
      id: "008",
      name: "稻纵卷叶螟",
      latinName: "Cnaphalocrocis medinalis",
      description: "幼虫卷叶取食水稻叶片的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg"],
      morphology: "幼虫黄绿色，成虫翅展15-20mm，前翅有褐色纹",
      harm: "幼虫卷叶取食",
      prevention: [
        "生物防治：释放赤眼蜂、稻螟赤眼蜂",
        "化学防治：氯虫苯甲酰胺、甲维盐",
        "物理防治：灯光诱杀成虫"
      ],
      habits: {
        分布区域: "亚洲水稻区",
        活动时间: "成虫夜间迁飞",
        繁殖周期: "1年4-5代",
        越冬方式: "华南地区终年繁殖"
      }
    },
    {
      id: "009",
      name: "天牛",
      latinName: "Anoplophora chinensis",
      description: "星天牛，蛀食果树、林木树干",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg"],
      morphology: "黑色带白斑，触角长，幼虫乳白色",
      harm: "蛀食果树、林木树干",
      prevention: [
        "生物防治：花绒寄甲幼虫寄生",
        "化学防治：树干注射噻虫啉、毒死蜱",
        "物理防治：铁丝钩杀幼虫、树干涂白防产卵"
      ],
      habits: {
        分布区域: "东亚、北美",
        活动时间: "成虫夏季白天活动",
        繁殖周期: "1-2年1代",
        越冬方式: "幼虫在树干内越冬"
      }
    },
    {
      id: "010",
      name: "蛴螬",
      latinName: "Scarabaeoidea larvae",
      description: "金龟子幼虫，咬断作物根系的地下害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg"],
      morphology: '幼虫白色"C"形，成虫鞘翅坚硬',
      harm: "咬断作物根系",
      prevention: [
        "生物防治：白僵菌、绿僵菌拌土",
        "化学防治：辛硫磷颗粒剂土壤处理",
        "物理防治：黑光灯诱杀成虫、深耕翻土曝晒幼虫"
      ],
      habits: {
        分布区域: "全球土壤中",
        活动时间: "夜间出土（成虫）",
        繁殖周期: "1-3年1代",
        越冬方式: "幼虫在深土中越冬"
      }
    },
    {
      id: "011",
      name: "白粉虱",
      latinName: "Trialeurodes vaporariorum",
      description: "温室白粉虱，刺吸植物汁液并传播病毒",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg"],
      morphology: "成虫体长1-2mm，白色，翅覆盖白色蜡粉；幼虫扁平椭圆形，淡黄色",
      harm: "刺吸植物汁液，分泌蜜露诱发煤污病，传播病毒病",
      prevention: [
        "生物防治：释放丽蚜小蜂",
        "化学防治：螺虫乙酯、噻虫嗪喷雾",
        "物理防治：黄色粘虫板诱杀成虫，温室防虫网阻隔"
      ],
      habits: {
        分布区域: "全球温室及温暖地区",
        活动时间: "白天活动，喜温暖潮湿",
        繁殖周期: "1年10-12代（温室终年繁殖）",
        越冬方式: "成虫或卵在杂草、温室作物上越冬"
      }
    },
    {
      id: "012",
      name: "蓟马",
      latinName: "Frankliniella occidentalis",
      description: "西花蓟马，锉吸叶片花朵并传播病毒",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg"],
      morphology: "成虫体长1-2mm，淡黄色至褐色，翅缘有长缨毛；幼虫体型小，淡黄色",
      harm: "锉吸叶片、花朵，导致银白色斑痕，传播番茄斑萎病毒",
      prevention: [
        "生物防治：捕食螨（如巴氏新小绥螨）",
        "化学防治：乙基多杀菌素、阿维菌素",
        "物理防治：蓝色粘虫板诱杀，清除田间杂草"
      ],
      habits: {
        分布区域: "全球广泛分布",
        活动时间: "高温干燥季节活跃",
        繁殖周期: "1年15-20代（孤雌生殖为主）",
        越冬方式: "成虫在土壤缝隙或残株中越冬"
      }
    },
    {
      id: "013",
      name: "米象",
      latinName: "Sitophilus zeamais",
      description: "玉米象，蛀空仓储粮食的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg"],
      morphology: "成虫体长2-4mm，深褐色，喙细长；幼虫乳白色，无足，蛀食粮粒",
      harm: "蛀空仓储粮食（稻谷、玉米），导致霉变",
      prevention: [
        "生物防治：仓储用寄生蜂",
        "化学防治：磷化铝熏蒸，马拉硫磷喷雾",
        "物理防治：低温（-18℃冷冻24小时）、密封储存"
      ],
      habits: {
        分布区域: "全球仓储环境",
        活动时间: "终年活动（温度>15℃）",
        繁殖周期: "1年4-5代",
        越冬方式: "成虫在粮堆缝隙中越冬"
      }
    },
    {
      id: "014",
      name: "潜叶蝇",
      latinName: "Liriomyza sativae",
      description: "美洲斑潜蝇，幼虫潜食叶肉导致叶片早衰",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png"],
      morphology: "成虫体长2mm，黑色带黄斑；幼虫蛆状，在叶内蛀食形成蛇形白斑",
      harm: "幼虫潜食叶肉，导致叶片早衰",
      prevention: [
        "生物防治：潜蝇姬小蜂",
        "化学防治：灭蝇胺、阿维菌素喷雾",
        "物理防治：及时清除受害叶片，悬挂黄色粘板"
      ],
      habits: {
        分布区域: "全球温带至热带",
        活动时间: "成虫白天活动",
        繁殖周期: "1年10-15代",
        越冬方式: "蛹在土壤或残叶中越冬"
      }
    },
    {
      id: "015",
      name: "黏虫",
      latinName: "Mythimna separata",
      description: "东方黏虫，暴食性群体迁移害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg"],
      morphology: '幼虫体色多变（绿至黑），头部有"八"字纹；成虫灰褐色，翅展35-40mm',
      harm: "暴食性，群体迁移啃食禾本科作物叶片",
      prevention: [
        "生物防治：鸟类（如麻雀）、寄生蜂",
        "化学防治：高效氯氟氰菊酯、甲维盐",
        "物理防治：糖醋液（3:1:6糖:醋:水）诱杀成虫"
      ],
      habits: {
        分布区域: "亚洲、大洋洲",
        活动时间: "成虫夜间迁飞，幼虫昼伏夜出",
        繁殖周期: "1年3-4代",
        越冬方式: "华南地区终年繁殖，北方成虫迁飞而来"
      }
    },
    {
      id: "016",
      name: "稻绿蝽",
      latinName: "Nezara viridula",
      description: "刺吸水稻、豆类汁液的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg"],
      morphology: "成虫体长12-15mm，绿色盾形；若虫绿色带红斑",
      harm: "刺吸水稻、豆类汁液，导致籽粒空瘪",
      prevention: [
        "生物防治：黄猄蚁捕食、卵寄生蜂",
        "化学防治：氟啶虫胺腈、噻虫嗪",
        "物理防治：人工振落捕杀若虫"
      ],
      habits: {
        分布区域: "全球热带至温带",
        活动时间: "白天活动",
        繁殖周期: "1年2-3代",
        越冬方式: "成虫在杂草丛中越冬"
      }
    },
    {
      id: "017",
      name: "枣尺蠖",
      latinName: "Sucra jujuba",
      description: "枣尺蛾，幼虫食枣树叶片的害虫",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg"],
      morphology: "幼虫模拟枣枝，体色灰褐；成虫翅展30-40mm，前翅有波浪纹",
      harm: "幼虫食枣树叶片，严重时整树光秃",
      prevention: [
        "生物防治：枣尺蠖肿腿蜂",
        "化学防治：甲维盐、虫螨腈",
        "物理防治：树干绑塑料环阻隔雌虫上树"
      ],
      habits: {
        分布区域: "中国北方枣区",
        活动时间: "幼虫4-6月危害",
        繁殖周期: "1年1代",
        越冬方式: "蛹在土壤中越冬"
      }
    },
    {
      id: "018",
      name: "柑橘木虱",
      latinName: "Diaphorina citri",
      description: "亚洲柑橘木虱，传播柑橘黄龙病",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg"],
      morphology: "成虫体长3mm，青灰色，停歇时呈45°角；若虫黄色分泌蜜露",
      harm: "传播柑橘黄龙病（HLB），致果树死亡",
      prevention: [
        "生物防治：跳小蜂",
        "化学防治：噻虫啉、吡虫啉",
        "物理防治：修剪病枝减少虫源"
      ],
      habits: {
        分布区域: "亚洲、美洲柑橘产区",
        活动时间: "温暖季节活跃",
        繁殖周期: "1年8-10代",
        越冬方式: "成虫在叶片背面越冬"
      }
    },
    {
      id: "019",
      name: "二十八星瓢虫",
      latinName: "Henosepilachna vigintioctopunctata",
      description: "茄二十八星瓢虫，啃食茄科作物叶片",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg"],
      morphology: "成虫半球形，黄褐色鞘翅有28个黑斑；幼虫纺锤形带枝刺",
      harm: "啃食茄科作物（茄子、马铃薯）叶片成网状",
      prevention: [
        "生物防治：寄生蜂",
        "化学防治：溴氰菊酯、高效氯氰菊酯",
        "物理防治：人工捕捉成虫"
      ],
      habits: {
        分布区域: "亚洲、大洋洲",
        活动时间: "白天活动",
        繁殖周期: "1年3-4代",
        越冬方式: "成虫在土缝或残叶下越冬"
      }
    },
    {
      id: "020",
      name: "地老虎",
      latinName: "Agrotis ipsilon",
      description: "小地老虎，夜间咬断幼苗茎基部",
      imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg",
      images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg"],
      morphology: "幼虫灰黑色，体表颗粒状；成虫灰褐色，翅展40-50mm",
      harm: "夜间咬断幼苗茎基部，造成缺苗",
      prevention: [
        "生物防治：夜蛾黑卵蜂",
        "化学防治：毒死蜱灌根、辛硫磷毒饵",
        "物理防治：傍晚堆鲜草诱杀幼虫"
      ],
      habits: {
        分布区域: "全球温带至热带",
        活动时间: "幼虫夜间出土危害",
        繁殖周期: "1年2-5代（南方）",
        越冬方式: "幼虫或蛹在土壤中越冬"
      }
    }
  ];
  const _sfc_main$j = {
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
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesCenterScienceDatail = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__scopeId", "data-v-84d8c407"], ["__file", "G:/桌面/farmland/农田害虫/pages/center/scienceDatail.vue"]]);
  const _sfc_main$i = {
    data() {
      return {
        // 日期和季节
        currentDate: "",
        currentSeason: "",
        seasons: ["春季", "夏季", "秋季", "冬季"],
        // 位置信息
        location: "获取中...",
        latitude: 0,
        longitude: 0,
        // 常用城市列表
        commonCities: ["北京市", "上海市", "广州市", "深圳市", "成都市", "杭州市", "南京市", "武汉市", "西安市", "重庆市"],
        showCityPicker: false,
        // 天气数据
        weather: {
          temperature: 25,
          humidity: 65,
          weatherDesc: "晴",
          precipitation: 0
        },
        weatherIconUrl: "/static/1.png",
        // 害虫预警列表
        pestWarningList: [],
        // 弹窗数据
        selectedPest: null,
        // 预设害虫数据库
        pestDatabase: [
          {
            id: 1,
            name: "蚜虫",
            iconUrl: "/static/1.png",
            conditions: {
              seasons: ["春季", "夏季"],
              minTemp: 15,
              maxTemp: 30,
              minHumidity: 60
            },
            riskLevelRules: {
              high: { humidity: 75, temperature: 25 },
              medium: { humidity: 65, temperature: 20 }
            },
            prevention: "使用专用杀虫剂喷洒",
            harmDetail: "吸食植物汁液，导致叶片卷曲，严重影响作物生长",
            preventionDetail: "保持田间卫生，及时清除病残株，喷施呋虫胺、吡虫啉等药剂",
            pesticides: ["吡虫啉", "呋虫胺", "啶虫脒"]
          },
          {
            id: 2,
            name: "稻飞虱",
            iconUrl: "/static/images/pests/leafhopper.png",
            conditions: {
              seasons: ["夏季", "秋季"],
              minTemp: 20,
              maxTemp: 35,
              minHumidity: 70
            },
            riskLevelRules: {
              high: { humidity: 80, temperature: 28 },
              medium: { humidity: 70, temperature: 25 }
            },
            prevention: "排水降湿+药物防治",
            harmDetail: "刺吸稻株汁液，导致植株发黄枯萎，传播病毒病",
            preventionDetail: "合理密植，科学灌溉，药剂防治可用噻嗪酮、吡蚜酮等",
            pesticides: ["噻嗪酮", "吡蚜酮", "烯啶虫胺"]
          },
          {
            id: 3,
            name: "粘虫",
            iconUrl: "/static/images/pests/armyworm.png",
            conditions: {
              seasons: ["夏季", "秋季"],
              minTemp: 18,
              maxTemp: 32,
              minHumidity: 60
            },
            riskLevelRules: {
              high: { humidity: 70, temperature: 26 },
              medium: { humidity: 65, temperature: 22 }
            },
            prevention: "灯光诱杀+农药喷洒",
            harmDetail: "幼虫食害叶片，造成缺刻或孔洞，大发生时可将作物吃光",
            preventionDetail: "设置黑光灯诱杀成虫，发生初期喷施氯虫苯甲酰胺、甲维盐等药剂",
            pesticides: ["氯虫苯甲酰胺", "甲维盐", "茚虫威"]
          },
          {
            id: 4,
            name: "红蜘蛛",
            iconUrl: "/static/images/pests/spider_mite.png",
            conditions: {
              seasons: ["春季", "夏季", "秋季"],
              minTemp: 20,
              maxTemp: 40,
              minHumidity: 30,
              maxHumidity: 60
            },
            riskLevelRules: {
              high: { humidity: 40, temperature: 30 },
              medium: { humidity: 50, temperature: 25 }
            },
            prevention: "控制温湿度+喷药防治",
            harmDetail: "吸食植物表皮细胞，导致叶片失绿，出现黄白色斑点",
            preventionDetail: "保持适宜湿度，避免过于干燥，可喷施阿维菌素、螺虫乙酯等药剂",
            pesticides: ["阿维菌素", "螺虫乙酯", "哒螨灵"]
          }
        ]
      };
    },
    onLoad() {
      this.initPage();
    },
    methods: {
      // 初始化页面
      initPage() {
        this.getCurrentDate();
        this.detectSeason();
        this.getLocation();
      },
      // 获取当前日期
      getCurrentDate() {
        const date = /* @__PURE__ */ new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        this.currentDate = `${year}年${month}月${day}日`;
      },
      // 根据月份检测季节
      detectSeason() {
        const month = (/* @__PURE__ */ new Date()).getMonth() + 1;
        if (month >= 3 && month <= 5) {
          this.currentSeason = "春季";
        } else if (month >= 6 && month <= 8) {
          this.currentSeason = "夏季";
        } else if (month >= 9 && month <= 11) {
          this.currentSeason = "秋季";
        } else {
          this.currentSeason = "冬季";
        }
      },
      // 获取位置信息
      getLocation() {
        uni.showLoading({
          title: "获取位置中..."
        });
        this.getLocationByIP();
      },
      // 通过IP获取位置信息
      getLocationByIP() {
        this.tryMultipleLocationAPIs();
      },
      // 尝试多个位置API
      tryMultipleLocationAPIs() {
        uni.showLoading({
          title: "获取位置中..."
        });
        uni.request({
          url: "https://restapi.amap.com/v3/ip?key=e0aa38c6029bd7407d8cc45f3849f0af",
          method: "GET",
          success: (res) => {
            if (res.data && res.data.status === "1" && res.data.city) {
              this.location = res.data.city;
              formatAppLog("log", "at pages/center/forecast.vue:286", "高德地图获取位置成功:", this.location);
              this.getWeatherData();
              uni.hideLoading();
            } else {
              this.fallbackToIpApi();
            }
          },
          fail: () => {
            this.fallbackToIpApi();
          }
        });
      },
      // 备用位置API
      fallbackToIpApi() {
        uni.request({
          url: "https://ipapi.co/json/",
          method: "GET",
          success: (res) => {
            if (res.data && res.data.city) {
              this.location = res.data.city;
              formatAppLog("log", "at pages/center/forecast.vue:309", "ipapi.co获取位置成功:", this.location);
            } else {
              this.location = "北京市";
            }
            this.getWeatherData();
          },
          fail: () => {
            this.location = "北京市";
            this.getWeatherData();
          },
          complete: () => {
            uni.hideLoading();
          }
        });
      },
      // 刷新位置
      refreshLocation() {
        this.tryMultipleLocationAPIs();
      },
      // 打开城市选择器
      openCityPicker() {
        this.showCityPicker = true;
      },
      // 选择城市
      selectCity(city) {
        this.location = city;
        this.showCityPicker = false;
        this.getWeatherData();
      },
      // 获取天气数据
      getWeatherData() {
        uni.request({
          url: `https://devapi.qweather.com/v7/weather/now?key=8c12e2f377494829bbc9c835b667d34d&location=${encodeURIComponent(this.location)}`,
          method: "GET",
          success: (res) => {
            formatAppLog("log", "at pages/center/forecast.vue:351", "和风天气API返回:", res.data);
            if (res.data && res.data.code === "200" && res.data.now) {
              const now2 = res.data.now;
              this.weather = {
                temperature: parseInt(now2.temp),
                humidity: parseInt(now2.humidity),
                weatherDesc: now2.text,
                precipitation: parseFloat(now2.precip) || 0
              };
              this.weatherIconUrl = this.getWeatherIconFromCode(now2.icon);
              this.generatePestWarning();
            } else {
              this.tryWttrWeatherAPI();
            }
          },
          fail: () => {
            this.tryWttrWeatherAPI();
          }
        });
      },
      // 尝试wttr.in天气API
      tryWttrWeatherAPI() {
        uni.request({
          url: `https://wttr.in/${encodeURIComponent(this.location)}?format=j1`,
          method: "GET",
          header: {
            "User-Agent": "Mozilla/5.0"
          },
          success: (res) => {
            if (res.data && res.data.current_condition) {
              const weatherData = res.data.current_condition[0];
              this.weather = {
                temperature: parseInt(weatherData.temp_C),
                humidity: parseInt(weatherData.humidity),
                weatherDesc: weatherData.weatherDesc[0].value,
                precipitation: parseFloat(weatherData.precipMM) || 0
              };
              this.weatherIconUrl = this.getWeatherIcon(this.weather.weatherDesc);
              this.generatePestWarning();
            } else {
              this.setDefaultWeather();
              this.generatePestWarning();
            }
          },
          fail: () => {
            this.setDefaultWeather();
            this.generatePestWarning();
            uni.showToast({
              title: "获取天气数据失败",
              icon: "none"
            });
          }
        });
      },
      // 从和风天气图标代码获取图标
      getWeatherIconFromCode(iconCode) {
        const iconMap = {
          "100": "/static/images/weather/sunny.png",
          // 晴
          "101": "/static/images/weather/cloudy.png",
          // 多云
          "102": "/static/images/weather/cloudy.png",
          // 少云
          "103": "/static/images/weather/cloudy.png",
          // 晴间多云
          "104": "/static/images/weather/overcast.png",
          // 阴
          "300": "/static/images/weather/light_rain.png",
          // 阵雨
          "301": "/static/images/weather/light_rain.png",
          // 强阵雨
          "302": "/static/images/weather/light_rain.png",
          // 雷阵雨
          "303": "/static/images/weather/light_rain.png",
          // 强雷阵雨
          "304": "/static/images/weather/light_rain.png",
          // 雷阵雨伴有冰雹
          "305": "/static/images/weather/light_rain.png",
          // 小雨
          "306": "/static/images/weather/light_rain.png",
          // 中雨
          "307": "/static/images/weather/light_rain.png",
          // 大雨
          "308": "/static/images/weather/light_rain.png",
          // 极端降雨
          "309": "/static/images/weather/light_rain.png",
          // 毛毛雨/细雨
          "310": "/static/images/weather/light_rain.png",
          // 暴雨
          "311": "/static/images/weather/light_rain.png",
          // 大暴雨
          "312": "/static/images/weather/light_rain.png",
          // 特大暴雨
          "313": "/static/images/weather/light_rain.png",
          // 冻雨
          "314": "/static/images/weather/light_rain.png",
          // 小到中雨
          "315": "/static/images/weather/light_rain.png",
          // 中到大雨
          "316": "/static/images/weather/light_rain.png",
          // 大到暴雨
          "317": "/static/images/weather/light_rain.png",
          // 暴雨到大暴雨
          "318": "/static/images/weather/light_rain.png"
          // 大暴雨到特大暴雨
        };
        return iconMap[iconCode] || "/static/images/weather/sunny.png";
      },
      // 季节选择改变
      onSeasonChange(e) {
        const index = e.detail.value;
        this.currentSeason = this.seasons[index];
        this.generatePestWarning();
      },
      // 根据条件生成害虫预警
      generatePestWarning() {
        this.pestWarningList = [];
        this.pestDatabase.forEach((pest) => {
          const conditions = pest.conditions;
          if (!conditions.seasons.includes(this.currentSeason)) {
            return;
          }
          if (this.weather.temperature < conditions.minTemp || this.weather.temperature > conditions.maxTemp) {
            return;
          }
          if (this.weather.humidity < conditions.minHumidity || conditions.maxHumidity && this.weather.humidity > conditions.maxHumidity) {
            return;
          }
          let riskLevel = "low";
          const rules = pest.riskLevelRules;
          if (this.weather.humidity >= rules.high.humidity && this.weather.temperature >= rules.high.temperature) {
            riskLevel = "high";
          } else if (this.weather.humidity >= rules.medium.humidity && this.weather.temperature >= rules.medium.temperature) {
            riskLevel = "medium";
          }
          this.pestWarningList.push({
            ...pest,
            riskLevel
          });
        });
        if (this.pestWarningList.length === 0) {
          this.pestWarningList.push({
            id: 0,
            name: "当前无害虫预警",
            iconUrl: "/static/images/pests/safe.png",
            riskLevel: "safe",
            prevention: "继续保持田间管理",
            harmDetail: "当前天气条件下无明显害虫风险",
            preventionDetail: "做好常规防护即可",
            pesticides: ["无需使用农药"]
          });
        }
      },
      // 刷新数据
      refreshData() {
        uni.showLoading({
          title: "刷新数据中..."
        });
        this.getCurrentDate();
        this.getLocation();
        setTimeout(() => {
          uni.hideLoading();
          uni.showToast({
            title: "数据已更新",
            icon: "success"
          });
        }, 1e3);
      },
      // 跳转到防治指南页面
      navigateToGuide() {
        uni.navigateTo({
          url: "/pages/guide/pest-guide"
        });
      },
      // 显示害虫详情
      showPestDetail(pest) {
        this.selectedPest = pest;
        this.$refs.pestDetailPopup.open();
      },
      // 隐藏害虫详情
      hidePestDetail() {
        this.$refs.pestDetailPopup.close();
      },
      // 获取风险等级的样式类
      getRiskClass(level) {
        return `risk-${level}`;
      },
      // 获取风险等级的图标
      getRiskIcon(level) {
        switch (level) {
          case "high":
            return "error";
          case "medium":
            return "warn";
          case "low":
            return "info";
          default:
            return "checkmarkempty";
        }
      },
      // 获取风险等级的颜色
      getRiskColor(level) {
        switch (level) {
          case "high":
            return "#ff4d4f";
          case "medium":
            return "#faad14";
          case "low":
            return "#52c41a";
          default:
            return "#52c41a";
        }
      },
      // 获取风险等级的文本
      getRiskText(level) {
        switch (level) {
          case "high":
            return "高风险";
          case "medium":
            return "中风险";
          case "low":
            return "低风险";
          default:
            return "安全";
        }
      },
      // 获取随机数 (min, max)
      getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      },
      // 设置默认天气数据
      setDefaultWeather() {
        const weatherTypes = [
          { desc: "晴", icon: "/static/images/weather/sunny.png", temp: [20, 30], humidity: [40, 60] },
          { desc: "多云", icon: "/static/images/weather/cloudy.png", temp: [18, 28], humidity: [50, 70] }
        ];
        const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        this.weather = {
          temperature: this.getRandomNumber(randomWeather.temp[0], randomWeather.temp[1]),
          humidity: this.getRandomNumber(randomWeather.humidity[0], randomWeather.humidity[1]),
          weatherDesc: randomWeather.desc,
          precipitation: 0
        };
        this.weatherIconUrl = randomWeather.icon;
      },
      // 根据天气描述获取图标
      getWeatherIcon(weatherDesc) {
        weatherDesc = weatherDesc.toLowerCase();
        if (weatherDesc.includes("rain") || weatherDesc.includes("雨")) {
          return "/static/images/weather/light_rain.png";
        } else if (weatherDesc.includes("cloud") || weatherDesc.includes("多云")) {
          return "/static/images/weather/cloudy.png";
        } else if (weatherDesc.includes("overcast") || weatherDesc.includes("阴")) {
          return "/static/images/weather/overcast.png";
        } else {
          return "/static/images/weather/sunny.png";
        }
      }
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    const _component_uni_popup = vue.resolveComponent("uni-popup");
    return vue.openBlock(), vue.createElementBlock("scroll-view", {
      "scroll-y": "",
      class: "forecast-container"
    }, [
      vue.createCommentVNode(" 顶部导航栏 "),
      vue.createElementVNode("view", { class: "top-navbar" }, [
        vue.createElementVNode("view", { class: "date-info" }, [
          vue.createElementVNode(
            "text",
            { class: "date" },
            vue.toDisplayString($data.currentDate),
            1
            /* TEXT */
          ),
          vue.createElementVNode("view", { class: "season-selector" }, [
            vue.createElementVNode("picker", {
              mode: "selector",
              range: $data.seasons,
              onChange: _cache[0] || (_cache[0] = (...args) => $options.onSeasonChange && $options.onSeasonChange(...args))
            }, [
              vue.createElementVNode("view", { class: "season-picker" }, [
                vue.createElementVNode(
                  "text",
                  null,
                  vue.toDisplayString($data.currentSeason),
                  1
                  /* TEXT */
                ),
                vue.createVNode(_component_uni_icons, {
                  type: "down",
                  size: "14",
                  color: "#666"
                })
              ])
            ], 40, ["range"])
          ])
        ]),
        vue.createElementVNode("view", { class: "weather-info" }, [
          vue.createElementVNode("view", {
            class: "location-info",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.refreshLocation && $options.refreshLocation(...args))
          }, [
            vue.createVNode(_component_uni_icons, {
              type: "location",
              size: "16",
              color: "#fff"
            }),
            vue.createElementVNode(
              "text",
              null,
              vue.toDisplayString($data.location),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "weather-icon" }, [
            vue.createElementVNode("image", {
              src: $data.weatherIconUrl,
              mode: "aspectFit"
            }, null, 8, ["src"])
          ]),
          vue.createElementVNode("view", { class: "weather-detail" }, [
            vue.createElementVNode(
              "text",
              { class: "temperature" },
              vue.toDisplayString($data.weather.temperature) + "°C",
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "desc" },
              vue.toDisplayString($data.weather.weatherDesc),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "extra" },
              "湿度: " + vue.toDisplayString($data.weather.humidity) + "%",
              1
              /* TEXT */
            )
          ])
        ])
      ]),
      vue.createCommentVNode(" 中间内容区 "),
      vue.createElementVNode("view", { class: "content-section" }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "title" }, "害虫预警"),
          vue.createElementVNode(
            "text",
            { class: "subtitle" },
            "基于当前" + vue.toDisplayString($data.currentDate) + " | " + vue.toDisplayString($data.currentSeason) + " | " + vue.toDisplayString($data.location) + " | " + vue.toDisplayString($data.weather.weatherDesc),
            1
            /* TEXT */
          )
        ]),
        vue.createCommentVNode(" 预警列表 "),
        vue.createElementVNode("view", { class: "pest-warning-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.pestWarningList, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "pest-item",
                key: index,
                onLongpress: ($event) => $options.showPestDetail(item)
              }, [
                vue.createElementVNode("view", { class: "pest-icon" }, [
                  vue.createElementVNode("image", {
                    src: item.iconUrl,
                    mode: "aspectFit"
                  }, null, 8, ["src"])
                ]),
                vue.createElementVNode("view", { class: "pest-info" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "pest-name" },
                    vue.toDisplayString(item.name),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "view",
                    {
                      class: vue.normalizeClass(["pest-risk", $options.getRiskClass(item.riskLevel)])
                    },
                    [
                      vue.createVNode(_component_uni_icons, {
                        type: $options.getRiskIcon(item.riskLevel),
                        size: "16",
                        color: $options.getRiskColor(item.riskLevel)
                      }, null, 8, ["type", "color"]),
                      vue.createElementVNode(
                        "text",
                        {
                          style: vue.normalizeStyle({ color: $options.getRiskColor(item.riskLevel) })
                        },
                        vue.toDisplayString($options.getRiskText(item.riskLevel)),
                        5
                        /* TEXT, STYLE */
                      )
                    ],
                    2
                    /* CLASS */
                  )
                ]),
                vue.createElementVNode("view", { class: "pest-prevention" }, [
                  vue.createElementVNode(
                    "text",
                    null,
                    vue.toDisplayString(item.prevention),
                    1
                    /* TEXT */
                  )
                ])
              ], 40, ["onLongpress"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 数据来源说明 "),
        vue.createElementVNode("view", { class: "data-source" }, [
          vue.createElementVNode(
            "text",
            null,
            "数据来源: 农业害虫预警系统 + " + vue.toDisplayString($data.location) + "气象数据",
            1
            /* TEXT */
          )
        ]),
        vue.createCommentVNode(" 底部占位区，确保内容不会被底部操作栏遮挡 "),
        vue.createElementVNode("view", { style: { "height": "100px" } })
      ]),
      vue.createCommentVNode(" 害虫详情弹窗 "),
      vue.createVNode(
        _component_uni_popup,
        {
          ref: "pestDetailPopup",
          type: "center"
        },
        {
          default: vue.withCtx(() => [
            $data.selectedPest ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "pest-detail-popup"
            }, [
              vue.createElementVNode("view", { class: "popup-header" }, [
                vue.createElementVNode(
                  "text",
                  null,
                  vue.toDisplayString($data.selectedPest.name) + " - 防治详情",
                  1
                  /* TEXT */
                ),
                vue.createVNode(_component_uni_icons, {
                  type: "closeempty",
                  size: "20",
                  onClick: $options.hidePestDetail
                }, null, 8, ["onClick"])
              ]),
              vue.createElementVNode("view", { class: "pest-detail-content" }, [
                vue.createElementVNode("view", { class: "detail-item" }, [
                  vue.createElementVNode("text", { class: "detail-label" }, "主要危害："),
                  vue.createElementVNode(
                    "text",
                    { class: "detail-value" },
                    vue.toDisplayString($data.selectedPest.harmDetail),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "detail-item" }, [
                  vue.createElementVNode("text", { class: "detail-label" }, "防治措施："),
                  vue.createElementVNode(
                    "text",
                    { class: "detail-value" },
                    vue.toDisplayString($data.selectedPest.preventionDetail),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "detail-item" }, [
                  vue.createElementVNode("text", { class: "detail-label" }, "适用农药："),
                  vue.createElementVNode(
                    "text",
                    { class: "detail-value" },
                    vue.toDisplayString($data.selectedPest.pesticides.join("、")),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ])) : vue.createCommentVNode("v-if", true)
          ]),
          _: 1
          /* STABLE */
        },
        512
        /* NEED_PATCH */
      ),
      vue.createCommentVNode(" 底部操作区 "),
      vue.createElementVNode("view", { class: "bottom-actions" }, [
        vue.createElementVNode("button", {
          class: "action-btn refresh-btn",
          onClick: _cache[2] || (_cache[2] = (...args) => $options.refreshData && $options.refreshData(...args))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "refresh",
            size: "18",
            color: "#fff"
          }),
          vue.createElementVNode("text", null, "刷新数据")
        ]),
        vue.createElementVNode("button", {
          class: "action-btn guide-btn",
          onClick: _cache[3] || (_cache[3] = (...args) => $options.navigateToGuide && $options.navigateToGuide(...args))
        }, [
          vue.createVNode(_component_uni_icons, {
            type: "info",
            size: "18",
            color: "#fff"
          }),
          vue.createElementVNode("text", null, "防治指南")
        ])
      ])
    ]);
  }
  const PagesCenterForecast = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__file", "G:/桌面/farmland/农田害虫/pages/center/forecast.vue"]]);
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
  const PagesInstructionBooks = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__scopeId", "data-v-a9d23cfa"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/books.vue"]]);
  const _imports_0$1 = "/static/images/empty.png";
  const _sfc_main$g = {
    data() {
      return {
        searchText: "",
        isLoadingMore: false,
        categories: [
          { id: "all", name: "全部" },
          { id: "pest", name: "害虫防治" },
          { id: "planting", name: "种植技术" },
          { id: "eco", name: "生态农业" },
          { id: "policy", name: "政策法规" },
          { id: "tech", name: "智慧农业" }
        ],
        articles: [
          {
            id: 1,
            title: "2024年农业补贴政策解读",
            summary: "加大粮食生产补贴，支持绿色农业技术推广，优化资金管理确保精准发放。强化农业保险，推动机械化和智能化转型，促进东中西部均衡发展，助力乡村振兴和农业可持续增长。",
            time: "2024-10-01",
            views: 328,
            categoryId: "pest",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/2024年农业补贴政策_20250419184045A028.jpg",
            featured: true
          },
          {
            id: 2,
            title: "测土配方施肥技术指南",
            summary: "有机农业通过生态循环和天然投入品生产安全食品，保护土壤与生物多样性，推动绿色农业转型，助力可持续发展。",
            time: "2024-10-02",
            views: 256,
            categoryId: "pest",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/测土配方施肥技术_20250419184521A037.jpg"
          },
          {
            id: 3,
            title: "常见农田害虫防治方法",
            summary: '农田害虫通过啃食、传病威胁作物产量。蚜虫、稻飞虱、棉铃虫等需针对性防治，结合轮作、生物天敌、科学用药等绿色防控技术，构建"预防为主、综合防治"体系，保障农业可持续发展。',
            time: "2024-10-03",
            views: 412,
            categoryId: "planting",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/常见农田害虫_20250419184220A030.jpg",
            featured: true
          },
          {
            id: 4,
            title: "农田生态系统中的天敌利用",
            summary: "通过保护瓢虫、寄生蜂等天敌，结合生态种植与科学用药，构建自然控害体系，减少农药使用30%以上，实现绿色防控与农田生态平衡。",
            time: "2024-10-05",
            views: 198,
            categoryId: "eco",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/农田生态系统中天敌利用_20250419184239A031.jpg"
          },
          {
            id: 5,
            title: "如何预防农田害虫滋生",
            summary: '优选抗虫品种，改良土壤健康，加强田间管理，配合生物防治与物理阻隔，构建"预防为主、综合防控"体系，实现减药控害、稳产增收的可持续农业目标。',
            time: "2024-10-06",
            views: 235,
            categoryId: "planting",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/预防农田害虫_20250419184300A032.jpg"
          },
          {
            id: 6,
            title: "水稻高产栽培技术详解",
            summary: "优选良种、科学肥水、精准防病虫、合理密植，配套绿色栽培技术，实现水稻优质高产稳产，保障粮食安全。",
            time: "2024-10-08",
            views: 520,
            categoryId: "policy",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/水稻高产栽培_20250419184314A033.jpg",
            featured: true
          },
          {
            id: 7,
            title: "有机农业与生态循环系统",
            summary: "有机农业拒绝化学合成品，采用堆肥、轮作和天敌防治构建生态循环，确保农产品安全优质，同时改善土壤健康、减少污染，是绿色农业的重要实践。",
            time: "2024-10-10",
            views: 312,
            categoryId: "tech",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/有机农业与生态循环系统_20250419184336A034.jpg"
          },
          {
            id: 8,
            title: "智能农业设备应用指南",
            summary: "融合物联网、无人机与自动驾驶技术，实现精准种植、智能灌溉与高效植保，助力农业提质增效，推动产业数字化转型。",
            time: "2024-10-12",
            views: 186,
            categoryId: "eco",
            imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/智能农业设备应用_20250419184357A035.jpg"
          }
        ]
      };
    },
    computed: {
      filteredArticles() {
        let result = this.articles;
        if (this.searchText) {
          const searchLower = this.searchText.toLowerCase();
          result = result.filter(
            (article) => article.title.toLowerCase().includes(searchLower) || article.summary.toLowerCase().includes(searchLower)
          );
        }
        return result;
      },
      featuredArticles() {
        return this.articles.filter((article) => article.featured);
      }
    },
    methods: {
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/instruction/article_detail?id=${articleId}`
        });
      },
      getCategoryName(categoryId) {
        const category = this.categories.find((item) => item.id === categoryId);
        return category ? category.name : "";
      },
      searchArticles() {
      },
      showMoreFeatured() {
        uni.showToast({
          title: "查看更多功能开发中",
          icon: "none"
        });
      }
    }
  };
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-container" }, [
      vue.createCommentVNode(' 顶部搜索区域\r\n    <view class="header">\r\n      <view class="search-box">\r\n        <text class="iconfont icon-search">&#xe67d;</text>\r\n        <input type="text" placeholder="搜索农业知识" v-model="searchText" @input="searchArticles" class="search-input" />\r\n      </view>\r\n    </view> '),
      vue.createCommentVNode(" 内容区域 "),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "true",
        class: "content-scroll"
      }, [
        vue.createCommentVNode(" 推荐区域 "),
        vue.createElementVNode("view", { class: "featured-section" }, [
          vue.createElementVNode("view", { class: "section-header" }, [
            vue.createElementVNode("text", { class: "section-title" }, "精选推荐"),
            vue.createElementVNode("text", {
              class: "section-more",
              onClick: _cache[0] || (_cache[0] = (...args) => $options.showMoreFeatured && $options.showMoreFeatured(...args))
            }, "查看更多")
          ]),
          vue.createElementVNode("scroll-view", {
            "scroll-x": "true",
            class: "featured-scroll",
            "show-scrollbar": "false"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($options.featuredArticles, (article) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "featured-item",
                  key: article.id,
                  onClick: ($event) => $options.goToArticleDetail(article.id)
                }, [
                  vue.createElementVNode(
                    "view",
                    {
                      class: "featured-image",
                      style: vue.normalizeStyle({ backgroundImage: `url(${article.imageUrl})` })
                    },
                    [
                      vue.createElementVNode(
                        "view",
                        { class: "featured-badge" },
                        vue.toDisplayString($options.getCategoryName(article.categoryId)),
                        1
                        /* TEXT */
                      )
                    ],
                    4
                    /* STYLE */
                  ),
                  vue.createElementVNode("view", { class: "featured-content" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "featured-title" },
                      vue.toDisplayString(article.title),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "featured-summary" },
                      vue.toDisplayString(article.summary),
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
        ]),
        vue.createCommentVNode(" 文章列表 "),
        vue.createElementVNode("view", { class: "article-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($options.filteredArticles, (article) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "article-item",
                key: article.id,
                onClick: ($event) => $options.goToArticleDetail(article.id)
              }, [
                vue.createElementVNode("view", { class: "article-content" }, [
                  vue.createElementVNode("view", { class: "article-header" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "article-title" },
                      vue.toDisplayString(article.title),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "view",
                      { class: "article-badge" },
                      vue.toDisplayString($options.getCategoryName(article.categoryId)),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode(
                    "text",
                    { class: "article-summary" },
                    vue.toDisplayString(article.summary),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", { class: "article-footer" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "article-time" },
                      vue.toDisplayString(article.time),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("view", { class: "article-stats" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "stat-item" },
                        "阅读 " + vue.toDisplayString(article.views || 0),
                        1
                        /* TEXT */
                      )
                    ])
                  ])
                ]),
                article.imageUrl ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "article-image"
                }, [
                  vue.createElementVNode("image", {
                    src: article.imageUrl,
                    mode: "aspectFill"
                  }, null, 8, ["src"])
                ])) : vue.createCommentVNode("v-if", true)
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          vue.createCommentVNode(" 加载更多 "),
          $options.filteredArticles.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "load-more"
          }, [
            vue.createElementVNode(
              "text",
              { class: "load-more-text" },
              vue.toDisplayString($data.isLoadingMore ? "加载中..." : "已经到底了"),
              1
              /* TEXT */
            )
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 无数据提示 "),
          $options.filteredArticles.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "empty-tips"
          }, [
            vue.createElementVNode("image", {
              src: _imports_0$1,
              mode: "aspectFit",
              class: "empty-image"
            }),
            vue.createElementVNode("text", { class: "empty-text" }, "暂无相关内容")
          ])) : vue.createCommentVNode("v-if", true)
        ])
      ])
    ]);
  }
  const PagesInstructionArticles = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-f030f117"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/articles.vue"]]);
  const _sfc_main$f = {
    data() {
      return {
        videos: [
          {
            id: 1,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/1744717859638_20250419185244A038.jpg",
            title: "菜地烟熏法除虫增肥教程",
            description: "本视频介绍了天然除虫，安全增肥，绿色种植，高效护菜的方法",
            duration: "10:25",
            viewCount: "1.2万",
            showImg: true,
            videoContext: null
          },
          {
            id: 2,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/49a64f36c5cb2d354ad97bb7c9f0224_20250419190216A040.jpg",
            title: "地下害虫肆虐，农民如何应对挑战",
            description: "面对地下害虫的猖獗危害，农民需采取科学防治措施，如生物防控、合理用药和土壤管理，有效减少作物损失，确保农业稳产增收。",
            duration: "15:40",
            viewCount: "8743",
            showImg: true,
            videoContext: null
          },
          {
            id: 3,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/1744718059033_20250419190609A041.jpg",
            title: "国外害虫生物防治",
            description: "从传统天敌利用到现代基因技术：国际生物防治百年演进历程与未来趋势",
            duration: "12:18",
            viewCount: "5621",
            showImg: true,
            videoContext: null
          },
          {
            id: 4,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/1744717799532_20250419190810A042.jpg",
            title: "农作物病虫害防治基本知识",
            description: "掌握‘预防为主、综合防治’原则，科学运用农业、生物、物理与化学措施，有效控制病虫危害，保障作物健康生长与农产品质量安全。",
            duration: "18:32",
            viewCount: "7325",
            showImg: true,
            videoContext: null
          },
          {
            id: 5,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/没有农药的古代、如何防治虫害_20250419191302A043.jpg",
            title: "没有农药的古代如何防治害虫",
            description: "以虫治虫溯晋唐，养鸭驱蝗见农书；轮作选种筑生态，火诱犁耙胜天灾。千年智慧蕴其中，无药防控有奇功。",
            duration: "18:32",
            viewCount: "7325",
            showImg: true,
            videoContext: null
          },
          {
            id: 6,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/1744718132772_20250419191411A044.jpg",
            title: "农田小英雄——赤眼蜂",
            description: "赤眼蜂，虫卵克星，身长不足1毫米，却能寄生害虫卵块，使虫卵‘胎死腹中’，是农作物害虫的生物防治‘特种兵’。",
            duration: "18:32",
            viewCount: "7325",
            showImg: true,
            videoContext: null
          },
          {
            id: 7,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/如何科学防治地下害虫_20250419191622A045.jpg",
            title: "如何科学防治地下害虫",
            description: "深耕轮作破虫巢，绿肥诱杀有奇招；生物菌剂护根系，精准用药断虫扰。立体防控护丰收，土传虫害无处逃。",
            duration: "18:32",
            viewCount: "7325",
            showImg: true,
            videoContext: null
          },
          {
            id: 8,
            url: "@/static/farm.mp4",
            imgUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/1744718407207_20250419191652A046.jpg",
            title: "神奇的生物农药",
            description: "源自自然，回归生态！生物农药以菌治虫、以虫克虫，无残留、不伤益虫，用自然之力守护作物健康，开启农业可持续发展新篇章。",
            duration: "18:32",
            viewCount: "7325",
            showImg: true,
            videoContext: null
          }
        ]
      };
    },
    onLoad() {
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
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-container" }, [
      vue.createCommentVNode(" 视频列表 "),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "true",
        class: "content-scroll"
      }, [
        vue.createElementVNode("view", { class: "video-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.videos, (video, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "video-item",
                key: video.id
              }, [
                vue.createElementVNode("view", { class: "video-container" }, [
                  vue.createCommentVNode(" 视频缩略图 "),
                  vue.withDirectives(vue.createElementVNode("view", {
                    class: "thumbnail-container",
                    onClick: ($event) => $options.playVideo(index)
                  }, [
                    vue.createElementVNode("image", {
                      class: "thumbnail",
                      src: video.imgUrl,
                      mode: "aspectFill"
                    }, null, 8, ["src"]),
                    vue.createElementVNode("view", { class: "play-icon" }, [
                      vue.createElementVNode("text", { class: "icon-play" }, "")
                    ])
                  ], 8, ["onClick"]), [
                    [vue.vShow, video.showImg]
                  ]),
                  vue.createCommentVNode(" 视频播放器 "),
                  vue.withDirectives(vue.createElementVNode("video", {
                    src: video.url,
                    id: "video" + index,
                    class: "video-player",
                    controls: "",
                    onPause: ($event) => $options.pauseHandler(index),
                    onEnded: ($event) => $options.endHandler(index)
                  }, null, 40, ["src", "id", "onPause", "onEnded"]), [
                    [vue.vShow, !video.showImg]
                  ])
                ]),
                vue.createCommentVNode(" 视频信息 "),
                vue.createElementVNode("view", { class: "video-info" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "video-title" },
                    vue.toDisplayString(video.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", { class: "video-meta" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "video-duration" },
                      vue.toDisplayString(video.duration || "10:25"),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "video-views" },
                      vue.toDisplayString(video.viewCount || "1.2万") + "次观看",
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode(
                    "text",
                    { class: "video-desc" },
                    vue.toDisplayString(video.description || "本视频详细讲解了农田害虫的识别方法和有效防治措施，帮助农民朋友提高农作物产量。"),
                    1
                    /* TEXT */
                  )
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]),
      vue.createCommentVNode(" 底部提示 "),
      $data.videos.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "footer-tips"
      }, [
        vue.createElementVNode("text", { class: "tips-text" }, "已加载全部视频")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesInstructionVideos = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__scopeId", "data-v-16573309"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/videos.vue"]]);
  const getAi = async (data) => {
    return request.post("/api/qa/ask", data, {
      showLoading: true,
      loadingText: "AI思考中...",
      timeout: 6e4
      // AI请求可能需要更长的超时时间
    });
  };
  var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
  }
  function isObject$2(value) {
    var type = typeof value;
    return value != null && (type == "object" || type == "function");
  }
  var isObject_1 = isObject$2;
  var freeGlobal$1 = typeof commonjsGlobal == "object" && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;
  var _freeGlobal = freeGlobal$1;
  var freeGlobal = _freeGlobal;
  var freeSelf = typeof self == "object" && self && self.Object === Object && self;
  var root$2 = freeGlobal || freeSelf || Function("return this")();
  var _root = root$2;
  var root$1 = _root;
  var now$1 = function() {
    return root$1.Date.now();
  };
  var now_1 = now$1;
  var reWhitespace = /\s/;
  function trimmedEndIndex$1(string) {
    var index = string.length;
    while (index-- && reWhitespace.test(string.charAt(index))) {
    }
    return index;
  }
  var _trimmedEndIndex = trimmedEndIndex$1;
  var trimmedEndIndex = _trimmedEndIndex;
  var reTrimStart = /^\s+/;
  function baseTrim$1(string) {
    return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
  }
  var _baseTrim = baseTrim$1;
  var root = _root;
  var Symbol$3 = root.Symbol;
  var _Symbol = Symbol$3;
  var Symbol$2 = _Symbol;
  var objectProto$1 = Object.prototype;
  var hasOwnProperty = objectProto$1.hasOwnProperty;
  var nativeObjectToString$1 = objectProto$1.toString;
  var symToStringTag$1 = Symbol$2 ? Symbol$2.toStringTag : void 0;
  function getRawTag$1(value) {
    var isOwn = hasOwnProperty.call(value, symToStringTag$1), tag = value[symToStringTag$1];
    try {
      value[symToStringTag$1] = void 0;
      var unmasked = true;
    } catch (e) {
    }
    var result = nativeObjectToString$1.call(value);
    if (unmasked) {
      if (isOwn) {
        value[symToStringTag$1] = tag;
      } else {
        delete value[symToStringTag$1];
      }
    }
    return result;
  }
  var _getRawTag = getRawTag$1;
  var objectProto = Object.prototype;
  var nativeObjectToString = objectProto.toString;
  function objectToString$1(value) {
    return nativeObjectToString.call(value);
  }
  var _objectToString = objectToString$1;
  var Symbol$1 = _Symbol, getRawTag = _getRawTag, objectToString = _objectToString;
  var nullTag = "[object Null]", undefinedTag = "[object Undefined]";
  var symToStringTag = Symbol$1 ? Symbol$1.toStringTag : void 0;
  function baseGetTag$1(value) {
    if (value == null) {
      return value === void 0 ? undefinedTag : nullTag;
    }
    return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
  }
  var _baseGetTag = baseGetTag$1;
  function isObjectLike$1(value) {
    return value != null && typeof value == "object";
  }
  var isObjectLike_1 = isObjectLike$1;
  var baseGetTag = _baseGetTag, isObjectLike = isObjectLike_1;
  var symbolTag = "[object Symbol]";
  function isSymbol$1(value) {
    return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
  }
  var isSymbol_1 = isSymbol$1;
  var baseTrim = _baseTrim, isObject$1 = isObject_1, isSymbol = isSymbol_1;
  var NAN = 0 / 0;
  var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
  var reIsBinary = /^0b[01]+$/i;
  var reIsOctal = /^0o[0-7]+$/i;
  var freeParseInt = parseInt;
  function toNumber$1(value) {
    if (typeof value == "number") {
      return value;
    }
    if (isSymbol(value)) {
      return NAN;
    }
    if (isObject$1(value)) {
      var other = typeof value.valueOf == "function" ? value.valueOf() : value;
      value = isObject$1(other) ? other + "" : other;
    }
    if (typeof value != "string") {
      return value === 0 ? value : +value;
    }
    value = baseTrim(value);
    var isBinary = reIsBinary.test(value);
    return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
  }
  var toNumber_1 = toNumber$1;
  var isObject = isObject_1, now = now_1, toNumber = toNumber_1;
  var FUNC_ERROR_TEXT = "Expected a function";
  var nativeMax = Math.max, nativeMin = Math.min;
  function debounce(func, wait, options) {
    var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
    if (typeof func != "function") {
      throw new TypeError(FUNC_ERROR_TEXT);
    }
    wait = toNumber(wait) || 0;
    if (isObject(options)) {
      leading = !!options.leading;
      maxing = "maxWait" in options;
      maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
      trailing = "trailing" in options ? !!options.trailing : trailing;
    }
    function invokeFunc(time) {
      var args = lastArgs, thisArg = lastThis;
      lastArgs = lastThis = void 0;
      lastInvokeTime = time;
      result = func.apply(thisArg, args);
      return result;
    }
    function leadingEdge(time) {
      lastInvokeTime = time;
      timerId = setTimeout(timerExpired, wait);
      return leading ? invokeFunc(time) : result;
    }
    function remainingWait(time) {
      var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
      return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
    }
    function shouldInvoke(time) {
      var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
      return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
    }
    function timerExpired() {
      var time = now();
      if (shouldInvoke(time)) {
        return trailingEdge(time);
      }
      timerId = setTimeout(timerExpired, remainingWait(time));
    }
    function trailingEdge(time) {
      timerId = void 0;
      if (trailing && lastArgs) {
        return invokeFunc(time);
      }
      lastArgs = lastThis = void 0;
      return result;
    }
    function cancel() {
      if (timerId !== void 0) {
        clearTimeout(timerId);
      }
      lastInvokeTime = 0;
      lastArgs = lastCallTime = lastThis = timerId = void 0;
    }
    function flush() {
      return timerId === void 0 ? result : trailingEdge(now());
    }
    function debounced() {
      var time = now(), isInvoking = shouldInvoke(time);
      lastArgs = arguments;
      lastThis = this;
      lastCallTime = time;
      if (isInvoking) {
        if (timerId === void 0) {
          return leadingEdge(lastCallTime);
        }
        if (maxing) {
          clearTimeout(timerId);
          timerId = setTimeout(timerExpired, wait);
          return invokeFunc(lastCallTime);
        }
      }
      if (timerId === void 0) {
        timerId = setTimeout(timerExpired, wait);
      }
      return result;
    }
    debounced.cancel = cancel;
    debounced.flush = flush;
    return debounced;
  }
  var debounce_1 = debounce;
  const debounce$1 = /* @__PURE__ */ getDefaultExportFromCjs(debounce_1);
  const _sfc_main$e = {
    data() {
      return {
        question: "",
        chatHistory: [],
        isLoading: false,
        isLoadingMore: false,
        userAvatar: "/static/1.png",
        // 用户头像地址
        aiAvatar: "/static/logo.png",
        // AI 头像地址
        chatHistoryHeight: 0,
        scrollTop: 0,
        scrollToView: "",
        // 使用scrollIntoView来定位到特定元素
        textareaHeight: 30,
        // 默认高度，改为40px更符合UI
        minTextareaHeight: 30,
        // 最小高度
        maxTextareaHeight: 90,
        // 最大高度，限制在100px
        lastQuestionTime: 0,
        throttleDelay: 3e3,
        // 3秒节流时间
        page: 1,
        pageSize: 20,
        chatBottom: 0,
        // 聊天内容底部位置
        isUserScrolling: false,
        // 用户是否正在滚动
        forceScroll: false,
        // 是否强制滚动到底部
        scrollTimer: null,
        // 用于处理滚动状态
        lastScrollTop: 0,
        // 用于判断滚动方向
        isScrolling: false,
        // 新增滚动状态
        isAdjustingHeight: false,
        // 新增高度调整状态
        debouncedScroll: null,
        // 新增防抖函数
        newMessageAdded: false,
        // 新增消息添加标志
        showClearDialog: false,
        // 是否显示清除确认对话框
        contentScrollable: true
        // 新增contentScrollable变量
      };
    },
    computed: {
      canAskQuestion() {
        return !this.isLoading && Date.now() - this.lastQuestionTime > this.throttleDelay;
      }
    },
    created() {
      this.loadLocalHistory();
    },
    onLoad() {
      this.setChatHistoryHeight();
      this.textareaHeight = this.minTextareaHeight;
      this.$nextTick(() => {
        setTimeout(() => {
          this.checkContentScrollable();
          this.forceScroll = true;
          this.scrollToBottom();
        }, 500);
      });
      this.debouncedAdjustHeight = debounce$1(this.adjustTextareaHeight, 100);
    },
    onResize() {
      this.setChatHistoryHeight();
      this.checkContentScrollable();
    },
    // 页面显示时重新计算高度
    onShow() {
      this.setChatHistoryHeight();
      setTimeout(() => {
        this.checkContentScrollable();
      }, 300);
      this.$nextTick(() => {
        setTimeout(() => {
          this.forceScroll = true;
          this.scrollToBottom();
        }, 300);
      });
    },
    // 修改监听逻辑，避免多次触发滚动
    watch: {
      chatHistory: {
        handler(newVal, oldVal) {
          if (!oldVal || newVal.length !== oldVal.length) {
            formatAppLog("log", "at pages/instruction/ai-qa.vue:179", "聊天历史变化，消息数量:", newVal.length);
            if (!this.debouncedScroll) {
              this.debouncedScroll = debounce$1(() => {
                if (!this.isUserScrolling) {
                  this.forceScroll = true;
                  this.scrollToBottom();
                }
              }, 200);
            }
            this.debouncedScroll();
            this.$nextTick(() => {
              setTimeout(() => {
                this.checkContentScrollable();
              }, 300);
            });
          }
        },
        deep: true
      },
      // 监听问题变化，自动调整高度
      question(newVal) {
        if (!newVal || newVal.trim() === "") {
          this.textareaHeight = this.minTextareaHeight;
        } else {
          this.adjustTextareaHeight();
        }
      }
    },
    methods: {
      // 检查内容是否需要滚动
      checkContentScrollable() {
        const query = uni.createSelectorQuery().in(this);
        query.select("#messageContainer").boundingClientRect((messageRect) => {
          if (messageRect) {
            formatAppLog("log", "at pages/instruction/ai-qa.vue:222", "消息容器高度:", messageRect.height);
            formatAppLog("log", "at pages/instruction/ai-qa.vue:223", "聊天区域高度:", this.chatHistoryHeight);
            if (messageRect.height <= this.chatHistoryHeight) {
              formatAppLog("log", "at pages/instruction/ai-qa.vue:227", "内容不足以滚动，禁用滚动");
              this.contentScrollable = false;
            } else {
              formatAppLog("log", "at pages/instruction/ai-qa.vue:230", "内容超出可视区域，允许滚动");
              this.contentScrollable = true;
            }
          }
        }).exec();
      },
      setChatHistoryHeight() {
        try {
          const systemInfo = uni.getSystemInfoSync();
          formatAppLog("log", "at pages/instruction/ai-qa.vue:240", "系统信息:", systemInfo);
          const query = uni.createSelectorQuery().in(this);
          query.select(".input-container").boundingClientRect((inputRect) => {
            if (inputRect) {
              formatAppLog("log", "at pages/instruction/ai-qa.vue:246", "输入容器高度:", inputRect.height);
              const inputContainerHeight = inputRect.height || 70;
              const padding = 40;
              const safetyMargin = 20;
              this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding - safetyMargin;
              formatAppLog("log", "at pages/instruction/ai-qa.vue:255", "计算的聊天区域高度:", this.chatHistoryHeight);
              this.$nextTick(() => {
                setTimeout(() => {
                  if (this.chatHistory.length > 0) {
                    this.forceScroll = true;
                    this.scrollToBottom();
                  }
                }, 100);
              });
            } else {
              const inputContainerHeight = 70;
              const padding = 30;
              this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding;
              formatAppLog("log", "at pages/instruction/ai-qa.vue:271", "使用默认计算的聊天区域高度:", this.chatHistoryHeight);
            }
          }).exec();
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:275", "计算聊天区域高度出错:", e);
          this.chatHistoryHeight = 500;
        }
      },
      async askAI() {
        if (!this.canAskQuestion) {
          uni.showToast({
            title: "请稍后再试",
            icon: "none"
          });
          return;
        }
        if (this.question.trim() === "") {
          uni.showToast({
            title: "请输入问题",
            icon: "none"
          });
          return;
        }
        this.isLoading = true;
        const timestamp = (/* @__PURE__ */ new Date()).toLocaleString();
        const userQuestion = this.question.trim();
        this.chatHistory.push({
          text: userQuestion,
          isUser: true,
          timestamp
        });
        this.newMessageAdded = true;
        this.forceScroll = true;
        this.scrollToBottom();
        this.$nextTick(() => {
          setTimeout(() => {
            this.checkContentScrollable();
          }, 300);
        });
        this.question = "";
        this.textareaHeight = this.minTextareaHeight;
        try {
          const data = { question: userQuestion };
          const res = await getAi(data);
          if (res.code === 200 && res.data) {
            const aiAnswer = res.data;
            this.chatHistory.push({
              text: aiAnswer,
              isUser: false,
              timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
            });
            this.newMessageAdded = true;
            this.forceScroll = true;
            this.scrollToBottom();
            this.$nextTick(() => {
              setTimeout(() => {
                this.checkContentScrollable();
              }, 300);
            });
          } else {
            throw new Error(res.msg || "服务器响应异常");
          }
        } catch (error) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:355", "AI回答出错:", error);
          this.chatHistory.push({
            text: "抱歉，我现在无法回答您的问题。请稍后再试。",
            isUser: false,
            timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
          });
          this.newMessageAdded = true;
          uni.showToast({
            title: error.message || "请求失败",
            icon: "none"
          });
          this.forceScroll = true;
          this.scrollToBottom();
          this.$nextTick(() => {
            setTimeout(() => {
              this.checkContentScrollable();
            }, 300);
          });
        } finally {
          this.isLoading = false;
          this.lastQuestionTime = Date.now();
          this.saveLocalHistory();
        }
      },
      scrollToBottom() {
        formatAppLog("log", "at pages/instruction/ai-qa.vue:385", "执行scrollToBottom");
        if (this.isScrolling) {
          formatAppLog("log", "at pages/instruction/ai-qa.vue:389", "滚动操作正在进行中，忽略重复调用");
          return;
        }
        this.isScrolling = true;
        if (this.forceScroll) {
          this.forceScroll = false;
          this.isUserScrolling = false;
          setTimeout(() => {
            this.$nextTick(() => {
              this.scrollToView = "";
              setTimeout(() => {
                this.scrollToView = "message-end";
                setTimeout(() => {
                  this.scrollTop = 9999999;
                  formatAppLog("log", "at pages/instruction/ai-qa.vue:417", "设置scrollTop为最大值:", this.scrollTop);
                  setTimeout(() => {
                    this.isScrolling = false;
                  }, 300);
                }, 300);
              }, 100);
            });
          }, 200);
        } else {
          this.isScrolling = false;
          formatAppLog("log", "at pages/instruction/ai-qa.vue:429", "非强制滚动，用户可能正在浏览历史消息");
        }
      },
      async regenerateAnswer(index) {
        if (!this.canAskQuestion) {
          uni.showToast({
            title: "请稍后再试",
            icon: "none"
          });
          return;
        }
        const userMessage = this.chatHistory[index - 1];
        if (!userMessage || userMessage.isUser === false)
          return;
        this.isLoading = true;
        try {
          const data = { question: userMessage.text };
          const res = await getAi(data);
          if (res.code === 200 && res.data) {
            this.chatHistory.splice(index, 1, {
              text: res.data,
              isUser: false,
              timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
            });
            this.forceScroll = true;
            this.scrollToBottom();
          } else {
            throw new Error(res.msg || "服务器响应异常");
          }
        } catch (error) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:463", "重新生成回答出错:", error);
          uni.showToast({
            title: error.message || "重新生成失败",
            icon: "none"
          });
        } finally {
          this.isLoading = false;
          this.lastQuestionTime = Date.now();
          this.saveLocalHistory();
        }
      },
      adjustTextareaHeight() {
        this.isAdjustingHeight = true;
        const query = uni.createSelectorQuery().in(this);
        query.select(".input-textarea").boundingClientRect((res) => {
          if (!res) {
            this.isAdjustingHeight = false;
            return;
          }
          try {
            const oldHeight = this.textareaHeight;
            if (!this.question || this.question.trim() === "") {
              this.textareaHeight = this.minTextareaHeight;
              this.isAdjustingHeight = false;
              return;
            }
            const tempTextarea = document.createElement("textarea");
            tempTextarea.style.width = res.width + "px";
            tempTextarea.style.padding = "12px";
            tempTextarea.style.lineHeight = "1.5";
            tempTextarea.style.fontSize = "28rpx";
            tempTextarea.style.boxSizing = "border-box";
            tempTextarea.style.border = "1px solid #ddd";
            tempTextarea.style.position = "absolute";
            tempTextarea.style.top = "-9999px";
            tempTextarea.style.left = "-9999px";
            tempTextarea.style.height = "auto";
            tempTextarea.style.minHeight = this.minTextareaHeight + "px";
            tempTextarea.style.maxHeight = this.maxTextareaHeight + "px";
            tempTextarea.value = this.question;
            document.body.appendChild(tempTextarea);
            let scrollHeight = tempTextarea.scrollHeight;
            const paddingTop = parseInt(getComputedStyle(tempTextarea).paddingTop) || 0;
            const paddingBottom = parseInt(getComputedStyle(tempTextarea).paddingBottom) || 0;
            scrollHeight = scrollHeight - paddingTop - paddingBottom;
            formatAppLog("log", "at pages/instruction/ai-qa.vue:531", "内容实际高度:", scrollHeight, "当前高度:", oldHeight);
            document.body.removeChild(tempTextarea);
            let newHeight = Math.max(this.minTextareaHeight, Math.min(scrollHeight, this.maxTextareaHeight));
            if (oldHeight !== newHeight) {
              this.textareaHeight = newHeight;
              if (!this.isUserScrolling) {
                this.$nextTick(() => {
                  setTimeout(() => {
                    this.forceScroll = true;
                    this.scrollToBottom();
                  }, 100);
                });
              }
            }
          } catch (e) {
            formatAppLog("error", "at pages/instruction/ai-qa.vue:554", "计算输入框高度出错:", e);
            this.textareaHeight = this.minTextareaHeight;
          } finally {
            this.isAdjustingHeight = false;
          }
        }).exec();
      },
      handleEnterPress(e) {
        if (e.shiftKey) {
          return;
        }
        e.preventDefault();
        this.askAI();
      },
      async loadMoreHistory() {
        if (this.isLoadingMore)
          return;
        this.isLoadingMore = true;
        try {
          await new Promise((resolve) => setTimeout(resolve, 1e3));
          const moreHistory = this.loadLocalHistoryPage(this.page + 1);
          if (moreHistory.length > 0) {
            this.chatHistory.unshift(...moreHistory);
            this.page++;
          }
        } catch (error) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:584", "加载历史记录失败:", error);
        } finally {
          this.isLoadingMore = false;
        }
      },
      copyToClipboard(text) {
        uni.setClipboardData({
          data: text,
          success: () => {
            uni.showToast({
              title: "复制成功",
              icon: "success"
            });
          },
          fail: () => {
            uni.showToast({
              title: "复制失败",
              icon: "none"
            });
          }
        });
      },
      formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        try {
          return date.getFullYear() + "/" + String(date.getMonth() + 1).padStart(2, "0") + "/" + String(date.getDate()).padStart(2, "0") + " " + String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:618", "时间格式化失败:", e);
          return timestamp;
        }
      },
      // 保存聊天历史到本地存储
      saveLocalHistory() {
        try {
          uni.setStorageSync("chatHistory", JSON.stringify(this.chatHistory));
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:627", "保存历史记录失败:", e);
        }
      },
      // 从本地存储加载聊天历史
      loadLocalHistory() {
        try {
          const history = uni.getStorageSync("chatHistory");
          if (history) {
            this.chatHistory = JSON.parse(history);
          }
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:638", "加载历史记录失败:", e);
        }
      },
      // 分页加载本地历史记录
      loadLocalHistoryPage(page) {
        try {
          const history = uni.getStorageSync("chatHistory");
          if (history) {
            const allHistory = JSON.parse(history);
            const start = (page - 1) * this.pageSize;
            return allHistory.slice(start, start + this.pageSize);
          }
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:651", "加载历史记录页失败:", e);
        }
        return [];
      },
      handleScroll(e) {
        if (this.isScrolling) {
          return;
        }
        const scrollTop = e.detail.scrollTop;
        let scrollHeight = 9999;
        let clientHeight = 500;
        try {
          scrollHeight = e.detail.scrollHeight || 9999;
          clientHeight = e.detail.scrollHeight - e.detail.deltaY || 500;
        } catch (err) {
          formatAppLog("log", "at pages/instruction/ai-qa.vue:672", "获取滚动区域尺寸失败:", err);
        }
        this.lastScrollTop || 0;
        this.lastScrollTop = scrollTop;
        this.isUserScrolling = true;
        if (this.scrollTimer)
          clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => {
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;
          if (isAtBottom) {
            formatAppLog("log", "at pages/instruction/ai-qa.vue:693", "滚动到底部，允许自动滚动");
            this.isUserScrolling = false;
            if (this.chatHistory.length > 0 && this.newMessageAdded) {
              this.newMessageAdded = false;
              this.forceScroll = true;
              this.scrollToBottom();
            }
          } else {
            this.isUserScrolling = true;
          }
        }, 300);
      },
      // 显示清除确认对话框
      showClearConfirm() {
        this.showClearDialog = true;
      },
      // 清除聊天历史记录
      clearChatHistory() {
        this.chatHistory = [];
        this.page = 1;
        try {
          uni.removeStorageSync("chatHistory");
          uni.showToast({
            title: "聊天记录已清除",
            icon: "success"
          });
          this.showClearDialog = false;
          this.$nextTick(() => {
            setTimeout(() => {
              this.checkContentScrollable();
            }, 300);
          });
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:740", "清除历史记录失败:", e);
          uni.showToast({
            title: "清除失败，请重试",
            icon: "none"
          });
        }
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "ai-qa-container" }, [
      vue.createCommentVNode(" 聊天历史区域 "),
      vue.createElementVNode("scroll-view", {
        class: "chat-history",
        "scroll-y": $data.contentScrollable,
        "scroll-top": $data.scrollTop,
        "scroll-into-view": $data.scrollToView,
        style: vue.normalizeStyle({ height: $data.chatHistoryHeight + "px" }),
        onScroll: _cache[1] || (_cache[1] = (...args) => $options.handleScroll && $options.handleScroll(...args)),
        onScrolltoupper: _cache[2] || (_cache[2] = (...args) => $options.loadMoreHistory && $options.loadMoreHistory(...args))
      }, [
        vue.createCommentVNode(" 欢迎信息 "),
        $data.chatHistory.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "welcome-message"
        }, [
          vue.createElementVNode("text", null, "欢迎使用智能问答系统！在这里，您可以随时提出任何问题，我会尽力为您解答。")
        ])) : (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 消息列表 "),
            vue.createElementVNode("view", {
              class: "message-container",
              id: "messageContainer"
            }, [
              vue.createCommentVNode(" 加载更多提示 "),
              $data.chatHistory.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "load-more-tip"
              }, [
                vue.createElementVNode(
                  "text",
                  null,
                  vue.toDisplayString($data.isLoadingMore ? "加载中..." : "下拉加载更多"),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 消息列表 "),
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.chatHistory, (message, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: index,
                    id: "msg-" + index,
                    class: vue.normalizeClass(["chat-message", { "user-message": message.isUser, "ai-message": !message.isUser }])
                  }, [
                    vue.createCommentVNode(" 头像 "),
                    vue.createElementVNode("view", { class: "avatar" }, [
                      vue.createElementVNode("image", {
                        src: message.isUser ? $data.userAvatar : $data.aiAvatar,
                        mode: "aspectFit"
                      }, null, 8, ["src"])
                    ]),
                    vue.createCommentVNode(" 消息内容 "),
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
                        !message.isUser ? (vue.openBlock(), vue.createElementBlock("view", {
                          key: 0,
                          class: "action-buttons"
                        }, [
                          vue.createElementVNode("button", {
                            onClick: ($event) => $options.copyToClipboard(message.text),
                            class: "action-button"
                          }, "复制", 8, ["onClick"]),
                          index === $data.chatHistory.length - 1 ? (vue.openBlock(), vue.createElementBlock("button", {
                            key: 0,
                            onClick: ($event) => $options.regenerateAnswer(index),
                            class: "action-button"
                          }, "重新生成", 8, ["onClick"])) : vue.createCommentVNode("v-if", true)
                        ])) : vue.createCommentVNode("v-if", true)
                      ])
                    ])
                  ], 10, ["id"]);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              vue.createCommentVNode(" 清除记录按钮 "),
              $data.chatHistory.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "clear-history-button",
                onClick: _cache[0] || (_cache[0] = (...args) => $options.showClearConfirm && $options.showClearConfirm(...args))
              }, [
                vue.createElementVNode("text", { class: "clear-history-icon" }, "🗑️"),
                vue.createElementVNode("text", { class: "clear-history-text" }, "清除聊天记录")
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 底部占位，确保滚动空间充足 "),
              vue.createElementVNode("view", {
                class: "bottom-spacer",
                id: "message-end"
              })
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        ))
      ], 44, ["scroll-y", "scroll-top", "scroll-into-view"]),
      vue.createCommentVNode(" 输入区域 "),
      vue.createElementVNode("view", { class: "input-container" }, [
        vue.withDirectives(vue.createElementVNode("textarea", {
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.question = $event),
          class: "input-textarea",
          placeholder: "请输入你的问题",
          disabled: $data.isLoading,
          onKeypress: _cache[4] || (_cache[4] = vue.withKeys(vue.withModifiers((...args) => $options.handleEnterPress && $options.handleEnterPress(...args), ["prevent"]), ["enter"])),
          style: vue.normalizeStyle({ height: $data.textareaHeight + "px" }),
          onInput: _cache[5] || (_cache[5] = (...args) => $options.adjustTextareaHeight && $options.adjustTextareaHeight(...args))
        }, null, 44, ["disabled"]), [
          [vue.vModelText, $data.question]
        ]),
        vue.createElementVNode("button", {
          onClick: _cache[6] || (_cache[6] = (...args) => $options.askAI && $options.askAI(...args)),
          class: "ask-button",
          disabled: $data.isLoading || !$data.question.trim()
        }, [
          !$data.isLoading ? (vue.openBlock(), vue.createElementBlock("text", { key: 0 }, "提问")) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "loading-spinner"
          }))
        ], 8, ["disabled"])
      ]),
      vue.createCommentVNode(" 清除历史记录确认弹窗 "),
      $data.showClearDialog ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "dialog-overlay",
        onClick: _cache[10] || (_cache[10] = vue.withModifiers(($event) => $data.showClearDialog = false, ["stop"]))
      }, [
        vue.createElementVNode("view", {
          class: "clear-dialog",
          onClick: _cache[9] || (_cache[9] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("view", { class: "dialog-header" }, [
            vue.createElementVNode("text", { class: "dialog-title" }, "确认清除")
          ]),
          vue.createElementVNode("view", { class: "dialog-content" }, [
            vue.createElementVNode("text", null, "确定要清除所有聊天记录吗？此操作不可撤销。")
          ]),
          vue.createElementVNode("view", { class: "dialog-footer" }, [
            vue.createElementVNode("button", {
              class: "dialog-btn cancel-btn",
              onClick: _cache[7] || (_cache[7] = ($event) => $data.showClearDialog = false)
            }, "取消"),
            vue.createElementVNode("button", {
              class: "dialog-btn confirm-btn",
              onClick: _cache[8] || (_cache[8] = (...args) => $options.clearChatHistory && $options.clearChatHistory(...args))
            }, "确认清除")
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesInstructionAiQa = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-4ea21d94"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/ai-qa.vue"]]);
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
  const PagesInstructionInstruction = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-ef339763"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/instruction.vue"]]);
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
        isReading: false,
        touchStartY: 0,
        touchEndY: 0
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
          description: '新书的重心在于"构建一个光怪陆离却合理有趣的仙侠世界"，对于一个崭新世界基础构建，即人与精怪鬼魅如何共处人间，会比较花力气和心思。当然，"传统"仙侠的套路，也会有，也是必然是不可或缺的。',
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
      closeTOC() {
        this.showTOC = false;
      },
      touchStart(e) {
        this.touchStartY = e.changedTouches[0].clientY;
      },
      touchEnd(e) {
        this.touchEndY = e.changedTouches[0].clientY;
        if (this.touchEndY - this.touchStartY > 50) {
          this.closeTOC();
        }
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
          vue.createCommentVNode(" 目录蒙层 - 点击关闭目录 "),
          $data.showTOC ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "toc-mask",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.closeTOC && $options.closeTOC(...args))
          })) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 从底部滑出的目录列表 "),
          $data.showTOC ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 1,
              class: vue.normalizeClass(["toc-drawer", { "toc-drawer-show": $data.showTOC }])
            },
            [
              vue.createElementVNode("view", { class: "toc-header" }, [
                vue.createElementVNode("view", { class: "drawer-indicator" }),
                vue.createElementVNode("text", { class: "toc-title" }, "目录")
              ]),
              vue.createElementVNode(
                "scroll-view",
                {
                  "scroll-y": "",
                  class: "toc-scroll",
                  onTouchstart: _cache[2] || (_cache[2] = (...args) => $options.touchStart && $options.touchStart(...args)),
                  onTouchend: _cache[3] || (_cache[3] = (...args) => $options.touchEnd && $options.touchEnd(...args))
                },
                [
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
                ],
                32
                /* NEED_HYDRATION */
              )
            ],
            2
            /* CLASS */
          )) : vue.createCommentVNode("v-if", true),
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
                onClick: _cache[4] || (_cache[4] = (...args) => $options.startReading && $options.startReading(...args))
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
                  onClick: _cache[5] || (_cache[5] = (...args) => $options.prevChapter && $options.prevChapter(...args)),
                  disabled: $data.currentChapter === 0
                }, [
                  vue.createElementVNode("text", { class: "iconfont icon-arrow-left" }),
                  vue.createTextVNode(" 上一章 ")
                ], 8, ["disabled"]),
                vue.createElementVNode("button", {
                  class: "btn next-btn",
                  onClick: _cache[6] || (_cache[6] = (...args) => $options.nextChapter && $options.nextChapter(...args)),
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
  const PagesInstructionBookdetail = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-a7f6e099"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/bookdetail.vue"]]);
  const _sfc_main$b = {
    data() {
      return {
        article: {
          id: null,
          title: "",
          summary: "",
          time: "",
          content: "",
          readCount: 0,
          tags: []
        },
        readProgress: 0,
        showBackToTop: false,
        relatedArticles: []
      };
    },
    onLoad(options) {
      const articleId = parseInt(options.id);
      const articles = [
        {
          id: 1,
          title: "2024年农业补贴政策解读",
          summary: "本文介绍了几种常见的农田害虫及其有效的防治措施。",
          time: "2024-10-01",
          content: `2024年我国农业补贴政策继续围绕促进农业高质量发展和乡村振兴的战略目标，进一步完善补贴体系，优化资金使用结构，推动农业绿色转型和现代化升级。当前，随着农业生产成本的不断上升和农产品市场竞争的加剧，农业补贴成为保障农民利益、稳定农业生产的重要工具。政策调整的背景不仅体现了国家对农业基础地位的高度关注，也反映了绿色发展和可持续发展的时代要求。

近年来，我国农村经济结构逐步调整，农业从传统模式向现代化、机械化、智能化方向发展。为了适应这一趋势，2024年农业补贴政策更加注重针对性和精准性。一方面，保留并强化粮食等重点农产品的生产补贴，确保粮食安全；另一方面，加大对特色农产品、绿色有机农业的扶持力度，鼓励绿色种植和环保农业技术的推广。此外，针对不同地区的农业基础和发展水平，差异化的扶持政策成为重点，力求解决东中西部农业发展不平衡的问题，推动农村经济协调发展。

资金管理方面，2024年政策强调补贴资金的透明化和规范化。借助大数据和信息化管理手段，实现补贴过程的科学监管，防止资金流失和虚假申报，确保补贴资金能够精准地流向真正需要支持的农户和生产主体。加强农业保险补贴力度，进一步完善农作物保险体系，帮助农民抵御自然灾害和市场波动带来的风险，提高农业生产的稳定性和抗风险能力。

在技术推广领域，补贴重点倾向于支持农业机械购置、节水灌溉、优良种子育种、新型肥料及绿色防控技术。这些措施旨在提升农业生产效率和产品质量，同时减少环境污染，推动农业可持续发展。政策还强调通过示范项目和培训，加强农民技能提升，促进农业技术普及，形成农技推广与补贴政策相辅相成的良性循环。

2024年的农业补贴政策不仅侧重于增加补贴规模，更注重政策的精细化管理和政策效益的最大化。通过建立动态评估机制，及时调整补贴策略，保障政策可以根据农业发展实际需求灵活优化。乡村振兴和绿色发展的理念贯穿政策全程，推动农业生产向绿色、智能、效益三位一体转变。

在未来，随着数字农业和智慧农业的发展，农业补贴将更加依托现代信息技术，实现精准识别补贴对象和提高资金使用效率。通过多部门协同，加强财政、农业、科技、环保等领域的政策联动，推动农业补贴向服务农业转型，助力乡村宜居宜业，实现农业农村现代化的宏伟目标。

总体来看，2024年的农业补贴政策体现了国家对农业稳定发展、农民增收和生态环境保护的综合考虑，体现了政策的前瞻性和务实性。随着政策的深化落实，我国农业生产有望实现更高的质量和效益，农民生活水平得到持续改善，乡村振兴战略目标稳步推进，为保障国家粮食安全和农业可持续发展奠定坚实基础。`,
          readCount: 328,
          tags: ["害虫防治", "农田管理", "生态农业"]
        },
        {
          id: 2,
          title: "测土配方施肥技术指南",
          summary: "有机农业通过生态循环和天然投入品生产安全食品，保护土壤与生物多样性，推动绿色农业转型，助力可持续发展。",
          time: "2024-10-02",
          content: `有机农业是一种强调与自然和谐共处的农业生产方式，它以生态系统的健康和可持续性为核心，通过构建生态循环系统，实现资源的有效利用和环境的保护。有机农业的基本原则包括尊重生态规律、保护和改善土壤肥力、促进生物多样性、避免使用化学合成农药和化肥，以及强调预防为主的病虫害管理。这些原则共同旨在建立一个稳定、健康且富有活力的农业生态系统。

在有机农业中，生态循环系统是关键环节。通过将植物、动物和微生物有机结合，形成互相依存、相互促进的循环模式。例如，畜禽产生的粪便经过堆肥处理后可以转化为有机肥料，施用于农田，改善土壤结构和养分状况；农作物的残体可以作为有机物质返回土壤，促进土壤微生物活动，增强土壤肥力。同时，轮作和间作等栽培方式有助于打破病虫害的发生周期，减少病害风险，维持生态平衡。此外，维护和促进有益昆虫及微生物种群的繁衍，有助于生物防治，减少对化学农药的依赖。

有机农业的方法强调科学规划和长期管理。首先，要根据当地土壤类型、气候条件及生态特点合理选择作物种类和轮作方式，比如豆科植物固氮作用的利用可以减少对外源氮肥的依赖。其次，有机肥料的应用是提升土壤肥力的核心，通过堆肥和绿肥种植等措施，提高土壤有机质含量，改善土壤水分和养分保持能力。第三，病虫害管理采取综合防治策略，优先考虑生物防治和物理防治手段，如利用天敌昆虫、设置诱捕器，同时结合合理的耕作措施，减少病虫害发生。水资源管理方面强调节约用水与水质保护，推广雨水收集和滴灌等技术，有效防止水源污染和浪费。

有机农业不仅关注农产品的品质和安全，更致力于提升环境质量和生态系统服务功能。通过有效的生态循环系统，可以减少对不可再生资源的依赖，降低环境污染风险，增强农业系统的抵御能力。随着全球对环境保护和食品安全要求的提高，有机农业的发展为实现绿色农业转型和农业可持续发展提供了坚实基础。要推动有机农业的进一步发展，需加强技术培训和推广，完善相关政策支持，提高农民的生态意识和操作技能，实现农业生产的生态友好与高效协同。`,
          readCount: 256,
          tags: ["预防措施", "种植技术", "害虫管理"]
        },
        {
          id: 3,
          title: "常见农田害虫防治方法",
          summary: '农田害虫通过啃食、传病威胁作物产量。蚜虫、稻飞虱、棉铃虫等需针对性防治，结合轮作、生物天敌、科学用药等绿色防控技术，构建"预防为主、综合防治"体系，保障农业可持续发展。',
          time: "2024-10-05",
          content: `农田害虫是农业生产过程中不可忽视的问题，它们通过啃食植物的茎叶、根系或者吸取植物汁液，不仅直接影响作物的生长发育，还可能传播病害，导致产量下降甚至绝收。不同类型的害虫对作物造成的损害各有特点，防治这些害虫也是农业技术中一项重要内容。理解害虫的种类、危害机制及其生态特性，是有效管理和控制害虫的基础。接下来，让我们一起来了解有关农田害虫的品种以及防治它们的方法吧。

在农田中，蚜虫是一类常见的吸汁性害虫。它们体型小，繁殖速度极快，往往在短时间内形成大量群体。蚜虫吸食植物汁液，使叶片失去水分和养分，导致叶片卷曲、变形甚至落叶。更重要的是，蚜虫还能携带多种植物病毒，通过刺吸活动将病原体传播至健康植株，造成病毒病大面积发生，从而严重影响作物产量和品质。蚜虫更偏爱温暖湿润的气候条件，在春夏季节繁殖尤为迅速。  

稻飞虱是另一类威胁水稻生产的重要害虫。它们主要分为褐飞虱和白背飞虱两种，均通过吸食水稻叶片汁液，造成叶片出现斑驳的黄白色病斑。吸汁伤害不仅削弱植株的光合作用效率，还使植株容易倒伏。更为严重的是，稻飞虱可传播多种水稻病毒病，如稻黄矮病，这些病毒病的发生可导致水稻生长停滞、产量锐减。

地老虎为地下害虫，其幼虫主要生活在土壤中，啃食作物根系和地下茎部，对植物根系的破坏使作物吸收水分和养分的能力下降，致使植株萎蔫、发育不良，甚至死亡。地老虎适应性强，具有较高的繁殖能力，且抗药性逐渐增强，使得其防控工作面临较大挑战。

稻纵卷叶螟是一种水稻常见的叶内害虫，幼虫钻入叶片内侧啃食叶肉，造成叶片卷曲、干枯。由于叶片被损害，植株的光合作用减弱，影响灌浆，进而降低产量。红蜘蛛则多发生于干旱少雨的环境中，以吸食叶片表皮细胞液为生，叶片出现点状黄化斑，后期干枯脱落，严重时也会影响作物的生长发育。

棉铃虫主要危害棉花作物，幼虫可钻入棉铃内部，食用籽粒，使棉铃畸形或提前脱落，直接减少产量。棉铃虫生长繁殖较快，易造成局部爆发，对棉花生产造成严重威胁。

了解害虫的生态特性对防控至关重要。害虫常在温暖、湿润的季节爆发，极端气候如干旱或严寒则抑制其生长繁殖。部分害虫具有迁飞能力，能借助风力传播至较远地区，引发新的发生点。害虫的生命周期和繁殖速度决定了其对农业生产的威胁程度。

针对农田害虫，科学应对需多管齐下。首先，农业管理措施包括合理轮作，改变作物配置可以打断害虫生活周期，减少其越冬和滋生环境。深翻土地则可以暴露土中的害虫卵和幼虫，减少翌季虫口密度。田间及时清除杂草和残留作物，可减少害虫的庇护所和食源，降低发生概率。同时，加强施肥管理，提高作物健康水平和抗虫能力，也是基础措施。

其次，推动和利用生物防治具有较大潜力。天敌昆虫如瓢虫、寄生蜂等能够捕食或寄生害虫，帮助自然调控害虫数量。微生物防治剂，如含苏云金杆菌的制剂，针对特定害虫幼虫具有较强的杀伤力且对环境影响较小，绿色环保。生物防治不仅减少了对化学农药的依赖，还帮助维持农业生态系统的稳定。

化学防治仍是重要手段之一，但应坚持科学、安全、合理使用原则。按照害虫发生量和发生规律选择合适的药剂和用药时间，采取精准施药方法，避免过度和盲目用药，降低害虫抗药性形成风险和环境压力。合理轮换不同作用机制的农药，也是延缓抗药性产生的有效措施。农民应严格按照农药使用说明操作，关注药剂的安全间隔期，避免农药残留超标。

物理防治措施也可作为辅助手段。诱虫灯、粘虫板等工具对于吸引和捕杀成虫有一定效果，尤其在防控成虫数量方面表现较好。地覆盖物的使用不仅能影响害虫活动，还能调整田间的温湿环境，阻碍害虫繁殖。机械除虫如人工捕杀、清除虫巢则适合小规模农田，有助于降低害虫密度。

信息技术的发展为害虫管理带来新的机遇。通过建立害虫监测网络，结合气象数据和田间虫情信息，可以实现病虫害的早期预警，指导防控决策。现代遥感技术、无人机巡查以及智能化数据分析，提升监测效率和准确度，帮助农民合理安排防治工作，减少资源浪费。

综合来看，农田害虫的防控既是科学问题，也涉及生产实践。因地制宜地结合农业管理、生物防治、科学用药以及物理措施，形成综合防控体系，才能有效控制害虫发生和危害，在保障作物产量和品质的同时，减少对环境的影响。未来的发展需要加强害虫生态研究，推广绿色防控技术，同时提高农民的技术水平和科学素养，推动农业可持续健康发展。只有持续整合多方面力量，才能在复杂多变的农业生态系统中，实现害虫的有效管理。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        },
        {
          id: 4,
          title: "农田生态系统中的天敌利用",
          summary: "通过保护瓢虫、寄生蜂等天敌，结合生态种植与科学用药，构建自然控害体系，减少农药使用30%以上，实现绿色防控与农田生态平衡。",
          time: "2024-10-05",
          content: `我们知道，在维持农田生态平衡的过程中，天敌的作用不可忽视。利用农田中的天敌，既是一种自然的害虫控制方式，也符合现代农业追求绿色、可持续发展的理念。合理引导和保护天敌，让它们在农田中发挥天生的“保护神”作用，可以显著减少化学农药的使用，保护土壤和环境的健康。

在农田生态系统中，很多天敌都能成为害虫的“天敌”。比如，瓢虫是防治蚜虫的好帮手，它们能快速捕食大量害虫，避免害虫数量的快速增长。寄生蜂则专门寄生在害虫卵或幼虫内部，抑制害虫的繁殖，控制虫口。蜘蛛、捕食螳螂、寄生线虫等，也是自然控害的重要天敌，他们共同形成了一个复杂而有效的生态调控网络。

要充分发挥天敌的作用，首先需要创造有利于它们生存和繁衍的环境。这包括留存一些自然植被或杂草，为天敌提供庇护和食物来源。在田边设立植被带或花草，可以吸引天敌停留、繁殖。维护田间的多样性，不仅能为天敌提供食物，还能平衡害虫的数量，形成一个健康的生态系统。

此外，合理的农事措施也能增加天敌的数量和活跃度。例如，避免盲目使用广谱性农药，因为这些农药会同时杀死害虫和天敌，破坏生态平衡。采用生物农药或低毒绿色农药，既可以控制害虫，又不伤害天敌，让它们得以持续发挥作用。

在一些特定的防控措施中，还可以主动引入天敌。比如，释放寄生蜂或捕食性昆虫，直接增强天敌的数量，从而快速压制害虫的繁殖。这种方法适用于高发虫害的时期，能在短时间内达到良好的控制效果。引入天敌时，要确保所用的天敌与本地生态环境相适应，以免引起生态失衡。

保护和利用天敌，还需要加强田间管理，减少人为干扰。定期巡查田地，及时发现天敌的活动情况。如果发现天敌数量不足，可能需要采取措施增加其繁殖环境，比如增加植被或者设置专门的繁育场所。同时，还能通过宣传和培训，让农民了解天敌的价值，增强他们在农业管理中的生态意识。

整体来看，合理利用天敌，不仅可以帮助农民减少农药的使用，也为实现农业的绿色生产提供了有力的技术支撑。维护和促进天敌的生存繁衍，让我们共同守护一片健康、丰饶的农田生态系统，为可持续农业添砖加瓦。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        },
        {
          id: 5,
          title: "如何预防农田害虫滋生",
          summary: '优选抗虫品种，改良土壤健康，加强田间管理，配合生物防治与物理阻隔，构建"预防为主、综合防控"体系，实现减药控害、稳产增收的可持续农业目标。',
          time: "2024-10-05",
          content: `农田害虫是农业生产中挥之不去的阴影，不仅蚕食着作物的产量与品质，也让农民朋友徒增不少烦恼。想要从源头上减少这些“不速之客”的侵扰，预防工作就显得尤为重要。与其亡羊补牢，不如未雨绸缪，提早做好预防措施，才能为丰收打下坚实基础。

那么，预防的第一步该怎么走呢？选对品种往往事半功倍。不同品种的农作物，面对害虫时的抵抗力各不相同。选择那些天生就对某些害虫有抵抗力的品种，无疑就像给作物穿上了一层“防护衣”，能大大减少它们被侵害的可能性。当然，品种的选择还要结合当地的气候和土壤特点，选择最适宜生长的，这样才能让作物拥有更强的生命力。

有了好的品种，还需要一个健康的生长环境。健康的土壤，是孕育茁壮作物的摇篮。通过增施有机肥、合理轮作、深耕晒垡等方法，我们可以有效改善土壤的结构，提升土壤的肥力，激活土壤中的微生物。健康的土壤不仅能为作物提供充足的养分，更能增强它们的抗病虫能力，让害虫无从下手。而长期连作容易导致土壤养分失衡，病虫害积累，所以也要尽量避免。

除了品种和土壤，精心的田间管理也必不可少。想象一下，如果田间杂草丛生、病残体遍地，那简直就是为害虫提供了天然的庇护所和繁殖地。因此，保持田间清洁，及时清除杂草和病残体，就像清理害虫的“家园”，能有效地控制它们的数量。此外，合理灌溉、保持田间通风透光，也能为作物创造一个更舒适的生长环境。

当然，在与害虫的斗争中，我们还可以请来一些“帮手”。生物防治就是一种既环保又有效的方法，它利用天敌、寄生蜂、细菌、真菌等生物来控制害虫的数量，就像引入一支“生物军队”，专门对付那些有害的“敌人”。例如，释放瓢虫去捕食蚜虫，利用赤眼蜂去寄生鳞翅目害虫的卵，都是常见的生物防治手段。

除了“生物军队”，我们还可以借助一些“物理武器”。防虫网、黄板、杀虫灯等物理防治措施，就像一道道屏障，能有效地阻止害虫进入农田或诱杀害虫。对于某些特定的害虫，还可以使用高温消毒土壤、人工捕捉等方法，将它们一网打尽。

此外，轮作和间作也是古老的智慧。轮换种植不同的作物，就像改变了害虫的“菜单”，让它们难以适应。间作则能增加农田生态系统的多样性，为天敌提供更多的栖息场所，从而抑制害虫的发生。

最后，也是最重要的一点，就是要时刻保持警惕。农民朋友要定期巡查田间，仔细观察作物的生长情况，一旦发现害虫的蛛丝马迹，就要及时采取相应的防治措施，绝不能让它们有蔓延的机会。

预防农田害虫滋生就像一场“保卫战”，需要我们综合运用各种方法，构建一道坚固的防线。只有这样，才能保障农作物的健康生长，实现农业的可持续发展，让我们的田野更加充满生机和希望。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        },
        {
          id: 6,
          title: "水稻高产栽培技术详解",
          summary: "优选良种、科学肥水、精准防病虫、合理密植，配套绿色栽培技术，实现水稻优质高产稳产，保障粮食安全。",
          time: "2024-10-05",
          content: `水稻作为主要的粮食作物，其产量直接关系到粮食安全。实现水稻高产并非易事，需要综合考虑品种选择、耕作制度、水肥管理、病虫害防治等诸多因素，并根据当地具体情况进行调整。以下将详细介绍水稻高产栽培的关键技术。

首先，我们明白，良种选择与种子处理是确保高产的基础。应选择适合当地气候、土壤条件和耕作习惯的优良品种，关注品种的生育期、抗病性、抗倒伏性、米质等特性。良种应具有较强的分蘖能力、较高的有效穗数、较大的穗粒数和高结实率。进行种子处理时，可以通过晒种、浸种催芽等方式提高发芽势和发芽率，促进幼苗生长。晒种能打破种子休眠，催芽在适宜温度和湿度下可以促进萌发，避免烂种。此外，使用适当的药剂拌种可以预防恶苗病和立枯病等传染性疾病，保障幼苗健康成长。

耕作制度与土壤管理也是高产的重要保障。应根据气候和耕作习惯选择合理的耕作制度，如单季稻、双季稻或稻麦轮作，以提高土地利用率。合理的耕作制度应结合当地的条件，争取得到较长的生长周期，有助于积累更多光合产物。土壤管理方面，要进行深耕整地，疏松土壤，改善通气性，为水稻生长提供良好的土壤环境。对于酸性土壤可以施用石灰进行改良，盐碱地则需排水洗盐和增施有机肥。此外，增施有机肥能改善土壤结构，提高肥力，增强土壤的保水保肥能力。

其次，水分管理是水稻高产的关键环节。水稻在不同生长阶段对水分的需求不同。插秧后保持浅水层，有助于秧苗返青。在分蘖期，应保持田间湿润，促进蘖数增加。穗分化期保持一定水层，有利于籽粒的充分发育。灌浆期采用间歇灌溉，既满足水稻的需水，又避免过多水分导致的病害。成熟期会逐步停止灌溉，促使籽粒充分饱满，增强产量。

肥料管理方面，基肥以有机肥为主，结合适量化肥，为不同生育期提供必要的养分。在分蘖期、穗分化期和灌浆期需要分次追肥，以满足水稻不同阶段的营养需求。氮肥的施用要控制份量，避免过量引起倒伏和病虫害，应结合实际 soil状况合理施用磷钾肥，增强水稻的抗逆性和提高籽粒质量。在后期，可以通过叶面喷施磷酸二氢钾等肥料促进灌浆，提高结实率。

病虫害防治是保障产量的保障措施。应以预防为主，结合合理的田间管理，减少害虫和病菌繁殖环境。选择抗病虫的品种，实行轮作，打破病虫害的生存链。在主要的病害如稻瘟病、纹枯病和稻曲病的防控中，及时利用药剂防治是关键。同样主要害虫如二化螟、三化螟、稻飞虱和稻纵卷叶螟等发生初期，使用高效低残留的农药进行控制。应遵循药剂使用说明，注意安全，减少农药残留，提倡生物防治和物理防治相结合，以减少化学农药使用频率。

田间管理还包括适时烤田、合理中耕除草等措施，防止田间杂草滋生，改善土壤通气。针对倒伏问题，应合理密植，适当施用钾肥，提高水稻的抗倒伏能力。在多台风的地区，应采取措施如深水护苗，以减少倒伏和灾害损失。

总的来说，水稻高产是多方面措施协调的结果。从良种筛选、科学的耕作制度、合理的水肥管理到有效的病虫害防治，都需要结合当地实际情况进行科学安排。只有不断总结经验，持续改进栽培技术，才能实现水稻的稳产高产，为保障粮食安全提供有力支撑。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        },
        {
          id: 7,
          title: "有机农业与生态循环系统",
          summary: "有机农业拒绝化学合成品，采用堆肥、轮作和天敌防治构建生态循环，确保农产品安全优质，同时改善土壤健康、减少污染，是绿色农业的重要实践。",
          time: "2024-10-05",
          content: `有机农业作为一种注重生态平衡和可持续发展的农业生产方式，强调利用自然资源和生态系统的自我调节能力，减少对化学合成物质的依赖，致力于维护土壤健康、保护生物多样性以及促进环境友好型农业生态。其核心在于建立一个有机的、和谐的生态循环系统，使作物、土壤、微生物、动物乃至周围环境形成一个紧密相连、互相支持的整体。

有机农业的基本原则主要包括尊重自然规律、维持和改善土壤肥力、促进生物多样性和生态平衡、避免化学合成投入品以及强调预防为主的病虫害管理。其中，土壤管理尤为关键，因为健康的土壤是保障农作物健康成长和农田生态系统稳定的基础。通过施用有机肥料、轮作、绿肥种植和保护性耕作等措施，有机农业促进土壤结构和微生物多样性的提升，实现养分的循环利用。此外，生物多样性的维护不仅能够有效抑制病虫害，还能提升农业系统的整体抗逆能力。

生态循环系统建设是有机农业的重要体现，它强调农业生态因素之间的互促互生关系。例如，利用畜禽粪便进行堆肥，既减少了废弃物的环境负担，也为作物提供了天然肥料，实现养分的回归田间。在作物生产中推行多样化栽培和作物轮作，可以破坏害虫繁殖周期，减少病害发生，同时提升农田的生态稳定性。水资源利用方面，有机农业注重雨水收集和节水灌溉技术，避免水资源浪费，保护水质。此外，合理利用自然敌害和促进有益昆虫的繁殖，也是生态循环病虫害防治的关键一环。

有机农业的实施方法强调科学规划和长期管理。首先，应依据当地土壤、气候条件和生态特点，设计合理的作物组合和轮作方案，实现养分和能量的有效循环。通常轮作不仅包括不同种类的蔬菜、粮食作物，还可结合豆科植物来进行固氮增肥。其次，通过施用经过充分腐熟的有机肥料和采用覆盖作物，可以稳定土壤养分供应，改善土壤结构。再次，采用物理、生物和机械方式进行病虫害控制，减少甚至避免农药使用，如利用天敌昆虫进行生物防治、采用诱捕器捕捉害虫、及时清除病残植物等。最后，水分管理和环境保护同样重要，有机农业倡导使用环保的灌溉技术，并维护周边自然生态系统，为农作物创造良好的生长环境。

总的来说，有机农业以维护生态系统健康为出发点，通过构建完整的生态循环系统，实现农业生产与自然环境的和谐共处。它不仅关注农产品的质量和安全，更致力于长期保障土地资源的可持续利用。在全球农业面临环境压力和资源限制的大背景下，有机农业为实现绿色发展和生态文明提供了切实可行的路径。推进有机农业，需要农民、科研人员、政策制定者和社会各界的共同努力，促进技术创新和推广，完善生态循环的管理体系，为人类创造一个更加健康、绿色、持久的农业未来。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        },
        {
          id: 8,
          title: "智能农业设备应用指南",
          summary: "融合物联网、无人机与自动驾驶技术，实现精准种植、智能灌溉与高效植保，助力农业提质增效，推动产业数字化转型。",
          time: "2024-10-05",
          content: `智能农业设备作为现代农业转型升级的重要技术手段，正日益成为推动农业高质量发展的关键力量。本文旨在为农业从业者和相关管理部门提供一份全面的智能农业设备应用指南，帮助用户科学、规范地选择和使用智能设备，提升农业生产效率，实现绿色可持续发展。

智能农业设备涵盖传感器监测系统、自动化灌溉设备、农业无人机、智能机械及农业机器人等多种类型。传感器监测系统通过部署于田间的土壤、水质、气象等传感器，实时采集环境数据，为精准管理提供数据支撑。自动化灌溉系统依据传感器反馈自动调节灌溉方案，有效控制水资源使用，防止水分过剩或不足。农业无人机具备田间巡检、精准施药、播撒种子等功能，提升作业效率的同时降低人工劳动强度。智能机械包括配备GPS和自动驾驶技术的耕作、播种、收割设备，实现高精度农业机械作业。农业机器人则在除草、采摘、包装等环节发挥作用，推动农业作业向自动化迈进。

实际应用中，智能农业设备可广泛应对精准农业管理、节水节能、病虫害智能防控等多种需求。通过传感器数据与大数据分析相结合，农事活动实现科学规划，施肥、灌溉和农药施用更为合理，减少资源浪费和环境污染。智能灌溉设备根据田间实时土壤含水量与气象状况调整灌溉时间和水量，帮助节约宝贵水资源。无人机巡查辅助精准识别病虫害爆发区域，实现定点防治，提升防治效果的同时降低农药用量。此外，智能机械操作精准，自动化水平高，显著降低劳动力依赖，提升作业效率与经济效益。

为确保智能农业设备发挥最佳效能，合理选型至关重要。用户应结合作物类型、土地条件和生产规模，选择符合自身需求的设备。设备采购后须通过专业技术人员进行安装和调试，确保所有系统和功能正常运行。操作人员应接受专业培训，掌握设备使用流程、数据解读及日常维护知识。设备使用过程中，需定期进行维护保养，保持传感器清洁，及时排查故障，升级软件系统，保障持续稳定运行。采用信息管理平台，对多种设备集中监控和数据分析，有助于优化管理，提高决策科学性。

在推广应用层面，应加强政策支持和服务保障。政府相关部门应出台精准补贴政策，降低农户采购门槛，推动智能设备在不同规模农业主体间广泛应用。建立完善的技术培训体系和服务网络，为使用者提供操作指导和维护支持。通过示范基地建立、典型案例推广，增强农户对智能农业的认知和接受度，促进设备普及。同时，推动企业和科研机构深化产学研结合，开展智能农业设备技术创新，不断提升设备智能化水平和适用性能。

未来，随着互联网、物联网和人工智能等技术的不断发展，智能农业设备将变得越来越智能、操作也更为简便。设备之间的互联互通将实现自动协作，让“智慧农场”逐步成为现实。到了那时，农民朋友或许只需在家动动指尖，借助手机或电脑，就能实时掌握田间的各种信息，进行精准管理。这不仅节省了时间和劳力，也能大大提升农业的产量和质量，让我们的农业生产变得更加高效和可持续。

回想起刚才所说的内容，智能农业设备其实距离我们并不遥远。它们像一位默默付出的好伙伴，帮助我们更科学地管理土地、保护环境、提高收益。只要大家多了解、多尝试，善用这些工具，就能享受到它们带来的便利与实惠。相信在不久的将来，越来越多的农民朋友会用上智能设备，让农业变得更加轻松、美好，共同迎来一个丰收、绿色、科技更强的崭新时代。`,
          readCount: 198,
          tags: ["生物防治", "天敌利用", "绿色农业"]
        }
      ];
      let foundArticle = articles.find((article) => article.id === articleId);
      if (foundArticle) {
        this.article = foundArticle;
        this.article.readCount++;
        this.relatedArticles = articles.filter((item) => item.id !== articleId).map((item) => ({
          id: item.id,
          title: item.title,
          summary: item.summary
        }));
      } else {
        uni.showToast({
          title: "未找到文章",
          icon: "none"
        });
      }
    },
    methods: {
      // 滚动事件处理
      onScroll(e) {
        const scrollHeight = e.detail.scrollHeight;
        const scrollTop = e.detail.scrollTop;
        const clientHeight = e.detail.scrollHeight / 2;
        this.readProgress = Math.min(100, Math.round(scrollTop / (scrollHeight - clientHeight) * 100));
        this.showBackToTop = scrollTop > 300;
      },
      // 回到顶部
      scrollToTop() {
        uni.pageScrollTo({
          scrollTop: 0,
          duration: 300
        });
      },
      // 返回上一页
      goBack() {
        uni.navigateBack();
      },
      // 分享文章
      shareArticle() {
        uni.showToast({
          title: "分享功能开发中",
          icon: "none"
        });
      },
      // 跳转到相关文章
      goToArticle(id) {
        uni.navigateTo({
          url: `/pages/instruction/article_detail?id=${id}`
        });
      }
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-wrapper" }, [
      vue.createCommentVNode(" 阅读进度条 "),
      vue.createElementVNode("view", { class: "progress-bar" }, [
        vue.createElementVNode(
          "view",
          {
            class: "progress-inner",
            style: vue.normalizeStyle({ width: $data.readProgress + "%" })
          },
          null,
          4
          /* STYLE */
        )
      ]),
      vue.createCommentVNode(" 文章内容区域 "),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "true",
          class: "scroll-container",
          onScroll: _cache[0] || (_cache[0] = (...args) => $options.onScroll && $options.onScroll(...args))
        },
        [
          vue.createElementVNode("view", { class: "article-detail" }, [
            vue.createElementVNode("view", { class: "article-header" }, [
              vue.createElementVNode(
                "text",
                { class: "article-detail-title" },
                vue.toDisplayString($data.article.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode("view", { class: "article-meta" }, [
                vue.createElementVNode(
                  "text",
                  { class: "article-detail-time" },
                  vue.toDisplayString($data.article.time),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "article-read-count" },
                  "阅读 " + vue.toDisplayString($data.article.readCount || 0),
                  1
                  /* TEXT */
                )
              ])
            ]),
            vue.createCommentVNode(" 文章内容 "),
            vue.createElementVNode("view", { class: "article-body" }, [
              vue.createElementVNode(
                "text",
                { class: "article-detail-content" },
                vue.toDisplayString($data.article.content),
                1
                /* TEXT */
              )
            ]),
            vue.createCommentVNode(" 文章标签 "),
            vue.createElementVNode("view", { class: "article-tags" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.article.tags, (tag, index) => {
                  return vue.openBlock(), vue.createElementBlock(
                    "view",
                    {
                      class: "tag",
                      key: index
                    },
                    vue.toDisplayString(tag),
                    1
                    /* TEXT */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ]),
          vue.createCommentVNode(" 相关文章推荐 "),
          vue.createElementVNode("view", { class: "related-articles" }, [
            vue.createElementVNode("view", { class: "section-title" }, "相关文章"),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.relatedArticles, (item) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "related-item",
                  key: item.id,
                  onClick: ($event) => $options.goToArticle(item.id)
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "related-title" },
                    vue.toDisplayString(item.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "related-summary" },
                    vue.toDisplayString(item.summary),
                    1
                    /* TEXT */
                  )
                ], 8, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesInstructionArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__scopeId", "data-v-103a729d"], ["__file", "G:/桌面/farmland/农田害虫/pages/instruction/article_detail.vue"]]);
  const addArticle = async (data) => {
    return request.post("/blog/blog", data, {
      showLoading: true,
      loadingText: "发布中..."
    });
  };
  const updateArticle = async (data) => {
    return request.put("/posts/posts", data, {
      showLoading: true,
      loadingText: "更新中..."
    });
  };
  const deleteArticle = async (postId) => {
    return request.delete(`/posts/posts/${postId}`);
  };
  const getArticleList = async () => {
    return request.get("/posts/posts/list");
  };
  const getArticleDetail = async (postId) => {
    return request.get(`/posts/posts/${postId}`);
  };
  const collectArticle = async (data) => {
    return request.put("/posts/posts/update", data);
  };
  const commentArticle = async (data) => {
    return request.post("/common/comments", data);
  };
  const getCommentList = async (postId) => {
    return request.get(`/common/comments/${postId}`);
  };
  function removeHtmlTags(html, maxLength) {
    if (!html)
      return "";
    let text = html.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
    text = text.replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li|tr|table|br|section|article)>/gi, "\n");
    text = text.replace(/<[^>]*>/g, "");
    text = text.replace(/\n\s*\n/g, "\n");
    text = text.trim();
    if (maxLength && text.length > maxLength) {
      text = text.substring(0, maxLength) + "...";
    }
    return text;
  }
  const _sfc_main$a = {
    components: {
      NavBar
    },
    data() {
      return {
        articles: [],
        isRefreshing: false,
        refreshLock: false,
        // 添加刷新锁，防止频繁触发
        lastRefreshTime: null
        // 记录上次刷新时间
      };
    },
    async onLoad() {
      await this.fetchArticleList();
      this.lastRefreshTime = /* @__PURE__ */ new Date();
    },
    onPullDownRefresh() {
      this.onRefresh();
      setTimeout(() => {
        uni.stopPullDownRefresh();
      }, 1e3);
    },
    methods: {
      async onRefresh() {
        if (this.isRefreshing || this.refreshLock)
          return;
        const now2 = /* @__PURE__ */ new Date();
        if (this.lastRefreshTime && now2 - this.lastRefreshTime < 3e3) {
          uni.showToast({
            title: "刷新太频繁，请稍后再试",
            icon: "none",
            duration: 1500
          });
          this.isRefreshing = false;
          return;
        }
        this.refreshLock = true;
        this.isRefreshing = true;
        uni.showLoading({
          title: "刷新中...",
          mask: false
        });
        setTimeout(async () => {
          try {
            await this.fetchArticleList();
            this.lastRefreshTime = /* @__PURE__ */ new Date();
            uni.showToast({
              title: "刷新成功",
              icon: "success",
              duration: 1500
            });
          } catch (error) {
            formatAppLog("error", "at pages/community/community.vue:112", "刷新数据失败:", error);
            uni.showToast({
              title: "刷新失败，请重试",
              icon: "error",
              duration: 1500
            });
          } finally {
            uni.hideLoading();
            this.isRefreshing = false;
            setTimeout(() => {
              this.refreshLock = false;
            }, 500);
          }
        }, 800);
      },
      async fetchArticleList() {
        try {
          const res = await getArticleList();
          if (res.code === 200) {
            this.articles = res.rows.map((item) => ({
              id: item.id,
              title: item.title,
              summary: removeHtmlTags(item.content, 100),
              publishTime: item.createTime || "2024-10-01",
              likes: item.likes || 0,
              comments: item.comments || 0,
              collects: item.collects || 0,
              postId: item.postId
            }));
          } else {
            uni.showToast({
              title: "获取文章列表失败",
              icon: "error"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/community.vue:153", "获取文章列表失败:", error);
          uni.showToast({
            title: "获取文章列表失败",
            icon: "error"
          });
        }
      },
      goToArticleDetail(postId) {
        uni.navigateTo({
          url: `/pages/community/articleDetail?id=${postId}`
        });
      },
      goToPublishPage() {
        uni.navigateTo({
          url: "/pages/community/articlePublish"
        });
      }
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createVNode(_component_NavBar, { "nav-title": "社区" }),
      vue.createElementVNode("scroll-view", {
        class: "container",
        "scroll-y": "true",
        "refresher-enabled": "true",
        "refresher-triggered": $data.isRefreshing,
        onRefresherrefresh: _cache[1] || (_cache[1] = (...args) => $options.onRefresh && $options.onRefresh(...args)),
        "refresher-threshold": "80",
        "refresher-background": "#f2f2f2"
      }, [
        vue.createCommentVNode(" 刷新提示 "),
        $data.isRefreshing ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "refresh-tip"
        }, [
          vue.createElementVNode("view", { class: "refresh-icon" }, [
            vue.createElementVNode("text", { class: "iconfont icon-refresh loading" })
          ]),
          vue.createElementVNode("text", { class: "refresh-text" }, "正在刷新...")
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 文章列表 "),
        vue.createElementVNode("view", { class: "article-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.articles, (article) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "article-item",
                key: article.id,
                onClick: ($event) => $options.goToArticleDetail(article.postId)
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
                vue.createElementVNode("view", { class: "article-time" }, [
                  vue.createElementVNode(
                    "view",
                    null,
                    vue.toDisplayString(article.publishTime),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", null, [
                    vue.createElementVNode("i", { class: "iconfont icon-dianzan" }),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(article.likes || 0) + " ",
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("i", { class: "iconfont icon-shoucang" }),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(article.collects || 0),
                      1
                      /* TEXT */
                    )
                  ])
                ])
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          vue.createCommentVNode(" 空状态提示 "),
          $data.articles.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "empty-state"
          }, [
            vue.createElementVNode("text", { class: "empty-text" }, "暂无文章内容")
          ])) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createCommentVNode(" 发布文章按钮 "),
        vue.createElementVNode("button", {
          class: "publish-button",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goToPublishPage && $options.goToPublishPage(...args))
        }, [
          vue.createElementVNode("i", { class: "iconfont icon-yongyan" })
        ])
      ], 40, ["refresher-triggered"])
    ]);
  }
  const PagesCommunityCommunity = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-a6ef5318"], ["__file", "G:/桌面/farmland/农田害虫/pages/community/community.vue"]]);
  const _sfc_main$9 = {
    data() {
      return {
        postId: "",
        userId: "",
        article: {
          title: "示例文章标题",
          content: "这是一篇示例文章的内容，包含了一些关于农事的相关信息，例如如何种植农作物、如何防治病虫害等。",
          isLiked: false,
          likes: 0,
          isCollected: false,
          collects: 0,
          comments: []
        },
        showCommentBox: false,
        newComment: "",
        isEditing: false,
        editorCtx: null,
        replyToComment: null,
        isReplying: false,
        isReplyingToSecondary: false
      };
    },
    async onLoad(options) {
      formatAppLog("log", "at pages/community/articleDetail.vue:144", options);
      const userIdStore = useUserIdStore();
      this.userId = userIdStore.getUserId();
      formatAppLog("log", "at pages/community/articleDetail.vue:148", "我要获取用户ID了");
      formatAppLog("log", "at pages/community/articleDetail.vue:149", this.userId);
      if (options.id) {
        this.postId = options.id;
        const res = await getArticleDetail(this.postId);
        formatAppLog("log", "at pages/community/articleDetail.vue:155", "我要获取信息了");
        formatAppLog("log", "at pages/community/articleDetail.vue:156", res);
        try {
          if (res.code === 200) {
            this.article.title = res.data.title;
            this.article.content = res.data.content;
            this.article.publishTime = res.data.publishTime;
            this.article.likes = res.data.likes || 0;
            this.article.collects = res.data.collects || 0;
            this.article.isLiked = res.data.isLiked || false;
            this.article.isCollected = res.data.isCollected || false;
            this.fetchComments();
          }
        } catch (error) {
          formatAppLog("log", "at pages/community/articleDetail.vue:172", error);
        }
      } else {
        uni.showToast({
          title: "文章ID不存在",
          icon: "none"
        });
      }
    },
    methods: {
      /**
       * 获取当前时间，格式化为 YYYY-MM-DD HH:MM:SS
       */
      getCurrentTime() {
        const now2 = /* @__PURE__ */ new Date();
        const year = now2.getFullYear();
        const month = String(now2.getMonth() + 1).padStart(2, "0");
        const day = String(now2.getDate()).padStart(2, "0");
        const hours = String(now2.getHours()).padStart(2, "0");
        const minutes = String(now2.getMinutes()).padStart(2, "0");
        const seconds = String(now2.getSeconds()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      },
      /**
       * 获取文章评论列表
       */
      async fetchComments() {
        try {
          const res = await getCommentList(this.postId);
          formatAppLog("log", "at pages/community/articleDetail.vue:204", "获取评论结果：", res);
          if (res.code === 200) {
            let findRootComment = function(reply) {
              const fatherId = reply.father;
              const father = allCommentsMap[fatherId];
              if (!father)
                return null;
              if (!father.father || father.father === 0 || father.father === "0") {
                return father;
              }
              return findRootComment(father);
            };
            const comments = res.data || [];
            formatAppLog("log", "at pages/community/articleDetail.vue:208", "原始评论数据:", comments);
            if (comments.length > 0) {
              formatAppLog("log", "at pages/community/articleDetail.vue:212", "评论示例数据结构:", {
                id: comments[0].commentId,
                father: comments[0].father,
                所有字段: Object.keys(comments[0])
              });
            }
            const allCommentsMap = {};
            comments.forEach((comment) => {
              if (comment.commentId)
                allCommentsMap[comment.commentId] = comment;
              if (comment.id)
                allCommentsMap[comment.id] = comment;
            });
            const rootComments = comments.filter((comment) => !comment.father || comment.father === 0 || comment.father === "0");
            formatAppLog("log", "at pages/community/articleDetail.vue:228", "一级评论:", rootComments);
            rootComments.forEach((comment) => {
              comment.replies = [];
            });
            const rootCommentMap = {};
            rootComments.forEach((comment) => {
              if (comment.commentId)
                rootCommentMap[comment.commentId] = comment;
              if (comment.id)
                rootCommentMap[comment.id] = comment;
            });
            const replies = comments.filter((comment) => comment.father && comment.father !== 0 && comment.father !== "0");
            formatAppLog("log", "at pages/community/articleDetail.vue:244", "回复评论:", replies);
            replies.forEach((reply) => {
              const rootComment = findRootComment(reply);
              if (rootComment) {
                rootComment.replies.push(reply);
                formatAppLog("log", "at pages/community/articleDetail.vue:271", `回复[${reply.content}]添加到根评论[${rootComment.content}]下`);
              } else {
                reply.isOrphanReply = true;
                rootComments.push(reply);
                formatAppLog("warn", "at pages/community/articleDetail.vue:276", "找不到回复对应的根评论:", reply);
              }
            });
            rootComments.forEach((comment) => {
              if (comment.replies && comment.replies.length > 0) {
                comment.replies.sort((a, b) => {
                  const timeA = new Date(a.createTime || 0);
                  const timeB = new Date(b.createTime || 0);
                  return timeA - timeB;
                });
              }
            });
            rootComments.sort((a, b) => {
              const timeA = new Date(a.createTime || 0);
              const timeB = new Date(b.createTime || 0);
              return timeB - timeA;
            });
            formatAppLog("log", "at pages/community/articleDetail.vue:298", "处理后的评论数据:", rootComments);
            this.article.comments = rootComments;
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:302", "获取评论失败：", error);
        }
      },
      /**
       * 点赞文章
       */
      async likeArticle() {
        try {
          uni.showLoading({
            title: this.article.isLiked ? "取消点赞..." : "点赞中...",
            mask: true
          });
          const data = {
            postId: this.postId,
            likes: this.article.isLiked ? this.article.likes - 1 : this.article.likes + 1,
            collects: this.article.collects,
            userId: this.userId
          };
          formatAppLog("log", "at pages/community/articleDetail.vue:325", "发送点赞请求，参数：", data);
          formatAppLog("log", "at pages/community/articleDetail.vue:326", "当前postId类型:", typeof this.postId);
          const res = await collectArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:330", "点赞结果:", res);
          if (res.code === 200) {
            if (this.article.isLiked) {
              this.article.likes = Math.max(0, this.article.likes - 1);
            } else {
              this.article.likes++;
            }
            this.article.isLiked = !this.article.isLiked;
            uni.showToast({
              title: this.article.isLiked ? "点赞成功" : "已取消点赞",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: res.msg || "操作失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:352", "点赞操作失败:", error);
          uni.showToast({
            title: "操作失败，请稍后再试",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      },
      async showCommentInput() {
        this.showCommentBox = true;
        this.fetchComments();
      },
      /**
       * 处理评论回复事件
       */
      replyToCommentHandler(comment) {
        this.isReplying = true;
        this.replyToComment = comment;
        this.isReplyingToSecondary = !!comment.father && comment.father !== 0 && comment.father !== "0";
        this.showCommentBox = true;
        formatAppLog("log", "at pages/community/articleDetail.vue:379", "回复评论:", comment, "是二级评论:", this.isReplyingToSecondary);
      },
      async submitComment() {
        if (!this.newComment.trim()) {
          uni.showToast({
            title: "评论内容不能为空",
            icon: "none"
          });
          return;
        }
        try {
          uni.showLoading({
            title: "提交中..."
          });
          const data = {
            postId: this.postId,
            content: this.newComment,
            userId: Number(this.userId),
            nums: 0,
            createTime: this.getCurrentTime()
          };
          if (this.isReplying && this.replyToComment) {
            data.father = this.replyToComment.commentId;
            if (this.isReplyingToSecondary) {
              data.answer = this.replyToComment.nickName;
            }
          }
          formatAppLog("log", "at pages/community/articleDetail.vue:414", "我要提交评论了");
          formatAppLog("log", "at pages/community/articleDetail.vue:415", data);
          const res = await commentArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:418", "评论提交结果：", res);
          if (res.code === 200) {
            uni.showToast({
              title: this.isReplying ? "回复成功" : "评论成功",
              icon: "success"
            });
            await this.fetchComments();
            this.newComment = "";
            this.showCommentBox = false;
            this.isReplying = false;
            this.replyToComment = null;
            this.isReplyingToSecondary = false;
          } else {
            uni.showToast({
              title: res.msg || (this.isReplying ? "回复失败" : "评论失败"),
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:442", "评论提交失败：", error);
          uni.showToast({
            title: this.isReplying ? "回复提交失败" : "评论提交失败",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      },
      /**
       * 收藏文章
       */
      async toggleCollect() {
        try {
          uni.showLoading({
            title: this.article.isCollected ? "取消收藏..." : "收藏中...",
            mask: true
          });
          const data = {
            postId: this.postId,
            likes: this.article.likes,
            collects: this.article.isCollected ? this.article.collects - 1 : this.article.collects + 1,
            userId: this.userId
          };
          formatAppLog("log", "at pages/community/articleDetail.vue:471", "发送收藏请求，参数：", data);
          const res = await collectArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:475", "收藏结果:", res);
          if (res.code === 200) {
            if (this.article.isCollected) {
              this.article.collects = Math.max(0, this.article.collects - 1);
            } else {
              this.article.collects++;
            }
            this.article.isCollected = !this.article.isCollected;
            uni.showToast({
              title: this.article.isCollected ? "收藏成功" : "已取消收藏",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: res.msg || "操作失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:497", "收藏操作失败:", error);
          uni.showToast({
            title: "操作失败，请稍后再试",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      },
      // 编辑文章
      editArticle() {
        uni.navigateTo({
          url: `/pages/community/articlePublish?id=${this.postId}&mode=edit`
        });
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    var _a;
    const _component_uni_icons = vue.resolveComponent("uni-icons");
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-wrapper" }, [
      vue.createElementVNode("scroll-view", {
        "scroll-y": "true",
        class: "scroll-container"
      }, [
        vue.createElementVNode("view", { class: "container" }, [
          vue.createElementVNode("view", { class: "article-content" }, [
            vue.createElementVNode(
              "view",
              { class: "article-title" },
              vue.toDisplayString($data.article.title),
              1
              /* TEXT */
            ),
            vue.createElementVNode("view", { class: "article-meta" }, [
              vue.createElementVNode(
                "text",
                { class: "publish-time" },
                vue.toDisplayString($data.article.publishTime),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("div", {
              class: "article-body",
              innerHTML: $data.article.content
            }, null, 8, ["innerHTML"]),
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
                  vue.createElementVNode("span", null, [
                    vue.createElementVNode("i", { class: "iconfont icon-dianzan" }),
                    vue.createTextVNode(),
                    vue.createElementVNode(
                      "span",
                      null,
                      vue.toDisplayString($data.article.likes),
                      1
                      /* TEXT */
                    )
                  ])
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
                  vue.createElementVNode("span", null, [
                    vue.createElementVNode("i", { class: "iconfont icon-pinglun" }),
                    vue.createTextVNode(),
                    vue.createElementVNode(
                      "span",
                      null,
                      vue.toDisplayString($data.article.comments.length),
                      1
                      /* TEXT */
                    )
                  ]),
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
                  vue.createElementVNode("span", null, [
                    vue.createElementVNode("i", { class: "iconfont icon-shoucang" }),
                    vue.createTextVNode(),
                    vue.createElementVNode(
                      "span",
                      null,
                      vue.toDisplayString($data.article.collects),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createCommentVNode(" <span>{{ article.isCollected ? '已收藏' : '收藏' }}</span> ")
                ],
                6
                /* CLASS, STYLE */
              )
            ])
          ]),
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
            $data.article.comments.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "no-comments"
            }, " 暂无评论，快来发表第一条评论吧~ ")) : vue.createCommentVNode("v-if", true),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.article.comments, (comment, index) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "comment-item",
                  key: index
                }, [
                  vue.createCommentVNode(" 主评论 "),
                  !comment.isOrphanReply ? (vue.openBlock(), vue.createElementBlock("view", {
                    key: 0,
                    class: "main-comment"
                  }, [
                    vue.createElementVNode("view", {
                      class: "comment-header",
                      onClick: ($event) => $options.replyToCommentHandler(comment)
                    }, [
                      vue.createElementVNode("view", { class: "user-info" }, [
                        vue.createElementVNode("image", {
                          src: comment.avatar ? "http://123.249.36.252:8082" + comment.avatar : "/static/1.png",
                          class: "user-avatar",
                          mode: "aspectFill"
                        }, null, 8, ["src"]),
                        vue.createElementVNode("view", { class: "user-name-content" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "username" },
                            vue.toDisplayString(comment.nickName),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode(
                            "text",
                            { class: "comment-content" },
                            vue.toDisplayString(comment.content),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode(
                            "text",
                            { class: "comment-time" },
                            vue.toDisplayString(comment.createTime),
                            1
                            /* TEXT */
                          )
                        ])
                      ])
                    ], 8, ["onClick"])
                  ])) : vue.createCommentVNode("v-if", true),
                  vue.createCommentVNode(" 孤立的回复显示为特殊样式 "),
                  comment.isOrphanReply ? (vue.openBlock(), vue.createElementBlock("view", {
                    key: 1,
                    class: "orphan-reply",
                    onClick: ($event) => $options.replyToCommentHandler(comment)
                  }, [
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("image", {
                        src: comment.avatar ? "http://123.249.36.252:8082" + comment.avatar : "/static/1.png",
                        class: "reply-avatar",
                        mode: "aspectFill"
                      }, null, 8, ["src"]),
                      vue.createElementVNode("view", { class: "reply-content-area" }, [
                        vue.createElementVNode("view", { class: "reply-user-info" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "reply-username" },
                            vue.toDisplayString(comment.nickName),
                            1
                            /* TEXT */
                          )
                        ]),
                        vue.createElementVNode("view", { class: "reply-body" }, [
                          vue.createElementVNode("text", { class: "reply-text" }, [
                            comment.answer ? (vue.openBlock(), vue.createElementBlock(
                              "text",
                              {
                                key: 0,
                                class: "at-user"
                              },
                              "@" + vue.toDisplayString(comment.answer),
                              1
                              /* TEXT */
                            )) : vue.createCommentVNode("v-if", true),
                            vue.createTextVNode(
                              " " + vue.toDisplayString(comment.content),
                              1
                              /* TEXT */
                            )
                          ])
                        ]),
                        vue.createElementVNode(
                          "text",
                          { class: "reply-time" },
                          vue.toDisplayString(comment.createTime),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true),
                  vue.createCommentVNode(" 二级评论（回复） "),
                  !comment.isOrphanReply && comment.replies && comment.replies.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                    key: 2,
                    class: "reply-list"
                  }, [
                    (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      null,
                      vue.renderList(comment.replies, (reply, replyIndex) => {
                        return vue.openBlock(), vue.createElementBlock("view", {
                          class: "reply-item",
                          key: replyIndex,
                          onClick: ($event) => $options.replyToCommentHandler(reply)
                        }, [
                          vue.createElementVNode("image", {
                            src: reply.avatar ? "http://123.249.36.252:8082" + reply.avatar : "/static/1.png",
                            class: "reply-avatar",
                            mode: "aspectFill"
                          }, null, 8, ["src"]),
                          vue.createElementVNode("view", { class: "reply-content-area" }, [
                            vue.createElementVNode("view", { class: "reply-user-info" }, [
                              vue.createElementVNode(
                                "text",
                                { class: "reply-username" },
                                vue.toDisplayString(reply.nickName),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createElementVNode("view", { class: "reply-body" }, [
                              vue.createElementVNode("text", { class: "reply-text" }, [
                                reply.answer ? (vue.openBlock(), vue.createElementBlock(
                                  "text",
                                  {
                                    key: 0,
                                    class: "at-user"
                                  },
                                  "@" + vue.toDisplayString(reply.answer),
                                  1
                                  /* TEXT */
                                )) : vue.createCommentVNode("v-if", true),
                                vue.createTextVNode(
                                  " " + vue.toDisplayString(reply.content),
                                  1
                                  /* TEXT */
                                )
                              ])
                            ]),
                            vue.createElementVNode(
                              "text",
                              { class: "reply-time" },
                              vue.toDisplayString(reply.createTime),
                              1
                              /* TEXT */
                            )
                          ])
                        ], 8, ["onClick"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])) : vue.createCommentVNode("v-if", true)
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])
      ]),
      vue.createCommentVNode(" 评论输入 "),
      $data.showCommentBox ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "comment-input-box"
      }, [
        vue.withDirectives(vue.createElementVNode("input", {
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.newComment = $event),
          placeholder: $data.isReplying ? $data.isReplyingToSecondary ? `回复 @${((_a = $data.replyToComment) == null ? void 0 : _a.nickName) || ""}...` : "回复..." : "留下你的宝贵评论...",
          class: "comment-input",
          "placeholder-class": "input-placeholder"
        }, null, 8, ["placeholder"]), [
          [vue.vModelText, $data.newComment]
        ]),
        vue.createElementVNode("text", {
          class: "submit-btn",
          onClick: _cache[4] || (_cache[4] = (...args) => $options.submitComment && $options.submitComment(...args))
        }, "发布")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesCommunityArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-05b0641b"], ["__file", "G:/桌面/farmland/农田害虫/pages/community/articleDetail.vue"]]);
  const uploadImage = (file) => {
    return new Promise((resolve, reject) => {
      const token = uni.getStorageSync("token");
      uni.uploadFile({
        url: "http://123.249.36.252:8082/common/upload",
        filePath: file.path,
        name: "file",
        header: {
          "Authorization": token
        },
        success: (uploadFileRes) => {
          const result = JSON.parse(uploadFileRes.data);
          resolve(result);
        },
        fail: (error) => {
          reject(error);
        }
      });
    });
  };
  const uploadAvatar = (file) => {
    return new Promise((resolve, reject) => {
      const token = uni.getStorageSync("token");
      formatAppLog("log", "at api/commen.js:29", "准备上传文件:", file);
      uni.uploadFile({
        url: "http://123.249.36.252:8082/system/user/profile/avatar",
        filePath: file.path,
        name: "avatarfile",
        header: {
          "Authorization": token
        },
        success: (uploadFileRes) => {
          try {
            formatAppLog("log", "at api/commen.js:74", "上传响应:", uploadFileRes);
            const result = JSON.parse(uploadFileRes.data);
            resolve(result);
          } catch (e) {
            formatAppLog("error", "at api/commen.js:78", "解析上传响应失败:", e);
            reject(e);
          }
        },
        fail: (error) => {
          formatAppLog("error", "at api/commen.js:83", "上传请求失败:", error);
          reject(error);
        }
      });
    });
  };
  const _sfc_main$8 = {
    data() {
      return {
        readOnly: false,
        formats: {},
        title: "",
        content: ""
      };
    },
    computed: {
      // 直接读取store状态
      currentAccount() {
        return useAccountStore().account;
      }
    },
    onLoad() {
      uni.loadFontFace({
        family: "Pacifico",
        source: 'url("https://sungd.github.io/Pacifico.ttf")'
      });
    },
    methods: {
      // 切换编辑器的只读状态
      readOnlyChange() {
        this.readOnly = !this.readOnly;
      },
      // 编辑器准备就绪时的回调函数，初始化编辑器上下文
      onEditorReady() {
        uni.createSelectorQuery().select("#editor").context((res) => {
          this.editorCtx = res.context;
        }).exec();
      },
      // 执行撤销操作
      undo() {
        this.editorCtx.undo();
      },
      // 执行重做操作
      redo() {
        this.editorCtx.redo();
      },
      // 设置文本格式，如加粗、斜体等
      format(e) {
        let {
          name,
          value
        } = e.target.dataset;
        if (!name)
          return;
        this.editorCtx.format(name, value);
      },
      // 监听编辑器状态变化，更新当前格式状态
      onStatusChange(e) {
        const formats = e.detail;
        this.formats = formats;
      },
      // 在编辑器中插入分隔线
      insertDivider() {
        this.editorCtx.insertDivider({
          success: function() {
            formatAppLog("log", "at pages/community/articlePublish.vue:217", "insert divider success");
          }
        });
      },
      // 清空编辑器内容，会弹出确认框
      clear() {
        uni.showModal({
          title: "清空编辑器",
          content: "确定清空编辑器全部内容？",
          success: (res) => {
            if (res.confirm) {
              this.editorCtx.clear({
                success: function(res2) {
                  formatAppLog("log", "at pages/community/articlePublish.vue:230", "clear success");
                }
              });
            }
          }
        });
      },
      // 清除文本格式
      removeFormat() {
        this.editorCtx.removeFormat();
      },
      // 在编辑器中插入当前日期
      insertDate() {
        const date = /* @__PURE__ */ new Date();
        const formatDate = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
        this.editorCtx.insertText({
          text: formatDate
        });
      },
      // 选择并插入图片到编辑器
      async insertImage() {
        uni.chooseImage({
          count: 1,
          success: async (res) => {
            formatAppLog("log", "at pages/community/articlePublish.vue:254", "选择的图片:", res);
            uni.showLoading({
              title: "图片上传中...",
              mask: true
            });
            try {
              const uploadRes = await uploadImage(res.tempFiles[0]);
              formatAppLog("log", "at pages/community/articlePublish.vue:265", "上传结果:", uploadRes);
              if (uploadRes.code === 200) {
                this.editorCtx.insertImage({
                  src: uploadRes.url,
                  alt: "图像",
                  width: "80%",
                  // 设置图片宽度为编辑器宽度的80%
                  success: () => {
                    formatAppLog("log", "at pages/community/articlePublish.vue:274", "图片插入成功");
                    uni.hideLoading();
                    uni.showToast({
                      title: "图片上传成功",
                      icon: "success"
                    });
                  },
                  fail: (err) => {
                    formatAppLog("error", "at pages/community/articlePublish.vue:282", "图片插入失败:", err);
                    uni.hideLoading();
                    uni.showToast({
                      title: "图片插入失败",
                      icon: "none"
                    });
                  }
                });
              } else {
                throw new Error(uploadRes.msg || "上传失败");
              }
            } catch (error) {
              formatAppLog("error", "at pages/community/articlePublish.vue:294", "上传图片失败:", error);
              uni.hideLoading();
              uni.showToast({
                title: error.message || "图片上传失败",
                icon: "none"
              });
            }
          },
          fail: (err) => {
            formatAppLog("error", "at pages/community/articlePublish.vue:303", "选择图片失败:", err);
            uni.showToast({
              title: "选择图片失败",
              icon: "none"
            });
          }
        });
      },
      // 提交文章内容，获取编辑器内容并返回上一页
      async handleSubmit() {
        this.editorCtx.getContents({
          success: async (res) => {
            formatAppLog("log", "at pages/community/articlePublish.vue:316", "提交内容:", res.html);
            this.content = res.html;
            const data = {
              collect: "",
              username: this.currentAccount,
              title: this.title,
              content: this.content,
              likes: 0,
              collects: 0,
              categoryId: 0
            };
            formatAppLog("log", "at pages/community/articlePublish.vue:328", data);
            formatAppLog("log", "at pages/community/articlePublish.vue:329", typeof data.content);
            const resApi = await addArticle(data);
            if (resApi.code === 200) {
              uni.showToast({
                title: "提交成功",
                icon: "success"
              });
              setTimeout(() => {
                uni.switchTab({
                  url: "/pages/community/community"
                });
              }, 1500);
            } else {
              uni.showToast({
                title: "提交失败，请重写再试",
                icon: "none"
              });
            }
          }
        });
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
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
            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $data.title = $event),
            placeholder: "请输入吸引人的标题...",
            class: "input-field title-input"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $data.title]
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
  const PagesCommunityArticlePublish = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-bea5ef3b"], ["__file", "G:/桌面/farmland/农田害虫/pages/community/articlePublish.vue"]]);
  const _sfc_main$7 = {
    data() {
      return {
        readOnly: false,
        formats: {},
        title: "",
        content: "",
        postId: "",
        id: 0,
        userId: 0,
        likes: 0,
        collects: 0,
        categoryId: 0,
        editorCtx: null
      };
    },
    computed: {
      // 直接读取store状态
      currentAccount() {
        return useAccountStore().account;
      }
    },
    async onLoad(options) {
      this.postId = options.id;
      const res = await getArticleDetail(this.postId);
      formatAppLog("log", "at pages/community/articleUpdata.vue:178", res);
      uni.showLoading({
        title: "加载中...",
        mask: true
      });
      try {
        if (res.code === 200) {
          this.title = res.data.title;
          this.content = res.data.content;
          this.id = res.data.id;
          this.likes = res.data.likes;
          this.collects = res.data.collects;
          this.categoryId = res.data.categoryId;
          this.userId = res.data.userId;
          this.waitForEditorReady().then(() => {
            this.setEditorContent(this.content);
          });
        } else {
          uni.showToast({
            title: "获取文章详情失败",
            icon: "none"
          });
        }
      } catch (error) {
        uni.showToast({
          title: error.msg,
          icon: "none"
        });
      } finally {
        uni.hideLoading();
      }
    },
    methods: {
      // 等待编辑器准备就绪
      waitForEditorReady() {
        return new Promise((resolve) => {
          const checkEditor = () => {
            if (this.editorCtx) {
              resolve();
            } else {
              setTimeout(checkEditor, 100);
            }
          };
          checkEditor();
        });
      },
      // 设置编辑器内容
      setEditorContent(html) {
        if (this.editorCtx) {
          this.editorCtx.setContents({
            html,
            success: () => {
              formatAppLog("log", "at pages/community/articleUpdata.vue:234", "编辑器内容设置成功");
            },
            fail: (err) => {
              formatAppLog("error", "at pages/community/articleUpdata.vue:237", "编辑器内容设置失败:", err);
            }
          });
        } else {
          formatAppLog("error", "at pages/community/articleUpdata.vue:241", "编辑器上下文未初始化");
        }
      },
      // 切换编辑器的只读状态
      readOnlyChange() {
        this.readOnly = !this.readOnly;
      },
      // 编辑器准备就绪时的回调函数，初始化编辑器上下文
      onEditorReady() {
        uni.createSelectorQuery().select("#editor").context((res) => {
          this.editorCtx = res.context;
          if (this.content) {
            this.setEditorContent(this.content);
          }
        }).exec();
      },
      // 执行撤销操作
      undo() {
        this.editorCtx.undo();
      },
      // 执行重做操作
      redo() {
        this.editorCtx.redo();
      },
      // 设置文本格式，如加粗、斜体等
      format(e) {
        let {
          name,
          value
        } = e.target.dataset;
        if (!name)
          return;
        this.editorCtx.format(name, value);
      },
      // 监听编辑器状态变化，更新当前格式状态
      onStatusChange(e) {
        const formats = e.detail;
        this.formats = formats;
      },
      // 在编辑器中插入分隔线
      insertDivider() {
        this.editorCtx.insertDivider({
          success: function() {
            formatAppLog("log", "at pages/community/articleUpdata.vue:293", "insert divider success");
          }
        });
      },
      // 清空编辑器内容，会弹出确认框
      clear() {
        uni.showModal({
          title: "清空编辑器",
          content: "确定清空编辑器全部内容？",
          success: (res) => {
            if (res.confirm) {
              this.editorCtx.clear({
                success: function(res2) {
                  formatAppLog("log", "at pages/community/articleUpdata.vue:306", "clear success");
                }
              });
            }
          }
        });
      },
      // 清除文本格式
      removeFormat() {
        this.editorCtx.removeFormat();
      },
      // 在编辑器中插入当前日期
      insertDate() {
        const date = /* @__PURE__ */ new Date();
        const formatDate = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
        this.editorCtx.insertText({
          text: formatDate
        });
      },
      // 选择并插入图片到编辑器
      async insertImage() {
        uni.chooseImage({
          count: 1,
          success: async (res) => {
            formatAppLog("log", "at pages/community/articleUpdata.vue:330", "选择的图片:", res);
            uni.showLoading({
              title: "图片上传中...",
              mask: true
            });
            try {
              const uploadRes = await uploadImage(res.tempFiles[0]);
              formatAppLog("log", "at pages/community/articleUpdata.vue:341", "上传结果:", uploadRes);
              if (uploadRes.code === 200) {
                this.editorCtx.insertImage({
                  src: uploadRes.url,
                  // 注意这里使用 uploadRes.data 而不是 uploadRes.url
                  alt: "图像",
                  success: () => {
                    formatAppLog("log", "at pages/community/articleUpdata.vue:349", "图片插入成功");
                    uni.hideLoading();
                    uni.showToast({
                      title: "图片上传成功",
                      icon: "success"
                    });
                  },
                  fail: (err) => {
                    formatAppLog("error", "at pages/community/articleUpdata.vue:357", "图片插入失败:", err);
                    uni.hideLoading();
                    uni.showToast({
                      title: "图片插入失败",
                      icon: "none"
                    });
                  }
                });
              } else {
                throw new Error(uploadRes.msg || "上传失败");
              }
            } catch (error) {
              formatAppLog("error", "at pages/community/articleUpdata.vue:369", "上传图片失败:", error);
              uni.hideLoading();
              uni.showToast({
                title: error.message || "图片上传失败",
                icon: "none"
              });
            }
          },
          fail: (err) => {
            formatAppLog("error", "at pages/community/articleUpdata.vue:378", "选择图片失败:", err);
            uni.showToast({
              title: "选择图片失败",
              icon: "none"
            });
          }
        });
      },
      // 提交文章内容，获取编辑器内容并返回上一页
      async handleSubmit() {
        this.editorCtx.getContents({
          success: async (res) => {
            formatAppLog("log", "at pages/community/articleUpdata.vue:391", "提交内容:", res.html);
            this.content = res.html;
            const data = {
              id: this.id,
              postId: this.postId,
              userId: this.userId,
              likes: this.likes,
              collects: this.collects,
              categoryId: this.categoryId,
              title: this.title,
              content: this.content
            };
            formatAppLog("log", "at pages/community/articleUpdata.vue:404", data);
            formatAppLog("log", "at pages/community/articleUpdata.vue:405", typeof data.content);
            const resApi = await updateArticle(data);
            if (resApi.code === 200) {
              uni.showToast({
                title: "修改成功",
                icon: "success"
              });
              setTimeout(() => {
                uni.navigateTo({
                  url: "/pages/mine/community"
                });
              }, 1500);
            } else {
              uni.showToast({
                title: "修改失败，请重写再试",
                icon: "none"
              });
            }
          }
        });
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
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
            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $data.title = $event),
            placeholder: "请输入吸引人的标题...",
            class: "input-field title-input"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $data.title]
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
  const PagesCommunityArticleUpdata = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-0da8746f"], ["__file", "G:/桌面/farmland/农田害虫/pages/community/articleUpdata.vue"]]);
  const getUserInfo = async () => {
    return request.get("/system/user/profile");
  };
  const updateUserInfo = async (data) => {
    return request.put("/system/user/profile", data);
  };
  const updatePassword = async (data) => {
    return request.put(`/system/user/profile/updatePwd?${data}`);
  };
  const getMyArticleList = async (userId) => {
    return request.get(`/posts/posts/search/${userId}`);
  };
  const getMyCollectList = async (userId) => {
    return request.get(`/blog/blog/collect/${userId}`);
  };
  const _sfc_main$6 = {
    components: {
      NavBar
    },
    created() {
      this.isUploading = false;
      this.lastAvatarTimestamp = 0;
      this.avatarCroppedHandler = (url) => {
        const currentTimestamp = Date.now();
        const lastStoredTimestamp = uni.getStorageSync("avatar_crop_timestamp") || 0;
        if (currentTimestamp - this.lastAvatarTimestamp < 1e3 || currentTimestamp - lastStoredTimestamp < 1e3) {
          formatAppLog(
            "log",
            "at pages/mine/mine.vue:98",
            "事件太频繁，忽略此次调用",
            currentTimestamp - this.lastAvatarTimestamp,
            currentTimestamp - lastStoredTimestamp
          );
          return;
        }
        this.lastAvatarTimestamp = currentTimestamp;
        if (this.isUploading) {
          formatAppLog("log", "at pages/mine/mine.vue:108", "上传已在进行中，忽略重复请求");
          return;
        }
        this.avatarUrl = url;
        this.uploadAvatarToServer(url);
      };
      uni.$on("avatarCropped", this.avatarCroppedHandler);
    },
    // 获取个人信息
    async onLoad() {
      const res = await getUserInfo();
      formatAppLog("log", "at pages/mine/mine.vue:124", res);
      this.username = res.data.nickName;
      this.email = res.data.email;
      formatAppLog("log", "at pages/mine/mine.vue:127", this.email);
      if (res.data.avatar) {
        this.avatarUrl = "http://123.249.36.252:8082" + res.data.avatar;
      }
      const userIdStore = useUserIdStore();
      userIdStore.setUserId(res.data.userId);
      formatAppLog("log", "at pages/mine/mine.vue:133", userIdStore.getUserId());
    },
    beforeDestroy() {
      uni.$off("avatarCropped", this.avatarCroppedHandler);
    },
    data() {
      return {
        // 可以在这里存储用户信息，后续可以从接口获取
        username: "张三",
        email: "zhangsan@example.com",
        avatarUrl: "/static/1.png",
        // 存储头像的 URL
        isUploading: false,
        // 上传状态标记
        lastAvatarTimestamp: 0
        // 上次头像更新时间戳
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
            formatAppLog("log", "at pages/mine/mine.vue:161", res.errMsg);
          }
        });
      },
      // 查看头像
      viewAvatar() {
        uni.previewImage({
          urls: [this.avatarUrl]
        });
      },
      // base64转换为类似uni.chooseImage返回的tempFile对象
      async base64ToTempFileObject(base64Data) {
        try {
          uni.showLoading({
            title: "处理中...",
            mask: true
          });
          try {
            const tempFilePath = `${uni.env.USER_DATA_PATH}/temp_${Date.now()}.png`;
            const base64Content = base64Data.split(",")[1];
            await new Promise((resolve, reject) => {
              uni.getFileSystemManager().writeFile({
                filePath: tempFilePath,
                data: base64Content,
                encoding: "base64",
                success: resolve,
                fail: reject
              });
            });
            const fileInfo = await new Promise((resolve, reject) => {
              uni.getFileInfo({
                filePath: tempFilePath,
                success: resolve,
                fail: reject
              });
            });
            const tempFile = {
              path: tempFilePath,
              size: fileInfo.size,
              type: "image/png",
              name: tempFilePath.split("/").pop()
            };
            uni.hideLoading();
            return tempFile;
          } catch (error) {
            uni.hideLoading();
            throw new Error("小程序/App环境处理base64失败: " + error.message);
          }
          uni.hideLoading();
          throw new Error("不支持的平台");
        } catch (error) {
          uni.hideLoading();
          formatAppLog("error", "at pages/mine/mine.vue:265", "base64转换失败:", error);
          throw error;
        }
      },
      // 上传头像到服务器
      async uploadAvatarToServer(avatarUrl) {
        if (this.isUploading) {
          formatAppLog("log", "at pages/mine/mine.vue:274", "上传已在进行中，忽略重复请求");
          return;
        }
        this.isUploading = true;
        let loadingShown = false;
        try {
          uni.showLoading({
            title: "处理中...",
            mask: true
          });
          loadingShown = true;
          let tempFile;
          if (typeof avatarUrl === "string" && avatarUrl.startsWith("data:image")) {
            tempFile = await this.base64ToTempFileObject(avatarUrl);
          } else {
            tempFile = {
              path: avatarUrl,
              size: 0,
              type: "image/png",
              name: avatarUrl.split("/").pop()
            };
          }
          formatAppLog("log", "at pages/mine/mine.vue:303", "处理后的tempFile:", tempFile);
          const result = await uploadAvatar(tempFile);
          if (loadingShown) {
            uni.hideLoading();
            loadingShown = false;
          }
          if (result.code === 200) {
            let newAvatarUrl = "";
            formatAppLog("log", "at pages/mine/mine.vue:316", "上传结果:", result);
            if (result.data) {
              if (typeof result.data === "string") {
                newAvatarUrl = result.data;
              } else if (result.data.url) {
                newAvatarUrl = result.data.url;
              } else if (result.data.fileName) {
                newAvatarUrl = "http://123.249.36.252:8082" + result.data.fileName;
              }
            } else if (result.imgUrl) {
              newAvatarUrl = "http://123.249.36.252:8082" + result.imgUrl;
            } else if (result.url) {
              newAvatarUrl = result.url;
            }
            if (!newAvatarUrl) {
              newAvatarUrl = this.avatarUrl;
            }
            this.avatarUrl = newAvatarUrl;
            uni.showToast({
              title: "头像上传成功",
              icon: "success"
            });
          } else {
            throw new Error(result.msg || "上传失败");
          }
        } catch (error) {
          if (loadingShown) {
            try {
              uni.hideLoading();
            } catch (e) {
            }
            loadingShown = false;
          }
          formatAppLog("error", "at pages/mine/mine.vue:361", "上传错误:", error);
          uni.showToast({
            title: error.message || "头像上传失败",
            icon: "none"
          });
        } finally {
          this.isUploading = false;
          if (loadingShown) {
            try {
              uni.hideLoading();
            } catch (e) {
            }
          }
        }
      },
      // 更换头像
      changeAvatar() {
        uni.chooseImage({
          count: 1,
          success: (res) => {
            const tempFilePath = res.tempFilePaths[0];
            uni.navigateTo({
              url: `/pages/mine/avatar?imgPath=${encodeURIComponent(tempFilePath)}`
            });
          },
          fail: (res) => {
            formatAppLog("log", "at pages/mine/mine.vue:393", res.errMsg);
            uni.showToast({
              title: "选择图片失败",
              icon: "none",
              duration: 2e3
            });
          }
        });
      },
      // 处理功能项点击事件
      handleFunctionClick(functionName) {
        formatAppLog("log", "at pages/mine/mine.vue:404", `点击了 ${functionName}`);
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
              formatAppLog("log", "at pages/mine/mine.vue:430", "用户点击确定");
              uni.clearStorageSync();
              uni.reLaunch({
                url: "/pages/login/index"
              });
            } else if (res.cancel) {
              formatAppLog("log", "at pages/mine/mine.vue:437", "用户点击取消");
            }
          }
        });
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_NavBar = vue.resolveComponent("NavBar");
    return vue.openBlock(), vue.createElementBlock("view", { class: "mine-container" }, [
      vue.createCommentVNode(" 导航栏 "),
      vue.createVNode(_component_NavBar, { "nav-title": "我的" }),
      vue.createCommentVNode(" 用户信息部分 "),
      vue.createElementVNode("view", { class: "profile-section" }, [
        vue.createElementVNode("view", { class: "profile-bg" }),
        vue.createElementVNode("view", { class: "user-info" }, [
          vue.createElementVNode("view", { class: "avatar-container" }, [
            vue.createElementVNode("image", {
              class: "avatar",
              src: $data.avatarUrl,
              onClick: _cache[0] || (_cache[0] = (...args) => $options.handleAvatarClick && $options.handleAvatarClick(...args))
            }, null, 8, ["src"]),
            vue.createElementVNode("view", {
              class: "edit-badge",
              onClick: _cache[1] || (_cache[1] = (...args) => $options.handleAvatarClick && $options.handleAvatarClick(...args))
            }, [
              vue.createElementVNode("text", { class: "iconfont icon-edit" })
            ])
          ]),
          vue.createElementVNode("view", { class: "user-details" }, [
            vue.createElementVNode(
              "text",
              { class: "username" },
              vue.toDisplayString($data.username),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "user-email" },
              vue.toDisplayString($data.email),
              1
              /* TEXT */
            )
          ])
        ])
      ]),
      vue.createCommentVNode(" 功能列表 "),
      vue.createElementVNode("view", { class: "card-container" }, [
        vue.createElementVNode("view", { class: "function-list" }, [
          vue.createElementVNode("view", {
            class: "function-item",
            onClick: _cache[2] || (_cache[2] = ($event) => $options.handleFunctionClick("setting"))
          }, [
            vue.createElementVNode("view", { class: "function-icon setting-icon" }, [
              vue.createElementVNode("text", { class: "iconfont icon-setting" })
            ]),
            vue.createElementVNode("view", { class: "function-info" }, [
              vue.createElementVNode("text", { class: "function-name" }, "账号设置")
            ]),
            vue.createElementVNode("text", { class: "arrow iconfont icon-right" })
          ]),
          vue.createElementVNode("view", {
            class: "function-item",
            onClick: _cache[3] || (_cache[3] = ($event) => $options.handleFunctionClick("person"))
          }, [
            vue.createElementVNode("view", { class: "function-icon person-icon" }, [
              vue.createElementVNode("text", { class: "iconfont icon-person" })
            ]),
            vue.createElementVNode("view", { class: "function-info" }, [
              vue.createElementVNode("text", { class: "function-name" }, "个人资料")
            ]),
            vue.createElementVNode("text", { class: "arrow iconfont icon-right" })
          ]),
          vue.createElementVNode("view", {
            class: "function-item",
            onClick: _cache[4] || (_cache[4] = ($event) => $options.handleFunctionClick("favourite"))
          }, [
            vue.createElementVNode("view", { class: "function-icon favourite-icon" }, [
              vue.createElementVNode("text", { class: "iconfont icon-favorite" })
            ]),
            vue.createElementVNode("view", { class: "function-info" }, [
              vue.createElementVNode("text", { class: "function-name" }, "我的收藏")
            ]),
            vue.createElementVNode("text", { class: "arrow iconfont icon-right" })
          ]),
          vue.createElementVNode("view", {
            class: "function-item",
            onClick: _cache[5] || (_cache[5] = ($event) => $options.handleFunctionClick("community"))
          }, [
            vue.createElementVNode("view", { class: "function-icon community-icon" }, [
              vue.createElementVNode("text", { class: "iconfont icon-community" })
            ]),
            vue.createElementVNode("view", { class: "function-info" }, [
              vue.createElementVNode("text", { class: "function-name" }, "社区动态")
            ]),
            vue.createElementVNode("text", { class: "arrow iconfont icon-right" })
          ])
        ])
      ]),
      vue.createCommentVNode(" 退出登录按钮 "),
      vue.createElementVNode("button", {
        class: "logout-btn",
        onClick: _cache[6] || (_cache[6] = (...args) => $options.handleLogout && $options.handleLogout(...args))
      }, "退出登录")
    ]);
  }
  const PagesMineMine = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-7c2ebfa5"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/mine.vue"]]);
  const _sfc_main$5 = {
    components: {},
    data() {
      return {
        userInfo: {
          nickName: "",
          sex: "",
          phonenumber: "",
          email: "",
          introduction: "",
          signature: "",
          birthdate: "",
          avatar: ""
        },
        isEditingUsername: false,
        isEditingGender: false,
        isEditingPhone: false,
        isEditingIntroduction: false,
        isEditingSignature: false,
        isEditingBirthdate: false,
        genderOptions: ["男", "女", "其他"],
        gender: "",
        // 性别
        account: ""
        // 账号
      };
    },
    // 获取用户信息
    async onLoad() {
      uni.showLoading({
        title: "加载中...",
        mask: true
      });
      const accountStore = useAccountStore();
      const account = accountStore.getAccount();
      this.account = account;
      try {
        const res = await getUserInfo(account);
        formatAppLog("log", "at pages/mine/person.vue:175", res);
        this.userInfo = res.data;
        if (res.data.sex === "1" || res.data.sex === "男") {
          this.gender = "男";
        } else if (res.data.sex === "0" || res.data.sex === "女") {
          this.gender = "女";
        } else {
          this.gender = "其他";
        }
      } catch (error) {
        formatAppLog("error", "at pages/mine/person.vue:186", "获取用户信息失败:", error);
        uni.showToast({
          title: error.msg || "获取用户信息失败",
          icon: "none"
        });
      } finally {
        uni.hideLoading();
      }
    },
    methods: {
      startEditing(field) {
        uni.hideKeyboard();
        Object.keys(this).forEach((key) => {
          if (key.startsWith("isEditing") && key !== `isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`) {
            this[key] = false;
          }
        });
        this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = true;
        setTimeout(() => {
          this.focusField(field);
        }, 50);
      },
      // 新增：分离焦点逻辑为单独方法，便于多次调用
      focusField(field) {
        const inputRef = this.$refs[`${field}Input`] || this.$refs[`${field}Textarea`];
        if (!inputRef)
          return;
        const applyFocus = () => {
          var _a, _b, _c, _d, _e, _f;
          if (Array.isArray(inputRef)) {
            (_b = (_a = inputRef[0]) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
          } else {
            (_c = inputRef.focus) == null ? void 0 : _c.call(inputRef);
            (_e = (_d = inputRef.$el) == null ? void 0 : _d.focus) == null ? void 0 : _e.call(_d);
            if (typeof document !== "undefined") {
              const domElement = document.querySelector(`#${field}Input`) || document.querySelector(`#${field}Textarea`);
              (_f = domElement == null ? void 0 : domElement.focus) == null ? void 0 : _f.call(domElement);
            }
            if (typeof uni !== "undefined" && uni.showKeyboard) {
              uni.showKeyboard({
                defaultValue: this.userInfo[field] || "",
                success: () => formatAppLog("log", "at pages/mine/person.vue:243", "键盘已显示")
              });
            }
          }
        };
        applyFocus();
        setTimeout(applyFocus, 50);
        setTimeout(applyFocus, 300);
      },
      saveEditing(field) {
        this[`isEditing${field.charAt(0).toUpperCase() + field.slice(1)}`] = false;
        formatAppLog("log", "at pages/mine/person.vue:261", `保存 ${field}:`, this.userInfo[field]);
      },
      handleGenderChange(event) {
        this.userInfo.gender = this.genderOptions[event.detail.value];
        formatAppLog("log", "at pages/mine/person.vue:266", "选择的性别:", this.userInfo.gender);
        this.isEditingGender = false;
      },
      handleBirthdateChange(event) {
        this.userInfo.birthdate = event.detail.value;
        formatAppLog("log", "at pages/mine/person.vue:272", "选择的出生日期:", this.userInfo.birthdate);
        this.isEditingBirthdate = false;
      },
      goBack() {
        uni.navigateBack();
      },
      async saveAllChanges() {
        uni.showLoading({
          title: "保存中...",
          mask: true
        });
        const sex = this.gender === "男" ? "1" : "0";
        const data = {
          nickName: this.userInfo.nickName,
          phonenumber: this.userInfo.phonenumber,
          sex
        };
        try {
          const res = await updateUserInfo(data);
          if (res.code === 200) {
            uni.showToast({
              title: "保存成功",
              icon: "success"
            });
          }
          formatAppLog("log", "at pages/mine/person.vue:297", res);
        } catch (error) {
          formatAppLog("error", "at pages/mine/person.vue:299", "保存失败:", error);
          uni.showToast({
            title: error.msg || "保存失败",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      }
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-container" }, [
      vue.createCommentVNode(" 顶部栏 "),
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("view", { class: "user-avatar" }, [
          vue.createElementVNode("img", {
            src: `http://123.249.36.252:8082${$data.userInfo.avatar}`,
            alt: ""
          }, null, 8, ["src"])
        ]),
        vue.createElementVNode("view", { class: "header-text" }, [
          vue.createElementVNode("text", { class: "title" }, "个人信息"),
          vue.createElementVNode("text", { class: "subtitle" }, "完善个人资料，获得更好的体验")
        ])
      ]),
      vue.createCommentVNode(" 信息列表 "),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "info-scroll",
        "show-scrollbar": "true"
      }, [
        vue.createElementVNode("view", { class: "info-content" }, [
          vue.createElementVNode("view", { class: "info-section" }, [
            vue.createCommentVNode(" 账号 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "账号"),
              vue.createElementVNode("view", { class: "value readonly" }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.account || "未设置"),
                  1
                  /* TEXT */
                )
              ])
            ]),
            vue.createCommentVNode(" 邮箱 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "邮箱"),
              vue.createElementVNode("view", { class: "value readonly" }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.userInfo.email || "未设置"),
                  1
                  /* TEXT */
                )
              ])
            ]),
            vue.createCommentVNode(" 用户名 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "用户名"),
              !$data.isEditingUsername ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[0] || (_cache[0] = ($event) => $options.startEditing("username"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.userInfo.nickName || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    ref: "usernameInput",
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.userInfo.nickName = $event),
                    class: "input",
                    placeholder: "请输入用户名",
                    onBlur: _cache[2] || (_cache[2] = ($event) => $options.saveEditing("username")),
                    "auto-focus": ""
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vue.vModelText, $data.userInfo.nickName]
                ])
              ]))
            ]),
            vue.createCommentVNode(" 性别 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "性别"),
              !$data.isEditingGender ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[3] || (_cache[3] = ($event) => $options.startEditing("gender"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.gender || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.createElementVNode("picker", {
                  value: $data.genderOptions.indexOf($data.userInfo.gender),
                  range: $data.genderOptions,
                  onChange: _cache[4] || (_cache[4] = (...args) => $options.handleGenderChange && $options.handleGenderChange(...args)),
                  onBlur: _cache[5] || (_cache[5] = ($event) => $options.saveEditing("gender"))
                }, [
                  vue.createElementVNode(
                    "view",
                    { class: "picker" },
                    vue.toDisplayString($data.userInfo.gender || "请选择性别"),
                    1
                    /* TEXT */
                  )
                ], 40, ["value", "range"])
              ]))
            ]),
            vue.createCommentVNode(" 电话 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "电话"),
              !$data.isEditingPhone ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[6] || (_cache[6] = ($event) => $options.startEditing("phone"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.userInfo.phonenumber || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    ref: "phoneInput",
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $data.userInfo.phonenumber = $event),
                    class: "input",
                    placeholder: "请输入电话号码",
                    onBlur: _cache[8] || (_cache[8] = ($event) => $options.saveEditing("phone")),
                    "auto-focus": ""
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vue.vModelText, $data.userInfo.phonenumber]
                ])
              ]))
            ]),
            vue.createCommentVNode(" 个人简介 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "个人简介"),
              !$data.isEditingIntroduction ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[9] || (_cache[9] = ($event) => $options.startEditing("introduction"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text multiline" },
                  vue.toDisplayString($data.userInfo.introduction || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.withDirectives(vue.createElementVNode(
                  "textarea",
                  {
                    ref: "introductionTextarea",
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $data.userInfo.introduction = $event),
                    class: "textarea",
                    placeholder: "请输入个人简介",
                    onBlur: _cache[11] || (_cache[11] = ($event) => $options.saveEditing("introduction")),
                    "auto-focus": ""
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vue.vModelText, $data.userInfo.introduction]
                ])
              ]))
            ]),
            vue.createCommentVNode(" 个性签名 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "个性签名"),
              !$data.isEditingSignature ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[12] || (_cache[12] = ($event) => $options.startEditing("signature"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text multiline" },
                  vue.toDisplayString($data.userInfo.signature || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.withDirectives(vue.createElementVNode(
                  "textarea",
                  {
                    ref: "signatureTextarea",
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $data.userInfo.signature = $event),
                    class: "textarea",
                    placeholder: "请输入个性签名",
                    onBlur: _cache[14] || (_cache[14] = ($event) => $options.saveEditing("signature")),
                    "auto-focus": ""
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vue.vModelText, $data.userInfo.signature]
                ])
              ]))
            ]),
            vue.createCommentVNode(" 出生日期 "),
            vue.createElementVNode("view", { class: "info-item" }, [
              vue.createElementVNode("text", { class: "label" }, "出生日期"),
              !$data.isEditingBirthdate ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "value",
                onClick: _cache[15] || (_cache[15] = ($event) => $options.startEditing("birthdate"))
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "value-text" },
                  vue.toDisplayString($data.userInfo.birthdate || "未设置"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "edit-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-edit" })
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "edit-field"
              }, [
                vue.createElementVNode("picker", {
                  mode: "date",
                  value: $data.userInfo.birthdate,
                  start: "1900-01-01",
                  end: "2100-12-31",
                  onChange: _cache[16] || (_cache[16] = (...args) => $options.handleBirthdateChange && $options.handleBirthdateChange(...args)),
                  onBlur: _cache[17] || (_cache[17] = ($event) => $options.saveEditing("birthdate"))
                }, [
                  vue.createElementVNode(
                    "view",
                    { class: "picker" },
                    vue.toDisplayString($data.userInfo.birthdate || "请选择出生日期"),
                    1
                    /* TEXT */
                  )
                ], 40, ["value"])
              ]))
            ])
          ]),
          vue.createCommentVNode(" 保存按钮 "),
          vue.createElementVNode("button", {
            class: "save-button",
            onClick: _cache[18] || (_cache[18] = (...args) => $options.saveAllChanges && $options.saveAllChanges(...args))
          }, "保存信息")
        ])
      ])
    ]);
  }
  const PagesMinePerson = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-29744a94"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/person.vue"]]);
  const _sfc_main$4 = {
    components: {},
    data() {
      return {
        email: "",
        oldPassword: "",
        newPassword: "",
        appVersion: "1.0.0",
        // 假设应用版本为 1.0.0
        messageNotification: true,
        // 消息通知默认开启
        showPasswordInput: false
        // 控制密码输入框显示状态
      };
    },
    methods: {
      async changePassword() {
        formatAppLog("log", "at pages/mine/setting.vue:127", "邮箱:", this.email, "旧密码:", this.oldPassword, "新密码:", this.newPassword);
        if (this.email === "" || this.oldPassword === "" || this.newPassword === "") {
          uni.showToast({
            title: "请输入完整信息",
            icon: "none"
          });
          return;
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(this.email)) {
          uni.showToast({
            title: "请输入正确的邮箱格式",
            icon: "none"
          });
          return;
        }
        if (this.newPassword.length < 6) {
          uni.showToast({
            title: "新密码不能少于6位",
            icon: "none"
          });
          return;
        }
        uni.showLoading({
          title: "修改中...",
          mask: true
        });
        try {
          const data = new URLSearchParams({
            oldPassword: this.oldPassword,
            newPassword: this.newPassword,
            email: this.email
          }).toString();
          const res = await updatePassword(data);
          if (res.code === 200) {
            uni.showToast({
              title: "密码修改成功",
              icon: "success"
            });
            this.email = "";
            this.oldPassword = "";
            this.newPassword = "";
            this.showPasswordInput = false;
          } else {
            uni.showToast({
              title: res.msg || "修改失败，请重试",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          uni.showToast({
            title: error.msg || "修改失败，请重试",
            icon: "none",
            duration: 2e3
          });
        } finally {
          uni.hideLoading();
        }
      },
      clearCache() {
        uni.showLoading({
          title: "清除中...",
          mask: true
        });
        setTimeout(() => {
          uni.clearStorageSync();
          uni.hideLoading();
          uni.showToast({
            title: "缓存清除成功",
            icon: "success"
          });
        }, 800);
      },
      deleteAccount() {
        uni.showModal({
          title: "账号注销",
          content: "确定要注销账号吗？此操作不可逆，您的所有数据将被永久删除！",
          confirmColor: "#f5222d",
          cancelColor: "#666",
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: "处理中...",
                mask: true
              });
              setTimeout(() => {
                uni.hideLoading();
                uni.showToast({
                  title: "账号注销成功",
                  icon: "success"
                });
                setTimeout(() => {
                  uni.reLaunch({
                    url: "/pages/login/index"
                  });
                }, 1500);
              }, 1e3);
            }
          }
        });
      },
      togglePasswordInput() {
        this.showPasswordInput = !this.showPasswordInput;
        if (!this.showPasswordInput) {
          this.email = "";
          this.oldPassword = "";
          this.newPassword = "";
        }
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("scroll-view", {
      "scroll-y": "",
      class: "settings-container"
    }, [
      vue.createCommentVNode(" 背景装饰元素 "),
      vue.createElementVNode("view", { class: "bg-decoration" }),
      vue.createElementVNode("view", { class: "bg-circle circle-1" }),
      vue.createElementVNode("view", { class: "bg-circle circle-2" }),
      vue.createCommentVNode(" 关于我们(移到顶部) "),
      vue.createElementVNode("view", { class: "about-section" }, [
        vue.createElementVNode("view", { class: "about-icon" }, [
          vue.createElementVNode("text", { class: "about-icon-text" }, "🌱")
        ]),
        vue.createElementVNode("view", { class: "about-title" }, "农田害虫识别系统"),
        vue.createElementVNode("view", { class: "about-desc" }, "专业的农业害虫识别与防治平台")
      ]),
      vue.createCommentVNode(" 页面顶部标题 "),
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode("text", { class: "page-title" }, "系统设置")
      ]),
      vue.createCommentVNode(" 内容区域 "),
      vue.createElementVNode("view", { class: "content-container" }, [
        vue.createCommentVNode(" 密码修改 "),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["setting-card", { "active": $data.showPasswordInput }])
          },
          [
            vue.createElementVNode("view", { class: "title-button-row" }, [
              vue.createElementVNode("view", { class: "item-label" }, [
                vue.createElementVNode("text", { class: "icon-text" }, "🔐"),
                vue.createElementVNode("text", null, "密码修改")
              ]),
              vue.createElementVNode(
                "view",
                {
                  onClick: _cache[0] || (_cache[0] = (...args) => $options.togglePasswordInput && $options.togglePasswordInput(...args)),
                  class: vue.normalizeClass(["edit-button", { "cancel": $data.showPasswordInput }])
                },
                [
                  vue.createElementVNode(
                    "text",
                    { class: "button-text" },
                    vue.toDisplayString($data.showPasswordInput ? "取消" : "编辑"),
                    1
                    /* TEXT */
                  )
                ],
                2
                /* CLASS */
              )
            ]),
            $data.showPasswordInput ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "divider"
            })) : vue.createCommentVNode("v-if", true),
            $data.showPasswordInput ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 1,
                class: vue.normalizeClass(["input-container", { "fade-in": $data.showPasswordInput, "fade-out": !$data.showPasswordInput }])
              },
              [
                vue.createElementVNode("view", { class: "input-wrapper" }, [
                  vue.createElementVNode("text", { class: "input-icon" }, "📧"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.email = $event),
                      type: "text",
                      placeholder: "请输入邮箱",
                      class: "input-field"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $data.email]
                  ])
                ]),
                vue.createElementVNode("view", { class: "input-wrapper" }, [
                  vue.createElementVNode("text", { class: "input-icon" }, "🔒"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.oldPassword = $event),
                      type: "password",
                      placeholder: "请输入旧密码",
                      class: "input-field"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $data.oldPassword]
                  ])
                ]),
                vue.createElementVNode("view", { class: "input-wrapper" }, [
                  vue.createElementVNode("text", { class: "input-icon" }, "🔑"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.newPassword = $event),
                      type: "password",
                      placeholder: "请输入新密码",
                      class: "input-field"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $data.newPassword]
                  ])
                ]),
                vue.createElementVNode("button", {
                  onClick: _cache[4] || (_cache[4] = (...args) => $options.changePassword && $options.changePassword(...args)),
                  class: "action-button pulse"
                }, [
                  vue.createElementVNode("text", null, "确认修改")
                ])
              ],
              2
              /* CLASS */
            )) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        ),
        vue.createCommentVNode(" 清除缓存 "),
        vue.createElementVNode("view", { class: "setting-card" }, [
          vue.createElementVNode("view", { class: "setting-row" }, [
            vue.createElementVNode("view", { class: "item-label" }, [
              vue.createElementVNode("text", { class: "icon-text" }, "🗑️"),
              vue.createElementVNode("text", null, "清除缓存"),
              vue.createElementVNode("view", { class: "badge" }, [
                vue.createElementVNode("text", null, "缓存可释放")
              ])
            ]),
            vue.createElementVNode("view", { class: "card-right" }, [
              vue.createElementVNode("button", {
                onClick: _cache[5] || (_cache[5] = (...args) => $options.clearCache && $options.clearCache(...args)),
                class: "action-button mini btn-effect"
              }, [
                vue.createElementVNode("text", null, "清除")
              ])
            ])
          ])
        ]),
        vue.createCommentVNode(" 账号注销 "),
        vue.createElementVNode("view", { class: "setting-card danger-card" }, [
          vue.createElementVNode("view", { class: "setting-row" }, [
            vue.createElementVNode("view", { class: "item-label" }, [
              vue.createElementVNode("text", { class: "icon-text" }, "❌"),
              vue.createElementVNode("text", null, "账号注销")
            ]),
            vue.createElementVNode("view", { class: "card-right" }, [
              vue.createElementVNode("button", {
                onClick: _cache[6] || (_cache[6] = (...args) => $options.deleteAccount && $options.deleteAccount(...args)),
                class: "action-button mini danger btn-effect"
              }, [
                vue.createElementVNode("text", null, "注销")
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "tip-text" }, "注销账号将永久删除您的所有数据，请谨慎操作")
        ]),
        vue.createCommentVNode(" 版本展示 "),
        vue.createElementVNode("view", { class: "setting-card" }, [
          vue.createElementVNode("view", { class: "setting-row" }, [
            vue.createElementVNode("view", { class: "item-label" }, [
              vue.createElementVNode("text", { class: "icon-text" }, "ℹ️"),
              vue.createElementVNode("text", null, "版本信息")
            ]),
            vue.createElementVNode(
              "text",
              { class: "version-value" },
              vue.toDisplayString($data.appVersion),
              1
              /* TEXT */
            )
          ])
        ]),
        vue.createCommentVNode(" 底部版权信息 "),
        vue.createElementVNode("view", { class: "footer" }, [
          vue.createElementVNode("text", null, "农田害虫识别系统 © 2023"),
          vue.createElementVNode("text", null, "保护农作物，守护丰收")
        ])
      ])
    ]);
  }
  const PagesMineSetting = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-0bb48146"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/setting.vue"]]);
  const _sfc_main$3 = {
    data() {
      return {
        articles: []
      };
    },
    async onLoad() {
      const userIdStore = useUserIdStore();
      const userId = userIdStore.getUserId();
      formatAppLog("log", "at pages/mine/favourite.vue:64", userId);
      uni.showLoading({
        title: "加载中...",
        mask: true
      });
      try {
        const res = await getMyCollectList(userId);
        if (res.code === 200 && res.rows && res.rows.length > 0) {
          this.articles = res.rows.map((item) => ({
            id: item.id,
            title: item.title,
            summary: removeHtmlTags(item.content, 100),
            publishTime: item.publishTime || "2024-10-01",
            likes: item.likes,
            collects: item.collects,
            postId: item.postId
          }));
          formatAppLog("log", "at pages/mine/favourite.vue:87", this.articles);
        }
      } catch (error) {
        uni.showToast({
          title: error.msg || "获取收藏列表失败",
          icon: "none"
        });
      } finally {
        uni.hideLoading();
      }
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
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode("view", { class: "header-title" }, [
          vue.createElementVNode("text", { class: "title-icon iconfont icon-shoucang" }),
          vue.createElementVNode("text", { class: "title-text" }, "我的收藏")
        ]),
        vue.createElementVNode("view", { class: "header-divider" })
      ]),
      vue.createCommentVNode(" 文章列表 "),
      $data.articles.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "article-list"
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.articles, (article) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "article-item",
              key: article.id,
              onClick: ($event) => $options.goToArticleDetail(article.postId)
            }, [
              vue.createElementVNode("view", { class: "article-content" }, [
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
                vue.createElementVNode("view", { class: "article-meta" }, [
                  vue.createElementVNode("view", { class: "meta-date" }, [
                    vue.createElementVNode("text", { class: "iconfont icon-time" }),
                    vue.createElementVNode(
                      "text",
                      null,
                      vue.toDisplayString(article.publishTime),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "meta-stats" }, [
                    vue.createElementVNode("view", { class: "stat-item" }, [
                      vue.createElementVNode("text", { class: "iconfont icon-dianzan" }),
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString(article.likes || 0),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "stat-item" }, [
                      vue.createElementVNode("text", { class: "iconfont icon-shoucang" }),
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString(article.collects || 0),
                        1
                        /* TEXT */
                      )
                    ])
                  ])
                ])
              ])
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 空状态 "),
          vue.createElementVNode("view", { class: "empty-state" }, [
            vue.createElementVNode("view", { class: "empty-icon" }, [
              vue.createElementVNode("text", { class: "iconfont icon-empty" })
            ]),
            vue.createElementVNode("view", { class: "empty-text" }, "暂无收藏内容"),
            vue.createElementVNode("view", { class: "empty-subtext" }, "你的收藏列表空空如也，去社区看看吧")
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ]);
  }
  const PagesMineFavourite = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-8e4ff433"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/favourite.vue"]]);
  const _sfc_main$2 = {
    data() {
      return {
        articles: [],
        showMenu: [false, false],
        deleteArticleId: null,
        deleteArticleIndex: null,
        isRefreshing: false
      };
    },
    created() {
      this.initMenuState();
    },
    async onLoad() {
      await this.loadArticles();
    },
    methods: {
      /**
       * 加载文章列表数据
       */
      async loadArticles() {
        const userIdStore = useUserIdStore();
        const userId = userIdStore.getUserId();
        formatAppLog("log", "at pages/mine/community.vue:106", userId);
        uni.showLoading({
          title: "加载中...",
          mask: true
        });
        try {
          const res = await getMyArticleList(userId);
          formatAppLog("log", "at pages/mine/community.vue:116", res);
          if (res.code === 200) {
            this.articles = res.rows.map((item) => ({
              id: item.id,
              title: item.title,
              summary: removeHtmlTags(item.content, 100),
              publishTime: item.createTime || "2024-10-01",
              likes: item.likes || 0,
              comments: item.comments || 0,
              collects: item.collects || 0,
              postId: item.postId
            }));
            this.initMenuState();
          }
        } catch (error) {
          formatAppLog("error", "at pages/mine/community.vue:132", "获取文章列表失败:", error);
          uni.showToast({
            title: error.msg || "获取文章列表失败",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      },
      /**
       * 处理下拉刷新事件
       */
      async onRefresh() {
        this.isRefreshing = true;
        try {
          await this.loadArticles();
          uni.showToast({
            title: "刷新成功",
            icon: "success",
            duration: 1e3
          });
        } catch (error) {
          formatAppLog("error", "at pages/mine/community.vue:156", "刷新失败:", error);
        } finally {
          this.isRefreshing = false;
        }
      },
      /**
       * 处理容器点击事件，关闭所有菜单
       * 当点击页面空白区域时，关闭所有打开的菜单
       */
      onContainerClick() {
        if (this.showMenu.some((state) => state === true)) {
          this.closeAllMenus();
        }
      },
      /**
       * 初始化菜单状态数组
       * 根据文章数量创建对应长度的数组，初始值都为false
       */
      initMenuState() {
        this.showMenu = this.articles.map(() => false);
      },
      /**
       * 跳转到文章详情页
       * @param {number} articleId - 文章ID
       */
      goToArticleDetail(articleId) {
        uni.navigateTo({
          url: `/pages/community/articleDetail?id=${articleId}`
        });
      },
      /**
       * 切换指定文章的菜单显示状态
       * @param {number} index - 文章在数组中的索引
       */
      toggleMenu(index) {
        const newMenuState = this.articles.map((_, i) => false);
        newMenuState[index] = !this.showMenu[index];
        this.showMenu = newMenuState;
        if (this.showMenu[index]) {
          this.autoCloseTimer = setTimeout(() => {
            this.showMenu[index] = false;
          }, 5e3);
        } else {
          clearTimeout(this.autoCloseTimer);
        }
      },
      /**
       * 关闭所有文章的菜单
       */
      closeAllMenus() {
        this.showMenu = this.showMenu.map(() => false);
        clearTimeout(this.autoCloseTimer);
      },
      /**
       * 显示删除确认弹窗
       * @param {number} articleId - 要删除的文章ID
       * @param {number} index - 文章在数组中的索引
       */
      showDeleteConfirm(articleId, index) {
        this.deleteArticleId = articleId;
        this.deleteArticleIndex = index;
        this.closeAllMenus();
        uni.showModal({
          title: "删除文章",
          content: "确定要删除这篇文章吗？",
          success: (res) => {
            if (res.confirm) {
              this.confirmDelete();
            }
          }
        });
      },
      /**
       * 确认删除文章
       * 调用删除API，根据返回结果处理删除逻辑
       */
      async confirmDelete() {
        try {
          uni.showLoading({
            title: "删除中...",
            mask: true
          });
          const article = this.articles.find((article2) => article2.id === this.deleteArticleId);
          if (!article) {
            throw new Error("未找到要删除的文章");
          }
          const res = await deleteArticle(article.postId);
          if (res.code === 200) {
            this.articles = this.articles.filter((article2) => article2.id !== this.deleteArticleId);
            uni.showToast({
              title: "删除成功",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: res.msg || "删除失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/mine/community.vue:271", "删除失败:", error);
          uni.showToast({
            title: error.msg || "删除失败",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      },
      /**
       * 取消删除操作
       * 重置删除相关的状态
       */
      cancelDelete() {
        this.deleteArticleId = null;
        this.deleteArticleIndex = null;
      },
      /**
       * 编辑文章
       * @param {number} articleId - 要编辑的文章ID
       */
      editArticle(articleId) {
        uni.navigateTo({
          url: `/pages/community/articleUpdata?id=${articleId}`
        });
        this.closeAllMenus();
      },
      /**
       * 跳转到发布页面
       */
      goToPublish() {
        uni.navigateTo({
          url: "/pages/community/articlePublish"
        });
      },
      /**
       * 测试菜单切换功能
       */
      testToggle() {
        this.toggleMenu(0);
      }
    },
    beforeDestroy() {
      clearTimeout(this.autoCloseTimer);
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode("view", { class: "header-title" }, [
          vue.createElementVNode("text", { class: "title-icon iconfont icon-community" }),
          vue.createElementVNode("text", { class: "title-text" }, "我的动态")
        ]),
        vue.createElementVNode("view", { class: "header-divider" })
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "true",
        class: "scroll-container",
        "refresher-enabled": "true",
        "refresher-triggered": $data.isRefreshing,
        onRefresherrefresh: _cache[0] || (_cache[0] = (...args) => $options.onRefresh && $options.onRefresh(...args)),
        onClick: _cache[1] || (_cache[1] = vue.withModifiers((...args) => $options.onContainerClick && $options.onContainerClick(...args), ["stop"]))
      }, [
        vue.createElementVNode("view", { class: "article-list" }, [
          $data.articles.length > 0 ? (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            { key: 0 },
            vue.renderList($data.articles, (article, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "article-item",
                key: article.id,
                onClick: vue.withModifiers(($event) => $options.goToArticleDetail(article.postId), ["stop"])
              }, [
                vue.createElementVNode("view", { class: "article-content" }, [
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
                  vue.createElementVNode("view", { class: "article-meta" }, [
                    vue.createElementVNode("view", { class: "meta-date" }, [
                      vue.createElementVNode("text", { class: "iconfont icon-time" }),
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString(article.publishTime),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "meta-stats" }, [
                      vue.createElementVNode("view", { class: "stat-item" }, [
                        vue.createElementVNode("text", { class: "iconfont icon-dianzan" }),
                        vue.createElementVNode(
                          "text",
                          null,
                          vue.toDisplayString(article.likes || 0),
                          1
                          /* TEXT */
                        )
                      ]),
                      vue.createElementVNode("view", { class: "stat-item" }, [
                        vue.createElementVNode("text", { class: "iconfont icon-shoucang" }),
                        vue.createElementVNode(
                          "text",
                          null,
                          vue.toDisplayString(article.collects || 0),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ]),
                vue.createElementVNode("view", {
                  class: "more-btn",
                  onClick: vue.withModifiers(($event) => $options.toggleMenu(index), ["stop"])
                }, [
                  vue.createElementVNode("text", { class: "iconfont icon-more" })
                ], 8, ["onClick"]),
                $data.showMenu[index] ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "action-menu"
                }, [
                  vue.createElementVNode("view", {
                    class: "menu-item",
                    onClick: vue.withModifiers(($event) => $options.showDeleteConfirm(article.id, index), ["stop"])
                  }, [
                    vue.createElementVNode("text", { class: "iconfont icon-delete" }),
                    vue.createElementVNode("text", null, "删除")
                  ], 8, ["onClick"]),
                  vue.createElementVNode("view", {
                    class: "menu-item",
                    onClick: vue.withModifiers(($event) => $options.editArticle(article.postId), ["stop"])
                  }, [
                    vue.createElementVNode("text", { class: "iconfont icon-edit" }),
                    vue.createElementVNode("text", null, "编辑")
                  ], 8, ["onClick"])
                ])) : vue.createCommentVNode("v-if", true)
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          )) : (vue.openBlock(), vue.createElementBlock(
            vue.Fragment,
            { key: 1 },
            [
              vue.createCommentVNode(" 空状态 "),
              vue.createElementVNode("view", { class: "empty-state" }, [
                vue.createElementVNode("view", { class: "empty-icon" }, [
                  vue.createElementVNode("text", { class: "iconfont icon-empty" })
                ]),
                vue.createElementVNode("view", { class: "empty-text" }, "暂无社区动态"),
                vue.createElementVNode("view", { class: "empty-subtext" }, "快去发布你的第一条动态吧")
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ])
      ], 40, ["refresher-triggered"]),
      vue.createCommentVNode(" 发布按钮 "),
      vue.createElementVNode("view", {
        class: "publish-button",
        onClick: _cache[2] || (_cache[2] = (...args) => $options.goToPublish && $options.goToPublish(...args))
      }, [
        vue.createElementVNode("text", { class: "button-icon iconfont icon-add" }),
        vue.createElementVNode("text", { class: "button-text" }, "发布")
      ])
    ]);
  }
  const PagesMineCommunity = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-d05b716c"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/community.vue"]]);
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
        frameStartY: 0,
        isMovingFrame: false,
        showGuide: true,
        // 显示引导提示
        isProcessing: false
        // 处理状态标记
      };
    },
    onLoad(options) {
      this.initScreenSize();
      this.canvasContext = uni.createCanvasContext("mainCanvas", this);
      this.tempCanvasContext = uni.createCanvasContext("tempCanvas", this);
      if (options.imgPath) {
        uni.showLoading({
          title: "加载图片..."
        });
        this.initCanvas(decodeURIComponent(options.imgPath)).then(() => {
          uni.hideLoading();
          setTimeout(() => {
            this.showGuide = false;
          }, 3e3);
        }).catch((error) => {
          uni.hideLoading();
          uni.showToast({
            title: "图片加载失败",
            icon: "none"
          });
          formatAppLog("error", "at pages/mine/avatar.vue:88", "图片加载失败:", error);
        });
      }
    },
    methods: {
      initScreenSize() {
        const systemInfo = uni.getSystemInfoSync();
        this.canvasWidth = systemInfo.windowWidth;
        this.canvasHeight = systemInfo.windowHeight - 100;
        this.maxFrameSize = Math.min(this.canvasWidth, this.canvasHeight * 0.7);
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
        const scaledImgWidth = width * this.scale;
        const scaledImgHeight = height * this.scale;
        this.frameSize = Math.min(
          this.maxFrameSize,
          scaledImgWidth * 0.8,
          scaledImgHeight * 0.8
        );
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
      handleTouchEnd() {
        this.isMovingFrame = false;
      },
      async handleConfirm() {
        if (this.isProcessing)
          return;
        this.isProcessing = true;
        uni.showLoading({
          title: "处理中..."
        });
        try {
          const imgLeft = this.offsetX;
          const imgTop = this.offsetY;
          const imgWidth = this.imageWidth * this.scale;
          const imgHeight = this.imageHeight * this.scale;
          const frameRelativeX = (this.frameX - imgLeft) / imgWidth;
          const frameRelativeY = (this.frameY - imgTop) / imgHeight;
          const frameRelativeWidth = this.frameSize / imgWidth;
          const frameRelativeHeight = this.frameSize / imgHeight;
          const srcX = Math.max(0, Math.floor(frameRelativeX * this.imageWidth));
          const srcY = Math.max(0, Math.floor(frameRelativeY * this.imageHeight));
          const srcWidth = Math.min(
            Math.floor(frameRelativeWidth * this.imageWidth),
            this.imageWidth - srcX
          );
          const srcHeight = Math.min(
            Math.floor(frameRelativeHeight * this.imageHeight),
            this.imageHeight - srcY
          );
          formatAppLog("log", "at pages/mine/avatar.vue:253", "裁剪参数:", {
            图像位置: { x: imgLeft, y: imgTop, w: imgWidth, h: imgHeight },
            框位置: { x: this.frameX, y: this.frameY, size: this.frameSize },
            原图裁剪: { x: srcX, y: srcY, w: srcWidth, h: srcHeight }
          });
          this.tempCanvasContext.clearRect(0, 0, this.frameSize, this.frameSize);
          this.tempCanvasContext.drawImage(
            this.sourcePath,
            srcX,
            srcY,
            srcWidth,
            srcHeight,
            0,
            0,
            this.frameSize,
            this.frameSize
          );
          await new Promise((resolve) => {
            this.tempCanvasContext.draw(false, resolve);
          });
          await new Promise((resolve) => setTimeout(resolve, 100));
          const res = await new Promise((resolve, reject) => {
            uni.canvasToTempFilePath({
              canvasId: "tempCanvas",
              destWidth: 300,
              destHeight: 300,
              fileType: "png",
              quality: 1,
              success: resolve,
              fail: reject
            }, this);
          });
          uni.hideLoading();
          if (res.tempFilePath) {
            uni.$emit("avatarCropped", res.tempFilePath);
            const timestamp = Date.now();
            uni.setStorageSync("avatar_crop_timestamp", timestamp);
            setTimeout(() => {
              uni.navigateBack();
            }, 100);
          } else {
            throw new Error("生成图片失败");
          }
        } catch (error) {
          uni.hideLoading();
          formatAppLog("error", "at pages/mine/avatar.vue:307", "裁剪失败:", error);
          uni.showToast({
            title: "裁剪失败，请重试",
            icon: "none"
          });
          this.isProcessing = false;
        }
      },
      getImageInfo(path) {
        return new Promise((resolve, reject) => {
          uni.getImageInfo({
            src: path,
            success: resolve,
            fail: reject
          });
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
            onTouchend: _cache[2] || (_cache[2] = (...args) => $options.handleTouchEnd && $options.handleTouchEnd(...args))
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
        ),
        vue.createCommentVNode(" 添加临时Canvas用于裁剪，设置为不可见 "),
        vue.createElementVNode(
          "canvas",
          {
            "canvas-id": "tempCanvas",
            style: vue.normalizeStyle({ width: $data.frameSize + "px", height: $data.frameSize + "px", position: "absolute", opacity: 0 })
          },
          null,
          4
          /* STYLE */
        ),
        vue.createCommentVNode(" 添加引导提示 "),
        $data.showGuide ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "guide-tip"
        }, [
          vue.createElementVNode("text", null, "拖动图片调整位置，拖动框调整区域")
        ])) : vue.createCommentVNode("v-if", true)
      ]),
      vue.createElementVNode("view", { class: "controls" }, [
        vue.createElementVNode("view", { class: "slider-container" }, [
          vue.createElementVNode("text", { class: "slider-label" }, "调整大小"),
          vue.createElementVNode("slider", {
            value: $data.frameSize,
            min: $data.minFrameSize,
            max: $data.maxFrameSize,
            onChanging: _cache[5] || (_cache[5] = (...args) => $options.handleSizeChange && $options.handleSizeChange(...args)),
            activeColor: "#4CD964",
            class: "size-slider"
          }, null, 40, ["value", "min", "max"])
        ]),
        vue.createElementVNode("button", {
          class: "confirm-btn",
          onClick: _cache[6] || (_cache[6] = (...args) => $options.handleConfirm && $options.handleConfirm(...args)),
          disabled: $data.isProcessing
        }, vue.toDisplayString($data.isProcessing ? "处理中..." : "完成裁剪"), 9, ["disabled"])
      ])
    ]);
  }
  const PagesMineAvatar = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-6f5de06a"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/avatar.vue"]]);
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
  __definePage("pages/center/forecast", PagesCenterForecast);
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
  __definePage("pages/community/articleUpdata", PagesCommunityArticleUpdata);
  __definePage("pages/mine/mine", PagesMineMine);
  __definePage("pages/mine/person", PagesMinePerson);
  __definePage("pages/mine/setting", PagesMineSetting);
  __definePage("pages/mine/favourite", PagesMineFavourite);
  __definePage("pages/mine/community", PagesMineCommunity);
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
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "G:/桌面/farmland/农田害虫/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    const pinia = createPinia();
    app.use(pinia);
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
