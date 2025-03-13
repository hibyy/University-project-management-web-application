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

// LISTE DES ETUDIANTS
exports.listeEtudiants = async (req, res) => {
  try {
    if (!req.file?.filename) {
      return res.status(400).json({ error: "No file found" });
    }

    const filePath = "uploads/" + req.file.filename;
    const excelData = excelToJson({
      sourceFile: filePath,
      header: { rows: 0 },
      columnToKey: {
        A: "nom", B: "prenom", C: "email", D: "password",
        E: "equipeId", F: "chefEquipe", G: "niveau", H: "specialite"
      },
    });

    const feuille = Object.keys(excelData)[0];
    const etudiants = excelData[feuille] || [];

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
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    if (req.file?.filename) {
      fs.remove(filePath);
    }
  }
};

// LISTE DES ENSEIGNANTS
exports.listeEnseignants = async (req, res) => {
  try {
    if (!req.file?.filename) {
      return res.status(400).json({ error: "No file found" });
    }

    const filePath = "uploads/" + req.file.filename;
    const excelData = excelToJson({
      sourceFile: filePath,
      header: { rows: 0 },
      columnToKey: {
        A: "nom", B: "prenom", C: "email", D: "password"
      },
    });

    const Feuille = Object.keys(excelData)[0];
    const enseignants = excelData[Feuille] || [];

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

      res.status(200).json({ message: "Enseignants enregistrés avec succès" });
    } else {
      throw new Error("Le format des données Excel n'est pas valide");
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    if (req.file?.filename) {
      fs.remove(filePath);
    }
  }
};

// CONNEXION
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [admin, entreprise, enseignant, etudiant] = await Promise.all([
      prisma.admin.findFirst({ where: { email } }),
      prisma.entreprise.findFirst({ where: { email } }),
      prisma.enseignant.findFirst({ where: { email } }),
      prisma.etudiant.findFirst({ where: { email } }),
    ]);

    let user = admin || entreprise || enseignant || etudiant;
    if (!user) {
      return res.status(404).json({ error: "Informations incorrectes" });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Informations incorrectes" });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "48h" });
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      expires: new Date(Date.now() + JWT_COOKIE_EXPIRES_IN * 60 * 1000),
      sameSite: "strict",
    };

    res.cookie("jwt", token, cookieOptions);
    res.status(200).json({
      message: `Redirection vers la page ${user.role}`,
      user: user.nom,
      token,
    });
  } catch (error) {
    console.error("Erreur de connexion:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// DECONNEXION
exports.logout = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: "Déconnexion réussie" });
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  try {
    const userId = req.userId;
    const { oldPassword, newPassword } = req.body;

    const [admin, entreprise, enseignant, etudiant] = await Promise.all([
      prisma.admin.findFirst({ where: { id: userId } }),
      prisma.entreprise.findFirst({ where: { id: userId } }),
      prisma.enseignant.findFirst({ where: { id: userId } }),
      prisma.etudiant.findFirst({ where: { id: userId } }),
    ]);

    let user = admin || entreprise || enseignant || etudiant;
    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    const oldIsCorrect = bcrypt.compareSync(oldPassword, user.password);
    if (!oldIsCorrect) {
      return res.status(401).json({ error: "Ancien mot de passe incorrect" });
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    await prisma[user.role.toLowerCase()].update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    res.status(200).json({ message: "Mot de passe modifié avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MOT DE PASSE OUBLIE
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await prisma.etudiant.findFirst({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "10m" });
    const resetUrl = `http://localhost:3000/reset-password/${token}`;

    await sendEmail({
      email: user.email,
      subject: "Mot de passe oublié ?",
      message: `Suivez ce lien pour réinitialiser votre mot de passe : ${resetUrl} (valide pendant 10 minutes seulement)`,
    });

    res.status(200).json({ message: "Email envoyé" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// RESET PASSWORD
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
    req.body.password = password;

    res.locals.resetSuccess = true;
    return this.login(req, res, next);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATION ENTREPRISE
exports.createEntreprise = async (req, res) => {
  try {
    const { nom, email, password } = req.body;
    const entreprise = await prisma.entreprise.create({
      data: {
        nom,
        email,
        password: bcrypt.hashSync(password, 10),
      },
    });

    await sendEmail({
      email: email,
      subject: "Compte E-project",
      message: `L'école supérieure en informatique de Sidi Bel Abbes vous souhaite la bienvenue et vous donne la possibilité de déposer des sujets de projet de fin d'études sur sa plateforme E-project.
Veuillez vous connecter grâce aux coordonnées ci-dessous et CHANGER VOTRE MOT DE PASSE.
Email : ${email}
Mot de passe : ${password}`,
    });

    res.status(200).json({ message: "Entreprise créée et email envoyé" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};