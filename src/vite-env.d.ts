/// <reference types="vite/client" />

interface Window {
  VG_CONFIG?: {
    ID: string;
    region: string;
    render: string;
    stylesheets: string[];
  };
  VG_OPEN_WIDGET?: () => void;
}
