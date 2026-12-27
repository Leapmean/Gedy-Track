import Clay from "../asset/ActivityImg/clay.jpg";
import Flower from "../asset/ActivityImg/flower.jpg";
import Painting from "../asset/ActivityImg/paint2.jpg";
import { Palette, TreePine, Flower2, UtensilsCrossed, BookOpen } from "lucide-react";

export const recommendedActivity = [
  {
    id: "clayImg",
    title: "Clay Crafting",
    category: "Creativity",
    minutes: 120,
    text: "Shape, mold, and create your own unique clay artwork. Enjoy the relaxing process of turning simple clay into something special.",
    image: Clay,
    alt: "Hands shaping and crafting a piece of clay",
    fallback: "bg-butter",
  },
  {
    id: "flower-design",
    title: "Flower Design Session",
    category: "Creativity",
    minutes: 90,
    text: "Explore your creativity by arranging beautiful flowers into your own floral design. Mix colors, textures, and blooms to create something lovely.",
    image: Flower,
    alt: "Beautiful flowers arranged in a creative floral design",
    fallback: "bg-peach",
  },
  {
    id: "painting",
    title: "Painting Session",
    category: "Creativity",
    minutes: 75,
    text: "Take a moment to relax and express yourself through colors and brushstrokes. Create your own artwork and enjoy the freedom of painting.",
    image: Painting,
    alt: "Painting artwork with brushes and colorful paints",
    fallback: "bg-sage-soft",
  },
];

export const interest = [
  { 
    name: "Creativity",
    text: "Painting, crochet, photography",
    Icon: Palette,
    iconBg: "bg-butter" 
  },
  { 
    name: "Outdoor",
    text: "Gardening, hiking, cycling", 
    Icon: TreePine, 
    iconBg: "bg-orange/25"
  },
  { 
    name: "Wellness", 
    text: "Morning yoga, mindful rest", 
    Icon: Flower2, 
    iconBg: "bg-yellow"
  },
  { 
    name: "Food & Cooking", 
    text: "Sourdough baking, seasonal meals", 
    Icon: UtensilsCrossed, 
    iconBg: "bg-leaf"
  },
  { 
    name: "Learning", 
    text: "Deep reading, quiet study", 
    Icon: BookOpen, 
    iconBg: "bg-sand"
  },
];