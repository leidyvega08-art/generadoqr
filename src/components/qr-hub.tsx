"use client";

import React, { useState, useEffect, useRef } from "react";
import QRCodeStyling, { type Options as QRCodeOptions, type FileExtension } from "qr-code-styling";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { QrUrlForm } from "./qr-url-form";
import { QrVcardForm, formatVCard, defaultValues as vCardDefaultValues } from "./qr-vcard-form";
import { QrWifiForm, formatWifi, defaultValues as wifiDefaultValues } from "./qr-wifi-form";
import { QrStyleOptions } from "./qr-style-options";
import { useToast } from "@/hooks/use-toast";

const defaultOptions: QRCodeOptions = {
  width: 300,
  height: 300,
  type: 'svg',
  data: "https://firebasestudio.com",
  image: "",
  dotsOptions: {
    color: "#3F51B5",
    type: "rounded",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
  cornersSquareOptions: {
    color: "#3F51B5",
    type: "extra-rounded",
  },
  cornersDotOptions: {
    color: "#3F51B5",
    type: "dot",
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 5,
    imageSize: 0.4
  },
};

export function QrHub() {
  const [options, setOptions] = useState<QRCodeOptions>(defaultOptions);
  const [qrInstance, setQrInstance] = useState<QRCodeStyling | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!ref.current) return;
    const qrCode = new QRCodeStyling(options);
    setQrInstance(qrCode);
    ref.current.innerHTML = "";
    qrCode.append(ref.current);
  }, []);

  const updateQrCode = (newOptions: Partial<QRCodeOptions>) => {
    const updatedOptions = { ...options, ...newOptions };
    setOptions(updatedOptions);
    if (qrInstance) {
      qrInstance.update(updatedOptions);
    }
  };

  const onDataChange = (data: string) => {
    updateQrCode({ data });
  };
  
  const onStyleChange = (newStyles: Partial<QRCodeOptions>) => {
    updateQrCode(newStyles);
  };
  
  const onDownload = (extension: FileExtension) => {
    if (!qrInstance) return;
    qrInstance.download({ name: "qr-code", extension });
  };
  
  const onShare = async () => {
    if (!qrInstance) return;
    try {
      const blob = await qrInstance.getRawData("png");
      if (blob) {
        const file = new File([blob], "qr-code.png", { type: "image/png" });
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Código QR",
            text: "Mira este código QR que generé con QR Hub",
          });
        } else {
          toast({
            title: "No se puede compartir",
            description: "La función de compartir archivos no es compatible con este navegador.",
            variant: "destructive",
          })
        }
      }
    } catch (error) {
      console.error("Error al compartir:", error);
      toast({
        title: "Error",
        description: "Ocurrió un error al intentar compartir.",
        variant: "destructive",
      })
    }
  };

  const handleTabChange = (value: string) => {
    if (value === 'url') {
      onDataChange("https://firebasestudio.com");
    } else if (value === 'vcard') {
      onDataChange(formatVCard(vCardDefaultValues));
    } else if (value === 'wifi') {
      onDataChange(formatWifi(wifiDefaultValues));
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 sm:p-6">
      <div className="lg:col-span-1 space-y-6">
        <Tabs defaultValue="url" onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="url">URL/Texto</TabsTrigger>
            <TabsTrigger value="vcard">vCard</TabsTrigger>
            <TabsTrigger value="wifi">WiFi</TabsTrigger>
          </TabsList>
          <TabsContent value="url">
            <QrUrlForm onDataChange={onDataChange} />
          </TabsContent>
          <TabsContent value="vcard">
            <QrVcardForm onDataChange={onDataChange} />
          </TabsContent>
          <TabsContent value="wifi">
            <QrWifiForm onDataChange={onDataChange} />
          </TabsContent>
        </Tabs>
        
        <QrStyleOptions options={options} onStyleChange={onStyleChange} />
      </div>

      <div className="lg:col-span-2 flex flex-col items-center justify-center bg-muted/50 dark:bg-muted/20 rounded-lg p-6 space-y-6 min-h-[450px]">
        <div ref={ref} className="transition-all duration-300 ease-in-out" />
        <div className="flex flex-wrap items-center justify-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Download className="mr-2 h-4 w-4" />
                Descargar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onDownload("png")}>PNG</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDownload("jpeg")}>JPG</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDownload("svg")}>SVG</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" onClick={onShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Compartir
          </Button>
        </div>
      </div>
    </div>
  );
}
