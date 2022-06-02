"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

require("core-js/modules/web.dom-collections.iterator.js");

var _react = _interopRequireWildcard(require("react"));

var _JSVariablePrimitivesTypedInput = _interopRequireDefault(require("../JSVariablePrimitivesTypedInput/JSVariablePrimitivesTypedInput"));

require("./Configurator.scss");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }

function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || typeof obj !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }

function Configurator() {
  const [variable, setVariable] = (0, _react.useState)("test");
  const [inputType, setInputType] = (0, _react.useState)("select");
  const [stateName, setStateName] = (0, _react.useState)("state");
  const [keepType, setKeepType] = (0, _react.useState)(false);
  const [externalVariable, setExternalVariable] = (0, _react.useState)(false);
  const [bidirectionnalBind, setBidirectionnalBind] = (0, _react.useState)(false);
  const setterName = "set" + (stateName[0] && stateName[0].toUpperCase()) + stateName.slice(1);
  const [, forceUpdate] = (0, _react.useReducer)(x => x + 1, 0);
  const componentRef = (0, _react.useRef)(null);
  const code = "<JSVariablePrimitivesTypedInput\n" + (externalVariable ? "\tinitialVariable={" + stateName + "}\n" : "") + (bidirectionnalBind ? "\tbind={" + setterName + "}\n" : "") + (keepType ? "\tkeepType={true}\n" : "") + (!keepType ? "\ttypeInput=" + inputType + "\n" : "") + "/>";

  function switchInputType() {
    setInputType(inputType === "button" ? "select" : "button");
  }

  return /*#__PURE__*/_react.default.createElement("main", null, /*#__PURE__*/_react.default.createElement("h1", null, "JS Variable Primitives Typed Input"), /*#__PURE__*/_react.default.createElement("p", null, "Get user input depending on wanted variable primitive type"), /*#__PURE__*/_react.default.createElement("p", null, "Note that objects can't be defined using this input, so it is always null, which represent a missing expected object"), /*#__PURE__*/_react.default.createElement("p", null, "If you want to build an object, you may be interested into the object manager"), /*#__PURE__*/_react.default.createElement("h2", null, "Configuration"), !keepType && /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "Input type"), /*#__PURE__*/_react.default.createElement("button", {
    onClick: switchInputType
  }, inputType)), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "Using an external state"), /*#__PURE__*/_react.default.createElement("input", {
    type: "checkbox",
    checked: externalVariable,
    onChange: e => setExternalVariable(e.target.checked)
  })), externalVariable && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "Keep variable type"), /*#__PURE__*/_react.default.createElement("input", {
    type: "checkbox",
    onChange: e => setKeepType(e.target.checked)
  })), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "Bidirectionnal bind"), /*#__PURE__*/_react.default.createElement("input", {
    type: "checkbox",
    checked: bidirectionnalBind,
    onChange: e => setBidirectionnalBind(e.target.checked)
  }))), /*#__PURE__*/_react.default.createElement("h2", null, "Code"), externalVariable && /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("h3", null, "External state"), /*#__PURE__*/_react.default.createElement("p", null, "Dotted fields are editable :)"), /*#__PURE__*/_react.default.createElement("code", null, "const [", /*#__PURE__*/_react.default.createElement("code", {
    contentEditable: true,
    onBlur: e => {
      setStateName(e.target.innerText);
    }
  }, stateName), ", ", setterName, "] = useState(", componentRef.current && /*#__PURE__*/_react.default.createElement("code", {
    contentEditable: true,
    onBlur: e => {
      const newValue = e.target.innerText; // eslint-disable-next-line no-eval

      console.log("newValue : %o", eval(newValue)); // eslint-disable-next-line no-eval

      setVariable(eval(newValue));
    }
  }, typeof variable === "string" ? "\"".concat(variable, "\"") : "" + variable), ");")), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("h3", null, "Component"), /*#__PURE__*/_react.default.createElement("textarea", {
    value: code,
    readOnly: true
  })), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("h2", null, "The component"), /*#__PURE__*/_react.default.createElement(_JSVariablePrimitivesTypedInput.default, {
    initialVariable: externalVariable && variable,
    bind: bidirectionnalBind && setVariable,
    typeInput: inputType,
    keepType: keepType,
    ref: componentRef
  })), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("h2", null, "API"), /*#__PURE__*/_react.default.createElement("p", null, "You can read the component value, type, and the value code using ref on the component"), /*#__PURE__*/_react.default.createElement("p", null, "If you didn't check bidirectionnal bind, info may be outdaded, if so click the Refresh button."), /*#__PURE__*/_react.default.createElement("button", {
    onClick: forceUpdate
  }, "Refresh")), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "componentRef.current.value() : "), componentRef.current && componentRef.current.value() + ""), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "componentRef.current.type() : "), componentRef.current && componentRef.current.type() + ""), /*#__PURE__*/_react.default.createElement("section", null, /*#__PURE__*/_react.default.createElement("label", null, "componentRef.current.valueCode() : "), componentRef.current && componentRef.current.valueCode() + ""));
}

var _default = Configurator;
exports.default = _default;