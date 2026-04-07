import { API_URL } from "@/constants"; 
import { Category } from "@/models/category.model";

// Function that allows connection to the backend database through the endpoint and returns information through the data.
export async function getAllCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${API_URL}/api/categories`,{
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if(!response) {
      throw new Error("Error al obtener las categorías");
    }

    const categoriesResponse = await response.json();


    return categoriesResponse.data || []

  } catch (error) {
    console.error("Error fetching current category:", error);
    throw error
  }
}

// Permite encontrar la informacion de categories de manera personalizada
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
      const categories = await getAllCategories()

      const category = categories.find((cat) => cat.slug === slug);
      
      return (category || null);
    };

