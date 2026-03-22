import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { IncidentStatus, Severity } from "@prisma/client";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    const existing = await prisma.incident.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Incident not found" }, { status: 404 });
    }

    const title = String(body.title ?? existing.title).trim();
    const service = String(body.service ?? existing.service).trim();
    const owner = String(body.owner ?? existing.owner).trim();
    const description = String(body.description ?? existing.description).trim();
    const severity = String(body.severity ?? existing.severity) as Severity;
    const status = String(body.status ?? existing.status) as IncidentStatus;

    const changes: string[] = [];

    if (title !== existing.title) changes.push(`title changed`);
    if (service !== existing.service) changes.push(`service changed`);
    if (owner !== existing.owner) changes.push(`owner reassigned to ${owner}`);
    if (description !== existing.description) changes.push(`description updated`);
    if (severity !== existing.severity) changes.push(`severity set to ${severity}`);
    if (status !== existing.status) changes.push(`status changed to ${status}`);

    const updated = await prisma.incident.update({
      where: { id },
      data: {
        title,
        service,
        owner,
        description,
        severity,
        status,
      },
    });

    if (changes.length > 0) {
      await prisma.incidentUpdate.create({
        data: {
          incidentId: id,
          message: `Metadata updated: ${changes.join(", ")}.`,
          status,
        },
      });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update incident" },
      { status: 500 }
    );
  }
}