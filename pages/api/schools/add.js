import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import { getConnection } from '../../../utils/db';

export const config = {
  api: { bodyParser: false }, // required for formidable
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  // Ensure upload dir exists
  const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = formidable({
    multiples: false,
    uploadDir,
    keepExtensions: true,
    filename: (name, ext) => `image-${Date.now()}${ext}`,
  });

  try {
    const [fields, files] = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => (err ? reject(err) : resolve([fields, files])));
    });

    const name = fields.name?.[0] ?? null;
    const address = fields.address?.[0] ?? null;
    const city = fields.city?.[0] ?? null;
    const state = fields.state?.[0] ?? null;
    const contact = fields.contact?.[0] ?? null;
    const email_id = fields.email_id?.[0] ?? null;
    const imageFile = files.image?.[0] ?? null;

    if (!name || !address || !city || !state || !contact || !email_id) {
      if (imageFile) fs.unlinkSync(imageFile.filepath);
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const imageUrl = imageFile ? `/schoolImages/${path.basename(imageFile.filepath)}` : null;

    const conn = await getConnection();
    const sql = `
      INSERT INTO schools (name, address, city, state, contact, image, email_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await conn.execute(sql, [name, address, city, state, contact, imageUrl, email_id]);

    return res.status(201).json({
      message: 'School added successfully!',
      school: { name, address, city, state, contact, image: imageUrl, email_id },
    });
  } catch (err) {
    console.error('Add school error:', err);
    return res.status(500).json({ error: 'Failed to save data to the database.' });
  }
}
