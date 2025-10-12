'use client';

import { useState } from 'react';
import VideoUploader from '@/components/VideoUploader';
import { Video, FileText } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';


export default function Home() {
  const [result, setResult] = useState<any>(null);

  const handleUploadComplete = (data: any) => {
    setResult(data);
  };

  const downloadVideo = () => {
    window.open(`http://localhost:8000${result.video_url}`, '_blank');
  };

  const downloadCSV = () => {
    window.open(`http://localhost:8000${result.csv_url}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Pose Estimation Studio
          </h1>
          <p className="text-xl text-gray-600">
            Upload your video and get AI-powered pose analysis
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <VideoUploader onUploadComplete={handleUploadComplete} />
        </div>

        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Processing Complete! 🎉
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Statistics</h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Total Frames:</dt>
                    <dd className="font-medium">{result.stats.total_frames}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Landmarks Extracted:</dt>
                    <dd className="font-medium">{result.stats.landmarks_extracted}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">FPS:</dt>
                    <dd className="font-medium">{result.stats.fps}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Resolution:</dt>
                    <dd className="font-medium">{result.stats.resolution}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-4">
                <button
                  onClick={downloadVideo}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Video className="w-5 h-5" />
                  Download Processed Video
                </button>

                <button
                  onClick={downloadCSV}
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  Download CSV Landmarks
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}