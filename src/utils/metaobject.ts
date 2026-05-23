export const mapFields = (fields: any[]) => {
  const obj: any = {};
  fields.forEach((f) => {
    obj[f.key] = f.value;
  });
  return obj;
};
