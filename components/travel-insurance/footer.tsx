import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-4 px-4">
      <div className="max-w-md mx-auto flex items-center justify-center gap-2">
        <span className="text-sm text-muted-foreground">Powered by</span>
        <Image
          src="/aura-footer.png"
          alt="Aura"
          width={80}
          height={24}
          className="h-6 w-auto"
        />
      </div>
    </footer>
  );
}
