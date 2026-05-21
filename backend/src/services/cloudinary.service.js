import cloudinary from "../config/cloudinary.js";

export const uploadPdfToCloudinary = async ({ buffer, filename, folder = "ragstack" }) => {
  const dataUri = `data:application/pdf;base64,${buffer.toString("base64")}`;
  return cloudinary.uploader.upload(dataUri, {
    resource_type: "raw",
    folder,
    public_id: filename.replace(/\.pdf$/i, "")
  });
};

export const deleteFromCloudinary = async (publicId) => cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
