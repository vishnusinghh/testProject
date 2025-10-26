import { NextRequest, NextResponse } from 'next/server';

const users = [
  { id: '1', username: 'admin', password: 'admin123', role: 'admin' },
  { id: '2', username: 'editor', password: 'editor123', role: 'editor' },
  { id: '3', username: 'viewer', password: 'viewer123', role: 'viewer' },
];

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const token = Buffer.from(`${user.id}:${user.username}:${user.role}`).toString('base64');

    return NextResponse.json({
      token,
      role: user.role,
      username: user.username,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
