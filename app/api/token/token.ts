import Midtrans from "midtrans-client";

export default async function POST(req: Request, res: Response) {
    const { order_id, gross_amount, customer_details } = await req.json();

    let snap = new Midtrans.Snap({
        isProduction: false,
        clientKey: process.env.MIDTRANS_CLIENT_KEY,
        serverKey: process.env.MIDTRANS_SERVER_KEY,
    });

    let parameter = {
        transaction_details: {
            order_id: order_id,
            gross_amount: gross_amount,
        },
        customer_details: customer_details,
    };


    const transaction = await snap.createTransaction(parameter);
    return Response.json({token: transaction.token}, {status: 200})
}