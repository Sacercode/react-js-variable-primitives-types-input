import React, { useEffect, useImperativeHandle, useState, forwardRef } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

function JSVariablePrimitivesTypedInput(
    {
        initialVariable,
        bind,
        typeInput = "select",
        keepType = false
    },
    ref
) {
    const jsTypes = ["string", "number", "boolean"];
    const jsTypesIncludingEmpty = [...jsTypes, "undefined", "object"];

    const [variable, setVariable] = useState(initialVariable);
    const [type, setType] = useState(typeof initialVariable);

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

    const isEmptyType = (type === "undefined" || type === "object");

    useEffect(
        () => {
            if(bind) {
                bind(variable);
            }
        }, [variable, bind]
    );

    useEffect(
        () => {
            setVariable(initialVariable);
            setType(typeof initialVariable);
        }, [initialVariable]
    )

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
        setVariable(
            isBoolean ?
                e.target.checked
            : isNumber ?
                Number(e.target.value)
            :
                e.target.value
        );
    }

    function handleNewType(newType) {
        if(newType === "boolean") {
            setVariable(!!variable);
        }
        if(newType === "string") {
            setVariable("");
        }
        if(newType === "number") {
            setVariable(0);
        }
        if(newType === "undefined") {
            setVariable(undefined);
        }
        if(newType === "object") {
            setVariable(null);
        }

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
                />
            )}
            { (!isEmptyType && (isBoolean && variable)) && (
                <label className="check-mark">✓</label>
            )}
            {!keepType && (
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