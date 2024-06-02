import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

function JSVariablePrimitivesTypedInput(
    {
        initialVariable,
        onVariableChange,
        value,
        setValue,
        onEdit,
        typeInput = "select",
        changeType = false
    },
    ref
) {
    const jsTypes = ["string", "number", "boolean"];
    const emptyTypes = ["undefined", "null", "object", "array"]
    const jsTypesIncludingEmpty = [...jsTypes, ...emptyTypes];

    const [localVariable, setLocalVariable] = useState(initialVariable);
    const [type, setType] = useState(typeof initialVariable);

    const variable = value || localVariable;
    const setVariable = setValue || setLocalVariable;

    const isBoolean = typeof variable === "boolean";
    const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
    const typeofVar = (
        isNumber ?
            "number"
        : isBoolean ?
            "boolean"
        : 
            typeof variable
            //"string"
    );

    const isEmptyType = useMemo(
        () => emptyTypes.includes(type),
        [type]
    );

    useEffect(
        () => {
            setType(typeof variable);
            if(onVariableChange) {
                onVariableChange(variable);
            }
        }, [variable, onVariableChange, setType]
    );

    useImperativeHandle(
        ref,
        () => ({
            value: () => variable,
            type: () => type,
            valueCode: () => (
                typeofVar === "string" ?
                    `"${variable}"`
                : !variable ?
                    variable
                :
                    variable.toString()
            ),
        })
    )

    function changeVariableFromInput(e) {
        const newValue = (
            isBoolean ?
                e.target.checked
            : isNumber ?
                Number(e.target.value).valueOf()
            :
                e.target.value
        );

        setVariable(newValue);
    }

    function handleNewType(newType) {

        const mapping = {
            "boolean": !!variable,
            "string": "",
            "number": 0,
            "undefined": undefined,
            "null": null,
            "object": {},
            "array": []
        }
        
        setVariable(mapping[newType]);

        setType(newType);
    }

    function setNextType() {
        const newType = jsTypes[
            (
                jsTypes.findIndex(
                    type => type === typeofVar
                ) + 1
            ) % jsTypes.length
        ];
        handleNewType(newType);
    }

    function onSelectChange(e) {
        const value = e.target.value;

        handleNewType(value);
    }

    return (
        <div className="js-input-typed-var">
            { !isEmptyType && (
                <input 
                    value={variable}
                    checked={isBoolean && variable}
                    type={
                        type === "boolean" ?
                            "checkbox"
                        : type === "string" ?
                            "text"
                        :
                            "number"
                    }
                    onChange={changeVariableFromInput}
                    onBlur={
                        () => {
                            console.log("onEdit : ", onEdit);
                            console.log("value : ", variable);
                            if(onEdit) {
                                onEdit(variable);
                            }
                        }
                    }
                />
            )}
            { (!isEmptyType && (isBoolean && variable)) && (
                <label className="check-mark">✓</label>
            )}
            {changeType && (
                <>
                    {typeInput === "button" && (

                        <button
                            className="changeType"
                            onClick={setNextType}
                        >
                            {type}
                        </button>
                    )}
                    {typeInput === "select" && (
                        <select
                            value={type}
                            onChange={onSelectChange}
                        >
                            {jsTypesIncludingEmpty.map(
                                (jsType) => (
                                    <option
                                        value={jsType}
                                        key={jsType}
                                    >
                                        {jsType}
                                    </option>
                                )
                            )}
                        </select>
                    )}
                </>
            )}
        </div>
    );
}

export default forwardRef(JSVariablePrimitivesTypedInput);