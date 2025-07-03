import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';
import { ObjectId } from 'mongodb'; // ✅ חובה בשביל DELETE/PUT

// 📥 GET - שליפת כל הפרויקטים
export async function GET() {
  try {
    const projects = await (await db())
      .collection('projects')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(projects); // או: { projects } אם את רוצה עטיפה
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// ➕ POST - הוספת פרויקט חדש
export async function POST(req) {
  try {
    const body = await req.json();
    const { name, status, summary, image } = body;

    if (!name || !status || !summary) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    await (await db()).collection('projects').insertOne({
      name,
      status,
      summary,
      image: image || '/images/projects/placeholder.jpg',
      createdAt: new Date(),
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// ❌ DELETE - מחיקת פרויקט לפי ID
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: 'Missing project ID' }, { status: 400 });
    }

    const result = await (await db()).collection('projects').deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/projects error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// ✏️ PUT - עדכון פרויקט לפי ID
export async function PUT(req) {
  try {
    const { id, name, status, summary, image } = await req.json();

    if (!id || !name || !status || !summary) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const result = await (await db()).collection('projects').updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          name,
          status,
          summary,
          image: image || '/images/projects/placeholder.jpg',
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("PUT /api/projects error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
