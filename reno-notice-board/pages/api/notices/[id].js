import prisma from '@/lib/prisma';
import { validateNotice } from '@/utils/validation';

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid notice ID' });
  }

  switch (req.method) {
    case 'GET':
      return handleGet(id, res);
    case 'PUT':
      return handlePut(id, req, res);
    case 'DELETE':
      return handleDelete(id, res);
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

/**
 * GET /api/notices/[id]
 * Fetches a single notice by ID.
 */
async function handleGet(id, res) {
  try {
    const notice = await prisma.notice.findUnique({ where: { id } });

    if (!notice) {
      return res.status(404).json({ error: 'Notice not found' });
    }

    return res.status(200).json(notice);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch notice' });
  }
}

/**
 * PUT /api/notices/[id]
 * Updates a notice with server-side validation.
 */
async function handlePut(id, req, res) {
  try {
    const existing = await prisma.notice.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ error: 'Notice not found' });
    }

    const { valid, errors } = validateNotice(req.body);

    if (!valid) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const { title, body, category, priority, publishDate, image } = req.body;

    const notice = await prisma.notice.update({
      where: { id },
      data: {
        title: title.trim(),
        body: body.trim(),
        category,
        priority,
        publishDate: new Date(publishDate),
        image: image && image.trim() ? image.trim() : null,
      },
    });

    return res.status(200).json(notice);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update notice' });
  }
}

/**
 * DELETE /api/notices/[id]
 * Deletes a notice by ID.
 */
async function handleDelete(id, res) {
  try {
    const existing = await prisma.notice.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ error: 'Notice not found' });
    }

    await prisma.notice.delete({ where: { id } });

    return res.status(204).end();
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete notice' });
  }
}
