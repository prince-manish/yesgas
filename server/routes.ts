import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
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

  app.post(api.bookings.create.path, async (req, res) => {
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking(input);
      res.status(201).json(booking);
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

  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  // Seed data if empty
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await storage.createProduct({
      name: "12kg Domestic Cylinder",
      description: "Standard domestic LPG cylinder for home cooking needs. Safe and reliable.",
      capacity: "12kg",
      type: "domestic",
      imageUrl: "https://images.unsplash.com/photo-1585203306660-3153d162a05d?auto=format&fit=crop&q=80&w=800", // Placeholder
    });
    await storage.createProduct({
      name: "15kg Domestic Cylinder",
      description: "Extra capacity for larger families. Long-lasting performance.",
      capacity: "15kg",
      type: "domestic",
      imageUrl: "https://images.unsplash.com/photo-1624823183490-e506634591a2?auto=format&fit=crop&q=80&w=800",
    });
    await storage.createProduct({
      name: "17kg Commercial Cylinder",
      description: "Ideal for small restaurants, canteens, and food stalls.",
      capacity: "17kg",
      type: "commercial",
      imageUrl: "https://images.unsplash.com/photo-1533630263628-98e3b12330f6?auto=format&fit=crop&q=80&w=800",
    });
    await storage.createProduct({
      name: "33kg Industrial Cylinder",
      description: "Heavy-duty supply for hotels, industries, and large kitchens.",
      capacity: "33kg",
      type: "commercial",
      imageUrl: "https://images.unsplash.com/photo-1620647895475-69676e102602?auto=format&fit=crop&q=80&w=800",
    });
  }

  return httpServer;
}
