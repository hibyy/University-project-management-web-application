const { PrismaClient } = require("@prisma/client");
require("dotenv").config({ path: __dirname + "/.env" });
const { JWT_SECRET, JWT_COOKIE_EXPIRES_IN } = process.env;
const prisma = new PrismaClient();
const multer = require("multer");
const fs = require("fs-extra");
const excelToJson = require("convert-excel-to-json");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendEmail = require("../outilles/email");

const upload = multer({ dest: "uploads/" });

//console.log(bcrypt.hashSync("admin", 10));

//LISTE DES ETUDIANTS

exports.listeEtudiants = async (req, res) => {
  try {
    if (req.file?.filename == null || req.file?.filename == "undefind") {
      res.status(400).json({ error: "no file found" });
    } else {
      var filePath = "uploads/" + req.file.filename;
      const excelData = excelToJson({
        sourceFile: filePath,
        header: {
          rows: 0,
        },
        columnToKey: {
          A: "nom",
          B: "prenom",
          C: "email",
          D: "password",
          E: "equipeId",
          F: "chefEquipe",
          G: "niveau",
          H: "specialite",
        },
      });
      const feuille = Object.keys(excelData)[0];
      const etudiants = excelData[feuille] || [];
      // console.log("excelData:", excelData);
      // console.log("etudiants:", etudiants);

      // Insertion
      if (Array.isArray(etudiants)) {
        for (const etudiant of etudiants) {
          await prisma.etudiant.create({
            data: {
              nom: etudiant.nom,
              prenom: etudiant.prenom,
              email: etudiant.email,
              password: bcrypt.hashSync(etudiant.password, 10),
              equipeId: etudiant.equipeId ? parseInt(etudiant.equipeId) : null,
              chefEquipe: etudiant.chefEquipe === "false",
              niveau: parseInt(etudiant.niveau),
              specialite: etudiant.specialite || "none",
            },
          });
        }

        res.status(200).json({ message: "Etudiants enregistrés avec succès" });
      } else {
        throw new Error("Le format des données Excel n'est pas valide");
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    if (req.file?.filename) {
      fs.remove(filePath);
    }
  }
};

//LISTE DES ENSEIGNANTS

exports.listeEnseignants = async (req, res) => {
  try {
    if (req.file?.filename == null || req.file?.filename == "undefind") {
      res.status(400).json({ error: "no file found" });
    } else {
      var filePath = "uploads/" + req.file.filename;
      const excelData = excelToJson({
        sourceFile: filePath,
        header: {
          rows: 0,
        },
        columnToKey: {
          A: "nom",
          B: "prenom",
          C: "email",
          D: "password",
        },
      });
      const Feuille = Object.keys(excelData)[0];
      const enseignants = excelData[Feuille] || [];
      // console.log("excelData:", excelData);
      // console.log("etudiants:", enseignants);

      // Insertion
      if (Array.isArray(enseignants)) {
        for (const enseignant of enseignants) {
          await prisma.enseignant.create({
            data: {
              nom: enseignant.nom,
              prenom: enseignant.prenom,
              email: enseignant.email,
              password: bcrypt.hashSync(enseignant.password, 10),
            },
          });
        }

        res
          .status(200)
          .json({ message: "Enseignants enregistrés avec succès" });
      } else {
        throw new Error("Le format des données Excel n'est pas valide");
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    if (req.file?.filename) {
      fs.remove(filePath);
    }
  }
};

//CONNEXION

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [admin, entreprise, enseignant, etudiant] = await Promise.all([
      prisma.admin.findFirst({ where: { email } }),
      prisma.entreprise.findFirst({ where: { email } }),
      prisma.enseignant.findFirst({ where: { email } }),
      prisma.etudiant.findFirst({ where: { email } }),
    ]);

    let user = null;
    let role = "";
    let redirectionMessage = "";
    let userInfo = {};

    if (admin) {
      user = admin;
      role = "admin";
      redirectionMessage = "Redirection vers la page admin";
      userInfo = {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
      };
    } else if (entreprise) {
      user = entreprise;
      role = "entreprise";
      redirectionMessage = "Redirection vers la page entreprise";
      userInfo = {
        id: user.id,
        nom: user.nom,
        email: user.email,
      };
    } else if (enseignant) {
      user = enseignant;
      role = "enseignant";
      redirectionMessage = "Redirection vers la page enseignant";
      userInfo = {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        sujets: user.sujets, // Optionally you can include `projets`, `juryId`, etc.
      };
    } else if (etudiant) {
      user = etudiant;
      role = "etudiant";
      redirectionMessage = "Redirection vers la page etudiant";
      userInfo = {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        niveau: user.niveau,
        specialite: user.specialite,
        equipeId: user.equipeId,
        chefEquipe: user.chefEquipe,
      };
    }

    if (!user) {
      return res.status(404).json({ error: "Email incorrect" });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Mot de passe incorrect" });
    }

    const token = jwt.sign({ userId: user.id, role }, JWT_SECRET, {
      expiresIn: "2h",
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      expires: new Date(Date.now() + JWT_COOKIE_EXPIRES_IN * 60 * 1000),
      sameSite: "strict",
    };

    res.cookie("jwt", token, cookieOptions);
    return res.status(200).json({
      message: redirectionMessage,
      user: {
        ...userInfo,
        role,
      },
      token,
    });
  } catch (error) {
    console.error("Erreur de connexion:", error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};

//DECONNEXION

exports.logout = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  return res.status(200).json({ message: "Déconnexion réussie" });
};

//CHANGE PASSWORD

exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { oldPassword, newPassword } = req.body;

    const user = await prisma.etudiant.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    const oldIsCorrect = bcrypt.compareSync(oldPassword, user.password);
    console.log("Old password check:", oldIsCorrect);
    if (!oldIsCorrect) {
      return res.status(401).json({ error: "Ancien mot de passe incorrect" });
    }
    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    await prisma.etudiant.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
    return res
      .status(200)
      .json({ message: "Mot de passe modifié avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//MOT DE PASSE OUBLIE

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const [etudiant, enseignant, entreprise] = await Promise.all([
      prisma.etudiant.findFirst({ where: { email } }),
      prisma.enseignant.findFirst({ where: { email } }),
      prisma.entreprise.findFirst({ where: { email } })
    ]);

    const user = etudiant || enseignant || entreprise;
    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "10m",
    });

    const resetUrl = `http://localhost:3000/reset-password/${token}`;
    console.log(resetUrl);
    //envoyer email
    await sendEmail({
      email: user.email,
      subject: "Mot de passe oublié ?",
      message: `Suivez ce lien pour réinitialiser votre mot de passe : ${resetUrl} (valide pendant 10 minutes seulement)`,
    });
    return res.status(200).json({ message: "Email envoyé" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//RESET PASSWORD (et connexion directement)

exports.resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const decoded = jwt.verify(token, JWT_SECRET);

    const hashedPassword = bcrypt.hashSync(password, 10);

    const user = await prisma.etudiant.update({
      where: { id: decoded.userId },
      data: { password: hashedPassword },
    });

    req.body.email = user.email;
    req.body.password = password; //nhtajouh f login

    res.locals.resetSuccess = true;

    // login
    //return this.login(req, res, next);
    return exports.login(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//generer mot de passe aleatoire
exports.generateRandomPassword = () => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let password = "";
  for (let i = 0; i < 8; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters.charAt(randomIndex);
  }
  return password;
};

//envoie et creation des donnees de l'entreprise pour sa cnx
exports.createEntreprise = async (req, res) => {
  try {
    const { nom, email } = req.body;

    // Check if fields are empty
    if (!nom || !email) {
      return res.status(400).json({ error: "Please fill in all fields." });
    }

    // Check if email already exists
    const existingEntreprise = await prisma.entreprise.findUnique({
      where: { email },
    });

    if (existingEntreprise) {
      return res
        .status(400)
        .json({ error: "An account with this email already exists." });
    }

    // Generate a random password
    const generatedPassword = exports.generateRandomPassword();

    // Create the company
    const entreprise = await prisma.entreprise.create({
      data: {
        nom, // Keep "nom" instead of "name"
        email,
        password: bcrypt.hashSync(generatedPassword, 10),
      },
    });

    // Send welcome email
    try {
      await sendEmail({
        email: email,
        subject: "Welcome to E-project Platform",
        message: `The Higher School of Computer Science of Sidi Bel Abbes welcomes you to the E-project platform.

You can submit final year project topics using the following credentials:

📧 Email: ${email}  
🔑 Password: ${generatedPassword}

⚠️ Please log in and change your password as soon as possible.

Best regards,  
The E-project team`,
      });
    } catch (emailError) {
      console.error("Detailed error while sending welcome email:", emailError);
      
      // Delete the company if email sending fails
      try {
        await prisma.entreprise.delete({
          where: { id: entreprise.id },
        });
        console.log(`Cleaned up company record with ID ${entreprise.id} after email failure`);
      } catch (deleteError) {
        console.error("Failed to clean up company record:", deleteError);
      }

      // Return specific error messages based on the error type
      if (emailError.code === 'EAUTH') {
        return res.status(500).json({
          error: "Email service authentication failed. Please check the email service credentials."
        });
      } else if (emailError.code === 'ESOCKET') {
        return res.status(500).json({
          error: "Email server connection error. Please check the server configuration."
        });
      } else if (emailError.code === 'EENVELOPE') {
        return res.status(500).json({
          error: "Invalid email address format provided."
        });
      } else if (emailError.code === 'ETIMEDOUT') {
        return res.status(500).json({
          error: "Email server connection timed out. Please try again."
        });
      } else {
        return res.status(500).json({
          error: "Failed to send welcome email. Please try again later.",
          details: emailError.message
        });
      }
    }

    return res
      .status(200)
      .json({ message: "Company successfully created, and email sent." });
  } catch (error) {
    console.error("Error while creating company:", error);
    return res.status(500).json({
      error: "An internal error occurred. Please try again later.",
    });
  }
};
