"use client";

import React, { ChangeEvent, useRef } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Options as QRCodeOptions } from "qr-code-styling";
import { Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Props = {
  options: QRCodeOptions;
  onStyleChange: (newStyles: Partial<QRCodeOptions>) => void;
};

export function QrStyleOptions({ options, onStyleChange }: Props) {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleColorChange = (key: 'dotsOptions' | 'backgroundOptions' | 'cornersSquareOptions' | 'cornersDotOptions', color: string) => {
    onStyleChange({ [key]: { ...options[key], color } });
  };
  
  const handleStyleChange = (key: 'dotsOptions' | 'cornersSquareOptions' | 'cornersDotOptions', type: string) => {
    onStyleChange({ [key]: { ...options[key], type } });
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          title: "Archivo demasiado grande",
          description: "El logo no debe pesar más de 1MB.",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        onStyleChange({ image: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onStyleChange({ image: "" });
    if(logoInputRef.current) {
        logoInputRef.current.value = "";
    }
  };

  return (
    <Accordion type="multiple" defaultValue={["colors"]} className="w-full">
      <AccordionItem value="colors">
        <AccordionTrigger>Colores</AccordionTrigger>
        <AccordionContent className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <Label>Puntos</Label>
            <Input type="color" value={options.dotsOptions?.color} onChange={(e) => handleColorChange('dotsOptions', e.target.value)} className="w-10 h-10 p-1"/>
          </div>
          <div className="flex items-center justify-between">
            <Label>Fondo</Label>
            <Input type="color" value={options.backgroundOptions?.color} onChange={(e) => handleColorChange('backgroundOptions', e.target.value)} className="w-10 h-10 p-1"/>
          </div>
           <div className="flex items-center justify-between">
            <Label>Esquinas</Label>
            <Input type="color" value={options.cornersSquareOptions?.color} onChange={(e) => handleColorChange('cornersSquareOptions', e.target.value)} className="w-10 h-10 p-1"/>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="shapes">
        <AccordionTrigger>Formas</AccordionTrigger>
        <AccordionContent className="space-y-4 pt-2">
          <div>
            <Label>Estilo de Puntos</Label>
            <Select onValueChange={(value) => handleStyleChange('dotsOptions', value)} defaultValue={options.dotsOptions?.type}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Cuadrado</SelectItem>
                <SelectItem value="dots">Puntos</SelectItem>
                <SelectItem value="rounded">Redondeado</SelectItem>
                <SelectItem value="extra-rounded">Extra Redondeado</SelectItem>
                <SelectItem value="classy">Clásico</SelectItem>
                <SelectItem value="classy-rounded">Clásico Redondeado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Estilo de Esquinas</Label>
            <Select onValueChange={(value) => handleStyleChange('cornersSquareOptions', value)} defaultValue={options.cornersSquareOptions?.type}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Cuadrado</SelectItem>
                <SelectItem value="dot">Punto</SelectItem>
                <SelectItem value="extra-rounded">Extra Redondeado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="logo">
        <AccordionTrigger>Logo</AccordionTrigger>
        <AccordionContent className="space-y-4 pt-2">
            <Label>Subir logo (máx 1MB)</Label>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => logoInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Seleccionar archivo
                </Button>
                {options.image && (
                    <Button variant="ghost" size="icon" onClick={removeLogo}>
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>
            <Input type="file" accept="image/png, image/jpeg, image/svg+xml" onChange={handleLogoUpload} ref={logoInputRef} className="hidden"/>
            {options.image && <img src={options.image as string} alt="Logo preview" className="w-16 h-16 object-contain border rounded-md mt-2 p-1"/>}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
