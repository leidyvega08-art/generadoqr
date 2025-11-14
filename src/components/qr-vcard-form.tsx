"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { ScrollArea } from "./ui/scroll-area";
import { Textarea } from "./ui/textarea";

type Props = {
  onDataChange: (data: string) => void;
};

export function QrVcardForm({ onDataChange }: Props) {
  const vCardSchema = z.object({
    firstName: z.string().min(1, "El nombre es requerido"),
    lastName: z.string().optional(),
    organization: z.string().optional(),
    title: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email({ message: "Email inválido" }).optional().or(z.literal('')),
    website: z.string().url({ message: "URL inválida" }).optional().or(z.literal('')),
    address: z.string().optional(),
    city: z.string().optional(),
    zip: z.string().optional(),
    country: z.string().optional(),
  });

  type VCardData = z.infer<typeof vCardSchema>;

  const defaultValues: VCardData = {
    firstName: "John",
    lastName: "Doe",
    organization: "Firebase Studio",
    title: "Developer",
    phone: "+11234567890",
    email: "john.doe@example.com",
    website: "https://firebasestudio.com",
    address: "123 Main St",
    city: "Anytown",
    zip: "12345",
    country: "USA",
  };

  const form = useForm<VCardData>({
    resolver: zodResolver(vCardSchema),
    defaultValues,
    mode: "onChange"
  });

  const formatVCard = (data: VCardData): string => {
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
    vCardString += "END:VCARD";
    return vCardString;
  }

  useEffect(() => {
    const subscription = form.watch((values) => {
      onDataChange(formatVCard(values as VCardData));
    });
    // Set initial value
    onDataChange(formatVCard(form.getValues()));
    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, onDataChange]);
  
  return (
    <Form {...form}>
      <form>
        <Card className="border-none shadow-none">
          <CardHeader>
            <CardTitle>vCard</CardTitle>
            <CardDescription>Crea un QR con tu información de contacto.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>Nombre</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Apellido</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <FormField control={form.control} name="organization" render={({ field }) => ( <FormItem><FormLabel>Organización</FormLabel><FormControl><Input placeholder="Tu empresa" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="title" render={({ field }) => ( <FormItem><FormLabel>Cargo</FormLabel><FormControl><Input placeholder="Tu cargo" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>Teléfono</FormLabel><FormControl><Input placeholder="+1 123 456 7890" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="email@example.com" {...field} /></FormControl><FormMessage /></FormMessage> )} />
                <FormField control={form.control} name="website" render={({ field }) => ( <FormItem><FormLabel>Sitio Web</FormLabel><FormControl><Input placeholder="https://example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Dirección</FormLabel><FormControl><Textarea placeholder="123 Calle Falsa" {...field} /></FormControl><FormMessage /></FormMessage> )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="city" render={({ field }) => ( <FormItem><FormLabel>Ciudad</FormLabel><FormControl><Input placeholder="Springfield" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="zip" render={({ field }) => ( <FormItem><FormLabel>Cód. Postal</FormLabel><FormControl><Input placeholder="12345" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <FormField control={form.control} name="country" render={({ field }) => ( <FormItem><FormLabel>País</FormLabel><FormControl><Input placeholder="EE. UU." {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
