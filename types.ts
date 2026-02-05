
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: 'Devlog' | 'Insight' | 'Update' | 'Tutorial' | 'Portofolio' | 'Aset';
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
  technicalDetails?: {
    overview: string;
    challenges: string[];
    performance: string;
    complexity: 'Low' | 'Medium' | 'High' | 'Extreme';
  };
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
