"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Download, Eye, X } from "lucide-react"

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    try {
      setIsDownloading(true)
      const response = await fetch("/download")

      if (!response.ok) {
        throw new Error("Download failed")
      }

      // Get the filename from the Content-Disposition header or use a default
      const contentDisposition = response.headers.get("Content-Disposition")
      let filename = "document.pdf"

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

      // Close modal after successful download
      setIsModalOpen(false)
    } catch (error) {
      console.error("Download error:", error)
      alert("Download failed. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">File Download App</h1>
        <p className="text-lg text-gray-600 max-w-md">Preview the document before downloading it to your device.</p>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Preview & Download
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-4xl w-full h-[80vh] flex flex-col">
            <DialogHeader className="flex-shrink-0">
              <DialogTitle className="flex items-center justify-between">
                <span>Document Preview</span>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {isDownloading ? "Downloading..." : "Download"}
                  </Button>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="flex-1 min-h-0 border rounded-lg overflow-hidden bg-white">
              <iframe src="/download" className="w-full h-full border-0" title="Document Preview" loading="lazy" />
            </div>

            <div className="flex-shrink-0 flex justify-between items-center pt-4 text-sm text-gray-600">
              <span>Preview the document above before downloading</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <div className="text-sm text-gray-500 max-w-md mx-auto">
          <p>
            Click the button above to open a preview modal where you can view the document before deciding to download
            it.
          </p>
        </div>
      </div>
    </div>
  )
}
