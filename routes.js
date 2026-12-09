const express = require("express");
const router = express.Router();
const pool = require("./db");

// Afficher les membres
router.get("/membres", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, numero, nom, telephone FROM membres ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Calculer les frais de retrait
router.post("/calcul-retrait", (req, res) => {
  const montant = Number(req.body.montant);

  if (!Number.isFinite(montant) || montant <= 0) {
    return res.status(400).json({ message: "Montant invalide" });
  }

  const frais = montant * 0.025;

  res.json({
    montant,
    frais,
    total: montant + frais,
    devise: "CDF"
  });
});

module.exports = router;
