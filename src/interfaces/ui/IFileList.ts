export interface IFileList {
  files: File[];
  onRemove: (index: number) => void;
  onClear?: () => void;
  disabled?: boolean;
}
