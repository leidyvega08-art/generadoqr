"use client";

import { useState, useEffect } from "react";

export function AppFooter() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {year || new Date().getFullYear()} QR Hub. Todos los derechos reservados.</p>
        </footer>
    );
}
