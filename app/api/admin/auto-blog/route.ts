import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { runBlogGeneration } from "@/lib/ai/blog-generation-workflow";

export async function POST(request: NextRequest) {
  const isAuth = await verifyAdminRequest(request);
  if (!isAuth) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const rawIdeas =
    body && typeof body === "object" && "rawIdeas" in body
      ? String((body as { rawIdeas?: unknown }).rawIdeas || "").trim()
      : "";

  if (!rawIdeas) {
    return NextResponse.json(
      { success: false, message: "Enter some ideas before generating content." },
      { status: 400 }
    );
  }

  if (rawIdeas.length > 20000) {
    return NextResponse.json(
      { success: false, message: "The ideas are too long. Keep them under 20,000 characters." },
      { status: 400 }
    );
  }

  try {
    const result = await runBlogGeneration(rawIdeas);
    return NextResponse.json(result, { status: result.success ? 200 : 502 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Blog generation failed due to an unexpected provider error.",
      },
      { status: 502 }
    );
  }
}
