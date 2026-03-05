export default async function handler(req, res) {

  const token = process.env.GHL_SUBACCOUNT_TOKEN
  const {conversationId} = req.query

  const r = await fetch(
    `https://services.leadconnectorhq.com/conversations/${conversationId}/messages`,
    {
      headers:{
        Authorization:`Bearer ${token}`,
        Version:"2021-07-28",
        "Content-Type":"application/json"
      }
    }
  )

  const data = await r.json()

  res.status(200).json(data)

}
