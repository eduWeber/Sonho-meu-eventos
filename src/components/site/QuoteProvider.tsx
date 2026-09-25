import { createContext, useContext, useState, type ReactNode } from "react";
import { QuoteForm } from "./QuoteForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Ctx = { openQuote: (pacote?: unknown) => void };
const QuoteContext = createContext<Ctx>({ openQuote: () => {} });

export const useQuote = () => useContext(QuoteContext);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [pacote, setPacote] = useState<string | undefined>(undefined);

  return (
    <QuoteContext.Provider
      value={{
        openQuote: (p?: unknown) => {
          setPacote(typeof p === "string" ? p : undefined);
          setOpen(true);
        },
      }}
    >
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto rounded-none border-border bg-background sm:max-w-lg">
          <DialogHeader className="text-left">
            <span className="eyebrow">Sonho Meu Eventos</span>
            <DialogTitle className="font-display text-3xl font-light">
              Solicitar orçamento
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {pacote
                ? `Pacote selecionado: ${pacote}. Preencha os dados e continue pelo WhatsApp.`
                : "Preencha os dados e continue a conversa pelo WhatsApp."}
            </DialogDescription>
          </DialogHeader>
          <QuoteForm pacote={pacote} onSent={() => setOpen(false)} />

        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  );
}
