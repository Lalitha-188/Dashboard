import React, { useEffect } from 'react';
import {
  TextField,
  FormControl,
  FormControlLabel,
  FormLabel,
  RadioGroup,
  Radio,
  Checkbox,
  Select,
  MenuItem,
  FormHelperText,
  Box,
  Typography,
  Chip,
} from '@mui/material';
import { FormField, FormValues } from '../types/form';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// Keeping import for potential future inline validations in this component
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { validateField } from '../utils/validation';
import { computeDerivedValue } from '../utils/derivedFields';

interface FormRendererProps {
  fields: FormField[];
  values: FormValues;
  onChange: (fieldId: string, value: any) => void;
  errors?: { [fieldId: string]: string[] };
  showErrors?: boolean;
}

const FormRenderer: React.FC<FormRendererProps> = ({
  fields,
  values,
  onChange,
  errors = {},
  showErrors = true,
}) => {
  // Handle derived field updates when parent fields change
  useEffect(() => {
    const derivedFields = fields.filter(field => field.isDerived);
    
    derivedFields.forEach(field => {
      if (field.parentFields) {
        const computedValue = computeDerivedValue(field, values);
        if (computedValue !== values[field.id]) {
          onChange(field.id, computedValue);
        }
      }
    });
  }, [values, fields, onChange]);

  const renderField = (field: FormField) => {
    const value = values[field.id];
    const fieldErrors = errors[field.id] || [];
    const hasError = showErrors && fieldErrors.length > 0;

    const commonProps = {
      label: field.label,
      required: field.required,
      error: hasError,
      helperText: hasError ? fieldErrors[0] : undefined,
      disabled: field.isDerived,
      fullWidth: true,
      margin: 'normal' as const,
    };

    switch (field.type) {
      case 'text':
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            type="text"
          />
        );

      case 'number':
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            type="number"
          />
        );

      case 'textarea':
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            multiline
            rows={4}
          />
        );

      case 'email':
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            type="email"
          />
        );

      case 'date':
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            type="date"
            InputLabelProps={{ shrink: true }}
          />
        );

      case 'select':
        return (
          <FormControl {...commonProps} margin="normal">
            <FormLabel>{field.label}</FormLabel>
            <Select
              value={value || ''}
              onChange={(e) => onChange(field.id, e.target.value)}
              disabled={field.isDerived}
            >
              {field.options?.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {hasError && <FormHelperText error>{fieldErrors[0]}</FormHelperText>}
          </FormControl>
        );

      case 'radio':
        return (
          <FormControl {...commonProps} margin="normal">
            <FormLabel>{field.label}</FormLabel>
            <RadioGroup
              value={value || ''}
              onChange={(e) => onChange(field.id, e.target.value)}
            >
              {field.options?.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio disabled={field.isDerived} />}
                  label={option.label}
                />
              ))}
            </RadioGroup>
            {hasError && <FormHelperText error>{fieldErrors[0]}</FormHelperText>}
          </FormControl>
        );

      case 'checkbox':
        return (
          <FormControl {...commonProps} margin="normal">
            <FormControlLabel
              control={
                <Checkbox
                  checked={Boolean(value)}
                  onChange={(e) => onChange(field.id, e.target.checked)}
                  disabled={field.isDerived}
                />
              }
              label={field.label}
            />
            {hasError && <FormHelperText error>{fieldErrors[0]}</FormHelperText>}
          </FormControl>
        );

      default:
        return (
          <TextField
            {...commonProps}
            value={value || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        );
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {fields.map((field) => (
        <Box key={field.id}>
          {renderField(field)}
          {field.isDerived && (
            <Box sx={{ mt: 1 }}>
              <Chip
                label="Derived Field"
                size="small"
                color="info"
                variant="outlined"
              />
              {field.formula && (
                <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                  Formula: {field.formula}
                </Typography>
              )}
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default FormRenderer;
