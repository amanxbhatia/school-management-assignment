import { NextResponse } from 'next/server';
import { getConnection } from '../../utils/db'; // Corrected relative path

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const { name, address, city, state, contact, email_id, image } = req.body;

            // Get the database connection
            const connection = await getConnection();

            const query = `
                INSERT INTO schools (name, address, city, state, contact, email_id, image)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;

            // Execute the query to insert data into the schools table
            await connection.execute(query, [name, address, city, state, contact, email_id, image]);

            return res.status(200).json({ message: "School saved successfully" });

        } catch (error) {
            console.error('Database error:', error);
            return res.status(500).json({ error: 'Failed to save data to the database.' });
        }
    }

    res.status(405).json({ error: "Method not allowed" });
}
