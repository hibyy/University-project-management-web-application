const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const path = require("path");
const fs = require("fs");

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const skills = JSON.parse(req.body.skills || "[]");

    let profileImageUrl;

    if (req.file) {
      // Save file path or generate URL (you can use S3/cloudinary in real apps)
      profileImageUrl = `/uploads/${req.file.filename}`;
    }
    const updated = await prisma.etudiant.update({
        where: { id: req.user.id },
        data: {
         
        skills: req.body.skills,
          profileImageUrl: req.file ? `/uploads/${req.file.filename}` : undefined
        }
      });
      

    res.json({ message: "Profile updated", user: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};
