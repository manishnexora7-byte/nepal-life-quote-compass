import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^(\+977[- ]?)?9[678]\d{8}$/, "Enter a valid Nepal mobile (e.g. 98XXXXXXXX)"),
  email: z.string().trim().email("Invalid email").max(255).optional().or(z.literal("")),
  category: z.string().trim().min(1, "Select a category").max(80),
  preferred_time: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  source: z.enum(["contact_form", "plan_modal"]).default("contact_form"),
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      category: data.category,
      preferred_time: data.preferred_time || null,
      message: data.message || null,
      source: data.source,
    });
    if (error) {
      console.error(error);
      throw new Error("Could not save your request. Please try again.");
    }
    return { ok: true };
  });
