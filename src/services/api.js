const API = "http://localhost:3000";


export async function getTasks() {//دالة تجيب كل المهام
  const res = await fetch(`${API}/tasks`);//نرسل طلب getللسيرفر
  if (!res.ok) throw new Error("Failed to fetch tasks");//نشيك اذا الطلب نجح لو خطايرسل تنبيه
  return res.json();//نحول الرد ل json
}

// POST اضافة تاسك
export async function createTask(title, description) {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return res.json();
}

// PUT اذا اكتملت التاسك 
export async function toggleTask(id) {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "PUT",
  });
  return res.json();
}

// حذف التاسك
export async function removeTask(id) {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
  });
  return res.json();
}
