export async function POST(request) {
  const { clientName, business, clientNeed } = await request.json()

  const emailTemplates = [
    {
      opener: `Hi ${clientName},`,
      body: `I noticed your work with ${business}${clientNeed ? ` and thought you might benefit from ${clientNeed}` : ' and was impressed'}. I'm Hasnain Hafiz, a content writer who helps businesses like yours connect with their audience through clear, engaging writing. I'd love to discuss how quality content could support your goals. Would you be open to a quick chat?`,
      closing: `Best regards,\nHasnain Hafiz\nhasnainhafiz374@gmail.com`
    },
    {
      opener: `Hello ${clientName},`,
      body: `I came across ${business} and really liked what you're building. I'm Hasnain Hafiz, specializing in content that drives engagement${clientNeed ? ` — particularly ${clientNeed}` : ''}. I've helped similar businesses strengthen their voice and reach. Would you be interested in exploring how strategic content could help ${business}?`,
      closing: `Looking forward to connecting,\nHasnain Hafiz\nhasnainhafiz374@gmail.com`
    },
    {
      opener: `Hi ${clientName},`,
      body: `${business} caught my attention${clientNeed ? ` and I see you might need ${clientNeed}` : ''}. I'm Hasnain, a content writer focused on creating SEO-friendly, conversion-driven content. Many businesses in your space have grown their online presence with the right content strategy. Open to a brief discussion?`,
      closing: `Thanks,\nHasnain Hafiz\nhasnainhafiz374@gmail.com`
    },
    {
      opener: `Hey ${clientName},`,
      body: `I've been following ${business} and wanted to reach out. I'm Hasnain Hafiz, helping businesses tell their story through impactful content${clientNeed ? ` like ${clientNeed}` : ''}. If you're looking to elevate your content game, I'd be happy to share some ideas tailored to your needs.`,
      closing: `Cheers,\nHasnain Hafiz\nhasnainhafiz374@gmail.com`
    },
    {
      opener: `Hi ${clientName},`,
      body: `Your work with ${business} stands out. I'm Hasnain, a content writer who creates articles and web content that resonates with target audiences${clientNeed ? ` — especially ${clientNeed}` : ''}. I believe the right content could take your business further. Would you like to discuss this over a quick call?`,
      closing: `Best,\nHasnain Hafiz\nhasnainhafiz374@gmail.com`
    }
  ]

  const randomTemplate = emailTemplates[Math.floor(Math.random() * emailTemplates.length)]
  const email = `${randomTemplate.opener}\n\n${randomTemplate.body}\n\n${randomTemplate.closing}`

  return Response.json({ email })
}
