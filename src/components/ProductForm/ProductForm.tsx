// src/components/ProductForm/ProductForm.tsx

// ProductForm — это чистый UI-компонент, и он не знает, идёт ли отправка данных, или произошла ошибка.

"use client";

import { useState, FormEvent } from "react";
import { Plus } from "lucide-react";
import styles from "./ProductForm.module.css";

export interface ProductFormData {
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
}

interface ProductFormProps {
  initialData?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  submitText?: string;
}

const ProductForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  submitText = "Создать товар",
}: ProductFormProps) => {
  const [form, setForm] = useState<ProductFormData>({
    title: initialData.title || "",
    price: initialData.price || "",
    description: initialData.description || "",
    category: initialData.category || "",
    image: initialData.image || "",
  });

  const [errors, setErrors] = useState<Partial<ProductFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof ProductFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};

    if (!form.title.trim()) newErrors.title = "Название обязательно";
    else if (form.title.length < 3) newErrors.title = "Минимум 3 символа";

    if (!form.price.trim()) newErrors.price = "Цена обязательна";
    else if (isNaN(Number(form.price)) || Number(form.price) <= 0)
      newErrors.price = "Введите корректную цену";

    if (!form.description.trim())
      newErrors.description = "Описание обязательно";
    else if (form.description.length < 10)
      newErrors.description = "Минимум 10 символов";

    if (!form.category.trim()) newErrors.category = "Категория обязательна";

    if (!form.image.trim())
      newErrors.image = "Ссылка на изображение обязательна";
    else if (!form.image.startsWith("http"))
      newErrors.image = "Введите валидную ссылку (http/https)";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validate()) return;

    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.field}>
        <label className={styles.label}>
          Название товара <span className={styles.required}>*</span>
        </label>
        <input
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          className={
            errors.title && submitted ? styles.inputError : styles.input
          }
          placeholder="Например: Футболка с принтом"
        />
        {errors.title && submitted && (
          <p className={styles.error}>{errors.title}</p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Цена ($) <span className={styles.required}>*</span>
        </label>
        <input
          name="price"
          type="text"
          value={form.price}
          onChange={handleChange}
          className={
            errors.price && submitted ? styles.inputError : styles.input
          }
          placeholder="99.99"
        />
        {errors.price && submitted && (
          <p className={styles.error}>{errors.price}</p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Категория <span className={styles.required}>*</span>
        </label>
        <input
          name="category"
          type="text"
          value={form.category}
          onChange={handleChange}
          className={
            errors.category && submitted ? styles.inputError : styles.input
          }
          placeholder="men's clothing, electronics и т.д."
        />
        {errors.category && submitted && (
          <p className={styles.error}>{errors.category}</p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Ссылка на изображение <span className={styles.required}>*</span>
        </label>
        <input
          name="image"
          type="url"
          value={form.image}
          onChange={handleChange}
          className={
            errors.image && submitted ? styles.inputError : styles.input
          }
          placeholder="https://example.com/image.jpg"
        />
        {errors.image && submitted && (
          <p className={styles.error}>{errors.image}</p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Описание <span className={styles.required}>*</span>
        </label>
        <textarea
          name="description"
          rows={5}
          value={form.description}
          onChange={handleChange}
          className={
            errors.description && submitted
              ? styles.textareaError
              : styles.textarea
          }
          placeholder="Расскажите подробнее о товаре..."
        />
        {errors.description && submitted && (
          <p className={styles.error}>{errors.description}</p>
        )}
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submitBtn}>
          <Plus size={20} />
          {submitText}
        </button>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Отмена
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
