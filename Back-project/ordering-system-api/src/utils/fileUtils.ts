import fs from "fs";
import path from "path";

export const deleteFileIfExists = (relativePath: string) => {
  if (!relativePath) return;

  const fullPath = path.join(__dirname, "..", relativePath);
  fs.access(fullPath, fs.constants.F_OK, (err) => {
    if (!err) {
      fs.unlink(fullPath, (err) => {
        if (err) console.error("Error al eliminar archivo:", err);
      });
    }
  });
};
