import { FormValues, FormField } from '../types/form';

export const computeDerivedValue = (
  field: FormField,
  values: FormValues
): any => {
  if (!field.isDerived || !field.formula || !field.parentFields) {
    return values[field.id];
  }

  try {
    // Create a context with parent field values
    const context: { [key: string]: any } = {};
    field.parentFields.forEach(parentId => {
      context[parentId] = values[parentId];
    });

    // Create a function from the formula
    // eslint-disable-next-line no-new-func
    const computeFunction = new Function(
      ...Object.keys(context),
      `return ${field.formula};`
    );

    return computeFunction(...Object.values(context));
  } catch (error) {
    console.error('Error computing derived value:', error);
    return '';
  }
};

export const getCommonDerivedFormulas = (): { label: string; formula: string; description: string }[] => {
  return [
    {
      label: 'Age from Date of Birth',
      formula: 'Math.floor((new Date() - new Date(dob)) / (365.25 * 24 * 60 * 60 * 1000))',
      description: 'Calculate age from date of birth'
    },
    {
      label: 'Full Name',
      formula: 'firstName + " " + lastName',
      description: 'Combine first and last name'
    },
    {
      label: 'Total Price',
      formula: 'quantity * price',
      description: 'Calculate total from quantity and price'
    },
    {
      label: 'Discount Amount',
      formula: 'originalPrice * (discountPercent / 100)',
      description: 'Calculate discount amount'
    },
    {
      label: 'Final Price',
      formula: 'originalPrice - (originalPrice * (discountPercent / 100))',
      description: 'Calculate final price after discount'
    }
  ];
};
