import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // List Presets
  app.get(api.presets.list.path, async (req, res) => {
    const presets = await storage.getPresets();
    res.json(presets);
  });

  // Create Preset
  app.post(api.presets.create.path, async (req, res) => {
    try {
      const input = api.presets.create.input.parse(req.body);
      const preset = await storage.createPreset(input);
      res.status(201).json(preset);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Delete Preset
  app.delete(api.presets.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    
    // Check if exists first (optional but good practice)
    // For simplicity in this lightweight app, we'll just try to delete
    await storage.deletePreset(id);
    res.status(204).send();
  });

  return httpServer;
}

// Seed function to populate some initial data
async function seedDatabase() {
  const existingPresets = await storage.getPresets();
  if (existingPresets.length === 0) {
    await storage.createPreset({ name: "Pomodoro", duration: 25 * 60 });
    await storage.createPreset({ name: "Short Break", duration: 5 * 60 });
    await storage.createPreset({ name: "Boiled Egg", duration: 3 * 60 });
    console.log("Database seeded with default presets");
  }
}

// Call seed on startup (async, doesn't block server start)
seedDatabase().catch(console.error);
