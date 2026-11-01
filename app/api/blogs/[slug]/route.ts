import { NextRequest, NextResponse } from "next/server";
import { Blog } from "@/models/Blog";
import dbConnect from "@/lib/db";
import { verifyAdminRequest } from "@/lib/admin-auth";

// Public read with fresh option for Admin
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();

    const { slug } = await context.params;
    const decodedSlug = decodeURIComponent(slug);
    const { searchParams } = new URL(request.url);
    const isFresh = searchParams.get("fresh") === "1";

    const blog = await Blog.getBySlug(decodedSlug);

    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(blog, {
      status: 200,
      headers: isFresh
        ? { "Cache-Control": "no-store, max-age=0" }
        : {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=59",
            "CDN-Cache-Control":
              "public, s-maxage=3600, stale-while-revalidate=59",
            "Vercel-CDN-Cache-Control":
              "public, s-maxage=3600, stale-while-revalidate=59",
          },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const isAuth = await verifyAdminRequest(request);
    if (!isAuth) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    await dbConnect();

    const { slug } = await context.params;
    const decodedSlug = decodeURIComponent(slug);
    const body = await request.json();

    if (!body?.post) {
      return NextResponse.json(
        { success: false, error: "Invalid blog payload" },
        { status: 400 }
      );
    }

    // Check keyword cannibalization (excluding current post)
    const primaryKeyword = body.post?.metadata?.primaryKeyword;
    if (primaryKeyword) {
      const check = await Blog.checkKeywordConflict(
        primaryKeyword,
        decodedSlug
      );
      if (check.conflict) {
        return NextResponse.json(
          {
            success: false,
            error: `Target keyword "${primaryKeyword}" is already used by "${check.post?.title}" (/blogs/${check.post?.slug}).`,
          },
          { status: 409 }
        );
      }
    }

    const updated = await Blog.updateBySlug(decodedSlug, body);

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Blog post not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to update blog post",
      },
      { status: 500 }
    );
  }
}
