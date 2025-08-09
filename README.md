# Dynamic Form Builder

A powerful, feature-rich form builder built with React, TypeScript, Redux Toolkit, and Material-UI. Create dynamic forms with customizable fields, validation rules, and derived fields that persist in localStorage.

## 🚀 Features

### Core Functionality
- **Dynamic Form Creation**: Build forms with 7 different field types
- **Field Types**: Text, Number, Textarea, Select, Radio, Checkbox, Date
- **Validation System**: Comprehensive validation with custom rules
- **Derived Fields**: Auto-computed fields based on other field values
- **Form Preview**: Real-time preview with validation
- **Form Management**: Save, load, edit, and delete forms
- **localStorage Persistence**: All forms saved locally

### Field Configuration
- **Basic Settings**: Label, type, required status, default values
- **Validation Rules**: 
  - Not empty
  - Minimum/maximum length
  - Email format
  - Password rules (8+ chars, letter + number)
  - Custom validation
- **Options Management**: For select and radio fields
- **Derived Field Setup**: Parent field selection and formula definition

### User Experience
- **Drag & Drop Reordering**: Reorder fields by dragging
- **Real-time Validation**: Instant feedback on form submission
- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Clean, intuitive Material-UI interface

## 🛠️ Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety and development experience
- **Redux Toolkit** - State management
- **Material-UI (MUI)** - UI components and theming
- **React Router** - Navigation and routing
- **localStorage** - Data persistence

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FormBuilder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Usage Guide

### Creating a Form

1. **Navigate to Create Form** (`/create`)
2. **Add Fields**: Click "Add Field" to add new form fields
3. **Configure Fields**: 
   - Set field type, label, and required status
   - Add validation rules
   - Configure options for select/radio fields
   - Set up derived fields if needed
4. **Reorder Fields**: Drag and drop fields to reorder them
5. **Preview Form**: Click "Preview" to see how the form looks
6. **Save Form**: Click "Save Form" and provide a name

### Field Types and Configuration

#### Text Fields
- **Text**: Single line text input
- **Number**: Numeric input with validation
- **Textarea**: Multi-line text input
- **Date**: Date picker

#### Choice Fields
- **Select**: Dropdown with custom options
- **Radio**: Radio button group
- **Checkbox**: Boolean checkbox

#### Validation Options
- **Not Empty**: Field must have a value
- **Min/Max Length**: Character count limits
- **Email**: Email format validation
- **Password**: Complex password requirements
- **Custom**: JavaScript-based validation

#### Derived Fields
- **Parent Fields**: Select fields that this field depends on
- **Formula**: JavaScript expression using parent field values
- **Auto-update**: Values update automatically when parent fields change

### Preview and Testing

1. **Navigate to Preview** (`/preview`)
2. **Fill the Form**: Enter values in all fields
3. **Validation**: See real-time validation feedback
4. **Derived Fields**: Watch derived fields update automatically
5. **Submit**: Test form submission with validation

### Managing Forms

1. **Navigate to My Forms** (`/myforms`)
2. **View All Forms**: See all saved forms with details
3. **Preview Forms**: Click "Preview" to test saved forms
4. **Edit Forms**: Click "Edit" to modify existing forms
5. **Delete Forms**: Remove forms you no longer need

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout with navigation
│   ├── FieldConfig.tsx # Field configuration dialog
│   └── FormRenderer.tsx # Form rendering component
├── pages/              # Page components
│   ├── CreateForm.tsx  # Form builder page
│   ├── PreviewForm.tsx # Form preview page
│   └── MyForms.tsx     # Form management page
├── store/              # Redux store
│   ├── store.ts        # Store configuration
│   └── formSlice.ts    # Form state management
├── types/              # TypeScript type definitions
│   └── form.ts         # Form-related types
├── utils/              # Utility functions
│   ├── validation.ts   # Validation logic
│   └── derivedFields.ts # Derived field computation
├── App.tsx             # Main app component
└── index.tsx           # App entry point
```

## 🔧 Key Features Implementation

### Redux State Management
- Centralized form state management
- Predictable state updates
- localStorage integration
- Form validation state

### TypeScript Integration
- Strong type safety throughout the application
- Interface definitions for all data structures
- Compile-time error checking
- Enhanced development experience

### Validation System
- Real-time field validation
- Custom validation rules
- Error message display
- Form-level validation

### Derived Fields
- Dynamic value computation
- Parent field dependency tracking
- JavaScript formula evaluation
- Automatic updates

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify

## 🧪 Testing

```bash
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Demo Examples

### Sample Forms You Can Create

1. **User Registration Form**
   - First Name, Last Name (text)
   - Email (email validation)
   - Password (password validation)
   - Full Name (derived: firstName + lastName)
   - Age (derived: calculated from date of birth)

2. **Product Order Form**
   - Product Name (select)
   - Quantity (number)
   - Price (number)
   - Total (derived: quantity * price)
   - Discount % (number)
   - Final Price (derived: total - discount)

3. **Contact Form**
   - Name (text, required)
   - Email (email validation)
   - Subject (select)
   - Message (textarea, min length)
   - Newsletter (checkbox)

## 🔮 Future Enhancements

- Export forms to JSON/XML
- Import forms from external sources
- Advanced conditional logic
- Form templates
- Multi-step forms
- File upload fields
- API integration
- User authentication
- Form analytics
