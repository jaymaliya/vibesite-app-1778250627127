import Razorpay from "razorpay";

export async function POST(req: Request): Promise<Response> {
  try {
    const body: { amount: number; currency: string; receipt: string } = await req.json();
    const { amount, currency, receipt } = body;

    if (!amount || !currency) {
      return Response.json({ error: "Amount and currency are required" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json(
        { error: "Razorpay credentials not configured", orderId: `demo_order_${Date.now()}` },
        { status: 200 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret
    });

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency,
      receipt: receipt || `rcpt_${Date.now()}`
    });

    return Response.json({ orderId: order.id, amount: order.amount, currency: order.currency }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return Response.json({ error: message }, { status: 500 });
  }
}