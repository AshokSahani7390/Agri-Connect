"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { motion, AnimatePresence } from "framer-motion";

import { runDiagnosisAction } from "@/features/diagnostics/actions";

export default function PublicDiagnosePage() {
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
        setResult(null);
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
      setError("Failed to run diagnosis. triggers.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <Section className="pt-32 min-h-screen bg-gray-50/30">
      <Container>
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-gray-900">AI Crop Doctor</h1>
            <p className="text-sm text-gray-500 mt-2">Test our open-source Visual Diagnosis feature directly from your browser speeds.</p>
          </div>

          {error && (
            <div className="flex bg-red-50 text-red-800 p-4 rounded-xl text-xs font-bold border border-red-100">
               {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload Column */}
            <Card className="border-gray-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-bold">Upload Photo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-green-600/50 transition-colors cursor-pointer relative group">
                  <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
                  {image ? (
                    <img src={image} alt="Preview" className="h-48 w-full object-cover rounded-xl" />
                  ) : (
                    <div className="space-y-2">
                      <div className="bg-gray-50 p-4 rounded-full inline-block group-hover:bg-green-50 transition-colors">
                        <Camera className="h-6 w-6 text-gray-400 group-hover:text-green-700" />
                      </div>
                      <p className="text-sm font-bold text-gray-900">Upload Image</p>
                    </div>
                  )}
                </div>

                <Button className="w-full bg-green-700 hover:bg-green-800" disabled={!image || analyzing} onClick={runDiagnosis}>
                  {analyzing ? (
                    <>
                      <Sparkles className="h-4 w-4 mr-1.5 animate-spin" />
                      Analyzing Tissue Metrics...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-1.5" />
                      Diagnose Symptoms
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Result Column */}
            <AnimatePresence>
              {result && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Card className="border-gray-100 shadow-sm h-full flex flex-col">
                    <CardHeader className="p-6 bg-red-50/50 border-b border-red-50">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-base font-bold text-red-900">{result.condition}</CardTitle>
                        <span className="px-2.5 py-0.5 bg-red-100 text-red-800 rounded-full text-xs font-bold">{result.urgency}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold text-gray-700 mb-2">Detected Symptoms:</h4>
                          <ul className="space-y-1">
                            {result.symptoms.map((s: string, i: number) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start">
                                 <div className="h-1.5 w-1.5 bg-gray-400 rounded-full mt-1 mr-1.5 flex-shrink-0" />
                                 {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-4 border-t border-gray-100">
                          <h4 className="text-xs font-bold text-green-800 mb-2">Suggested Treatment:</h4>
                          <ul className="space-y-1.5">
                            {result.treatment.map((t: string, i: number) => (
                              <li key={i} className="text-xs text-green-700 flex bg-green-50/50 p-1.5 rounded-lg">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
