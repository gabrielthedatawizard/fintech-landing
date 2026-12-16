import type { SupabaseClient } from "@supabase/supabase-js";

export type BusinessMembership = {
  id: string;
  name: string;
  role: "owner" | "staff";
};

export type ProfileSummary = {
  fullName: string | null;
  activeBusinessId: string | null;
};

export type Resource<T> = {
  data: T | null;
  error: string | null;
};

export type SalesPoint = { day: string; sales: number; onlineSales: number; inShopSales: number; orders: number; inShopOrders: number };
export type TopProduct = { productId: string | null; name: string | null; qty: number; amount: number };
export type StockAlert = { productId: string; name: string; option: string | null; left: number; days: number };

export type BusinessOverview = {
  from: string;
  to: string;
  today: string;
  sales: number;
  onlineSales: number;
  orders: number;
  previousSales: number;
  previousOnlineSales: number;
  previousInShopSales: number;
  previousOrders: number;
  previousInShopOrders: number;
  compare: boolean;
  series: SalesPoint[];
  topProducts: TopProduct[];
  stock: { products: number; out: number; low: number; rows: StockAlert[] };
  buyers: number;
  returning: number;
  inShopSales: number;
  inShopCount: number;
  ordersToConfirm: number;
};

export type InventoryRow = {
  key: string;
  productId: string;
  name: string;
  optionId: string | null;
  optionLabel: string | null;
  sku: string | null;
  price: number;
  onHand: number | null;
  sold30: number | null;
  daysToStockout: number | null;
  stockAnalysisAvailable: boolean;
  imageUrl: string | null;
  kind: "item" | "service";
  madeToOrder: boolean;
  active: boolean;
  unit: string | null;
};

export type BusinessOrder = {
  id: string;
  customerId: string | null;
  status: string;
  paymentStatus: string;
  createdAt: string;
  fulfillment: "delivery" | "pickup";
  total: number;
  customerName: string | null;
  items: { name: string; quantity: number; unitPrice: number }[];
};

export type BusinessTeamMember = {
  userId: string;
  name: string | null;
  role: "owner" | "staff";
  isCurrentUser: boolean;
};

export type BusinessStore = {
  name: string;
  category: string | null;
  phone: string | null;
  description: string | null;
  photoUrl: string | null;
  openingHours: Record<string, unknown> | null;
  landmark: string | null;
  deliveryRadiusKm: number | null;
  deliveryEnabled: boolean | null;
  deliveryFee: number | null;
  pickupEnabled: boolean | null;
  pickupNote: string | null;
};

export type WorkspaceSnapshot = {
  overview: Resource<BusinessOverview>;
  inventory: Resource<InventoryRow[]>;
  orders: Resource<BusinessOrder[]>;
  team: Resource<BusinessTeamMember[]>;
  store: Resource<BusinessStore>;
};

const numeric = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const textOrNull = (value: unknown): string | null =>
  typeof value === "string" && value.trim() ? value : null;

function darDate(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Dar_es_Salaam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function dateBefore(dateKey: string, days: number): string {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

function darDayAfter(dateKey: string): string {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function darDay(value: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Dar_es_Salaam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export async function loadProfileSummary(
  client: SupabaseClient<any>,
  userId: string,
): Promise<ProfileSummary> {
  const { data, error } = await client
    .from("profiles")
    .select("full_name,active_business_id")
    .eq("id", userId)
    .maybeSingle();
  if (error) return { fullName: null, activeBusinessId: null };
  return {
    fullName: textOrNull(data?.full_name),
    activeBusinessId: textOrNull(data?.active_business_id),
  };
}

export async function loadBusinessMemberships(
  client: SupabaseClient<any>,
  userId: string,
): Promise<BusinessMembership[]> {
  const { data: members, error: memberError } = await client
    .from("business_members")
    .select("business_id,role")
    .eq("user_id", userId);
  if (memberError) throw memberError;
  if (!members?.length) return [];

  const ids = [...new Set(members.map((row: any) => String(row.business_id)).filter(Boolean))];
  const { data: businesses, error: businessError } = await client
    .from("businesses")
    .select("id,name")
    .in("id", ids);
  if (businessError) throw businessError;

  const nameById = new Map<string, string>(
    (businesses ?? []).map((row: any) => [String(row.id), String(row.name ?? "Business")]),
  );
  return members
    .map((member: any) => {
      const id = String(member.business_id);
      return {
        id,
        name: nameById.get(id) ?? "Business",
        role: member.role === "owner" ? "owner" as const : "staff" as const,
      };
    })
    .filter((business: BusinessMembership) => nameById.has(business.id));
}

async function loadOverview(
  client: SupabaseClient<any>,
  businessId: string,
  days: number,
): Promise<BusinessOverview> {
  const to = darDate();
  const from = dateBefore(to, Math.max(1, days) - 1);
  const { data, error } = await client.rpc("shop_sales", {
    p_business_id: businessId,
    p_from: from,
    p_to: to,
  });
  if (error) throw error;
  if (!data || typeof data !== "object") throw new Error("The SokoX sales summary was unavailable.");

  const raw = data as Record<string, any>;
  const stock = raw.stock && typeof raw.stock === "object" ? raw.stock : {};
  const previousFrom = dateBefore(from, Math.max(1, days));
  const shopRows = await loadInShopSales(client, businessId, previousFrom, to);
  const shopByDay = new Map<string, { sales: number; count: number }>();
  for (const row of shopRows) {
    const day = darDay(String(row.created_at ?? ""));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const current = shopByDay.get(day) ?? { sales: 0, count: 0 };
    current.sales += numeric(row.total);
    current.count += 1;
    shopByDay.set(day, current);
  }
  const previousTo = dateBefore(from, 1);
  const previousShopRows = shopRows.filter((row: any) => {
    const day = darDay(String(row.created_at ?? ""));
    return day >= previousFrom && day <= previousTo;
  });
  const previousInShopSales = previousShopRows.reduce((sum: number, row: any) => sum + numeric(row.total), 0);
  const previousInShopOrders = previousShopRows.length;
  const inShopSales = numeric(raw.in_shop?.sales);
  const onlineSales = Math.max(0, numeric(raw.sales) - inShopSales);
  return {
    from: String(raw.from ?? from),
    to: String(raw.to ?? to),
    today: String(raw.today ?? to),
    sales: numeric(raw.sales),
    onlineSales,
    orders: Math.round(numeric(raw.orders)),
    previousSales: numeric(raw.prev_sales),
    previousOnlineSales: Math.max(0, numeric(raw.prev_sales) - previousInShopSales),
    previousInShopSales,
    previousOrders: Math.round(numeric(raw.prev_orders)),
    previousInShopOrders,
    compare: raw.compare === true,
    series: (Array.isArray(raw.series) ? raw.series : []).map((point: any) => {
      const day = String(point?.day ?? "");
      const inShop = shopByDay.get(day) ?? { sales: 0, count: 0 };
      const sales = numeric(point?.sales);
      return {
        day,
        sales,
        onlineSales: Math.max(0, sales - inShop.sales),
        inShopSales: inShop.sales,
        orders: Math.round(numeric(point?.orders)),
        inShopOrders: inShop.count,
      };
    }).filter((point: SalesPoint) => /^\d{4}-\d{2}-\d{2}$/.test(point.day)),
    topProducts: (Array.isArray(raw.top) ? raw.top : []).map((item: any) => ({
      productId: textOrNull(item?.product_id),
      name: textOrNull(item?.name),
      qty: Math.round(numeric(item?.qty)),
      amount: numeric(item?.amount),
    })).filter((item: TopProduct) => item.qty > 0),
    stock: {
      products: Math.round(numeric(stock.products)),
      out: Math.round(numeric(stock.out)),
      low: Math.round(numeric(stock.low)),
      rows: (Array.isArray(stock.rows) ? stock.rows : []).map((row: any) => ({
        productId: String(row?.product_id ?? ""),
        name: String(row?.name ?? ""),
        option: textOrNull(row?.option),
        left: Math.max(0, Math.round(numeric(row?.left))),
        days: Math.max(0, Math.round(numeric(row?.days))),
      })).filter((row: StockAlert) => row.name),
    },
    buyers: Math.round(numeric(raw.buyers)),
    returning: Math.round(numeric(raw.returning)),
    inShopSales,
    inShopCount: Math.round(numeric(raw.in_shop?.count)),
    ordersToConfirm: Math.round(numeric(raw.to_confirm)),
  };
}

async function loadInShopSales(
  client: SupabaseClient<any>,
  businessId: string,
  from: string,
  to: string,
): Promise<{ total: number; created_at: string }[]> {
  const rows: { total: number; created_at: string }[] = [];
  const pageSize = 1000;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client
      .from("in_shop_sales")
      .select("total,created_at")
      .eq("business_id", businessId)
      .is("undone_at", null)
      .gte("created_at", `${from}T00:00:00+03:00`)
      .lt("created_at", `${darDayAfter(to)}T00:00:00+03:00`)
      .order("created_at", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    const page = (data ?? []) as { total: number; created_at: string }[];
    rows.push(...page);
    if (page.length < pageSize) return rows;
  }
}

type RawStockUnit = {
  product_id?: unknown;
  option_id?: unknown;
  left?: unknown;
  days?: unknown;
  sold_30?: unknown;
};

function stockKey(productId: string, optionId: string | null): string {
  return `${productId}:${optionId ?? "base"}`;
}

async function loadInventory(
  client: SupabaseClient<any>,
  businessId: string,
): Promise<InventoryRow[]> {
  const baseColumns = "id,name,price,sku,stock,active,image_url,created_at";
  const extendedColumns = `${baseColumns},kind,made_to_order,unit,option_name`;
  const productsResult = await client
    .from("products")
    .select(extendedColumns)
    .eq("business_id", businessId)
    .order("created_at", { ascending: false })
    .limit(500);
  let products: any[];
  if (productsResult.error?.code === "42703") {
    const fallbackResult = await client
      .from("products")
      .select(baseColumns)
      .eq("business_id", businessId)
      .order("created_at", { ascending: false })
      .limit(500);
    if (fallbackResult.error) throw fallbackResult.error;
    products = fallbackResult.data ?? [];
  } else {
    if (productsResult.error) throw productsResult.error;
    products = productsResult.data ?? [];
  }
  if (!products.length) return [];
  const productIds = products.map((product: any) => String(product.id));

  const [optionsResult, stockResult] = await Promise.all([
    client
      .from("product_options")
      .select("id,product_id,label,stock,price,position")
      .in("product_id", productIds)
      .order("position", { ascending: true })
      .order("label", { ascending: true }),
    client.rpc("shop_stock", { p_business_id: businessId }),
  ]);

  const optionsUnavailable = ["42P01", "PGRST205"].includes(optionsResult.error?.code ?? "");
  if (optionsResult.error && !optionsUnavailable) throw optionsResult.error;
  const optionsByProduct = new Map<string, any[]>();
  for (const option of optionsResult.data ?? []) {
    const productId = String(option.product_id);
    optionsByProduct.set(productId, [...(optionsByProduct.get(productId) ?? []), option]);
  }

  const stockAvailable = !stockResult.error && Array.isArray(stockResult.data);
  const stockByUnit = new Map<string, RawStockUnit>();
  if (stockAvailable) {
    for (const unit of stockResult.data as RawStockUnit[]) {
      const productId = String(unit.product_id ?? "");
      if (productId) stockByUnit.set(stockKey(productId, textOrNull(unit.option_id)), unit);
    }
  }

  const rows: InventoryRow[] = [];
  for (const product of products as any[]) {
    const productId = String(product.id);
    const kind = product.kind === "service" ? "service" : "item";
    const madeToOrder = product.made_to_order === true;
    const tracked = kind !== "service" && !madeToOrder;
    const options = optionsByProduct.get(productId) ?? [];
    const units = options.length ? options : [null];

    for (const option of units) {
      const optionId = option ? String(option.id) : null;
      const unit = stockByUnit.get(stockKey(productId, optionId));
      const rawCount = option ? option.stock : product.stock;
      const onHand = !tracked ? null : unit
        ? Math.max(0, Math.round(numeric(unit.left)))
        : rawCount == null ? null : Math.max(0, Math.round(numeric(rawCount)));

      rows.push({
        key: stockKey(productId, optionId),
        productId,
        name: String(product.name ?? "Product"),
        optionId,
        optionLabel: option ? textOrNull(option.label) : null,
        sku: textOrNull(product.sku),
        price: numeric(option?.price ?? product.price),
        onHand,
        sold30: unit ? Math.max(0, Math.round(numeric(unit.sold_30))) : null,
        daysToStockout: unit?.days == null ? null : Math.max(0, Math.round(numeric(unit.days))),
        stockAnalysisAvailable: stockAvailable,
        imageUrl: textOrNull(product.image_url),
        kind,
        madeToOrder,
        active: product.active !== false,
        unit: textOrNull(product.unit),
      });
    }
  }
  return rows;
}

async function loadOrders(
  client: SupabaseClient<any>,
  businessId: string,
): Promise<BusinessOrder[]> {
  const { data, error } = await client
    .from("orders")
    .select("id,customer_id,status,payment_status,created_at,total,fulfillment")
    .eq("business_id", businessId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;
  const rows = data ?? [];
  if (!rows.length) return [];

  let customerNames = new Map<string, string>();
  const namesResult = await client.rpc("order_customer_names", {
    p_order_ids: rows.map((row: any) => String(row.id)),
  });
  if (!namesResult.error && Array.isArray(namesResult.data)) {
    customerNames = new Map(namesResult.data
      .filter((row: any) => row?.order_id && row?.first_name)
      .map((row: any) => [String(row.order_id), String(row.first_name)]));
  }

  const itemResult = await client
    .from("order_items")
    .select("order_id,product_id,qty,price")
    .in("order_id", rows.map((row: any) => String(row.id)));
  const itemRows = itemResult.error ? [] : itemResult.data ?? [];
  const productIds = [...new Set(itemRows.map((item: any) => String(item.product_id ?? "")).filter(Boolean))];
  const productNames = new Map<string, string>();
  if (productIds.length) {
    const productResult = await client.from("products").select("id,name").in("id", productIds);
    if (!productResult.error) {
      for (const product of productResult.data ?? []) productNames.set(String(product.id), String(product.name ?? "Product"));
    }
  }
  const itemsByOrder = new Map<string, BusinessOrder["items"]>();
  for (const item of itemRows as any[]) {
    const orderId = String(item.order_id);
    itemsByOrder.set(orderId, [...(itemsByOrder.get(orderId) ?? []), {
      name: productNames.get(String(item.product_id ?? "")) ?? "Removed product",
      quantity: Math.max(0, Math.round(numeric(item.qty))),
      unitPrice: numeric(item.price),
    }]);
  }

  return rows.map((row: any) => ({
    id: String(row.id),
    customerId: textOrNull(row.customer_id),
    status: String(row.status ?? "unknown"),
    paymentStatus: String(row.payment_status ?? "unknown"),
    createdAt: String(row.created_at ?? ""),
    fulfillment: row.fulfillment === "pickup" ? "pickup" : "delivery",
    total: numeric(row.total),
    customerName: customerNames.get(String(row.id)) ?? null,
    items: itemsByOrder.get(String(row.id)) ?? [],
  }));
}

async function loadBusinessTeam(
  client: SupabaseClient<any>,
  businessId: string,
  userId: string,
): Promise<BusinessTeamMember[]> {
  const { data, error } = await client
    .from("business_members")
    .select("user_id,role")
    .eq("business_id", businessId);
  if (error) throw error;
  const members = (data ?? []).map((row: any) => ({
    userId: String(row.user_id ?? ""),
    role: row.role === "owner" ? "owner" as const : "staff" as const,
  })).filter((member: { userId: string }) => member.userId);
  const ids = [...new Set(members.map((member: { userId: string }) => member.userId))];
  const names = new Map<string, string>();
  if (ids.length) {
    const profiles = await client.from("profiles").select("id,full_name").in("id", ids);
    if (!profiles.error) {
      for (const profile of profiles.data ?? []) {
        const name = textOrNull(profile.full_name);
        if (name) names.set(String(profile.id), name);
      }
    }
  }
  return members.map((member: { userId: string; role: "owner" | "staff" }) => ({
    ...member,
    name: names.get(member.userId) ?? null,
    isCurrentUser: member.userId === userId,
  }));
}

async function loadBusinessStore(
  client: SupabaseClient<any>,
  businessId: string,
): Promise<BusinessStore> {
  const [{ data: profile, error: profileError }, settingsResult] = await Promise.all([
    client.rpc("business_profile", { business_id: businessId }),
    client.from("business_settings")
      .select("delivery_enabled,delivery_fee,pickup_enabled,pickup_note")
      .eq("business_id", businessId)
      .maybeSingle(),
  ]);
  if (profileError) throw profileError;
  if (settingsResult.error) throw settingsResult.error;
  const row = Array.isArray(profile) ? profile[0] : profile;
  if (!row || typeof row !== "object") throw new Error("The SokoX store profile was unavailable.");
  const settings: Record<string, unknown> = settingsResult.data ?? {};
  const hours = row.opening_hours;
  return {
    name: String(row.name ?? "Business"),
    category: textOrNull(row.category),
    phone: textOrNull(row.phone),
    description: textOrNull(row.description),
    photoUrl: textOrNull(row.photo_url),
    openingHours: hours && typeof hours === "object" && !Array.isArray(hours) ? hours as Record<string, unknown> : null,
    landmark: textOrNull(row.landmark_description),
    deliveryRadiusKm: row.delivery_radius_km == null ? null : numeric(row.delivery_radius_km),
    deliveryEnabled: typeof settings.delivery_enabled === "boolean" ? settings.delivery_enabled : null,
    deliveryFee: settings.delivery_fee == null ? null : numeric(settings.delivery_fee),
    pickupEnabled: typeof settings.pickup_enabled === "boolean" ? settings.pickup_enabled : null,
    pickupNote: textOrNull(settings.pickup_note),
  };
}

async function resource<T>(run: () => Promise<T>): Promise<Resource<T>> {
  try {
    return { data: await run(), error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : "Request failed." };
  }
}

export async function loadWorkspaceSnapshot(
  client: SupabaseClient<any>,
  businessId: string,
  days: number,
  userId: string,
): Promise<WorkspaceSnapshot> {
  const [overview, inventory, orders, team, store] = await Promise.all([
    resource(() => loadOverview(client, businessId, days)),
    resource(() => loadInventory(client, businessId)),
    resource(() => loadOrders(client, businessId)),
    resource(() => loadBusinessTeam(client, businessId, userId)),
    resource(() => loadBusinessStore(client, businessId)),
  ]);
  return { overview, inventory, orders, team, store };
}

export async function receiveStock(
  client: SupabaseClient<any>,
  productId: string,
  optionId: string | null,
  quantity: number,
): Promise<void> {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999999) {
    throw new Error("Enter a quantity from 1 to 999,999.");
  }
  const add = optionId ? { option_id: optionId, qty: quantity } : { qty: quantity };
  const { error } = await client.rpc("add_stock", {
    p_product_id: productId,
    p_adds: [add],
  });
  if (!error) return;
  if (error.message === "not_authorized" || error.code === "42501") {
    throw new Error("Only a business owner can record incoming stock.");
  }
  if (error.message === "bad_quantity") throw new Error("Enter a valid stock quantity.");
  throw new Error("SokoX could not save this stock receipt. Refresh and try again.");
}
