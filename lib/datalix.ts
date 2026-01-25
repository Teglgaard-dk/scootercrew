// Datalix API Client for AstralHosting.dk
// Documentation: https://datalix.eu/reseller

const DATALIX_API_BASE = "https://api.datalix.eu/v1";

interface DatalixProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billing_cycle: string;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    bandwidth: string;
    location: string;
  };
  category: string;
  available: boolean;
}

interface DatalixOrder {
  id: string;
  product_id: string;
  status: string;
  created_at: string;
  ip_address?: string;
  credentials?: {
    username: string;
    password: string;
  };
}

interface DatalixApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

class DatalixClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<DatalixApiResponse<T>> {
    const url = `${DATALIX_API_BASE}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        data: null as T,
        error: errorData.message || `HTTP Error: ${response.status}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data: data as T,
    };
  }

  // Get all available VPS products
  async getProducts(): Promise<DatalixApiResponse<DatalixProduct[]>> {
    return this.request<DatalixProduct[]>("/products");
  }

  // Get a specific product by ID
  async getProduct(productId: string): Promise<DatalixApiResponse<DatalixProduct>> {
    return this.request<DatalixProduct>(`/products/${productId}`);
  }

  // Create a new order
  async createOrder(
    productId: string,
    customerEmail: string,
    hostname?: string
  ): Promise<DatalixApiResponse<DatalixOrder>> {
    return this.request<DatalixOrder>("/orders", {
      method: "POST",
      body: JSON.stringify({
        product_id: productId,
        customer_email: customerEmail,
        hostname: hostname || "server",
      }),
    });
  }

  // Get order status
  async getOrder(orderId: string): Promise<DatalixApiResponse<DatalixOrder>> {
    return this.request<DatalixOrder>(`/orders/${orderId}`);
  }

  // Get all orders
  async getOrders(): Promise<DatalixApiResponse<DatalixOrder[]>> {
    return this.request<DatalixOrder[]>("/orders");
  }

  // Get account balance
  async getBalance(): Promise<DatalixApiResponse<{ balance: number; currency: string }>> {
    return this.request<{ balance: number; currency: string }>("/account/balance");
  }
}

// Singleton instance
let datalixClient: DatalixClient | null = null;

export function getDatalixClient(): DatalixClient {
  if (!datalixClient) {
    const apiKey = process.env.DATALIX_API_KEY;
    if (!apiKey) {
      throw new Error("DATALIX_API_KEY environment variable is not set");
    }
    datalixClient = new DatalixClient(apiKey);
  }
  return datalixClient;
}

// Helper object for easy API access
export const datalixApi = {
  async getProducts() {
    return getDatalixClient().getProducts();
  },
  async getProduct(productId: string) {
    return getDatalixClient().getProduct(productId);
  },
  async createOrder(params: {
    productId: string;
    customerEmail: string;
    hostname?: string;
    paymentReference?: string;
  }) {
    return getDatalixClient().createOrder(
      params.productId,
      params.customerEmail,
      params.hostname
    );
  },
  async getOrder(orderId: string) {
    return getDatalixClient().getOrder(orderId);
  },
  async getOrders() {
    return getDatalixClient().getOrders();
  },
  async getBalance() {
    return getDatalixClient().getBalance();
  },
};

export type { DatalixProduct, DatalixOrder, DatalixApiResponse };
export { DatalixClient };
