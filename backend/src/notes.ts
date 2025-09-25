import { Server, type Request, type ResponseToolkit } from "@hapi/hapi";
import Joi from 'joi';
import pool from "./db";

// Tipe data masih sama
interface Note {
    id: number;
    title: string;
    content: string;
    createdAt: Date;
}

export const registerNoteRoutes = (server: Server) => {
    server.route({
        method: 'GET',
        path: '/api/notes',
        handler: async (request: Request, h: ResponseToolkit) => {
            try {
                const result = await pool.query('SELECT * FROM notes ORDER BY "createdAt" DESC');
                return h.response(result.rows).code(200);
            } catch (err) {
                console.error(err);
                return h.response({ message: 'Terjadi kesalahan internal' }).code(500);
            }
        }
    });

    server.route({
        method: 'POST',
        path: '/api/notes',
        handler: async (request: Request, h: ResponseToolkit) => {
            const { title, content } = request.payload as Partial<Note>;
            try {
                const result = await pool.query(
                    'INSERT INTO notes(title, content) VALUES($1, $2) RETURNING *',
                    [title, content]
                );
                return h.response(result.rows[0]).code(201);
            } catch (err) {
                console.error(err);
                return h.response({ message: 'Terjadi kesalahan internal' }).code(500);
            }
        },
        options: {
            validate: {
                payload: Joi.object({
                    title: Joi.string().min(3).required(),
                    content: Joi.string().min(3).required(),
                })
            }
        }
    });

    server.route({
        method: 'DELETE',
        path: '/api/notes/{id}',
        handler: async (request: Request, h: ResponseToolkit) => {
            const id = parseInt(request.params.id, 10);
            try {
                const result = await pool.query('DELETE FROM notes WHERE id = $1', [id]);
                if (result.rowCount === 0) {
                    return h.response({ message: 'Catatan tidak ditemukan' }).code(404);
                }
                return h.response({ message: 'Catatan berhasil dihapus' }).code(200);
            } catch (err) {
                console.error(err);
                return h.response({ message: 'Terjadi kesalahan internal' }).code(500);
            }
        }
    });
};