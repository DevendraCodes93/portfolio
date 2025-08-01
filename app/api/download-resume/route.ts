import { NextResponse } from "next/server";
import path from "path";
import { readFileSync } from "fs";

export async function GET() {
  try {
    const resumePath = path.join(
      process.cwd(),
      "public",
      "resume",
      "Devendra_Hosamani_Resume.pdf"
    );
    const fileBuffer = readFileSync(resumePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Devendra_Hosamani_Resume.pdf"',
        "Content-Length": fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("Error serving PDF:", error);
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }
}
