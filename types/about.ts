export interface AboutData {
  id: number;
  title: string;
  description: string;
  image: string | File | undefined;
}

export interface AddEditAboutusProps {
  editing?: AboutData | null;
  imagePreview: string | null;
  setImagePreview: (value: string | null) => void;
  setUpdate: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess: (item: AboutData) => void;
  onClose: () => void;
}
