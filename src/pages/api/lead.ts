import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const data = await request.json();

  try {
    const webhookUrl = import.meta.env.N8N_WEBHOOK_URL;
    console.log(
      'Submitting to webhook:',
      webhookUrl ? 'URL Configured' : 'URL Missing',
    );

    if (!webhookUrl) {
      return new Response(
        JSON.stringify({
          message: 'Configuration error',
        }),
        { status: 500 },
      );
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return new Response(
        JSON.stringify({
          message: 'Success',
        }),
        { status: 200 },
      );
    } else {
      return new Response(
        JSON.stringify({
          message: 'Failed to submit to external service',
        }),
        { status: 500 },
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({
        message: 'Internal server error',
      }),
      { status: 500 },
    );
  }
};
