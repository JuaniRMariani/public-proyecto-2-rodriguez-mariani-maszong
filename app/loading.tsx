import LoadingOverlay from "@/components/ui/loading-overlay";
import LoadingSpinner from "@/components/ui/loading-spinner";

export default function Loading() {
  return (
    <LoadingOverlay isLoading={true} message="Loading store..." />
  )

    
}