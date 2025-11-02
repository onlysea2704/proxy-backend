export async function GET(req, context) {
  try {
    const params = await context.params;

    // 🔹 Lấy query params (nếu có)
    const url = new URL(req.url);
    const query = url.search; // ví dụ: ?courseId=1
    const targetUrl = `http://103.245.237.125:8080/${params.path.join('/')}${query}`;

    // 🔹 Lấy header từ request gốc để chuyển tiếp (có thể giữ lại Authorization, v.v.)
    const headers = new Headers(req.headers);
    headers.set('Content-Type', 'application/json');

    const response = await fetch(targetUrl, {
      method: 'GET',
      headers,
    });

    const data = await response.text();
    return new Response(data, {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ GET proxy error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to fetch data from target server' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function POST(req, context) {
  try {
    const params = await context.params;

    // 🔹 Lấy query params nếu có
    const url = new URL(req.url);
    const query = url.search;
    const targetUrl = `http://103.245.237.125:8080/${params.path.join('/')}${query}`;

    // 🔹 Đọc body từ request gốc
    const body = await req.text();

    // 🔹 Lấy header động (ví dụ client có gửi Authorization token)
    const headers = new Headers(req.headers);
    headers.set('Content-Type', 'application/json');

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers,
      body,
    });

    const data = await response.text();
    return new Response(data, {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ POST proxy error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to send data to target server' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
