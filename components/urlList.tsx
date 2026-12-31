"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Check, CopyIcon, Delete, EyeIcon, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { RecentUrlsSkeleton } from "@/app/RecentUrlsSkeleton";

type Url = {
  id: string;
  shortCode: string;
  originalUrl: string;
  visits: number;
};

export default function UrlList() {
  const [urls, setUrls] = useState<Url[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyUrl, setCopyUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const shortenerUrl = (code: string) =>
    `${process.env.NEXT_PUBLIC_BASE_URL}/${code}`;

  const deletedUrl = async (id: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/delete/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete URL");
      }

      // Remove the deleted item from state immediately
      setUrls((prevUrls) => prevUrls.filter((url) => url.id !== id));
    } catch (error) {
      console.error("Error deleting URL:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUrls = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/urls", { method: "GET" });

      const data = await response.json();
      setUrls(data);
    } catch (error) {
      console.error("Error fetching URLs", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyUrl = (code: string) => {
    const fullUrl = `${shortenerUrl(code)}`;
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopied(true);
      setCopyUrl(code);
      setTimeout(() => {
        setCopied(false);
        setCopyUrl("");
      }, 2000);
    });
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  // if (isLoading) {
  //   return (
  //     <div className="animate-pulse">
  //       <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
  //       <ul className="space-y-2">
  //         {[1, 2, 3, 4, 5].map((num) => (
  //           <li
  //             key={num}
  //             className="flex items-center gap-2 rounded-md border bg-card p-4 text-card-foreground justify-between"
  //           >
  //             <div className="h-4 bg-gray-200 rounded w-12"></div>
  //             <div className="flex items-center gap-3">
  //               <div className="h-5 w-10 bg-gray-200 rounded"></div>
  //               <span className="flex items-center gap-2">
  //                 <div className="h-4 w-10 bg-gray-200 rounded"></div>
  //                 <div className="h-4 w-10 bg-gray-200 rounded"></div>
  //               </span>
  //             </div>
  //           </li>
  //         ))}
  //       </ul>
  //     </div>
  //   );
  // }

  return (
    <div>
      <h2 className="mb-2 text-xl font-bold sm:text-2xl">Recent URLs</h2>
      <ul className="space-y-2">
        {!isLoading ? (
          urls.map((url) => (
            <li
              key={url.id}
              className="flex flex-col gap-3 rounded-md border bg-card p-3 text-card-foreground sm:min-h-12 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <Link
                href={`/${url.shortCode}`}
                target="_blank"
                className="min-w-0 truncate text-sm text-blue-500 sm:text-base"
              >
                {shortenerUrl(url.shortCode)}
              </Link>
              <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:bg-muted"
                  onClick={() => handleCopyUrl(url.shortCode)}
                >
                  {copied && copyUrl == url.shortCode ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <CopyIcon className="w-4 h-4" />
                  )}
                  <span className="sr-only">Copy URL</span>
                </Button>
                <span className="flex items-center text-sm gap-1">
                  <EyeIcon className="h-4 w-4" />
                  {url.visits} views
                </span>
                <Delete
                  className="text-red-500"
                  onClick={() => {
                    deletedUrl(url.id);
                  }}
                />
              </div>
            </li>
          ))
        ) : (
          <RecentUrlsSkeleton count={5} />
        )}
      </ul>
    </div>
  );
}
