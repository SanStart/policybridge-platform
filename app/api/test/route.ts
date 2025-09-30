import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Test database connection
    const dbUrl = process.env.DATABASE_URL
    const jwtSecret = process.env.JWT_SECRET

    return NextResponse.json({
      success: true,
      message: "API is working",
      env: {
        hasDatabase: !!dbUrl,
        hasJwtSecret: !!jwtSecret,
        databaseUrl: dbUrl ? `${dbUrl.substring(0, 20)}...` : "Not set",
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
