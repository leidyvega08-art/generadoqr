"use client";

import React, { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Upload, X, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Options as QRCodeOptions } from "qr-code-styling";

type Props = {
  setQrOptions: React.Dispatch<React.SetStateAction<QRCodeOptions>>;
};

const vCardSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().optional(),
  photo: z.string().optional(),
  organization: z.string().optional(),
  title: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email({ message: "Email inválido" }).optional().or(z.literal('')),
  website: z.string().url({ message: "URL inválida" }).optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  zip: z.string().optional(),
  country: z.string().optional(),
  linkedin: z.string().url({ message: "URL de LinkedIn inválida" }).optional().or(z.literal('')),
  twitter: z.string().url({ message: "URL de Twitter inválida" }).optional().or(z.literal('')),
  instagram: z.string().url({ message: "URL de Instagram inválida" }).optional().or(z.literal('')),
  facebook: z.string().url({ message: "URL de Facebook inválida" }).optional().or(z.literal('')),
});

type VCardData = z.infer<typeof vCardSchema>;

export const defaultValues: VCardData = {
  firstName: "John",
  lastName: "Doe",
  photo: "",
  organization: "Firebase Studio",
  title: "Developer",
  phone: "+11234567890",
  email: "john.doe@example.com",
  website: "https://firebasestudio.com",
  address: "123 Main St",
  city: "Anytown",
  zip: "12345",
  country: "USA",
  linkedin: "",
  twitter: "",
  instagram: "",
  facebook: "",
};

export const formatVCard = (data: VCardData): string => {
  let vCardString = "BEGIN:VCARD\nVERSION:3.0\n";
  vCardString += `N:${data.lastName || ""};${data.firstName}\n`;
  vCardString += `FN:${data.firstName} ${data.lastName || ""}\n`;
  if (data.organization) vCardString += `ORG:${data.organization}\n`;
  if (data.title) vCardString += `TITLE:${data.title}\n`;
  if (data.phone) vCardString += `TEL;TYPE=WORK,VOICE:${data.phone}\n`;
  if (data.email) vCardString += `EMAIL:${data.email}\n`;
  if (data.website) vCardString += `URL:${data.website}\n`;
  if (data.address || data.city || data.zip || data.country) {
    vCardString += `ADR;TYPE=WORK:;;${data.address || ""};${data.city || ""};;${data.zip || ""};${data.country || ""}\n`;
  }
  if (data.photo && data.photo.includes(',')) {
    vCardString += `PHOTO;ENCODING=b;TYPE=JPEG:${data.photo.split(',')[1]}\n`;
  }
  if (data.linkedin) vCardString += `X-SOCIALPROFILE;type=linkedin:${data.linkedin}\n`;
  if (data.twitter) vCardString += `X-SOCIALPROFILE;type=twitter:${data.twitter}\n`;
  if (data.instagram) vCardString += `X-SOCIALPROFILE;type=instagram:${data.instagram}\n`;
  if (data.facebook) vCardString += `X-SOCIALPROFILE;type=facebook:${data.facebook}\n`;

  vCardString += "END:VCARD";
  return vCardString;
};

export function QrVcardForm({ setQrOptions }: Props) {
  const form = useForm<VCardData>({
    resolver: zodResolver(vCardSchema),
    defaultValues,
    mode: "onBlur"
  });
  const photoInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Set initial QR code value when the component mounts
    setQrOptions((prev) => ({ ...prev, data: formatVCard(defaultValues) }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          title: "Archivo demasiado grande",
          description: "La foto no debe pesar más de 1MB.",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        form.setValue("photo", event.target?.result as string, { shouldDirty: true, shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    form.setValue("photo", "", { shouldDirty: true, shouldValidate: true });
    if (photoInputRef.current) {
        photoInputRef.current.value = "";
    }
  };
  
  const onSubmit = (data: VCardData) => {
    const vCardString = formatVCard(data);
    setQrOptions((prev) => ({...prev, data: vCardString}));
    toast({
      title: "QR Actualizado",
      description: "El código QR se ha actualizado con tu información.",
    })
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Card className="border-none shadow-none">
          <CardHeader>
            <CardTitle>vCard</CardTitle>
            <CardDescription>Crea un QR con tu información de contacto.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[350px] pr-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>Nombre</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Apellido</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Foto de perfil (máx 1MB)</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                           <Button type="button" variant="outline" size="sm" onClick={() => photoInputRef.current?.click()}>
                              <Upload className="mr-2 h-4 w-4" />
                              Seleccionar
                          </Button>
                          {field.value && (
                            <div className="flex items-center gap-2">
                              <img src={field.value} alt="Previsualización" className="w-10 h-10 object-contain border rounded-md p-1"/>
                              <Button type="button" variant="ghost" size="icon" onClick={removePhoto}>
                                  <X className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <Input type="file" accept="image/png, image/jpeg" onChange={handlePhotoUpload} ref={photoInputRef} className="hidden"/>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField control={form.control} name="organization" render={({ field }) => ( <FormItem><FormLabel>Organización</FormLabel><FormControl><Input placeholder="Tu empresa" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="title" render={({ field }) => ( <FormItem><FormLabel>Cargo</FormLabel><FormControl><Input placeholder="Tu cargo" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>Teléfono</FormLabel><FormControl><Input placeholder="+1 123 456 7890" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="email@example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="website" render={({ field }) => ( <FormItem><FormLabel>Sitio Web</FormLabel><FormControl><Input placeholder="https://example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Dirección</FormLabel><FormControl><Textarea placeholder="123 Calle Falsa" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="city" render={({ field }) => ( <FormItem><FormLabel>Ciudad</FormLabel><FormControl><Input placeholder="Springfield" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="zip" render={({ field }) => ( <FormItem><FormLabel>Cód. Postal</FormLabel><FormControl><Input placeholder="12345" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <FormField control={form.control} name="country" render={({ field }) => ( <FormItem><FormLabel>País</FormLabel><FormControl><Input placeholder="EE. UU." {...field} /></FormControl><FormMessage /></FormItem> )} />
                 <CardTitle className="text-lg pt-2">Redes Sociales</CardTitle>
                <FormField control={form.control} name="linkedin" render={({ field }) => ( <FormItem><FormLabel>LinkedIn</FormLabel><FormControl><Input placeholder="https://linkedin.com/in/..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="twitter" render={({ field }) => ( <FormItem><FormLabel>Twitter / X</FormLabel><FormControl><Input placeholder="https://twitter.com/..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="instagram" render={({ field }) => ( <FormItem><FormLabel>Instagram</FormLabel><FormControl><Input placeholder="https://instagram.com/..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="facebook" render={({ field }) => ( <FormItem><FormLabel>Facebook</FormLabel><FormControl><Input placeholder="https://facebook.com/..." {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>
            </ScrollArea>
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
