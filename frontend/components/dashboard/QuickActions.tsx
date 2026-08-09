'use client';

import Link from 'next/link';
import {
  UserPlus,
  Building2,
  Handshake,
  BadgeDollarSign,
  School,
  FileText,
  Users,
  BarChart3,
} from 'lucide-react';

const actions = [
  {
    title: 'Add Student',
    icon: UserPlus,
    href: '/lsp/students/add',
    color: 'text-brand-blue',
    bg: 'hover:bg-brand-blue-soft',
  },
  {
    title: 'Add School',
    icon: School,
    href: '/lsp/schools/add',
    color: 'text-brand-green',
    bg: 'hover:bg-brand-green-soft',
  },
  {
    title: 'Add Sponsor',
    icon: Handshake,
    href: '/lsp/sponsors/add',
    color: 'text-brand-blue',
    bg: 'hover:bg-brand-blue-soft',
  },
  {
    title: 'Assign Sponsor',
    icon: BadgeDollarSign,
    href: '/lsp/sponsorships/add',
    color: 'text-brand-green',
    bg: 'hover:bg-brand-green-soft',
  },
  {
    title: 'Schools',
    icon: Building2,
    href: '/lsp/schools',
    color: 'text-brand-blue',
    bg: 'hover:bg-brand-blue-soft',
  },
  {
    title: 'Students',
    icon: Users,
    href: '/lsp/students',
    color: 'text-brand-green',
    bg: 'hover:bg-brand-green-soft',
  },
  {
    title: 'Sponsors',
    icon: Handshake,
    href: '/lsp/sponsors',
    color: 'text-brand-blue',
    bg: 'hover:bg-brand-blue-soft',
  },
  {
    title: 'Reports',
    icon: FileText,
    href: '/reports',
    color: 'text-slate-600',
    bg: 'hover:bg-slate-100',
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-3xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className={`rounded-2xl border p-6 transition duration-300 text-center shadow-sm hover:shadow-lg ${action.bg}`}
            >
              <Icon
                size={38}
                className={`mx-auto mb-4 ${action.color}`}
              />

              <h3 className="font-semibold">
                {action.title}
              </h3>
            </Link>
          );
        })}

      </div>

    </div>
  );
}