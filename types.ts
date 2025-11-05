
export interface Order {
  price: string;
  amount: string;
}

export interface OrderBook {
  id: number;
  current: number;
  update: number;
  asks: [string, string][]; // [price, amount]
  bids: [string, string][]; // [price, amount]
}
