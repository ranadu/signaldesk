import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Severity } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const title = String(body.title ?? "").trim();
    const service = String(body.service ?? "").trim();
    const owner = String(body.owner ?? "").trim();
    const description = String(body.description ?? "").trim();
    const severity = String(body.severity ?? "SEV_2") as Severity;

    if (!title || !service || !owner || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const incident = await prisma.incident.create({
      data: {
        title,
        service,
        owner,
        description,
        severity,
        updates: {
          create: {
            message: `Incident opened. ${description}`,
          },
        },
      },
    });

    return NextResponse.json(incident, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create incident" },
      { status: 500 }
    );
  }
}