import { NextRequest, NextResponse } from "next/server";
import { Blog } from "@/models/Blog";
import { verifyAdminRequest } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const isAuth = await verifyAdminRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const body = await req.json();

    const primaryKeyword = body?.post?.metadata?.primaryKeyword;
    const slug = body?.post?.metadata?.slug;
    if (primaryKeyword) {
      const check = await Blog.checkKeywordConflict(primaryKeyword, slug);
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

    const result = await Blog.save(body);
    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
