import path from 'path';
import fs from 'fs';
import auth from '../middlewares/auth.js';
import { USER_ROLE } from '../modules/user managment/User/user.constant.js';

export const getImages = (app) => {
  const uploadDir = path.join(process.cwd(), 'uploads');

  app.get('/uploads/:name', (req, res) => {
    const { name } = req.params;

    if (!name) return res.status(400).send('Filename is required');

    const sanitized = path.basename(name); // Prevent path traversal
    const filePath = path.join(uploadDir, sanitized);

    res.sendFile(filePath, (err) => {
      if (err) {
        console.error('File not found:', err.message);
        res.status(404).send('File not found');
      }
    });
  });

  // Route 2: List all uploaded image files
  app.get(
    '/uploads',
    auth(USER_ROLE.superAdmin),
    (req, res) => {
      fs.readdir(uploadDir, (err, files) => {
        if (err) {
          console.error('Failed to read upload directory:', err.message);
          return res.status(500).send('Failed to read uploads');
        }

        const imageFiles = files.filter((file) => {
          const ext = path.extname(file).toLowerCase();
          return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(
            ext,
          );
        });

        res.json({ files: imageFiles });
      });
    },
  );

  app.delete(
    '/uploads/:name',
    auth(USER_ROLE.superAdmin),
    (req, res) => {
      const { name } = req.params;
      const sanitized = path.basename(name); // prevent path traversal
      const filePath = path.join(process.cwd(), 'uploads', sanitized);

      fs.unlink(filePath, (err) => {
        if (err) {
          console.error('Error deleting file:', err.message);
          return res.status(404).send('File not found or already deleted');
        }
        console.log('Deleted:', sanitized);
        res.redirect('/uploads'); // refresh image preview page
      });
    },
  );
};
