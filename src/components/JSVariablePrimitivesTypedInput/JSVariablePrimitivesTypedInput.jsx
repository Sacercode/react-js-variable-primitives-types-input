import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

// # JavaScript variable primitives typed input
// Main JavaScript variables types manager.
// By default, creating a named variable ends up in `undefined` value.
// ```js
//     let value; // Will be `undefined`
// ```
//
// If we assign it as below, this will results in one of the 6 javascript's primitives types : 
// ```js
//     let undefined; // typeof value === "undefined"
//     let boolean = true; // typeof value === "boolean"
//     let string = ""; // And so on ...
//     let number = 0; 
//     let array = [];
//     let object = null; // typeof null === "object"
// ```

// Note : 
// - It won't display arrays or objects, this task will be [ObjectManager]()'s responsability.
// - It only handles creation of empty arrays []
// - And empty objects, therefore : null ;)
function JSVariablePrimitivesTypedInput(
    {
        // [Data](#data)
        initialVariableName,
        varName,
        setVarName,
        
        initialVariable,
        value,
        setValue,
        
        // [Config](#Config)
        displayVariableName = false,
        typeInput = "select",
        changeType = false,

        // [Events](#Events)
        onVariableNameChange,
        onVariableChange,
        onEdit,
        onCreate,
    },
    ref
) {
    // ## Data
    const jsTypes = ["string", "number", "boolean"];
    const emptyTypes = ["undefined", "object", "array"]
    const jsTypesIncludingEmpty = [...jsTypes, ...emptyTypes];

    // If no value and setValue given, then it work's standalone
    const [localVariableName, setLocalVariableName] = useState(initialVariableName);
    const [localVariable, setLocalVariable] = useState(initialVariable);
    
    const variableName = varName || localVariableName;
    const setVariableName = setVarName || setLocalVariableName;
    const variable = value || localVariable;
    const setVariable = setValue || setLocalVariable;
    displayVariableName = displayVariableName || variable;

    const [type, setType] = useState(typeof initialVariable);
    
    // Conditions 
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

    // Change type based on a user interaction or when the variable change
    useEffect(
        () => {
            if(variable !== undefined) {
                console.log("new variable : ", variable);
                setType(Array.isArray(variable) ? "array" : typeof variable);
                if(onVariableChange) {
                    onVariableChange(variable);
                }
            }
        }, [variable, onVariableChange, setType]
    );


    // Allow upper parents to get data or functions through "ref"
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
        console.log("");
        console.log("e : ", Object.keys(e.target));
        console.log("type : %o ", type);
        console.log("e.target.value : %o", e.target.value);
        const newValue = (
            type === "boolean" ?
                e.target.checked
            : 
                type === "number" ?
                    parseFloat(e.target.value)
                :
                    e.target.value
        );
        
        console.log("newValue : %o ", newValue);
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
        }
        
        console.log("handle new type : ");
        console.log("mapping : %o", mapping);
        console.log(" - type : %o", newType);
        console.log(" - newVariable : %o", mapping[newType]);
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
            { displayVariableName && (
                <input
                    placeholder="key"
                    value={variableName}
                    onChange={
                        e => {
                            const newVariableName = e.target.value;
                            setVariableName(newVariableName);
                            if (onVariableNameChange) {
                                onVariableNameChange(newVariableName)
                            } 
                        }
                    }
                />
            )}
            { !isEmptyType && (
                <input 
                    value={variable}
                    checked={type === "boolean" && variable}
                    type={
                        type === "boolean" ?
                            "checkbox"
                        : type === "string" ?
                            "text"
                        :
                            "number"
                    }
                    placeholder="value"
                    onChange={changeVariableFromInput}
                    onBlur={
                        () => {
                            if(onEdit) {
                                onEdit(variable);
                            }
                        }
                    }
                />
            )}
            { (!isEmptyType && (type === "boolean" && variable)) && (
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

            {onCreate && (
                <button onClick={() => onCreate(variableName, variable)}>
                    ➕
                </button>
            )}
        </div>
    );
}

export default forwardRef(JSVariablePrimitivesTypedInput);