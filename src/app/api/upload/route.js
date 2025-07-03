import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

/* כיבוי ֿbodyParser כבר לא נדרש ב-App Router */

export async function POST(req) {
  try {
    /* 1. קבלת ה-FormData */
    const data = await req.formData();
    const file = data.get("image");            // name="image" בטופס

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "no file" }, { status: 400 });
    }

    /* 2. קריאת ה-Buffer מהקובץ */
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    /* 3. יצירת תיקיית uploads אם חסרה */
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    /* 4. שם קובץ ייחודי */
    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
    const filePath = path.join(uploadsDir, fileName);

    /* 5. כתיבה לדיסק */
    await writeFile(filePath, buffer);

    /* 6. החזרת URL יחסי */
    const url = `/uploads/${fileName}`;
    return NextResponse.json({ url }, { status: 201 });
  } catch (err) {
    console.error("upload error →", err);
    return NextResponse.json({ error: "upload failed" }, { status: 500 });
  }
}
