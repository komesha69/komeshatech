
import { toast } from "@/hooks/use-toast";

class DownloadManager {
  private isDownloading = false;
  private downloadedFiles = new Set<string>();

  async initiateDownload(url: string, filename?: string): Promise<boolean> {
    const fileId = this.extractFileId(url);
    
    // Check if file was already downloaded
    if (this.downloadedFiles.has(fileId)) {
      const shouldDownloadAgain = window.confirm(
        "This file has already been downloaded. Do you want to download it again?"
      );
      
      if (!shouldDownloadAgain) {
        return false;
      }
    }

    // Check if currently downloading
    if (this.isDownloading) {
      const shouldContinue = window.confirm(
        "Another download is in progress. Do you want to continue downloading multiple files?"
      );
      
      if (!shouldContinue) {
        return false;
      }
    }

    this.isDownloading = true;
    
    try {
      // Show loading toast
      toast({
        title: "Download Started",
        description: "Your CV download has begun...",
      });

      // Convert to direct download URL
      const downloadUrl = this.convertToDirectDownload(url);
      
      // Create invisible anchor element for download
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'CV_Ismail_Komesha.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Mark file as downloaded and reset download state after delay
      setTimeout(() => {
        this.isDownloading = false;
        this.downloadedFiles.add(fileId);
        toast({
          title: "Download Complete",
          description: "Your CV has been downloaded successfully.",
        });
      }, 2000);

      return true;
    } catch (error) {
      this.isDownloading = false;
      toast({
        title: "Download Failed",
        description: "There was an error downloading your CV. Please try again.",
        variant: "destructive",
      });
      return false;
    }
  }

  private extractFileId(url: string): string {
    const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : url;
  }

  private convertToDirectDownload(url: string): string {
    const fileId = this.extractFileId(url);
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }

  getDownloadStatus(): boolean {
    return this.isDownloading;
  }

  clearDownloadHistory(): void {
    this.downloadedFiles.clear();
  }
}

export const downloadManager = new DownloadManager();
