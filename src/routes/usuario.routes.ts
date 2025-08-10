import { Router } from "express";
import { UsuarioRepo } from "../repository/UsuarioRepo";

const router = Router();
const repo = new UsuarioRepo();

router.post("/", async (req, res) => {
  try {
    const user = await repo.add(req.body);
    res.status(201).json(user);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/", async (_req, res) => {
  const list = await repo.list();
  res.json(list);
});

router.get("/:email", async (req, res) => {
  const user = await repo.findByEmail(req.params.email);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado." });
  res.json(user);
});

router.patch("/:email", async (req, res) => {
  try {
    const user = await repo.update(req.params.email, req.body);
    res.json(user);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

router.delete("/:email", async (req, res) => {
  const ok = await repo.remove(req.params.email);
  if (!ok) return res.status(404).json({ error: "Usuário não encontrado." });
  res.status(204).send();
});

export default router;
