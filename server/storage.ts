// No storage needed for static pitch deck presentation
// All slide data is defined client-side in client/src/data/slides.tsx

export interface IStorage {
  // Add storage methods here if analytics or tracking is needed
}

export class MemStorage implements IStorage {
  constructor() {
    // No initialization needed for static presentation
  }
}

export const storage = new MemStorage();
