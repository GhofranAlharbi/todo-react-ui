import { useState } from "react";
// تخزن قيمة العنوان والوصف usestate

export default function AddTask({ onAdd }) {// onadd جايه من app.jsx
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
// هنا يخزن العنوان والوصف ويكون بدايته فاضي
  const submit = (e) => {//لمن نضغط على addتشتغل عشان تنضاف 
    e.preventDefault();//تخلي الصفحه ماتتحمل كل مره
    if (!title.trim()) return;//عشان العنوان ريكوايرد اذا كان فاضي مايسوي شي

    onAdd(title, description);//نرسلها ل app.jsx حتى يتوصل مع apiويصير للتاسك اضافه
    setTitle("");
    setDescription("");
  };
//بعد مانضيفها تصير الحقول فاضيه
  return (
    <form onSubmit={submit} className="form">
      <input
        className="input"
        placeholder="Title (required)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="input"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      
      <button type="submit" className="btn btnPrimary">
        Add
      </button>
    </form>
  );
}
