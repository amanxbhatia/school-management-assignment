import { getConnection } from '../../utils/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    const conn = await getConnection();
    const [rows] = await conn.execute(
      'SELECT id, name, address, city, state, image FROM schools ORDER BY id DESC'
    );
    return res.status(200).json(rows);
  } catch (err) {
    console.error('Error fetching schools:', err);
    return res.status(500).json({ error: 'Failed to fetch schools' });
  }
}
