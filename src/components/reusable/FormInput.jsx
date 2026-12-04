const FormInput = ({ inputLabel, inputType, inputId, inputName, placeholderText, autoComplete }) => (
	<div className="form-field">
		<label htmlFor={inputId}>{inputLabel}</label>
		<input type={inputType} id={inputId} name={inputName} placeholder={placeholderText} autoComplete={autoComplete} required />
	</div>
);

export default FormInput;
