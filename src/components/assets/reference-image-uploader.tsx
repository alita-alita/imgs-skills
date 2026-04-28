"use client";

interface ReferenceImageUploaderProps {
  value: string;
  isAnalyzing: boolean;
  onChange: (value: string) => void;
  onAnalyze: () => void;
}

export function ReferenceImageUploader({
  value,
  isAnalyzing,
  onChange,
  onAnalyze
}: ReferenceImageUploaderProps) {
  async function handleUpload(file: File | null) {
    if (file == null) {
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      if (typeof fileReader.result !== "string") {
        return;
      }

      onChange(fileReader.result);
    };

    fileReader.readAsDataURL(file);
  }

  return (
    <div className="mt-5 flex flex-col gap-3">
      <label className="flex flex-col gap-2 text-sm text-stone-300">
        参考图 URL
        <input
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-stone-300">
        上传参考图
        <input
          type="file"
          accept="image/*"
          aria-label="上传参考图"
          className="rounded-2xl border border-dashed border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 file:mr-3 file:rounded-full file:border-0 file:bg-stone-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-stone-900"
          onChange={(event) => handleUpload(event.target.files?.[0] ?? null)}
        />
      </label>
      <button
        type="button"
        className="rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-100 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onAnalyze}
        disabled={isAnalyzing}
      >
        {isAnalyzing ? "分析中..." : "分析参考图"}
      </button>
    </div>
  );
}
