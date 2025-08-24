const STORAGE_KEY = "coffee_admin_db_v1";

const seed = {
  store_info: [
    {
      id: 1,
      name: "Coffee R Us",
      description: "The go to store for coffee",
      phone_number: "555-5555",
    },
  ],
  coffee: [
    {
      id: 1,
      name: "Vanilla Bean",
      description: "Medium Roast, nutty flavor",
      origin: "Colombia",
      price: 10.0,
    },
    {
      id: 2,
      name: "House Blend",
      description: "Dark Roast, rich flavor",
      origin: "Vietnam",
      price: 12.0,
    },
  ],
};

function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function ok(data) {
  return Promise.resolve({ ok: true, status: 200, json: async () => data });
}

export async function getStoreInfo() {
  const db = loadDB();
  return ok(db.store_info);
}

export async function getProducts() {
  const db = loadDB();
  return ok(db.coffee);
}

export async function getProductById(id) {
  const db = loadDB();
  const item = db.coffee.find((p) => String(p.id) === String(id));
  if (!item) {
    return Promise.resolve({
      ok: false,
      status: 404,
      json: async () => ({ message: "Not found" }),
    });
  }
  return ok(item);
}

export async function createProduct(data) {
  const db = loadDB();
  const nextId = Math.max(0, ...db.coffee.map((p) => Number(p.id))) + 1;
  const newItem = { id: nextId, ...data };
  db.coffee.push(newItem);
  saveDB(db);
  return ok(newItem);
}

export async function updateProduct(id, patch) {
  const db = loadDB();
  const idx = db.coffee.findIndex((p) => String(p.id) === String(id));
  if (idx === -1) {
    return Promise.resolve({
      ok: false,
      status: 404,
      json: async () => ({ message: "Not found" }),
    });
  }
  db.coffee[idx] = { ...db.coffee[idx], ...patch };
  saveDB(db);
  return ok(db.coffee[idx]);
}
