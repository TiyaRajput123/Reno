const VALID_CATEGORIES = ['Exam', 'Event', 'General'];
const VALID_PRIORITIES = ['Normal', 'Urgent'];

/**
 * Validates notice data on the server side.
 * Returns an object with `valid` boolean and `errors` object.
 */
export function validateNotice(data) {
  const errors = {};

  // Title validation
  if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
    errors.title = 'Title is required';
  } else if (data.title.trim().length > 255) {
    errors.title = 'Title must be 255 characters or less';
  }

  // Body validation
  if (!data.body || typeof data.body !== 'string' || data.body.trim().length === 0) {
    errors.body = 'Body is required';
  }

  // Category validation
  if (!data.category || !VALID_CATEGORIES.includes(data.category)) {
    errors.category = `Category must be one of: ${VALID_CATEGORIES.join(', ')}`;
  }

  // Priority validation
  if (!data.priority || !VALID_PRIORITIES.includes(data.priority)) {
    errors.priority = `Priority must be one of: ${VALID_PRIORITIES.join(', ')}`;
  }

  // Publish date validation
  if (!data.publishDate) {
    errors.publishDate = 'Publish date is required';
  } else {
    const date = new Date(data.publishDate);
    if (isNaN(date.getTime())) {
      errors.publishDate = 'Publish date must be a valid date';
    }
  }

  // Image URL validation (optional)
  if (data.image && typeof data.image === 'string' && data.image.trim().length > 0) {
    try {
      new URL(data.image);
    } catch {
      errors.image = 'Image must be a valid URL';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
