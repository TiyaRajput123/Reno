import prisma from '@/lib/prisma';
import { validateNotice } from '@/utils/validation';

export default async function handler(req, res) {
  switch (req.method) {
    case 'GET':
      return handleGet(req, res);
    case 'POST':
      return handlePost(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

/**
 * GET /api/notices
 * Fetches all notices with optional filtering, search, and pagination.
 * Sorting: Urgent notices first, then by createdAt descending (via Prisma orderBy).
 */
async function handleGet(req, res) {
  try {
    const { search, category, priority, page = '1', limit = '12' } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const skip = (pageNum - 1) * limitNum;

    // Build dynamic where clause
    const where = {};

    if (search && search.trim()) {
      where.OR = [
        { title: { contains: search.trim() } },
        { body: { contains: search.trim() } },
      ];
    }

    if (category && ['Exam', 'Event', 'General'].includes(category)) {
      where.category = category;
    }

    if (priority && ['Normal', 'Urgent'].includes(priority)) {
      where.priority = priority;
    }

    const [notices, total] = await Promise.all([
      prisma.notice.findMany({
        where,
        orderBy: [
          { priority: 'desc' },   // Urgent (U) comes after Normal (N) alphabetically, so desc puts Urgent first
          { createdAt: 'desc' },
        ],
        skip,
        take: limitNum,
      }),
      prisma.notice.count({ where }),
    ]);

    return res.status(200).json({
      notices,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch notices' });
  }
}

/**
 * POST /api/notices
 * Creates a new notice with server-side validation.
 */
async function handlePost(req, res) {
  try {
    const { valid, errors } = validateNotice(req.body);

    if (!valid) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const { title, body, category, priority, publishDate, image } = req.body;

    const notice = await prisma.notice.create({
      data: {
        title: title.trim(),
        body: body.trim(),
        category,
        priority,
        publishDate: new Date(publishDate),
        image: image && image.trim() ? image.trim() : null,
      },
    });

    return res.status(201).json(notice);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create notice' });
  }
}
