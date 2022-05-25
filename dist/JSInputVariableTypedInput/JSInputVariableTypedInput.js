"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

require("core-js/modules/web.dom-collections.iterator.js");

var _react = require("react");

require("./JSInputVariableTypedInput.scss");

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

  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("input", {
    value: variable,
    checked: isBoolean && variable,
    type: type === "boolean" ? "checkbox" : type === "string" ? "text" : "number",
    onChange: changeVariableFromInput
  }), /*#__PURE__*/React.createElement("button", {
    onClick: setNextType
  }, type));
}

var _default = JSInputVariableTypedInput;
exports.default = _default;