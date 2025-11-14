"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import React, { useEffect } from "react";

type Props = {
  onDataChange: (data: string) => void;
};

export function QrUrlForm({ onDataChange }: Props) {
  useEffect(() => {
    onDataChange("https://firebasestudio.com");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  return (
    <Card className="border-none shadow-none">
      <CardHeader>
        <CardTitle>URL o Texto</CardTitle>
        <CardDescription>Ingresa una URL o cualquier texto para generar tu código QR.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="url" className="sr-only">Tu URL o texto aquí</Label>
          <Input 
            id="url" 
            placeholder="https://firebasestudio.com"
            onChange={(e) => onDataChange(e.target.value)}
            defaultValue="https://firebasestudio.com"
          />
        </div>
      </CardContent>
    </Card>
  );
}
