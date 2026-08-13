export interface URLFormProps {
  onAddUrl: (url: string) => Promise<void>;
  isLoading: boolean;
}

export interface URLListProps {
  urls: Array<{
    id: string;
    longUrl: string;
    shortUrl: string;
  }>;
  onDeleteUrl: (id: string) => Promise<void>;
}

export interface AlertProps {
  message: string;
  onDismiss?: () => void;
  type?: "error" | "success" | "info";
}
