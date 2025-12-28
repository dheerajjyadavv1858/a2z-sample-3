
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface NavLink {
  label: string;
  href: string;
}
