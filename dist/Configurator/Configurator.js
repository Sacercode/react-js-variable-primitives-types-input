import React, { useState, useRef, useReducer } from 'react';
import JSVariablePrimitivesTypedInput from '../JSVariablePrimitivesTypedInput/JSVariablePrimitivesTypedInput';
import "./Configurator.scss";

function Configurator() {
  const [variable, setVariable] = useState("test");
  const [inputType, setInputType] = useState("select");
  const [stateName, setStateName] = useState("state");
  const [keepType, setKeepType] = useState(false);
  const [externalVariable, setExternalVariable] = useState(false);
  const [bidirectionnalBind, setBidirectionnalBind] = useState(false);
  const setterName = "set" + (stateName[0] && stateName[0].toUpperCase()) + stateName.slice(1);
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const componentRef = useRef(null);
  const code = "<JSVariablePrimitivesTypedInput\n" + (externalVariable ? "\tinitialVariable={" + stateName + "}\n" : "") + (bidirectionnalBind ? "\tbind={" + setterName + "}\n" : "") + (keepType ? "\tkeepType={true}\n" : "") + (!keepType ? "\ttypeInput=" + inputType + "\n" : "") + "/>";

  function switchInputType() {
    setInputType(inputType === "button" ? "select" : "button");
  }

  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("h1", null, "JS Variable Primitives Typed Input"), /*#__PURE__*/React.createElement("p", null, "Get user input depending on wanted variable primitive type"), /*#__PURE__*/React.createElement("p", null, "Note that objects can't be defined using this input, so it is always null, which represent a missing expected object"), /*#__PURE__*/React.createElement("p", null, "If you want to build an object, you may be interested into the object manager"), /*#__PURE__*/React.createElement("h2", null, "Configuration"), !keepType && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Input type"), /*#__PURE__*/React.createElement("button", {
    onClick: switchInputType
  }, inputType)), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Using an external state"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: externalVariable,
    onChange: e => setExternalVariable(e.target.checked)
  })), externalVariable && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Keep variable type"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    onChange: e => setKeepType(e.target.checked)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Bidirectionnal bind"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: bidirectionnalBind,
    onChange: e => setBidirectionnalBind(e.target.checked)
  }))), /*#__PURE__*/React.createElement("h2", null, "Code"), externalVariable && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h3", null, "External state"), /*#__PURE__*/React.createElement("p", null, "Dotted fields are editable :)"), /*#__PURE__*/React.createElement("code", null, "const [", /*#__PURE__*/React.createElement("code", {
    contentEditable: true,
    onBlur: e => {
      setStateName(e.target.innerText);
    }
  }, stateName), ", ", setterName, "] = useState(", componentRef.current && /*#__PURE__*/React.createElement("code", {
    contentEditable: true,
    onBlur: e => {
      const newValue = e.target.innerText; // eslint-disable-next-line no-eval

      console.log("newValue : %o", eval(newValue)); // eslint-disable-next-line no-eval

      setVariable(eval(newValue));
    }
  }, typeof variable === "string" ? `"${variable}"` : "" + variable), ");")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h3", null, "Component"), /*#__PURE__*/React.createElement("textarea", {
    value: code,
    readOnly: true
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", null, "The component"), /*#__PURE__*/React.createElement(JSVariablePrimitivesTypedInput, {
    initialVariable: externalVariable && variable,
    bind: bidirectionnalBind && setVariable,
    typeInput: inputType,
    keepType: keepType,
    ref: componentRef
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", null, "API"), /*#__PURE__*/React.createElement("p", null, "You can read the component value, type, and the value code using ref on the component"), /*#__PURE__*/React.createElement("p", null, "If you didn't check bidirectionnal bind, info may be outdaded, if so click the Refresh button."), /*#__PURE__*/React.createElement("button", {
    onClick: forceUpdate
  }, "Refresh")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "componentRef.current.value() : "), componentRef.current && componentRef.current.value() + ""), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "componentRef.current.type() : "), componentRef.current && componentRef.current.type() + ""), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "componentRef.current.valueCode() : "), componentRef.current && componentRef.current.valueCode() + ""));
}

export default Configurator;