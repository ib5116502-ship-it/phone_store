import Category from "../models/Category.js";

class CategoryController {
  async CreateCategory(req, res) {
    try {
      const { name, slug } = req.body;
      if (!name || !slug) {
        return res.status(400).json({ message: "Название и slug категории обязательны" });
      }

      const existing = await Category.findOne({ name });

      if (existing) {
        return res.status(400).json({ message: "Такая категория уже существует" });
      }

      const category = await Category.create({ name, slug });

      res.status(201).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при создании категории: " + err });
    }
  }

  async GetAll(req, res) {
    try {
      const categories = await Category.find();
      res.status(200).json(categories);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении категории: " + err });
    }
  }

  async UpdateCategory(req, res) {
    try {
      const { name, slug } = req.body;
      const category = await Category.findByIdAndUpdate(
        req.params.id,
        { name, slug },
        { returnDocument: "after", runValidators: true },
      );

      if (!category) {
        return res.status(404).json({ message: "Категория не найдена" });
      }

      res.status(200).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при обновлении категории: " + err });
    }
  }

  async DeleteCategory(req, res) {
    try {
      const category = await Category.findByIdAndDelete(req.params.id);

      if (!category) {
        return res.status(404).json({ message: "Категория не найдена" });
      }

      res.status(200).json({ message: "Категория удалена" });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении категории: " + err });
    }
  }
}

export default new CategoryController();
