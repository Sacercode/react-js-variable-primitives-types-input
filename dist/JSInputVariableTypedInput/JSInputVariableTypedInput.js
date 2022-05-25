"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

require("core-js/modules/web.dom-collections.iterator.js");

var _react = _interopRequireWildcard(require("react"));

require("./JSInputVariableTypedInput.scss");

function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }

function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || typeof obj !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }

function JSInputVariableTypedInput() {
  const jsTypes = ["string", "number", "boolean"];
  const [variable, setVariable] = (0, _react.useState)();
  const [type, setType] = (0, _react.useState)();
  const isBoolean = typeof variable === "boolean";
  const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
  const typeofVar = isNumber ? "number" : isBoolean ? "boolean" : "string";

  function changeVariableFromInput(e) {
    console.log(isBoolean);
    setVariable(isBoolean ? e.target.checked : e.target.value);
  }

  function setNextType() {
    const newType = jsTypes[(jsTypes.findIndex(type => type === typeofVar) + 1) % jsTypes.length];

    if (newType === "boolean") {
      setVariable(!!variable);
    }

    if (newType === "string") {
      setVariable("");
    }

    if (newType === "number") {
      setVariable(0);
    }

    setType(newType);
  }

  return /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("input", {
    value: variable,
    checked: isBoolean && variable,
    type: type === "boolean" ? "checkbox" : type === "string" ? "text" : "number",
    onChange: changeVariableFromInput
  }), /*#__PURE__*/_react.default.createElement("button", {
    onClick: setNextType
  }, type));
}

var _default = JSInputVariableTypedInput;
exports.default = _default;