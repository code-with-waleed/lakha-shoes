'use client';

import { useState, useEffect } from 'react';
import { Product, ProductImage, ProductVariant } from './products';

const ADMIN_KEY = 'lakha-admin-products';
const AUTH_KEY = 'lakha-admin-auth';

export function getAdminProducts(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(ADMIN_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function saveAdminProducts(products: Product[]) {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(products));
}

export function addAdminProduct(product: Product) {
  const products = getAdminProducts();
  products.push(product);
  saveAdminProducts(products);
  return products;
}

export function updateAdminProduct(id: string, updates: Partial<Product>) {
  const products = getAdminProducts();
  const idx = products.findIndex(p => p.id === id);
  if (idx >= 0) {
    products[idx] = { ...products[idx], ...updates };
    saveAdminProducts(products);
  }
  return products;
}

export function deleteAdminProduct(id: string) {
  const products = getAdminProducts().filter(p => p.id !== id);
  saveAdminProducts(products);
  return products;
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(AUTH_KEY) === 'true';
}

export function adminLogin(password: string): boolean {
  if (password === 'lakha123') {
    localStorage.setItem(AUTH_KEY, 'true');
    return true;
  }
  return false;
}

export function adminLogout() {
  localStorage.removeItem(AUTH_KEY);
}

export function generateId(): string {
  return 'ADM-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
}
