"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { CopyIcon, EyeIcon } from "lucide-react";
import { useState } from "react";

export default function UrlList() {
  const [urls, setUrls] = useState<string>("");

  const fetchUrls = async () => {
    try {
      const response = await fetch("/api/urls", { method: "GET" });

      const data = await response.json();
      setUrls(data);
    } catch (error) {}
  };
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Recent URLs</h2>
      <ul className="space-y-2">
        <li className="flex items-center gap-2 justify-between">
          <Link
            href={"https://www.cand.site/blog"}
            target="_blank"
            className="text-blue-500"
          >
            https://www.cand.site/blog
          </Link>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:bg-muted"
            >
              <CopyIcon className="w-4 h-4" />
              <span className="sr-only">Copy URL</span>
            </Button>
            <span className="flex items-center text-sm">
              <EyeIcon className="h-4 w-4" />
              100 views
            </span>
          </div>
        </li>
      </ul>
    </div>
  );
}
