import LoadingSpinner from "@/components/ui/loading-spinner";

export default function Loading() {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-white z-[9999] flex items-center justify-center">
        <LoadingSpinner text="Loading store..." />
    </div>
  )

    
}