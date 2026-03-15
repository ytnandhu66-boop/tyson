
import React, { useState, useRef } from 'react';
import { editCoupleImage } from '../services/geminiService';

const ImageEditor: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        setSelectedFile(readerEvent.target?.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!selectedFile || !editPrompt.trim() || loading) return;

    setLoading(true);
    try {
      const result = await editCoupleImage(selectedFile, mimeType, editPrompt);
      setEditedImage(result);
    } catch (error) {
      console.error(error);
      alert('Failed to edit image. Try a simpler prompt?');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "Add a retro romantic filter",
    "Make it look like an oil painting",
    "Add cherry blossoms falling in the air",
    "Change the background to a starry night",
    "Add a golden heart frame"
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-pink-50 p-6 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-romantic text-pink-600">Memory Editor</h2>
          <p className="text-sm text-gray-500">Transform your couple photos into works of art.</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-pink-100 text-pink-600 hover:bg-pink-200 px-4 py-2 rounded-full text-sm font-bold transition-colors"
        >
          {selectedFile ? 'Change Photo' : 'Upload Photo'}
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preview Area */}
        <div className="flex flex-col gap-4">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Original / Edit Preview</label>
          <div className="aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden border-2 border-dashed border-gray-200 flex items-center justify-center relative">
            {editedImage ? (
              <img src={editedImage} alt="Edited" className="w-full h-full object-contain animate-in fade-in duration-500" />
            ) : selectedFile ? (
              <img src={selectedFile} alt="Selected" className="w-full h-full object-contain" />
            ) : (
              <div className="text-center p-6 space-y-2">
                <span className="text-4xl grayscale">📸</span>
                <p className="text-sm text-gray-400">Upload a photo to start editing</p>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-pink-600 font-bold">Applying magic...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6 flex flex-col justify-center">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Editing Prompt</label>
            <textarea 
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder="How should we change this photo? e.g. 'Add a soft glow and roses around us'"
              className="w-full bg-pink-50 border border-pink-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200 h-32 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Quick Ideas</label>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => setEditPrompt(p)}
                  className="text-[10px] bg-white border border-pink-100 text-pink-500 px-3 py-1.5 rounded-full hover:bg-pink-50 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleEdit}
            disabled={!selectedFile || !editPrompt || loading}
            className="w-full py-4 rounded-2xl bg-pink-600 text-white font-bold shadow-lg hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Apply Changes
          </button>
          
          {editedImage && (
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = editedImage;
                link.download = 'edited-valentine-memory.png';
                link.click();
              }}
              className="w-full py-4 rounded-2xl border-2 border-pink-600 text-pink-600 font-bold hover:bg-pink-50 transition-all"
            >
              Download Edited Image
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
