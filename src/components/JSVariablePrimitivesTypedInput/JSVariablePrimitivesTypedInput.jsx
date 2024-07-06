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

        keyType,
        minKey,
        maxKey,
        minValue,
        maxValue,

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
    const [variableName, setLocalVariableName] = useState(varName || initialVariableName);
    const [variable, setLocalVariable] = useState(value || initialVariable);
    
    const setVariableName = setVarName || setLocalVariableName;
    const setVariable = setValue || setLocalVariable;

    displayVariableName = displayVariableName || variableName;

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
                setType(Array.isArray(variable) ? "array" : typeof variable);
                if(onVariableChange) {
                    onVariableChange(variable);
                }
            }
        }, [variable, onVariableChange, setType]
    );

    // If external name or variable changes, we update it here
    useEffect(
        () => {
            setLocalVariableName(varName);
        }, [varName]
    )

    useEffect(
        () => {
            setLocalVariable(value);
        }, [value]
    )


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

    // Manage the variable change depending on user inputs
    function changeVariableFromInput(e) {
        const newValue = (
            type === "boolean" ?
                e.target.checked
            : 
                type === "number" ?
                    parseFloat(e.target.value)
                :
                    e.target.value
        );
        
        setVariable(newValue);
    }

    // Set variable to a default value when user decides
    // to change the type from the dedicated input
    function handleNewType(newType) {
        const mapping = {
            "boolean": !!variable,
            "string": "",
            "number": 0,
            "undefined": undefined,
            "object": null,
            "array": []
        }
        
        setVariable(mapping[newType]);

        setType(newType);
    }

    // Change for the next type in the jsTypes array list.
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

    // Self explanatory function names :) 
    function onTypeSelectChange(e) {
        const value = e.target.value;
        handleNewType(value);
    }

    // Below is the component display structure 
    return (
        <div className="js-input-typed-var">
            { displayVariableName && (
                <input
                    min={minKey}
                    max={maxKey}
                    type={keyType}
                    placeholder="key"
                    value={variableName}
                    onChange={(e) => setVariableName(e.target.value)}
                    onBlur={
                        e => {
                            const newVariableName = e.target.value;
                            setVariableName(newVariableName);
                            if (onVariableNameChange && initialVariableName != newVariableName) {
                                onVariableNameChange(initialVariableName, newVariableName)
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
                    min={type == "number" && minValue}
                    max={type == "number" && maxValue}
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
                            onChange={onTypeSelectChange}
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