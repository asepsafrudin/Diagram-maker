/**
 * Import Dialog Component
 * Modal untuk upload file JSON atau paste text
 * 
 * Design: Enterprise Sophistication
 * - Glassmorphism modal
 * - Tab interface (Upload / Paste)
 * - Real-time validation
 * - Error handling
 */

import { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, ClipboardPaste } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImport: (jsonData: any) => Promise<void>;
  isLoading?: boolean;
}

export default function ImportDialog({
  open,
  onOpenChange,
  onImport,
  isLoading = false,
}: ImportDialogProps) {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setError(null);
      const text = await file.text();
      const data = JSON.parse(text);
      setJsonText(JSON.stringify(data, null, 2));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError(`File error: ${err instanceof Error ? err.message : 'Invalid JSON'}`);
    }
  };

  const handlePaste = async () => {
    try {
      setError(null);
      const text = await navigator.clipboard.readText();
      const data = JSON.parse(text);
      setJsonText(JSON.stringify(data, null, 2));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError(`Paste error: ${err instanceof Error ? err.message : 'Invalid JSON in clipboard'}`);
    }
  };

  const handleImport = async () => {
    try {
      setError(null);
      if (!jsonText.trim()) {
        setError('JSON text is empty');
        return;
      }

      const data = JSON.parse(jsonText);
      await onImport(data);
      
      // Reset on success
      setJsonText('');
      onOpenChange(false);
    } catch (err) {
      setError(`Import error: ${err instanceof Error ? err.message : 'Invalid JSON'}`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl glass glass-lg">
        <DialogHeader>
          <DialogTitle>Import JSON Diagram</DialogTitle>
          <DialogDescription>
            Upload a JSON file or paste JSON text to create a diagram
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="paste" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="paste" className="gap-2">
              <ClipboardPaste className="w-4 h-4" />
              Paste JSON
            </TabsTrigger>
            <TabsTrigger value="upload" className="gap-2">
              <Upload className="w-4 h-4" />
              Upload File
            </TabsTrigger>
          </TabsList>

          {/* Paste Tab */}
          <TabsContent value="paste" className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">JSON Content</label>
              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                placeholder='Paste your JSON here... e.g., {"struktur_organisasi_lengkap": {...}}'
                className={cn(
                  'w-full h-64 p-3 rounded-lg font-mono text-sm',
                  'bg-white/50 dark:bg-slate-800/50',
                  'border border-slate-200 dark:border-slate-700',
                  'focus:outline-none focus:ring-2 focus:ring-primary',
                  'resize-none'
                )}
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handlePaste}
                className="flex-1"
                disabled={isLoading}
              >
                <ClipboardPaste className="w-4 h-4 mr-2" />
                Paste from Clipboard
              </Button>
            </div>
          </TabsContent>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-4">
            <div
              className={cn(
                'border-2 border-dashed rounded-lg p-8',
                'flex flex-col items-center justify-center gap-3',
                'bg-white/30 dark:bg-slate-800/30',
                'border-slate-300 dark:border-slate-600',
                'hover:bg-white/50 dark:hover:bg-slate-800/50',
                'transition-all duration-200 ease-out',
                'cursor-pointer'
              )}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 text-primary" />
              <div className="text-center">
                <p className="font-medium text-sm">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">JSON files only</p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Upload JSON file"
            />
          </TabsContent>
        </Tabs>

        {/* Error Message */}
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30">
            <p className="text-sm text-destructive font-medium">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/30">
            <p className="text-sm text-accent font-medium">JSON loaded successfully!</p>
          </div>
        )}

        {/* JSON Preview */}
        {jsonText && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase">
              Preview
            </label>
            <div className="max-h-32 overflow-y-auto p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap break-words">
                {jsonText.substring(0, 500)}
                {jsonText.length > 500 && '...'}
              </pre>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleImport}
            disabled={!jsonText.trim() || isLoading}
            className="bg-primary hover:bg-primary/90"
          >
            {isLoading ? 'Importing...' : 'Import'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
