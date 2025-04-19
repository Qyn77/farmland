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
                formatAppLog("log", "at pages/login/login.vue:78", "Token 存储成功");
              },
              fail: function(err) {
                formatAppLog("error", "at pages/login/login.vue:81", "Token 存储失败:", err);
              }
            });
            const accountStore = useAccountStore();
            accountStore.setAccount(this.username);
            formatAppLog("log", "at pages/login/login.vue:88", "用户信息已存储到 Pinia");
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
          formatAppLog("error", "at pages/login/login.vue:108", "登录失败:", error);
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
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$p], ["__scopeId", "data-v-07e72d3c"], ["__file", "G:/桌面/farmland/农田害虫/pages/home/home.vue"]]);
  const _sfc_main$p = {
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
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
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
        // 天气数据
        weather: {
          temperature: 25,
          humidity: 65,
          weatherDesc: "晴",
          precipitation: 0
        },
        weatherIconUrl: "/static/images/weather/sunny.png",
        // 害虫预警列表
        pestWarningList: [],
        // 弹窗数据
        selectedPest: null,
        // 预设害虫数据库
        pestDatabase: [
          {
            id: 1,
            name: "蚜虫",
            iconUrl: "/static/images/pests/aphid.png",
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
        uni.getLocation({
          type: "gcj02",
          success: (res) => {
            this.latitude = res.latitude;
            this.longitude = res.longitude;
            this.getLocationName(res.latitude, res.longitude);
          },
          fail: (err) => {
            formatAppLog("error", "at pages/center/forecast.vue:268", "获取位置失败", err);
            uni.hideLoading();
            uni.showToast({
              title: "获取位置失败，使用默认数据",
              icon: "none"
            });
            this.location = "北京市";
            this.getWeatherData();
          }
        });
      },
      // 根据经纬度获取位置名称
      getLocationName(latitude, longitude) {
        const cities = ["北京市", "上海市", "广州市", "深圳市", "成都市", "杭州市", "南京市", "武汉市", "西安市", "重庆市"];
        this.location = cities[Math.floor(Math.random() * cities.length)];
        uni.hideLoading();
        this.getWeatherData();
      },
      // 刷新位置
      refreshLocation() {
        this.getLocation();
      },
      // 获取天气数据
      getWeatherData() {
        const weatherTypes = [
          { desc: "晴", icon: "/static/images/weather/sunny.png", temp: [20, 30], humidity: [40, 60] },
          { desc: "多云", icon: "/static/images/weather/cloudy.png", temp: [18, 28], humidity: [50, 70] },
          { desc: "阴", icon: "/static/images/weather/overcast.png", temp: [15, 25], humidity: [60, 80] },
          { desc: "小雨", icon: "/static/images/weather/light_rain.png", temp: [13, 22], humidity: [70, 90] }
        ];
        const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        this.weather = {
          temperature: this.getRandomNumber(randomWeather.temp[0], randomWeather.temp[1]),
          humidity: this.getRandomNumber(randomWeather.humidity[0], randomWeather.humidity[1]),
          weatherDesc: randomWeather.desc,
          precipitation: randomWeather.desc.includes("雨") ? this.getRandomNumber(1, 30) : 0
        };
        this.weatherIconUrl = randomWeather.icon;
        this.generatePestWarning();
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
            title: "常见农田害虫及防治方法",
            summary: "本文介绍了几种常见的农田害虫及其有效的防治措施，帮助农民朋友有效防控病虫害。",
            time: "2024-10-01",
            views: 328,
            categoryId: "pest",
            imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            featured: true
          },
          {
            id: 2,
            title: "如何预防农田害虫滋生",
            summary: "分享了一些预防农田害虫滋生的实用技巧，从源头减少害虫危害。",
            time: "2024-10-02",
            views: 256,
            categoryId: "pest",
            imageUrl: "https://images.unsplash.com/photo-1626186740396-ee7e351af02a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          },
          {
            id: 3,
            title: "水稻高产栽培技术详解",
            summary: "介绍水稻高产栽培的关键技术，包括品种选择、育苗管理、肥水管理等方面。",
            time: "2024-10-03",
            views: 412,
            categoryId: "planting",
            imageUrl: "https://images.unsplash.com/photo-1536632420553-45694bd4e139?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            featured: true
          },
          {
            id: 4,
            title: "农田生态系统中的天敌利用",
            summary: "介绍如何利用农田生态系统中的天敌来控制害虫数量，减少化学农药使用。",
            time: "2024-10-05",
            views: 198,
            categoryId: "eco",
            imageUrl: "https://images.unsplash.com/photo-1526559341915-0fc7ce6c7764?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          },
          {
            id: 5,
            title: "测土配方施肥技术指南",
            summary: "详细解析测土配方施肥的原理与操作方法，帮助农民实现精准施肥。",
            time: "2024-10-06",
            views: 235,
            categoryId: "planting",
            imageUrl: "https://images.unsplash.com/photo-1535913989690-80fda53a1382?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          },
          {
            id: 6,
            title: "2024年农业补贴政策解读",
            summary: "解读最新的农业补贴政策，帮助农民了解自己可以享受的补贴项目。",
            time: "2024-10-08",
            views: 520,
            categoryId: "policy",
            imageUrl: "https://images.unsplash.com/photo-1507608158173-1dcec673a2e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            featured: true
          },
          {
            id: 7,
            title: "智能农业设备应用指南",
            summary: "介绍当前智能农业设备的种类、功能及其在农业生产中的应用场景。",
            time: "2024-10-10",
            views: 312,
            categoryId: "tech",
            imageUrl: "https://images.unsplash.com/photo-1586528116493-a029325540fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          },
          {
            id: 8,
            title: "有机农业与生态循环系统",
            summary: "探讨有机农业的基本原则和实践方法，以及如何构建农业生态循环系统。",
            time: "2024-10-12",
            views: 186,
            categoryId: "eco",
            imageUrl: "https://images.unsplash.com/photo-1589651420693-631e18939d53?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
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
            imgUrl: "/static/1.png",
            title: "农田害虫防治视频教程",
            description: "本视频详细讲解了如何识别常见农田害虫，以及使用生物防治和化学防治的方法。",
            duration: "10:25",
            viewCount: "1.2万",
            showImg: true,
            videoContext: null
          },
          {
            id: 2,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "水稻种植技术详解",
            description: "本视频介绍了水稻种植的全过程，包括选种、育苗、插秧、田间管理和收获等环节。",
            duration: "15:40",
            viewCount: "8743",
            showImg: true,
            videoContext: null
          },
          {
            id: 3,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "有机农业实践指南",
            description: "通过实地案例，展示有机农业的操作方法和核心理念，助力绿色农业发展。",
            duration: "12:18",
            viewCount: "5621",
            showImg: true,
            videoContext: null
          },
          {
            id: 4,
            url: "@/static/farm.mp4",
            imgUrl: "/static/1.png",
            title: "智能农业设备使用教程",
            description: "展示当前流行的智能农业设备的使用方法和维护技巧，提高农业生产效率。",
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
        newMessageAdded: false
        // 新增消息添加标志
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
          this.forceScroll = true;
          this.scrollToBottom();
        }, 500);
      });
      this.debouncedAdjustHeight = debounce$1(this.adjustTextareaHeight, 100);
    },
    onResize() {
      this.setChatHistoryHeight();
    },
    // 页面显示时重新计算高度
    onShow() {
      this.setChatHistoryHeight();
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
            formatAppLog("log", "at pages/instruction/ai-qa.vue:147", "聊天历史变化，消息数量:", newVal.length);
            if (!this.debouncedScroll) {
              this.debouncedScroll = debounce$1(() => {
                if (!this.isUserScrolling) {
                  this.forceScroll = true;
                  this.scrollToBottom();
                }
              }, 200);
            }
            this.debouncedScroll();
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
      setChatHistoryHeight() {
        try {
          const systemInfo = uni.getSystemInfoSync();
          formatAppLog("log", "at pages/instruction/ai-qa.vue:180", "系统信息:", systemInfo);
          const query = uni.createSelectorQuery().in(this);
          query.select(".input-container").boundingClientRect((inputRect) => {
            if (inputRect) {
              formatAppLog("log", "at pages/instruction/ai-qa.vue:186", "输入容器高度:", inputRect.height);
              const inputContainerHeight = inputRect.height || 70;
              const padding = 40;
              const safetyMargin = 20;
              this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding - safetyMargin;
              formatAppLog("log", "at pages/instruction/ai-qa.vue:195", "计算的聊天区域高度:", this.chatHistoryHeight);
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
              formatAppLog("log", "at pages/instruction/ai-qa.vue:211", "使用默认计算的聊天区域高度:", this.chatHistoryHeight);
            }
          }).exec();
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:215", "计算聊天区域高度出错:", e);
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
          } else {
            throw new Error(res.msg || "服务器响应异常");
          }
        } catch (error) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:281", "AI回答出错:", error);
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
        } finally {
          this.isLoading = false;
          this.lastQuestionTime = Date.now();
          this.saveLocalHistory();
        }
      },
      scrollToBottom() {
        formatAppLog("log", "at pages/instruction/ai-qa.vue:306", "执行scrollToBottom");
        if (this.isScrolling) {
          formatAppLog("log", "at pages/instruction/ai-qa.vue:310", "滚动操作正在进行中，忽略重复调用");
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
                  formatAppLog("log", "at pages/instruction/ai-qa.vue:338", "设置scrollTop为最大值:", this.scrollTop);
                  setTimeout(() => {
                    this.isScrolling = false;
                  }, 300);
                }, 300);
              }, 100);
            });
          }, 200);
        } else {
          this.isScrolling = false;
          formatAppLog("log", "at pages/instruction/ai-qa.vue:350", "非强制滚动，用户可能正在浏览历史消息");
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
          formatAppLog("error", "at pages/instruction/ai-qa.vue:384", "重新生成回答出错:", error);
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
            formatAppLog("log", "at pages/instruction/ai-qa.vue:452", "内容实际高度:", scrollHeight, "当前高度:", oldHeight);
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
            formatAppLog("error", "at pages/instruction/ai-qa.vue:475", "计算输入框高度出错:", e);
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
          formatAppLog("error", "at pages/instruction/ai-qa.vue:505", "加载历史记录失败:", error);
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
        const now2 = /* @__PURE__ */ new Date();
        if (date.toDateString() === now2.toDateString()) {
          return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          });
        } else {
          return date.toLocaleDateString();
        }
      },
      // 保存聊天历史到本地存储
      saveLocalHistory() {
        try {
          uni.setStorageSync("chatHistory", JSON.stringify(this.chatHistory));
        } catch (e) {
          formatAppLog("error", "at pages/instruction/ai-qa.vue:544", "保存历史记录失败:", e);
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
          formatAppLog("error", "at pages/instruction/ai-qa.vue:555", "加载历史记录失败:", e);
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
          formatAppLog("error", "at pages/instruction/ai-qa.vue:568", "加载历史记录页失败:", e);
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
          formatAppLog("log", "at pages/instruction/ai-qa.vue:589", "获取滚动区域尺寸失败:", err);
        }
        this.lastScrollTop || 0;
        this.lastScrollTop = scrollTop;
        this.isUserScrolling = true;
        if (this.scrollTimer)
          clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => {
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;
          if (isAtBottom) {
            formatAppLog("log", "at pages/instruction/ai-qa.vue:610", "滚动到底部，允许自动滚动");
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
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "ai-qa-container" }, [
      vue.createCommentVNode(" 聊天历史区域 "),
      vue.createElementVNode("scroll-view", {
        class: "chat-history",
        "scroll-y": "true",
        "scroll-top": $data.scrollTop,
        "scroll-into-view": $data.scrollToView,
        style: vue.normalizeStyle({ height: $data.chatHistoryHeight + "px" }),
        onScroll: _cache[0] || (_cache[0] = (...args) => $options.handleScroll && $options.handleScroll(...args)),
        onScrolltoupper: _cache[1] || (_cache[1] = (...args) => $options.loadMoreHistory && $options.loadMoreHistory(...args))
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
            vue.createElementVNode("view", { class: "message-container" }, [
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
      ], 44, ["scroll-top", "scroll-into-view"]),
      vue.createCommentVNode(" 输入区域 "),
      vue.createElementVNode("view", { class: "input-container" }, [
        vue.withDirectives(vue.createElementVNode("textarea", {
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.question = $event),
          class: "input-textarea",
          placeholder: "请输入你的问题",
          disabled: $data.isLoading,
          onKeypress: _cache[3] || (_cache[3] = vue.withKeys(vue.withModifiers((...args) => $options.handleEnterPress && $options.handleEnterPress(...args), ["prevent"]), ["enter"])),
          style: vue.normalizeStyle({ height: $data.textareaHeight + "px" }),
          onInput: _cache[4] || (_cache[4] = (...args) => $options.adjustTextareaHeight && $options.adjustTextareaHeight(...args))
        }, null, 44, ["disabled"]), [
          [vue.vModelText, $data.question]
        ]),
        vue.createElementVNode("button", {
          onClick: _cache[5] || (_cache[5] = (...args) => $options.askAI && $options.askAI(...args)),
          class: "ask-button",
          disabled: $data.isLoading || !$data.question.trim()
        }, [
          !$data.isLoading ? (vue.openBlock(), vue.createElementBlock("text", { key: 0 }, "提问")) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "loading-spinner"
          }))
        ], 8, ["disabled"])
      ])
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
          title: "常见农田害虫及防治方法",
          summary: "本文介绍了几种常见的农田害虫及其有效的防治措施。",
          time: "2024-10-01",
          content: "在农田中，常见的害虫有蚜虫、蝗虫等。对于蚜虫，可以使用生物防治方法，例如引入蚜虫的天敌瓢虫。而对于蝗虫，可以采用化学防治，使用合适的杀虫剂进行喷洒。同时，保持农田的清洁和合理的种植密度也有助于减少害虫的滋生。\n\n蚜虫是农作物的主要害虫之一，它们通过吸食植物的汁液来获取营养，从而导致叶片卷曲、变黄甚至枯萎。此外，蚜虫还会分泌蜜露，引起煤污病，并且能够传播多种病毒病。\n\n防治蚜虫的方法：\n1. 生物防治：引入天敌如瓢虫、草蛉等捕食蚜虫\n2. 物理防治：使用黄色粘虫板诱捕蚜虫\n3. 化学防治：使用吡虫啉、啶虫脒等杀虫剂进行喷洒\n\n蝗虫是另一种常见的农田害虫，它们主要危害禾本科作物，如水稻、小麦、玉米等。蝗虫的危害主要表现为啃食作物叶片，严重时可导致减产甚至绝收。\n\n防治蝗虫的方法：\n1. 农业防治：及时清除田间杂草，破坏其栖息地\n2. 化学防治：使用氯氰菊酯、高效氯氟氰菊酯等杀虫剂喷洒\n3. 生物防治：利用白僵菌等病原微生物进行防治",
          readCount: 328,
          tags: ["害虫防治", "农田管理", "生态农业"]
        },
        {
          id: 2,
          title: "如何预防农田害虫滋生",
          summary: "分享了一些预防农田害虫滋生的实用技巧。",
          time: "2024-10-02",
          content: "预防农田害虫滋生可以从多个方面入手。首先，要选择抗虫品种的种子进行种植。其次，定期清理农田中的杂草和残株，减少害虫的栖息地。另外，合理施肥和灌溉，增强农作物的抵抗力也是非常重要的。还可以采用轮作的方式，破坏害虫的生存环境。\n\n选择抗虫品种是预防害虫滋生的第一步。现代育种技术已经培育出许多具有抗虫性的作物品种，这些品种能够自然抵抗某些特定的害虫侵害，从源头上减少害虫的危害。\n\n合理的农田管理也是预防害虫滋生的关键。定期清除杂草不仅可以减少害虫的栖息地，还能减少与作物争夺养分的杂草。此外，及时清理残株也能减少越冬害虫的数量。\n\n科学施肥是增强作物抵抗力的重要手段。均衡的施肥能够提高作物的抗性，特别是适量的钾肥和微量元素的施用，对提高作物抗逆性有明显效果。\n\n轮作是一种有效的耕作制度，通过改变田间的作物种类，可以打破害虫的生活周期，减少害虫的累积效应。例如，禾本科作物与豆科作物的轮作，能有效减少某些专性害虫的危害。",
          readCount: 256,
          tags: ["预防措施", "种植技术", "害虫管理"]
        },
        {
          id: 3,
          title: "农田生态系统中的天敌利用",
          summary: "介绍如何利用农田生态系统中的天敌来控制害虫数量。",
          time: "2024-10-05",
          content: "利用天敌控制害虫是一种绿色环保的防治方法...",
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
              ]),
              vue.createCommentVNode(" 作者信息 "),
              vue.createElementVNode("view", { class: "author-info" }, [
                vue.createElementVNode("view", { class: "author-avatar" }),
                vue.createElementVNode("view", { class: "author-name" }, "农业专家")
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
        refreshLock: false
        // 添加刷新锁，防止频繁触发
      };
    },
    async onLoad() {
      await this.fetchArticleList();
    },
    methods: {
      async onRefresh() {
        if (this.isRefreshing || this.refreshLock)
          return;
        this.refreshLock = true;
        this.isRefreshing = true;
        setTimeout(async () => {
          try {
            await this.fetchArticleList();
          } catch (error) {
            formatAppLog("error", "at pages/community/community.vue:68", "刷新数据失败:", error);
          } finally {
            this.isRefreshing = false;
            setTimeout(() => {
              this.refreshLock = false;
            }, 500);
          }
        }, 300);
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
          formatAppLog("error", "at pages/community/community.vue:102", "获取文章列表失败:", error);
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
        "refresher-threshold": "80"
      }, [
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
                    vue.createElementVNode("i", { class: "iconfont icon-pinglun" }),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(article.comments || 0) + " ",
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
        editorCtx: null
      };
    },
    async onLoad(options) {
      formatAppLog("log", "at pages/community/articleDetail.vue:91", options);
      const userIdStore = useUserIdStore();
      this.userId = userIdStore.getUserId();
      formatAppLog("log", "at pages/community/articleDetail.vue:95", "我要获取用户ID了");
      formatAppLog("log", "at pages/community/articleDetail.vue:96", this.userId);
      if (options.id) {
        this.postId = options.id;
        const res = await getArticleDetail(this.postId);
        formatAppLog("log", "at pages/community/articleDetail.vue:102", "我要获取信息了");
        formatAppLog("log", "at pages/community/articleDetail.vue:103", res);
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
          formatAppLog("log", "at pages/community/articleDetail.vue:119", error);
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
       * 获取文章评论列表
       */
      async fetchComments() {
        try {
          const res = await getCommentList(this.postId);
          formatAppLog("log", "at pages/community/articleDetail.vue:136", "获取评论结果：", res);
          if (res.code === 200) {
            this.article.comments = res.data || [];
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:141", "获取评论失败：", error);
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
          formatAppLog("log", "at pages/community/articleDetail.vue:164", "发送点赞请求，参数：", data);
          formatAppLog("log", "at pages/community/articleDetail.vue:165", "当前postId类型:", typeof this.postId);
          const res = await collectArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:169", "点赞结果:", res);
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
          formatAppLog("error", "at pages/community/articleDetail.vue:191", "点赞操作失败:", error);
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
            userId: this.userId,
            nums: 0
          };
          formatAppLog("log", "at pages/community/articleDetail.vue:227", "我要提交评论了");
          formatAppLog("log", "at pages/community/articleDetail.vue:228", data);
          const res = await commentArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:231", "评论提交结果：", res);
          if (res.code === 200) {
            uni.showToast({
              title: "评论成功",
              icon: "success"
            });
            await this.fetchComments();
            this.newComment = "";
            this.showCommentBox = false;
          } else {
            uni.showToast({
              title: res.msg || "评论失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/community/articleDetail.vue:252", "评论提交失败：", error);
          uni.showToast({
            title: "评论提交失败",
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
          formatAppLog("log", "at pages/community/articleDetail.vue:281", "发送收藏请求，参数：", data);
          const res = await collectArticle(data);
          formatAppLog("log", "at pages/community/articleDetail.vue:285", "收藏结果:", res);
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
          formatAppLog("error", "at pages/community/articleDetail.vue:307", "收藏操作失败:", error);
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
                  vue.createElementVNode("view", { class: "comment-user" }, [
                    vue.createVNode(_component_uni_icons, {
                      type: "person",
                      size: "16",
                      color: "#4CAF50"
                    }),
                    vue.createElementVNode(
                      "text",
                      { class: "username" },
                      "用户" + vue.toDisplayString(comment.userId),
                      1
                      /* TEXT */
                    )
                  ]),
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
                  // 注意这里使用 uploadRes.data 而不是 uploadRes.url
                  alt: "图像",
                  success: () => {
                    formatAppLog("log", "at pages/community/articlePublish.vue:273", "图片插入成功");
                    uni.hideLoading();
                    uni.showToast({
                      title: "图片上传成功",
                      icon: "success"
                    });
                  },
                  fail: (err) => {
                    formatAppLog("error", "at pages/community/articlePublish.vue:281", "图片插入失败:", err);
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
              formatAppLog("error", "at pages/community/articlePublish.vue:293", "上传图片失败:", error);
              uni.hideLoading();
              uni.showToast({
                title: error.message || "图片上传失败",
                icon: "none"
              });
            }
          },
          fail: (err) => {
            formatAppLog("error", "at pages/community/articlePublish.vue:302", "选择图片失败:", err);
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
            formatAppLog("log", "at pages/community/articlePublish.vue:315", "提交内容:", res.html);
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
            formatAppLog("log", "at pages/community/articlePublish.vue:327", data);
            formatAppLog("log", "at pages/community/articlePublish.vue:328", typeof data.content);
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
            "at pages/mine/mine.vue:60",
            "事件太频繁，忽略此次调用",
            currentTimestamp - this.lastAvatarTimestamp,
            currentTimestamp - lastStoredTimestamp
          );
          return;
        }
        this.lastAvatarTimestamp = currentTimestamp;
        if (this.isUploading) {
          formatAppLog("log", "at pages/mine/mine.vue:70", "上传已在进行中，忽略重复请求");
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
      formatAppLog("log", "at pages/mine/mine.vue:86", res);
      this.username = res.data.nickName;
      this.email = res.data.email;
      formatAppLog("log", "at pages/mine/mine.vue:89", this.email);
      if (res.data.avatar) {
        this.avatarUrl = "http://123.249.36.252:8082" + res.data.avatar;
      }
      const userIdStore = useUserIdStore();
      userIdStore.setUserId(res.data.userId);
      formatAppLog("log", "at pages/mine/mine.vue:95", userIdStore.getUserId());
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
            formatAppLog("log", "at pages/mine/mine.vue:123", res.errMsg);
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
          formatAppLog("error", "at pages/mine/mine.vue:227", "base64转换失败:", error);
          throw error;
        }
      },
      // 上传头像到服务器
      async uploadAvatarToServer(avatarUrl) {
        if (this.isUploading) {
          formatAppLog("log", "at pages/mine/mine.vue:236", "上传已在进行中，忽略重复请求");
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
          formatAppLog("log", "at pages/mine/mine.vue:265", "处理后的tempFile:", tempFile);
          const result = await uploadAvatar(tempFile);
          if (loadingShown) {
            uni.hideLoading();
            loadingShown = false;
          }
          if (result.code === 200) {
            let newAvatarUrl = "";
            formatAppLog("log", "at pages/mine/mine.vue:278", "上传结果:", result);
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
          formatAppLog("error", "at pages/mine/mine.vue:323", "上传错误:", error);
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
            formatAppLog("log", "at pages/mine/mine.vue:355", res.errMsg);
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
        formatAppLog("log", "at pages/mine/mine.vue:366", `点击了 ${functionName}`);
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
              formatAppLog("log", "at pages/mine/mine.vue:392", "用户点击确定");
              uni.clearStorageSync();
              uni.reLaunch({
                url: "/pages/login/index"
              });
            } else if (res.cancel) {
              formatAppLog("log", "at pages/mine/mine.vue:399", "用户点击取消");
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
      vue.createElementVNode("view", { class: "user-info" }, [
        vue.createElementVNode("image", {
          class: "avatar",
          src: $data.avatarUrl,
          onClick: _cache[0] || (_cache[0] = (...args) => $options.handleAvatarClick && $options.handleAvatarClick(...args))
        }, null, 8, ["src"]),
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
          birthdate: ""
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
        formatAppLog("log", "at pages/mine/person.vue:123", res);
        this.userInfo = res.data;
        if (res.data.sex === "1" || res.data.sex === "男") {
          this.gender = "男";
        } else if (res.data.sex === "0" || res.data.sex === "女") {
          this.gender = "女";
        } else {
          this.gender = "其他";
        }
      } catch (error) {
        formatAppLog("error", "at pages/mine/person.vue:134", "获取用户信息失败:", error);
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
                success: () => formatAppLog("log", "at pages/mine/person.vue:191", "键盘已显示")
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
        formatAppLog("log", "at pages/mine/person.vue:209", `保存 ${field}:`, this.userInfo[field]);
      },
      handleGenderChange(event) {
        this.userInfo.gender = this.genderOptions[event.detail.value];
        formatAppLog("log", "at pages/mine/person.vue:214", "选择的性别:", this.userInfo.gender);
        this.isEditingGender = false;
      },
      handleBirthdateChange(event) {
        this.userInfo.birthdate = event.detail.value;
        formatAppLog("log", "at pages/mine/person.vue:220", "选择的出生日期:", this.userInfo.birthdate);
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
          formatAppLog("log", "at pages/mine/person.vue:245", res);
        } catch (error) {
          formatAppLog("error", "at pages/mine/person.vue:247", "保存失败:", error);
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
      vue.createElementVNode("view", { class: "personal-info-container" }, [
        vue.createElementVNode("view", { class: "info-section" }, [
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "账      号"),
            vue.createElementVNode("view", { class: "value non-editable" }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.account || "未填写"),
                1
                /* TEXT */
              )
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "邮      箱"),
            vue.createElementVNode("view", { class: "value non-editable" }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.email || "未填写"),
                1
                /* TEXT */
              )
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "用 户 名"),
            !$data.isEditingUsername ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value",
              onClick: _cache[0] || (_cache[0] = vue.withModifiers(($event) => $options.startEditing("username"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.nickName || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : vue.withDirectives((vue.openBlock(), vue.createElementBlock(
              "input",
              {
                key: 1,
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
            )), [
              [vue.vModelText, $data.userInfo.nickName]
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "性      别"),
            !$data.isEditingGender ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value",
              onClick: _cache[3] || (_cache[3] = vue.withModifiers(($event) => $options.startEditing("gender"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.gender || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : (vue.openBlock(), vue.createElementBlock("picker", {
              key: 1,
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
            ], 40, ["value", "range"]))
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "电      话"),
            !$data.isEditingPhone ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value",
              onClick: _cache[6] || (_cache[6] = vue.withModifiers(($event) => $options.startEditing("phone"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.phonenumber || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : vue.withDirectives((vue.openBlock(), vue.createElementBlock(
              "input",
              {
                key: 1,
                ref: "phoneInput",
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $data.userInfo.phonenumber = $event),
                class: "input",
                placeholder: "请输入电话",
                onBlur: _cache[8] || (_cache[8] = ($event) => $options.saveEditing("phone")),
                "auto-focus": ""
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            )), [
              [vue.vModelText, $data.userInfo.phonenumber]
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "个人简介"),
            !$data.isEditingIntroduction ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value break-word",
              onClick: _cache[9] || (_cache[9] = vue.withModifiers(($event) => $options.startEditing("introduction"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.introduction || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : vue.withDirectives((vue.openBlock(), vue.createElementBlock(
              "textarea",
              {
                key: 1,
                ref: "introductionTextarea",
                "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $data.userInfo.introduction = $event),
                class: "textarea break-word",
                placeholder: "请输入个人简介",
                onBlur: _cache[11] || (_cache[11] = ($event) => $options.saveEditing("introduction")),
                "auto-focus": ""
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            )), [
              [vue.vModelText, $data.userInfo.introduction]
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "个性签名"),
            !$data.isEditingSignature ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value break-word",
              onClick: _cache[12] || (_cache[12] = vue.withModifiers(($event) => $options.startEditing("signature"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.signature || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : vue.withDirectives((vue.openBlock(), vue.createElementBlock(
              "textarea",
              {
                key: 1,
                ref: "signatureTextarea",
                "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $data.userInfo.signature = $event),
                class: "textarea break-word",
                placeholder: "请输入个性签名",
                onBlur: _cache[14] || (_cache[14] = ($event) => $options.saveEditing("signature")),
                "auto-focus": ""
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            )), [
              [vue.vModelText, $data.userInfo.signature]
            ])
          ]),
          vue.createElementVNode("view", { class: "info-item" }, [
            vue.createElementVNode("text", { class: "label" }, "出生日期"),
            !$data.isEditingBirthdate ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "value",
              onClick: _cache[15] || (_cache[15] = vue.withModifiers(($event) => $options.startEditing("birthdate"), ["stop"]))
            }, [
              vue.createElementVNode(
                "text",
                { class: "value-text" },
                vue.toDisplayString($data.userInfo.birthdate || "未填写"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "edit-icon" }, ">")
            ])) : (vue.openBlock(), vue.createElementBlock("picker", {
              key: 1,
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
            ], 40, ["value"]))
          ])
        ]),
        vue.createElementVNode("view", { class: "action-buttons" }, [
          vue.createElementVNode("button", {
            class: "save-btn",
            onClick: _cache[18] || (_cache[18] = (...args) => $options.saveAllChanges && $options.saveAllChanges(...args))
          }, "保存个人信息")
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
        formatAppLog("log", "at pages/mine/setting.vue:54", "邮箱:", this.email, "旧密码:", this.oldPassword, "新密码:", this.newPassword);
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
              formatAppLog("log", "at pages/mine/setting.vue:135", "用户点击确定，执行账号注销操作");
              uni.showToast({
                title: "账号注销成功",
                icon: "success"
              });
              uni.reLaunch({
                url: "/pages/login/index"
              });
            } else if (res.cancel) {
              formatAppLog("log", "at pages/mine/setting.vue:145", "用户点击取消");
            }
          }
        });
      },
      togglePasswordInput() {
        this.showPasswordInput = !this.showPasswordInput;
        this.email = "";
        this.oldPassword = "";
        this.newPassword = "";
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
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
            ]),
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
            ]),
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
            ]),
            vue.createElementVNode("button", {
              onClick: _cache[4] || (_cache[4] = (...args) => $options.changePassword && $options.changePassword(...args)),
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
          onClick: _cache[5] || (_cache[5] = (...args) => $options.clearCache && $options.clearCache(...args)),
          class: "action-button"
        }, "清 除")
      ]),
      vue.createCommentVNode(" 账号注销 "),
      vue.createElementVNode("view", { class: "setting-item" }, [
        vue.createElementVNode("text", { class: "item-label" }, "账号注销"),
        vue.createElementVNode("button", {
          onClick: _cache[6] || (_cache[6] = (...args) => $options.deleteAccount && $options.deleteAccount(...args)),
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
  const PagesMineSetting = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-0bb48146"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/setting.vue"]]);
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
    async onLoad() {
      const userIdStore = useUserIdStore();
      const userId = userIdStore.getUserId();
      formatAppLog("log", "at pages/mine/favourite.vue:45", userId);
      const res = await getMyCollectList(userId);
      uni.showLoading({
        title: "加载中...",
        mask: true
      });
      try {
        if (res.code === 200 && res.rows && res.rows.length > 0) {
          this.articles = res.rows.map((item) => ({
            id: item.id,
            title: item.title,
            summary: removeHtmlTags(item.content, 100),
            publishTime: item.publishTime || "2024-10-01"
          }));
          formatAppLog("log", "at pages/mine/favourite.vue:63", this.articles);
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
      ])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "article-list"
      }, [
        vue.createElementVNode("view", { class: "no-posts" }, "暂无收藏...")
      ]))
    ]);
  }
  const PagesMineFavourite = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-8e4ff433"], ["__file", "G:/桌面/farmland/农田害虫/pages/mine/favourite.vue"]]);
  const _sfc_main$2 = {
    data() {
      return {
        articles: [],
        showMenu: [false, false],
        deleteArticleId: null,
        deleteArticleIndex: null
      };
    },
    created() {
      this.initMenuState();
    },
    async onLoad() {
      const userIdStore = useUserIdStore();
      const userId = userIdStore.getUserId();
      formatAppLog("log", "at pages/mine/community.vue:48", userId);
      uni.showLoading({
        title: "加载中...",
        mask: true
      });
      try {
        const res = await getMyArticleList(userId);
        formatAppLog("log", "at pages/mine/community.vue:58", res);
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
        formatAppLog("error", "at pages/mine/community.vue:74", "获取文章列表失败:", error);
        uni.showToast({
          title: error.msg || "获取文章列表失败",
          icon: "none"
        });
      } finally {
        uni.hideLoading();
      }
    },
    methods: {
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
          formatAppLog("error", "at pages/mine/community.vue:194", "删除失败:", error);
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
    return vue.openBlock(), vue.createElementBlock("view", {
      class: "container",
      onClick: _cache[0] || (_cache[0] = vue.withModifiers((...args) => $options.onContainerClick && $options.onContainerClick(...args), ["stop"]))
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
              ),
              vue.createElementVNode("view", {
                class: "more-btn",
                onClick: vue.withModifiers(($event) => $options.toggleMenu(index), ["stop"])
              }, [
                vue.createElementVNode("text", null, "...")
              ], 8, ["onClick"]),
              $data.showMenu[index] ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "action-menu"
              }, [
                vue.createElementVNode("view", {
                  class: "menu-item",
                  onClick: vue.withModifiers(($event) => $options.showDeleteConfirm(article.id, index), ["stop"])
                }, "删除", 8, ["onClick"]),
                vue.createElementVNode("view", {
                  class: "menu-item",
                  onClick: vue.withModifiers(($event) => $options.editArticle(article.postId), ["stop"])
                }, "编辑", 8, ["onClick"])
              ])) : vue.createCommentVNode("v-if", true)
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "no-posts"
        }, "暂无社区动态..."))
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
