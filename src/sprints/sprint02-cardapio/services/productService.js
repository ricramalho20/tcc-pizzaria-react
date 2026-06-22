import api from '../../../shared/services/api';
import { products } from '../data/products';

export async function getProducts() {
  try {
    const response = await api.get('/produtos');
    return response.data;
  } catch {
    return products;
  }
}
