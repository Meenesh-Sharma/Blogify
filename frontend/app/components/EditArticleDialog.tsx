"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

/* ---------------- AXIOS ---------------- */

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ---------------- COMPONENT ---------------- */

export default function EditArticleDialog({
  open,
  setOpen,
  articleId,
  onSuccess,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  articleId: string | null;
  onSuccess?: () => void;
}) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const editor = useEditor({
  extensions: [StarterKit, Underline, Highlight, Image],
  content: "",
  editorProps: { attributes: { class: "outline-none min-h-full" } },

  immediatelyRender: false, // ✅ FIX
});

  /* ---------------- FETCH ARTICLE ---------------- */

  useEffect(() => {
    if (!open || !articleId || !editor) return;

    const fetchArticle = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/articles/${articleId}`);
        setTitle(res.data.title);
        editor.commands.setContent(res.data.content);
      } catch (err) {
        console.error(err);
        setOpen(false);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [open, articleId, editor, setOpen]);

  /* ---------------- IMAGE ADD ---------------- */

  const addImage = () => {
    const url = prompt("Enter image URL");
    if (url && editor) editor.chain().focus().setImage({ src: url }).run();
  };

  /* ---------------- UPDATE ---------------- */

  const handleUpdate = async () => {
    if (!title.trim()) return alert("Title is required");
    if (!editor || editor.getText().trim().length < 20)
      return alert("Content too short");

    setSaving(true);
    try {
      await api.put(`/articles/${articleId}`, {
        title,
        content: editor.getHTML(),
      });

      setOpen(false);
      onSuccess?.(); // refresh parent
    } catch (error) {
      console.error(error);
      alert("Failed to update article");
    } finally {
      setSaving(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-3xl w-full p-6 max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Edit Article</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="text-center py-10">Loading...</div>
        ) : (
          <div className="flex flex-col h-[60vh]">
            {/* TITLE */}
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Article Title"
              className="text-lg font-semibold mb-2 shrink-0"
            />

            {/* EDITOR */}
            <div className="flex-1 border rounded-md p-4 overflow-y-auto">
              <EditorContent editor={editor} />
            </div>

            {/* TOOLBAR */}
            <div className="flex flex-wrap gap-2 mt-2">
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

            {/* FOOTER */}
            <DialogFooter className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpdate} disabled={saving}>
                {saving ? "Saving..." : "Update"}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ---------------- TOOLBAR BUTTON ---------------- */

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