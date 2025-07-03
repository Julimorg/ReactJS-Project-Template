import React from 'react';

export interface ServiceFormProps {
  title: string;
  formData: any;
  onChange: (e: React.ChangeEvent<any>) => void;
  onImageChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  isEnglish?: boolean;
  isImageValid?: boolean;
  showIsCombo?: boolean;
}

const ServiceForm: React.FC<ServiceFormProps> = ({
  title,
  formData,
  onChange,
  onImageChange,
  error,
  isEnglish = false,
  showIsCombo = false,
}) => {
  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>

      <label className="block mb-1 font-medium">{isEnglish ? 'Service Name' : 'Tên dịch vụ'}</label>
      <input
        name="name"
        value={formData.name}
        onChange={onChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <label className="block mb-1 font-medium">
        {isEnglish ? 'Service Type' : 'Loại dịch vụ'}
      </label>
      <input
        name="type"
        value={formData.type}
        onChange={onChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <label className="block mb-1 font-medium">{isEnglish ? 'Price' : 'Giá'}</label>
      <input
        name="price"
        type="number"
        value={formData.price}
        onChange={onChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <label className="block mb-1 font-medium">{isEnglish ? 'Description' : 'Mô tả'}</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={onChange}
        className="w-full p-2 mb-3 border rounded"
      />

      {onImageChange && (
        <>
          <label className="block mb-1 font-medium">{isEnglish ? 'Image' : 'Hình ảnh'}</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={onImageChange}
            className="w-full p-2 mb-3 border rounded"
          />
          {formData.image && (
            <img
              src={
                formData.image instanceof File
                  ? URL.createObjectURL(formData.image)
                  : formData.image
              }
              alt="Preview"
              className="object-cover w-32 h-32 mt-2 border rounded"
            />
          )}
        </>
      )}

      {showIsCombo && (
        <label className="inline-flex items-center mt-3">
          <input
            type="checkbox"
            name="is_Combo"
            checked={!!formData.is_Combo}
            onChange={onChange}
            className="mr-2"
          />
          {isEnglish ? 'Combo' : 'Là combo'}
        </label>
      )}

      {error && <p className="mt-2 text-sm text-red-600 whitespace-pre-line">{error}</p>}
    </div>
  );
};

export default ServiceForm;
