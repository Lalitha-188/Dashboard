import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  Box,
  Typography,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { Delete as DeleteIcon, ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { FormField, FieldType, ValidationConfig, ValidationRule } from '../types/form';

interface FieldConfigProps {
  open: boolean;
  onClose: () => void;
  field: FormField | null;
  onSave: (field: Partial<FormField>) => void;
  availableFields: FormField[];
}

const FieldConfig: React.FC<FieldConfigProps> = ({
  open,
  onClose,
  field,
  onSave,
  availableFields,
}) => {
  const [config, setConfig] = useState<Partial<FormField>>(
    field || {
      type: 'text',
      label: '',
      required: false,
      validation: [],
      options: [],
      isDerived: false,
      parentFields: [],
      formula: '',
    }
  );

  const [newOption, setNewOption] = useState({ label: '', value: '' });
  const [newValidation, setNewValidation] = useState<Partial<ValidationConfig>>({
    type: 'notEmpty',
    message: '',
  });

  const fieldTypes: { value: FieldType; label: string }[] = [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'textarea', label: 'Textarea' },
    { value: 'select', label: 'Select' },
    { value: 'radio', label: 'Radio' },
    { value: 'checkbox', label: 'Checkbox' },
    { value: 'date', label: 'Date' },
  ];

  const validationTypes: { value: ValidationRule; label: string }[] = [
    { value: 'notEmpty', label: 'Not Empty' },
    { value: 'minLength', label: 'Minimum Length' },
    { value: 'maxLength', label: 'Maximum Length' },
    { value: 'email', label: 'Email Format' },
    { value: 'password', label: 'Password Rule' },
    { value: 'custom', label: 'Custom' },
  ];

  const handleSave = () => {
    onSave(config);
    onClose();
  };

  const addOption = () => {
    if (newOption.label && newOption.value) {
      setConfig(prev => ({
        ...prev,
        options: [...(prev.options || []), newOption],
      }));
      setNewOption({ label: '', value: '' });
    }
  };

  const removeOption = (index: number) => {
    setConfig(prev => ({
      ...prev,
      options: prev.options?.filter((_, i) => i !== index),
    }));
  };

  const addValidation = () => {
    if (newValidation.type && newValidation.message) {
      setConfig(prev => ({
        ...prev,
        validation: [...(prev.validation || []), newValidation as ValidationConfig],
      }));
      setNewValidation({ type: 'notEmpty', message: '' });
    }
  };

  const removeValidation = (index: number) => {
    setConfig(prev => ({
      ...prev,
      validation: prev.validation?.filter((_, i) => i !== index),
    }));
  };

  const needsOptions = ['select', 'radio'].includes(config.type || 'text');

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Configure Field</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {/* Basic Configuration */}
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">Basic Configuration</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControl fullWidth>
                  <InputLabel>Field Type</InputLabel>
                  <Select
                    value={config.type}
                    onChange={(e) => setConfig(prev => ({ ...prev, type: e.target.value as FieldType }))}
                    label="Field Type"
                  >
                    {fieldTypes.map(type => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Field Label"
                  value={config.label}
                  onChange={(e) => setConfig(prev => ({ ...prev, label: e.target.value }))}
                  fullWidth
                />

                <TextField
                  label="Default Value"
                  value={config.defaultValue || ''}
                  onChange={(e) => setConfig(prev => ({ ...prev, defaultValue: e.target.value }))}
                  fullWidth
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={config.required || false}
                      onChange={(e) => setConfig(prev => ({ ...prev, required: e.target.checked }))}
                    />
                  }
                  label="Required Field"
                />
              </Box>
            </AccordionDetails>
          </Accordion>

          {/* Options for Select/Radio */}
          {needsOptions && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">Options</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      label="Option Label"
                      value={newOption.label}
                      onChange={(e) => setNewOption(prev => ({ ...prev, label: e.target.value }))}
                      size="small"
                    />
                    <TextField
                      label="Option Value"
                      value={newOption.value}
                      onChange={(e) => setNewOption(prev => ({ ...prev, value: e.target.value }))}
                      size="small"
                    />
                    <Button variant="outlined" onClick={addOption}>
                      Add
                    </Button>
                  </Box>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {config.options?.map((option, index) => (
                      <Chip
                        key={index}
                        label={`${option.label} (${option.value})`}
                        onDelete={() => removeOption(index)}
                        deleteIcon={<DeleteIcon />}
                      />
                    ))}
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Validation Rules */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">Validation Rules</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                  <FormControl sx={{ minWidth: 150 }}>
                    <InputLabel>Validation Type</InputLabel>
                    <Select
                      value={newValidation.type}
                      onChange={(e) => setNewValidation(prev => ({ ...prev, type: e.target.value as ValidationRule }))}
                      label="Validation Type"
                      size="small"
                    >
                      {validationTypes.map(type => (
                        <MenuItem key={type.value} value={type.value}>
                          {type.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {['minLength', 'maxLength'].includes(newValidation.type || '') && (
                    <TextField
                      label="Value"
                      type="number"
                      value={newValidation.value || ''}
                      onChange={(e) => setNewValidation(prev => ({ ...prev, value: e.target.value }))}
                      size="small"
                      sx={{ width: 100 }}
                    />
                  )}

                  <TextField
                    label="Error Message"
                    value={newValidation.message}
                    onChange={(e) => setNewValidation(prev => ({ ...prev, message: e.target.value }))}
                    size="small"
                    sx={{ flexGrow: 1 }}
                  />

                  <Button variant="outlined" onClick={addValidation}>
                    Add
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {config.validation?.map((validation, index) => (
                    <Chip
                      key={index}
                      label={`${validation.type}: ${validation.message}`}
                      onDelete={() => removeValidation(index)}
                      deleteIcon={<DeleteIcon />}
                    />
                  ))}
                </Box>
              </Box>
            </AccordionDetails>
          </Accordion>

          {/* Derived Field Configuration */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">Derived Field</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={config.isDerived || false}
                      onChange={(e) => setConfig(prev => ({ ...prev, isDerived: e.target.checked }))}
                    />
                  }
                  label="This is a derived field"
                />

                {config.isDerived && (
                  <>
                    <FormControl fullWidth>
                      <InputLabel>Parent Fields</InputLabel>
                      <Select
                        multiple
                        value={config.parentFields || []}
                        onChange={(e) => setConfig(prev => ({ 
                          ...prev, 
                          parentFields: typeof e.target.value === 'string' ? [e.target.value] : e.target.value 
                        }))}
                        label="Parent Fields"
                      >
                        {availableFields
                          .filter(f => f.id !== field?.id)
                          .map(f => (
                            <MenuItem key={f.id} value={f.id}>
                              {f.label}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>

                    <TextField
                      label="Formula (JavaScript expression)"
                      value={config.formula || ''}
                      onChange={(e) => setConfig(prev => ({ ...prev, formula: e.target.value }))}
                      fullWidth
                      multiline
                      rows={3}
                      placeholder="e.g., firstName + ' ' + lastName"
                      helperText="Use parent field IDs as variables in your formula"
                    />
                  </>
                )}
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FieldConfig;
