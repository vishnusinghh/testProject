const users = [
  { id: '1', username: 'admin', password: 'admin123', role: 'admin' },
  { id: '2', username: 'editor', password: 'editor123', role: 'editor' },
  { id: '3', username: 'viewer', password: 'viewer123', role: 'viewer' },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username = (body.username || '').toString().trim();
    const password = (body.password || '').toString().trim();
    // debug log for local troubleshooting
    console.log('[auth] login attempt for:', username);

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const token = Buffer.from(`${user.id}:${user.username}:${user.role}`).toString('base64');

    return new Response(JSON.stringify({
      token,
      role: user.role,
      username: user.username,
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
