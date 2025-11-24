'use client';

import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { addProduct } from '@/store/slices/productsSlice';
import ProductForm, { ProductFormData } from '@/components/ProductForm/ProductForm';
import styles from './CreateProductPage.module.css';
import { Product } from '../types/Product';

const CreateProductPage =() => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = (data: ProductFormData) => {
    const newProduct: Product = {
      id: Date.now(),
      title: data.title.trim(),
      price: Number(data.price),
      description: data.description.trim(),
      category: data.category.trim(),
      images: [data.image.trim()],
      reviews: [],
    };

    dispatch(addProduct(newProduct));
    router.push('/products');
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Добавить новый товар</h1>
          <p className={styles.subtitle}>Заполните форму и нажмите «Создать»</p>
        </div>

        <ProductForm
          onSubmit={handleSubmit}
          onCancel={() => router.push('/products')}
        />
      </div>
    </div>
  );
}

export default CreateProductPage;
