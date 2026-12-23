import Photo from "../models/Photo.js";
import fileService from "../services/fileService.js";

class PhotoController {
  async CreatePhoto(req, res) {
    try {
      const { title, categoryId, tags } = req.body;
      const files = req.files?.["images[]"];

      if (!title || !categoryId || !files) {
        return res.status(400).json({ message: "Заполните все поля" });
      }

      const images = [];
      for (const file of [].concat(files)) {
        images.push(await fileService.saveFile(file));
      }

      const photo = await Photo.create({
        title,
        images,
        tags: tags ? String(tags).split(",") : [],
        categoryId,
        userId: req.user._id,
      });

      res.status(201).json(photo);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при загрузке фото: " + err });
    }
  }

  async GetAll(req, res) {
    try {
      const { categoryId, tags } = req.query;
      const filter = {};

      if (categoryId) filter.categoryId = categoryId;
      if (tags) filter.tags = { $in: String(tags).split(",") };

      const photos = await Photo.find(filter);
      res.status(200).json(photos);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении фото: " + err });
    }
  }

  async GetOne(req, res) {
    try {
      const photo = await Photo.findById(req.params.id);

      if (!photo) {
        return res.status(404).json({ message: "Фото не найдено" });
      }

      res.status(200).json(photo);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении фото: " + err });
    }
  }

  async UpdatePhoto(req, res) {
    try {
      const photo = await Photo.findById(req.params.id);

      if (!photo) {
        return res.status(404).json({ message: "Фото не найдено" });
      }

      if (!photo.userId.equals(req.user._id) && req.user.role !== "admin") {
        return res.status(403).json({ message: "Нет доступа" });
      }

      const { title, categoryId, tags } = req.body || {};

      if (title) photo.title = title;
      if (categoryId) photo.categoryId = categoryId;
      if (tags) photo.tags = String(tags).split(",");

      const files = req.files?.["images[]"];
      if (files) {
        const images = [];
        for (const file of [].concat(files)) {
          images.push(await fileService.saveFile(file));
        }

        for (const image of photo.images) {
          await fileService.deleteFile(image);
        }
        photo.images = images;
      }

      await photo.save();
      res.status(200).json(photo);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при обновлении фото: " + err });
    }
  }

  async DeletePhoto(req, res) {
    try {
      const photo = await Photo.findById(req.params.id);

      if (!photo) {
        return res.status(404).json({ message: "Фото не найдено" });
      }

      if (!photo.userId.equals(req.user._id) && req.user.role !== "admin") {
        return res.status(403).json({ message: "Нет доступа" });
      }

      for (const image of photo.images) {
        await fileService.deleteFile(image);
      }
      await photo.deleteOne();

      res.status(200).json({ message: "Фото удалено" });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении фото: " + err });
    }
  }
}

export default new PhotoController();
