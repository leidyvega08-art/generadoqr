"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import React, { useEffect } from "react";
import type { Options as QRCodeOptions } from "qr-code-styling";

type Props = {
  setQrOptions: React.Dispatch<React.SetStateAction<QRCodeOptions>>;
};

const defaultUrl = "https://firebasestudio.com";

export function QrUrlForm({ setQrOptions }: Props) {
  useEffect(() => {
    setQrOptions((prev) => ({...prev, data: defaultUrl}));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const onDataChange = (data: string) => {
    setQrOptions((prev) => ({...prev, data: data || defaultUrl}));
  }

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
            placeholder={defaultUrl}
            onChange={(e) => onDataChange(e.target.value)}
            defaultValue={defaultUrl}
          />
        </div>
      </CardContent>
    </Card>
  );
}
