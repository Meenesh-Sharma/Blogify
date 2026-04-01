"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";

import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Highlighter,
  List,
  ListOrdered,
  ImageIcon,
} from "lucide-react";

/* ---------------- AXIOS INSTANCE ---------------- */

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ---------------- COMPONENT ---------------- */

export default function CreateArticlePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, Underline, Highlight, Image],
    content: "",
  });

  /* ---------------- IMAGE ADD ---------------- */

  const addImage = () => {
    const url = prompt("Enter image URL");
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async () => {
    if (!editor) return;

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (editor.getText().trim().length < 20) {
      alert("Article content is too short");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/articles", {
        title,
        content: editor.getHTML(),
      });

      console.log("Article created:", res.data);

      //  Reset form
      setTitle("");
      editor.commands.clearContent();

      //  Redirect (optional but recommended)
      router.push("/");
    } catch (error: any) {
      console.error(
        "Failed to create article:",
        error.response?.data || error.message
      );
      alert("Failed to publish article");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Card>
        <CardContent className="space-y-6 p-6">

          {/* TITLE */}
          <div className="space-y-2">
            <Label>Article Title</Label>
            <Input
              placeholder="Enter article heading..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-semibold"
            />
          </div>

          {/* EDITOR */}
          <div className="min-h-75 rounded-md border p-4">
            <EditorContent editor={editor} />
          </div>

          {/* TOOLBAR */}
          <div className="flex flex-wrap gap-2 rounded-md border p-2">
            <ToolbarButton onClick={() => editor?.chain().focus().toggleBold().run()}>
              <Bold className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={() => editor?.chain().focus().toggleItalic().run()}>
              <Italic className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={() => editor?.chain().focus().toggleUnderline().run()}>
              <UnderlineIcon className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={() => editor?.chain().focus().toggleHighlight().run()}>
              <Highlighter className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={() => editor?.chain().focus().toggleBulletList().run()}>
              <List className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
              <ListOrdered className="h-4 w-4" />
            </ToolbarButton>

            <ToolbarButton onClick={addImage}>
              <ImageIcon className="h-4 w-4" />
            </ToolbarButton>
          </div>

          {/* SUBMIT */}
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Publishing..." : "Publish Article"}
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}

/* ---------------- HELPER ---------------- */

function ToolbarButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button size="icon" variant="ghost" onClick={onClick}>
      {children}
    </Button>
  );
}
