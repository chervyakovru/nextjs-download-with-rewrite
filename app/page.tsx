"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function HomePage() {
  const handleDownload = async () => {
    try {
      const response = await fetch("/api/download")

      if (!response.ok) {
        throw new Error("Download failed")
      }

      // Get the filename from the Content-Disposition header or use a default
      const contentDisposition = response.headers.get("Content-Disposition")
      let filename = "download.pdf"

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/)
        if (filenameMatch) {
          filename = filenameMatch[1]
        }
      }

      // Create blob and download
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Download error:", error)
      alert("Download failed. Please try again.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">File Download App</h1>
        <p className="text-lg text-gray-600 max-w-md">Click the button below to download the file from our server.</p>
        <Button onClick={handleDownload} size="lg" className="flex items-center gap-2">
          <Download className="w-5 h-5" />
          Download
        </Button>
      </div>
    </div>
  )
}
