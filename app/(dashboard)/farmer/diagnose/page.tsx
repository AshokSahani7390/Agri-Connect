"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Sparkles, Camera, Thermometer, Droplets } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { runDiagnosisAction } from "@/features/diagnostics/actions";

export default function DiagnosePage() {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null); // Reset result on new upload triggers
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runDiagnosis = async () => {
    if (!image) return;
    setAnalyzing(true);
    setError(null);
    try {
      const res = await runDiagnosisAction(image);
      if (res.error) {
        setError(res.error);
      } else {
        setResult(res);
      }
    } catch (err) {
      setError("AI Analysis encountered an error thresholds.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Crop Doctor</h1>
        <p className="text-xs text-gray-500">Upload a photo to detect diseases and symptoms utilizing AI Vision parameters.</p>
      </div>

      {error && (
        <div className="flex bg-red-100 text-red-900 p-3 rounded-xl text-xs font-bold border border-red-200">
           {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Column */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Upload Crop Image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-green-600/50 transition-colors cursor-pointer relative group">
              <input 
                type="file" 
                accept="image/*" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleFileChange} 
              />
              
              {image ? (
                <img src={image} alt="Preview" className="h-48 w-full object-cover rounded-xl" />
              ) : (
                <div className="space-y-2">
                  <div className="bg-gray-50 p-4 rounded-full inline-block group-hover:bg-green-50 transition-colors">
                     <Camera className="h-6 w-6 text-gray-400 group-hover:text-green-700" />
                  </div>
                  <p className="text-sm font-bold text-gray-900">Drag & Drop or Click to Upload</p>
                  <p className="text-xs text-gray-400">Supports JPG, PNG up to 5MB</p>
                </div>
              )}
            </div>

            <Button 
              className="w-full bg-green-700 hover:bg-green-800" 
              disabled={!image || analyzing}
              onClick={runDiagnosis}
            >
              {analyzing ? (
                <>
                  <Sparkles className="h-4 w-4 mr-1.5 animate-spin" />
                  Analyzing Tissue Metrics...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-1.5" />
                  Run AI Diagnosis
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Column */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-gray-100 shadow-sm h-full flex flex-col">
                <CardHeader className="p-6 bg-red-50/50 border-b border-red-50">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-base font-bold text-red-900">{result.condition}</CardTitle>
                    <span className="px-2.5 py-0.5 bg-red-100 text-red-800 rounded-full text-xs font-bold">{result.urgency} Urgency</span>
                  </div>
                  <p className="text-xs text-red-700 mt-1">AI Confidence: {result.confidence}</p>
                </CardHeader>
                <CardContent className="p-6 space-y-4 flex-grow flex flex-col">
                    <div>
                      <h4 className="text-xs font-bold text-gray-700 mb-2">Detected Symptoms:</h4>
                      <ul className="space-y-1.5">
                        {result.symptoms.map((s: string, i: number) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start">
                             <div className="h-1.5 w-1.5 bg-gray-400 rounded-full mt-1 mr-1.5 flex-shrink-0" />
                             {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex-grow">
                      <h4 className="text-xs font-bold text-green-800 mb-2 uppercase tracking-wide">Suggested Treatment:</h4>
                      <ul className="space-y-2">
                        {result.treatment.map((t: string, i: number) => (
                          <li key={i} className="text-xs text-green-700 flex items-start bg-green-50/50 p-2 rounded-lg">
                             <CheckIcon className="h-3.5 w-3.5 text-green-700 mr-2 mt-0.5" />
                             {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {!result && !analyzing && (
             <Card className="border-gray-100 shadow-sm flex items-center justify-center text-center h-full border-dashed">
                <CardContent>
                  <p className="text-xs text-gray-400">Diagnosis sheet will appear here after visual analysis trigger thresholds sets flawlessly.</p>
                </CardContent>
             </Card>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 6L9 17l-5-5"></path></svg>
  )
}
