const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Profile = require("../models/profile");

// User + Profile yaratish
router.post("/users", async (req, res) => {
  try {
    // 1. Profil yaratamiz
    const profile = await Profile.create(req.body.profile);

    // 2. User yaratamiz va profilega bog‘laymiz
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      profile: profile._id
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// User va Profilni olish (populate bilan)
router.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("profile");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Profilni yangilash
router.put("/profiles/:id", async (req, res) => {
  try {
    const updated = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Profilni o‘chirish va Userni tozalash
router.delete("/profiles/:id", async (req, res) => {
  try {
    const profileId = req.params.id;

    // Profilni o‘chiramiz
    await Profile.findByIdAndDelete(profileId);

    // Userdan profileId ni olib tashlaymiz
    await User.updateMany({ profile: profileId }, { $unset: { profile: "" } });

    res.json({ message: "Profil ochirildi va User tozalandi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
