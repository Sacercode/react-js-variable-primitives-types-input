import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

function JSVariablePrimitivesTypedInput({
  initialVariable,
  onVariableChange,
  value,
  setValue,
  onEdit,
  typeInput = "select",
  changeType = false
}, ref) {
  const jsTypes = ["string", "number", "boolean"];
  const emptyTypes = ["undefined", "object", "array"];
  const jsTypesIncludingEmpty = [...jsTypes, ...emptyTypes];
  const [localVariable, setLocalVariable] = useState(initialVariable);
  const [type, setType] = useState(typeof initialVariable);
  const variable = value || localVariable;
  const setVariable = setValue || setLocalVariable;
  const isBoolean = typeof variable === "boolean";
  const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
  const typeofVar = isNumber ? "number" : isBoolean ? "boolean" : typeof variable //"string"
  ;
  const isEmptyType = useMemo(() => emptyTypes.includes(type), [type]);
  useEffect(() => {
    console.log('var : ', variable);
    console.log("typeof variable : ", typeof variable);
    setType(Array.isArray(variable) ? "array" : typeof variable);

    if (onVariableChange) {
      onVariableChange(variable);
    }
  }, [variable, onVariableChange, setType]);
  useImperativeHandle(ref, () => ({
    value: () => variable,
    type: () => type,
    valueCode: () => typeofVar === "string" ? `"${variable}"` : !variable ? variable : variable.toString()
  }));

  function changeVariableFromInput(e) {
    const newValue = isBoolean ? e.target.checked : isNumber ? Number(e.target.value).valueOf() : e.target.value;
    setVariable(newValue);
  }

  function handleNewType(newType) {
    const mapping = {
      "boolean": !!variable,
      "string": "",
      "number": 0,
      "undefined": undefined,
      "object": null,
      "array": []
    };
    setVariable(mapping[newType]);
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

  return /*#__PURE__*/React.createElement("div", {
    className: "js-input-typed-var"
  }, !isEmptyType && /*#__PURE__*/React.createElement("input", {
    value: variable,
    checked: isBoolean && variable,
    type: type === "boolean" ? "checkbox" : type === "string" ? "text" : "number",
    onChange: changeVariableFromInput,
    onBlur: () => {
      if (onEdit) {
        onEdit(variable);
      }
    }
  }), !isEmptyType && isBoolean && variable && /*#__PURE__*/React.createElement("label", {
    className: "check-mark"
  }, "\u2713"), changeType && /*#__PURE__*/React.createElement(React.Fragment, null, typeInput === "button" && /*#__PURE__*/React.createElement("button", {
    className: "changeType",
    onClick: setNextType
  }, type), typeInput === "select" && /*#__PURE__*/React.createElement("select", {
    value: type,
    onChange: onSelectChange
  }, jsTypesIncludingEmpty.map(jsType => /*#__PURE__*/React.createElement("option", {
    value: jsType,
    key: jsType
  }, jsType)))));
}

export default /*#__PURE__*/forwardRef(JSVariablePrimitivesTypedInput);