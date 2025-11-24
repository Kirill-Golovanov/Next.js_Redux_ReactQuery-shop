// _________________________________
// Использование API DummyJSON
// Вариант с пагинированным запросом
// _________________________________

import axios from "axios";
import { Product } from "@/app/types/Product";

export interface ApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const fetchProducts = async (
  limit: number = 30,
  skip: number = 0
): Promise<ApiResponse> => {
  try {
    const response = await axios.get<ApiResponse>(
      `https://dummyjson.com/products`,
      {
        params: {
          limit,
          skip,
        },
        timeout: 10_000,
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        console.error("Сетевая ошибка:", error.message);
        throw new Error(
          "Нет соединения. Проверьте интернет и попробуйте снова."
        );
      }

      const status = error.response.status;
      const errorData = error.response.data;

      switch (status) {
        case 404:
          throw new Error("Товары не найдены. Проверьте параметры запроса.");
        case 500:
          throw new Error("Серверная ошибка. Попробуйте позже.");
        case 503:
          throw new Error("Сервис временно недоступен. Повторите попытку.");
        default:
          console.error(`HTTP ошибка ${status}:`, errorData);
          throw new Error(
            `Ошибка ${status}. Проверьте данные и повторите запрос.`
          );
      }
    }

    console.error("Критическая ошибка в fetchProducts:", error);
    throw new Error("Произошла внутренняя ошибка. Перезагрузите страницу.");
  }
};
