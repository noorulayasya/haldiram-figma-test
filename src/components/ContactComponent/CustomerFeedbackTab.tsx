import BulkOrderTab from "./BulkOrderTab";

function CustomerFeedbackTab({
  tabData,
  formData,
  setFormData,
  handleSubmit,
  errors = {},
  setErrors,
  FeedbackPop,
  setFeedbackPop,
}: any) {
  return (
    <BulkOrderTab
      tabData={tabData}
      formData={formData}
      setFormData={setFormData}
      handleSubmit={handleSubmit}
      errors={errors}
      setErrors={setErrors}
      BulkOrderDataPop={FeedbackPop}
      setBulkOrderDataPop={setFeedbackPop}
    />
  );
}

export default CustomerFeedbackTab;
