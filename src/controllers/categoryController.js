import Category from "../models/Category.js";

class CategoryController {
  async CreateCaetegory(req, res) {
    try {
      const { name, description } = req.body;
      if (!name) {
        res.status(400).json({ message: "Название категории обязательно" });
      }

      const existing = await Category.findOne({ name });

      if (existing) {
        return res
          .status(400)
          .json({ message: "Такая категория уже существует" });
      }

      const category = await Category.create({ name, description });

      res.status(201).json(category);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при создании категории:" + err });
    }
  }

  
  
  async GetAll(req, res) {
    try {
      const categories = await Category.find();
      res.status(200).json(categories);
    } catch (err) {
      res
      .status(500)
      .json({ message: "Ошибка при получении категории" + err });
    }
  }
}

export default new CategoryController();


