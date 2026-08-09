'use client';

import Link from 'next/link';
import StatCard from '@/components/StatCard';
import {
  GraduationCap,
  School,
  Handshake,
  HeartHandshake,
} from 'lucide-react';

interface Summary {
  totalStudents: number;
  totalSchools: number;
  totalSponsors: number;
  totalSponsorships: number;
  activeStudents: number;
}

interface Props {
  summary: Summary;
}

export default function DashboardStats({ summary }: Props) {
  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-2 gap-5 w-full max-w-4xl">

        <Link href="/lsp?section=students" className="block">
          <StatCard
            label="Students"
            value={summary.totalStudents}
            icon={GraduationCap}
          />
        </Link>

        <Link href="/lsp?section=schools" className="block">
          <StatCard
            label="Schools"
            value={summary.totalSchools}
            icon={School}
            accent="green"
          />
        </Link>

        <Link href="/lsp?section=sponsors" className="block">
          <StatCard
            label="Sponsors"
            value={summary.totalSponsors}
            icon={Handshake}
          />
        </Link>

        <Link href="/lsp?section=sponsorships" className="block">
          <StatCard
            label="Sponsorships"
            value={summary.totalSponsorships}
            icon={HeartHandshake}
            accent="green"
          />
        </Link>

        <Link
          href="/lsp?section=active-students"
          className="block col-span-2 flex justify-center"
        >
          <div className="w-full max-w-[calc(50%-0.625rem)]">
            <StatCard
              label="Active Students"
              value={summary.activeStudents}
              icon={GraduationCap}
            />
          </div>
        </Link>

      </div>
    </div>
  );
}
