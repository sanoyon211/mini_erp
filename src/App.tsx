import { Button } from "@/components/ui/button"

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
        Mini ERP System
      </h1>
      <p className="text-muted-foreground mb-8 text-lg">
        The base project structure is clean and ready for development.
      </p>
      <Button size="lg" onClick={() => alert("Ready to build!")}>
        Get Started
      </Button>
    </div>
  )
}

export default App
