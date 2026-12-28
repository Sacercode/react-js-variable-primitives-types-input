import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

// # JavaScript variable primitives typed input
// Main JavaScript variables types manager.

// ## Introduction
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

// ## Usage 
function JSVariablePrimitivesTypedInput(
    // The following destructure the react props you can pass to this component as jsx tag attributes
    // <JSVariablePrimitivesTypesInput variable={yourVariable} ... />
    {
        // [Data](#data)
        varName,
        setVarName,
        
        value,
        setValue,
        
        // [Config](#Config)
        displayVariableName = false,
        typeInput = "select", // ["select", "button"]
        allowTypeChange = false,
        readonly = false,
        displayVariableDeclarationTypes= false,

        keyType,
        minKey,
        maxKey,
        minValue,
        maxValue,

        // [Events](#Events)
        onVariableNameBlur = () => {},
        onVariableBlur = () => {},
        
        onCreate,
    },
    ref
    // Note : 
    // - It won't display arrays or objects, this task will be [ObjectManager]()'s responsability.
    // - It only handles creation of empty arrays []
    // - And empty objects, therefore : `null` ;)
) {
    // ## Data
    // ### Javascript types
    // In computer languages, we can store data as variables, with different types depending on how information is encoded.
    // One of the most primitive data type is boolean, true, or false
    // The most comprehensive javascript data type is number, which respresents all numeric values
    // Character strings are basicly words
    // They are the basic JS Types, that we can list as follows :
    const primitivesJSTypes = ["string", "number", "boolean"];
    // Below empty types are javascript variable types that are not displayed by this component.
    // By default, object value is null, which represents an undefined object.
    // Contrary to undefined and null, array isn't really an empty type, but this code initialized it as so : []
    const emptyTypes = ["undefined", "object", "array"]
    const jsTypesIncludingEmpty = [...primitivesJSTypes, ...emptyTypes];

    // ### Variable informations
    const [variableName, setLocalVariableName] = useState(varName);
    const [variable, setLocalVariable] = useState(value);
    const [type, setType] = useState(typeof value);

    const [variableDeclarationType, setVariableDeclarationType] = useState("let");
    
    // If no value and setValue given, then it works standalone
    const setVariableName = setVarName || setLocalVariableName;
    const setVariable = setValue || setLocalVariable;
    displayVariableName = displayVariableName !== undefined ? displayVariableName : variableName;

    
    // ## Conditions and checks 
    const isBoolean = typeof variable === "boolean";
    const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
    const typeofVariable = (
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

    function isStringLink(string) {
        return string && string.length > 0 
        && (
            ["https://", "http://", "www.", "./", "/"].some(
                (prefix) => string.startsWith(prefix)
            )
        );
    }

    // ## Variable changes specific code

    // Change type based on a user interaction or when the variable change
    useEffect(
        () => {
            function isJSONObjectOrArray(str) {
                try {
                    const parsed = JSON.parse(str);
                    return typeof parsed === "object" && parsed !== null;
                } catch (e) {
                    return false;
                }
            }
            // The given value has a known type: only what the user types is interpreted
            if (Object.is(variable, value)) {
                setType(Array.isArray(variable) ? "array" : typeof variable);
            }
            // Not `parseFloat`: "2026-01-01" would become a number, and be displayed as an empty one
            else if (typeof variable == "string" && variable.trim() !== "" && !isNaN(Number(variable))) {
                setType("number");
            }
            else if (typeof variable == "string" && isJSONObjectOrArray(variable)) {
                setType("object");
            }
            else {
                setType(Array.isArray(variable) ? "array" : typeof variable);
            }
        }, [variable, value, setType]
    );

    // If external name or variable changes, we update it here
    useEffect(
        () => {
            setVariableName(varName);
        }, [varName]
    )

    useEffect(
        () => {
            setVariable(value);
            setType(Array.isArray(value) ? "array" : typeof value);
        }, [value]
    )


    // Allows upper parents to get data or functions through "ref"
    useImperativeHandle(
        ref,
        () => ({
            value: () => variable,
            type: () => type,
            valueCode: () => (
                typeofVariable === "string" ?
                    `"${variable}"`
                : !variable ?
                    variable
                :
                    variable.toString()
            ),
            getVariableAsCode: () => (
                (variableDeclarationType + " ")
                + (variableName ? variableName : "variableName")
                + " = "
                + (
                    typeofVariable === "string" ?
                        `"${variable}"`
                    : !variable ?
                        variable
                    :
                        variable.toString()
                )
                + ";"
            )
        })
    )

    // Manage the variable change depending on user inputs
    function changeVariableFromInput(e) {
        const isBoolean = type === "boolean";
        const newValue = (
            isBoolean ?
                e.target.checked
            : 
                type === "number" ?
                    parseFloat(e.target.value)
                :
                    e.target.value
        );

        if (isBoolean) {
            onVariableBlur(varName, e.target.checked);
        }
        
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
        onVariableBlur(varName, mapping[newType])
        setType(newType);
    }

    // Change for the next type in the primitivesJSTypes array list.
    function setNextType() {
        const newType = primitivesJSTypes[
            (
                primitivesJSTypes.findIndex(
                    type => type === typeofVariable
                ) + 1
            ) % primitivesJSTypes.length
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
            {/* Variable declaration type */}
            { displayVariableDeclarationTypes && (
                <select value={variableDeclarationType} onChange={e => setVariableDeclarationType(e.target.value)} title={variableDeclarationType}>
                    <option value="var">🔓</option>
                    <option value="let">🔐</option>
                    <option value="const">🔒</option>
                </select>
            )}
            {/* Key */}
            <div className="input-wrapper">
                { displayVariableName && (
                    <>
                        {isStringLink(variableName) ? (
                            <>
                                <a className="link" href={variableName} alt={"Lien vers" + variableName} target="_blank" rel="noopener noreferrer">🔗</a>
                                <input
                                    min={minKey}
                                    max={maxKey}
                                    type={keyType}
                                    placeholder="key"
                                    value={variableName}
                                    onChange={(e) => setVariableName(e.target.value)}
                                    onBlur={
                                        e => {
                                            onVariableNameBlur(varName, variableName)
                                        }
                                    }
                                    disabled={readonly}
                                    autoFocus={true}
                                />
                            </>
                        ) : (
                            <input
                            min={minKey}
                            max={maxKey}
                            type={keyType}
                            placeholder="key"
                            value={variableName}
                            onChange={(e) => setVariableName(e.target.value)}
                            onBlur={
                                e => {
                                    onVariableNameBlur(varName, variableName)
                                }
                            }
                            autoFocus={true}
                            disabled={readonly}
                            />
                        )} =
                    </>
                )}
            </div>

            {/* Value */}
            <div className="input-wrapper">
                { !isEmptyType && (
                    isStringLink(variable) ? (
                        <>
                            <a className="link" href={variable} alt={"Lien vers" + variable} target="_blank" rel="noopener noreferrer">🔗</a>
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
                                min={type == "number" ? minValue : undefined}
                                max={type == "number" ? maxValue : undefined}
                                placeholder="value"
                                onChange={changeVariableFromInput}
                                onBlur={
                                    e => {
                                        onVariableBlur(varName, variable); 
                                    }
                                }
                                autoFocus={true}
                                disabled={readonly}
                                title={readonly && type === "string" ? variable : undefined}
                            />
                        </>
                    ) : (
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
                            min={type == "number" ? minValue : undefined}
                            max={type == "number" ? maxValue : undefined}
                            placeholder="value"
                            onChange={changeVariableFromInput}
                            onBlur={
                                e => {
                                    onVariableBlur(varName, variable); 
                                }
                            }
                            autoFocus={true}
                            disabled={readonly}
                            title={readonly && type === "string" ? variable : undefined}
                        />
                    )
                )}
                { (isEmptyType && readonly && (variable === null || variable === undefined)) && (
                    <em className="empty-value">{String(variable)}</em>
                )}
                { (!isEmptyType && (type === "boolean" && variable)) && (
                    <label className="check-mark">✓</label>
                )}
            </div>
            {(allowTypeChange && !readonly) && (
                <>
                    {typeInput === "button" && (

                        <button
                            className="allowTypeChange"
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