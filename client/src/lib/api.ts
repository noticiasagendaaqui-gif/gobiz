import { apiRequest } from "./queryClient";
import type { Service, Post, Testimonial, InsertContact } from "@shared/schema";

export const api = {
  // Services
  getServices: async (): Promise<Service[]> => {
    const response = await apiRequest("GET", "/api/services");
    return response.json();
  },

  getService: async (id: string): Promise<Service> => {
    const response = await apiRequest("GET", `/api/services/${id}`);
    return response.json();
  },

  // Posts
  getPosts: async (): Promise<Post[]> => {
    const response = await apiRequest("GET", "/api/posts");
    return response.json();
  },

  getPost: async (id: string): Promise<Post> => {
    const response = await apiRequest("GET", `/api/posts/${id}`);
    return response.json();
  },

  // Testimonials
  getTestimonials: async (): Promise<Testimonial[]> => {
    const response = await apiRequest("GET", "/api/testimonials");
    return response.json();
  },

  // Contact
  submitContact: async (contact: InsertContact): Promise<{ message: string; id: string }> => {
    const response = await apiRequest("POST", "/api/contact", contact);
    return response.json();
  }
};
