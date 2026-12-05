export function prepareConsultation(fields, contactDetails) {
  const subject = `Project enquiry: ${fields.projectType}`;
  const body = [
    "Project enquiry for Crystal Stairs Ltd",
    "", `Name: ${fields.name}`, `Email or phone: ${fields.contact}`,
    `Location: ${fields.location || "Not specified"}`, `Enquiry type: ${fields.projectType}`,
    ...(fields.reference ? [`Project reference: ${fields.reference}`] : []),
    "", "Project brief:", fields.message
  ].join("\n");
  const cc = (contactDetails.emails || []).filter((email) => email !== contactDetails.email).join(",");
  return {
    email: `mailto:${contactDetails.email}?${cc ? `cc=${encodeURIComponent(cc)}&` : ""}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsapp: `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
  };
}
