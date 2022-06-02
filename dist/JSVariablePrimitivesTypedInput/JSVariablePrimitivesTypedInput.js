"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

require("core-js/modules/web.dom-collections.iterator.js");

require("core-js/modules/es.regexp.to-string.js");

var _react = _interopRequireWildcard(require("react"));

require("./JSVariablePrimitivesTypedInput.scss");

function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }

function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || typeof obj !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }

function JSVariablePrimitivesTypedInput(_ref, ref) {
  let {
    initialVariable,
    bind,
    typeInput = "select",
    keepType = false
  } = _ref;
  const jsTypes = ["string", "number", "boolean"];
  const jsTypesIncludingEmpty = [...jsTypes, "undefined", "object"];
  const [variable, setVariable] = (0, _react.useState)(initialVariable);
  const [_type, setType] = (0, _react.useState)(typeof initialVariable);
  const isBoolean = typeof variable === "boolean";
  const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
  const typeofVar = isNumber ? "number" : isBoolean ? "boolean" : typeof variable //"string"
  ;
  const isEmptyType = _type === "undefined" || _type === "object";
  (0, _react.useEffect)(() => {
    if (bind) {
      bind(variable);
    }
  }, [variable, bind]);
  (0, _react.useEffect)(() => {
    setVariable(initialVariable);
    setType(typeof initialVariable);
  }, [initialVariable]);
  (0, _react.useImperativeHandle)(ref, () => ({
    value: () => variable,
    type: () => _type,
    valueCode: () => typeofVar === "string" ? "\"".concat(variable, "\"") : !variable ? variable : variable.toString()
  }));

  function changeVariableFromInput(e) {
    setVariable(isBoolean ? e.target.checked : isNumber ? Number(e.target.value) : e.target.value);
  }

  function handleNewType(newType) {
    if (newType === "boolean") {
      setVariable(!!variable);
    }

    if (newType === "string") {
      setVariable("");
    }

    if (newType === "number") {
      setVariable(0);
    }

    if (newType === "undefined") {
      setVariable(undefined);
    }

    if (newType === "object") {
      setVariable(null);
    }

    setType(newType);
  }

  function setNextType() {
    const newType = jsTypes[(jsTypes.findIndex(type => type === typeofVar) + 1) % jsTypes.length];
    handleNewType(newType);
  }

  function onSelectChange(e) {
    const value = e.target.value;
    handleNewType(value);
  }

  return /*#__PURE__*/_react.default.createElement("div", {
    className: "js-input-typed-var"
  }, !isEmptyType && /*#__PURE__*/_react.default.createElement("input", {
    value: variable,
    checked: isBoolean && variable,
    type: _type === "boolean" ? "checkbox" : _type === "string" ? "text" : "number",
    onChange: changeVariableFromInput
  }), !isEmptyType && isBoolean && variable && /*#__PURE__*/_react.default.createElement("label", {
    className: "check-mark"
  }, "\u2713"), !keepType && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, typeInput === "button" && /*#__PURE__*/_react.default.createElement("button", {
    className: "changeType",
    onClick: setNextType
  }, _type), typeInput === "select" && /*#__PURE__*/_react.default.createElement("select", {
    value: _type,
    onChange: onSelectChange
  }, jsTypesIncludingEmpty.map(jsType => /*#__PURE__*/_react.default.createElement("option", {
    value: jsType,
    key: jsType
  }, jsType)))));
}

var _default = /*#__PURE__*/(0, _react.forwardRef)(JSVariablePrimitivesTypedInput);

exports.default = _default;