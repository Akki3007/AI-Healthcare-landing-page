import { TextField } from "@mui/material";

function InputField({ label, name, value, onChange, error, helperText, ...props }) {
    return (
        <TextField
            fullWidth
            label={label}
            name={name}
            value={value}
            onChange={onChange}
            error={!!error}
            helperText={helperText}
            {...props}
        />
    );
}

export default InputField;
