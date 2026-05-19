'use client';

import { useEffect, useState } from 'react';
import ContactTable from '@/components/ContactTable';
import ContactModal from '@/components/ContactModal';
import { Contact } from '@/lib/supabase';

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);

  async function fetchContacts() {
    const res = await fetch('/api/contacts');
    const data = await res.json();
    setContacts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(contact: Contact) {
    setEditing(contact);
    setModalOpen(true);
  }

  async function handleSave(name: string, phone: string): Promise<string | null> {
    const url = editing ? `/api/contacts/${editing.id}` : '/api/contacts';
    const method = editing ? 'PATCH' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    });

    const data = await res.json();
    if (!res.ok) return data.error ?? '저장에 실패했습니다.';

    await fetchContacts();
    return null;
  }

  async function handleDelete(id: string) {
    await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">전화번호부</h1>
          <button
            onClick={openAdd}
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + 연락처 추가
          </button>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">불러오는 중...</div>
        ) : (
          <ContactTable
            contacts={contacts}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}
      </div>

      {modalOpen && (
        <ContactModal
          contact={editing}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </main>
  );
}
