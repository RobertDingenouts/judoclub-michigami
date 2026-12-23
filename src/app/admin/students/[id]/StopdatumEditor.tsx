'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// Bewerkbare 'Gestopt per' in het volledig dossier. Zelfde semriek als de
// statusknoppen in de ledenlijst (member-status API): toekomstige stopdatum =
// nog volwaardig lid t/m die dag, archief volgt automatisch de dag erna.
export function StopdatumEditor({ memberId, clubStatus, leaveDate }: {
  memberId: string
  clubStatus: string
  leaveDate: string | null
}) {
  const router = useRouter()
  const initial = leaveDate ? new Date(leaveDate).toISOString().split('T')[0] : ''
  const [value, setValue] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  if (clubStatus !== 'GESTOPT') return null

  const save = async () => {
    if (!value || saving) return
    setSaving(true)
    setSaved(false)
    try {
      const res = await fetch('/api/admin2/member-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberId, clubStatus: 'GESTOPT', leaveDate: value }),
      })
      if (res.ok) setSaved(true)
    } finally {
      setSaving(false)
      router.refresh()
    }
  }

  return (
    <div>
      <p className="text-xs font-medium text-gray-500">Gestopt per</p>
      <div className="mt-0.5 flex flex-wrap items-center gap-2">
        <input
          type="date"
          value={value}
          onChange={e => { setValue(e.target.value); setSaved(false) }}
          className="rounded-sm border border-gray-300 px-2 py-1 text-sm focus:border-[#a90000] focus:outline-none focus:ring-1 focus:ring-[#a90000]"
        />
        <button
          onClick={save}
          disabled={!value || saving || value === initial}
          className="rounded-sm bg-[#a90000] px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-[#8c0000] disabled:opacity-40"
        >
          {saving ? 'Opslaan…' : 'Opslaan'}
        </button>
        {saved && <span className="text-xs text-green-700">✓ Opgeslagen</span>}
      </div>
      <p className="mt-1 text-[11px] text-gray-400">Toekomstige datum: lid blijft actief t/m die dag, daarna automatisch archief.</p>
    </div>
  )
}
