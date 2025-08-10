import { Request, Response, NextFunction } from "express";
import fs from "fs";
import multer from "multer";
import path from "path";
import sharp from "sharp";

const createDirectory = (folderPath: string) => {
  if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath, { recursive: true });
};

const multerStorage = multer.memoryStorage();
const upload = multer({ storage: multerStorage }).single("image");

const uploadSingleImageMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  upload(req, res, async (err: any) => {
    if (err) return next(err);
    if (!req.file) return next();

    try {
      const now = new Date();
      const year = now.getFullYear().toString();
      const month = (now.getMonth() + 1).toString().padStart(2, "0");
      const day = now.getDate().toString().padStart(2, "0");

      const uploadDir = path.join(__dirname, "../uploads", year, month, day);
      createDirectory(uploadDir);

      const timestamp = `${year}${month}${day}`;
      const uniqueCode = `${timestamp}-${Math.random().toString(36).substring(2, 8)}`;
      const newFileName = `${uniqueCode}.webp`;
      const outputPath = path.join(uploadDir, newFileName);

      await sharp(req.file.buffer)
        .webp({ quality: 80 })
        .toFile(outputPath);

      req.body.image_url = `/uploads/${year}/${month}/${day}/${newFileName}`;

      next();
    } catch (error) {
      next(error);
    }
  });
};

export default uploadSingleImageMiddleware;
