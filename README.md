# JS Variable Primitives Typed Input

A react component based that shows an bunch of input to represent a javascript variable and it's primitives types.

## 🏗️ Installation
```
yarn add @sacercode/js-variable-primitives-types-input

```

Or from GitHub 😺+🐙:


```
npm install git+https://github.com/Sacercode/js-variable-primitives-types-input
```

## ⚙️ Usage and config
```jsx
import React, { useState } from 'react';
import { usePath } from '@sacercode/react-use-path'

const MyComponent = () => {
    const [variable, setVariable] = useState();
    const [variableName, setVariableName] = useState();

    return (
        <JSVariablePrimitivesTypedInput
            onCreate={
                (variable, value) => {
                    console.log("variable : ", variable);
                    console.log("value : ", value);
                }
            }
            varName={variableName}
            onVariableNameBlur={(old, newValue) => setVariableName(newValue)}
            displayVariableName={true}
            displayVariableDeclarationTypes={true}
            
            value={variable}
            onVariableBlur={(old, newValue) => setVariable(newValue)}
            readonly={false}
            
            typeInput={inputType}
            allowTypeChange={true}
        />
    )
}
```