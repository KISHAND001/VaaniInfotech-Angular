export interface Product { id: number; name: string; category: string; brand: string; description: string; icon: string; imageUrl: string; }
export interface ServiceItem { id: number; category: string; title: string; description: string; icon: string; }
export interface ContactRequest { fullName: string; email: string; phone?: string; subject: string; message: string; }
