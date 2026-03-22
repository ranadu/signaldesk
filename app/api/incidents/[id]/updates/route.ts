import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { IncidentStatus } from "@prisma/client";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    const message = String(body.message ?? "").trim();
    const nextStatus = String(body.status ?? "") as IncidentStatus;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const incident = await prisma.incident.findUnique({
      where: { id },
    });

    if (!incident) {
      return NextResponse.json({ error: "Incident not found" }, { status: 404 });
    }

    const finalStatus = nextStatus || incident.status;

    if (finalStatus !== incident.status) {
      await prisma.incident.update({
        where: { id },
        data: {
          status: finalStatus,
        },
      });
    }

    const update = await prisma.incidentUpdate.create({
      data: {
        incidentId: id,
        message,
        status: finalStatus,
      },
    });

    return NextResponse.json(update, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to add update" },
      { status: 500 }
    );
  }
}