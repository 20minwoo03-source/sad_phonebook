'use client';

import { Contact } from '@/lib/supabase';

type Props = {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ko-KR');
}

export default function ContactTable({ contacts, onEdit, onDelete }: Props) {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        등록된 연락처가 없습니다.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="py-3 px-4 font-medium">이름</th>
            <th className="py-3 px-4 font-medium">전화번호</th>
            <th className="py-3 px-4 font-medium">등록일</th>
            <th className="py-3 px-4 font-medium text-right">작업</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 font-medium">{c.name}</td>
              <td className="py-3 px-4 text-gray-600">{c.phone}</td>
              <td className="py-3 px-4 text-gray-400">{formatDate(c.created_at)}</td>
              <td className="py-3 px-4 text-right space-x-2">
                <button
                  onClick={() => onEdit(c)}
                  className="text-blue-600 hover:underline"
                >
                  수정
                </button>
                <button
                  onClick={() => {
                    if (confirm(`"${c.name}" 연락처를 삭제하시겠습니까?`)) {
                      onDelete(c.id);
                    }
                  }}
                  className="text-red-500 hover:underline"
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
