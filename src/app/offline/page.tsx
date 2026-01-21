export default function OfflinePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Hors ligne</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Vous n'êtes pas connecté à Internet. Veuillez vérifier votre connexion.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-8 rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
