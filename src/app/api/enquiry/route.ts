type EnquiryPayload = {
  propertyId?: number;
  name?: string;
  mobile?: string;
  email?: string;
  message?: string;
};

function isNonEmptyString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  let body: EnquiryPayload;

  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const nameOk = isNonEmptyString(body.name);
  const mobileOk = isNonEmptyString(body.mobile);
  const emailOk = isNonEmptyString(body.email);
  const messageOk = isNonEmptyString(body.message);

  if (!nameOk || !mobileOk || !emailOk || !messageOk) {
    return Response.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  // Mock persistence as requested: just log to server console.
  console.log("New enquiry received:", {
    propertyId: body.propertyId,
    name: body.name?.trim(),
    mobile: body.mobile?.trim(),
    email: body.email?.trim(),
    message: body.message?.trim(),
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ok: true });
}

