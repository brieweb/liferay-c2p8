import {ReactFieldBase as FieldBase} from 'dynamic-data-mapping-form-field-type';
import React, {useState} from 'react';

export default function Upload({
	label,
	name,
	onChange,
	predefinedValue,
	readOnly,
	value,
	...otherProps
	}) {
	const [currentValue, setCurrentValue] = useState(
		value ? value : predefinedValue
	);

	return (
		<FieldBase
			label={label}
			name={name}
			predefinedValue={predefinedValue}
			{...otherProps}
		>
			<input
				className="form-control"
				disabled={readOnly}
				id="myFile"
				name={name}
				onInput={(event) => {
					setCurrentValue(event.target.value);
					onChange(event);
				}}
				type="file"
				value={currentValue ? currentValue : predefinedValue}
			/>
		</FieldBase>
	);
};
