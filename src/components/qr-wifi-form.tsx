"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Props = {
  onDataChange: (data: string) => void;
};

const wifiSchema = z.object({
  ssid: z.string().min(1, "El nombre de la red (SSID) es requerido"),
  password: z.string().optional(),
  encryption: z.enum(["WPA", "WEP", "nopass"]),
});

type WifiData = z.infer<typeof wifiSchema>;

export const defaultValues: WifiData = {
  ssid: "NombreDeTuWiFi",
  password: "TuContraseña",
  encryption: "WPA",
};

export const formatWifi = (data: WifiData): string => {
  return `WIFI:S:${data.ssid};T:${data.encryption};P:${data.password || ""};;`;
};

export function QrWifiForm({ onDataChange }: Props) {
  const form = useForm<WifiData>({
    resolver: zodResolver(wifiSchema),
    defaultValues,
    mode: "onBlur"
  });
  const { toast } = useToast();

  const watchedValues = form.watch();

  useEffect(() => {
    const wifiString = formatWifi(watchedValues);
    onDataChange(wifiString);
  }, [watchedValues, onDataChange]);

  const onSubmit = (data: WifiData) => {
    const wifiString = formatWifi(data);
    onDataChange(wifiString);
    toast({
      title: "QR Actualizado",
      description: "El código QR de WiFi se ha actualizado.",
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Card className="border-none shadow-none">
          <CardHeader>
            <CardTitle>Conexión WiFi</CardTitle>
            <CardDescription>Genera un QR para conectarse a una red WiFi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="ssid"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la red (SSID)</FormLabel>
                  <FormControl>
                    <Input placeholder="NombreDeTuWiFi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="TuContraseña" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="encryption"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Cifrado</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un tipo de cifrado" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="WPA">WPA/WPA2</SelectItem>
                      <SelectItem value="WEP">WEP</SelectItem>
                      <SelectItem value="nopass">Sin contraseña</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        <div className="px-6">
          <Button type="submit" className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Generar / Actualizar QR
          </Button>
        </div>
      </form>
    </Form>
  );
}
