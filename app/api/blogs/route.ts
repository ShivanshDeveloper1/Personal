import { NextRequest, NextResponse } from "next/server";
import { Blog } from "@/models/Blog";
import dbConnect from "@/lib/db";
import { verifyAdminRequest } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    const isAuth = await verifyAdminRequest(request);
    if (!isAuth) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    await dbConnect();

    const data = await request.json();

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No blog data provided", error: "No blog data provided" },
        { status: 400 }
      );
    }

    // Server-side primaryKeyword cannibalization check (when single post)
    const primaryKeyword = data?.post?.metadata?.primaryKeyword;
    const slug = data?.post?.metadata?.slug;
    if (primaryKeyword) {
      const check = await Blog.checkKeywordConflict(primaryKeyword, slug);
      if (check.conflict) {
        return NextResponse.json(
          {
            success: false,
            error: `Target keyword "${primaryKeyword}" is already used by "${check.post?.title}" (/blogs/${check.post?.slug}).`,
            message: `Keyword cannibalization conflict with "${check.post?.title}"`,
          },
          { status: 409 }
        );
      }
    }

    await Blog.save(data);

    return NextResponse.json(
      { success: true, message: "Blog saved successfully" },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Internal Server Error",
        error: error?.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    // 1. Pre-flight keyword cannibalization check
    const checkKeyword = searchParams.get("checkKeyword");
    if (checkKeyword !== null) {
      const excludeSlug = searchParams.get("excludeSlug") || undefined;
      const result = await Blog.checkKeywordConflict(checkKeyword, excludeSlug);
      return NextResponse.json(result);
    }

    // 2. Fetch all pillar guides (for parent pillar dropdown)
    if (searchParams.get("contentType") === "pillar") {
      const pillars = await Blog.getPillars();
      return NextResponse.json(pillars);
    }

    // 3. Fetch all posts for Admin dashboard table
    if (searchParams.get("all") === "true") {
      const allBlogs = await Blog.listAll();
      return NextResponse.json(allBlogs);
    }

    // 4. Default paginated list for frontend /blogs
    const limit = Number(searchParams.get("limit")) || 8;
    const skip = Number(searchParams.get("skip")) || 0;

    const blogs = await Blog.list(limit, skip);
    return NextResponse.json(blogs);
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const isAuth = await verifyAdminRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    await dbConnect();

    const { slug } = await req.json();

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Blog slug is required" },
        { status: 400 }
      );
    }

    const deletedPost = await Blog.deleteBySlug(slug);

    if (!deletedPost) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Blog deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Delete failed" },
      { status: 500 }
    );
  }
}
