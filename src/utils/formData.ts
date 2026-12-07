type FormDataValue = string | number | boolean | Blob | null | undefined;

export const toFormData = (data: Record<string, FormDataValue>) => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value instanceof Blob ? value : String(value));
  });

  return formData;
};
