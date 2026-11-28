"use client";
import React from "react";
import { AlertTriangle, RefreshCw, LogIn, Trash2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: React.ReactNode;
}
interface State {
  hasError: boolean;
  error: Error | null;
  componentStack: string | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, componentStack: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, componentStack: null };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
    this.setState({ componentStack: info.componentStack || null });
  }

  handleClearCacheAndReload = () => {
    try {
      localStorage.removeItem("cacambago-storage-v2");
      sessionStorage.clear();
    } catch {
      // Ignora erro em navegadores restritos
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background text-foreground px-4 sm:px-6 py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-500">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Algo inesperado aconteceu
          </h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-md leading-relaxed">
            Ocorreu uma falha ao exibir esta tela. Seus dados na nuvem permanecem preservados com segurança. Tente recarregar ou restaurar o cache da sessão.
          </p>

          {this.state.error && (
            <div className="mt-4 max-w-lg w-full text-left space-y-2">
              <pre className="text-xs font-mono bg-card text-muted-foreground p-3.5 rounded-xl border border-border overflow-auto shadow-sm">
                {this.state.error.message || "Erro desconhecido na renderização"}
              </pre>

              {this.state.componentStack && (
                <details className="text-xs text-muted-foreground bg-muted/40 rounded-xl p-3 border border-border/80">
                  <summary className="cursor-pointer font-semibold flex items-center gap-1 select-none text-foreground/80 hover:text-foreground">
                    <ChevronDown className="h-3.5 w-3.5" />
                    Ver detalhes técnicos
                  </summary>
                  <pre className="mt-2 text-[11px] font-mono whitespace-pre-wrap overflow-auto max-h-48 text-muted-foreground">
                    {this.state.componentStack}
                  </pre>
                </details>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 mt-6 w-full max-w-md">
            <Button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full sm:flex-1 min-h-[44px]"
            >
              <RefreshCw className="h-4 w-4 mr-2" aria-hidden="true" />
              Recarregar
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={this.handleClearCacheAndReload}
              className="w-full sm:flex-1 min-h-[44px] text-amber-500 border-amber-500/30 hover:bg-amber-500/10"
              title="Limpa cache local e restaura os dados atualizados da nuvem"
            >
              <Trash2 className="h-4 w-4 mr-2" aria-hidden="true" />
              Limpar Cache
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                try {
                  localStorage.removeItem("cacambago-storage-v2");
                  sessionStorage.clear();
                } catch {}
                window.location.href = "/login";
              }}
              className="w-full sm:flex-1 min-h-[44px]"
            >
              <LogIn className="h-4 w-4 mr-2" aria-hidden="true" />
              Ir para login
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
