import { useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  RiDatabase2Line,
  RiMicLine,
  RiChat3Line,
  RiSendPlaneLine,
  RiMailLine,
  RiFileTextLine,
  RiBox3Line,
} from '@remixicon/react'
import { fn } from 'storybook/test'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import {
  Approval as AgentApproval,
  Step,
  Thinking,
  Citation,
  Attachment,
  Suggestion,
  MessageActions,
  Loader,
  PromptInput,
  MessageUser,
  MessageAssistant,
  Reasoning,
  ChainOfThoughtStep,
  ChainOfThought,
  ToolCall,
  Confirmation,
  TaskItem,
  Plan,
  InlineCitation,
  Source,
  Sources,
  Artifact,
  type AgentTask,
} from './agent'

const meta = {
  title: 'UI/Agent',
  component: PromptInput,
  subcomponents: {
    Approval: AgentApproval,
    Step,
    Thinking,
    Citation,
    Attachment,
    Suggestion,
    MessageActions,
    Loader,
    MessageUser,
    MessageAssistant,
    Reasoning,
    ChainOfThoughtStep,
    ChainOfThought,
    ToolCall,
    Confirmation,
    TaskItem,
    Plan,
    InlineCitation,
    Source,
    Sources,
    Artifact,
  },
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { value: '', onValueChange: fn(), onSend: fn() },
} satisfies Meta<typeof PromptInput>
export default meta
type Story = StoryObj<typeof meta>
const question =
  'Tolong buat ringkasan laporan Q3 dan bandingkan dengan Q2. Fokus ke biaya operasional dan beri rekomendasi.'
const answer =
  'Biaya operasional Q3 naik 12% dibanding Q2, terutama dari infrastruktur cloud (+18%) dan lisensi software (+9%).'
const sampleSource = {
  title: 'Statistik belanja TIK pemerintah 2026',
  domain: 'bps.go.id',
  href: 'https://www.bps.go.id',
  description: 'Belanja infrastruktur cloud naik 18% secara tahunan.',
}
const tasks: AgentTask[] = [
  {
    id: 'collect',
    title: 'Kumpulkan deal tanpa aktivitas',
    status: 'done',
    detail: '6 deal',
  },
  { id: 'sort', title: 'Urutkan berdasarkan nilai', status: 'done' },
  {
    id: 'draft',
    title: 'Tulis draf pengingat',
    status: 'inProgress',
    detail: '2 dari 6',
  },
  {
    id: 'approve',
    title: 'Minta persetujuan sebelum kirim',
    status: 'pending',
  },
]
function ThinkingDemo({
  done = false,
  expanded = false,
}: {
  done?: boolean
  expanded?: boolean
}) {
  return (
    <Thinking
      state={done ? 'done' : 'thinking'}
      duration={done ? '8 detik' : '5 dtk'}
      defaultOpen={expanded}
      steps={
        <>
          <Step status="done" label="Mencari 3 kueri" meta="14 hasil" />
          <Step
            status={done ? 'done' : 'active'}
            label="Membaca 4 timeline deal"
            meta="UPS, Kolgate +2"
          />
          <Step
            status={done ? 'done' : 'pending'}
            label="Membandingkan pemilik deal"
          />
        </>
      }
    >
      User minta deal yang tidak ada aktivitas 10 hari atau lebih. Saya filter
      pipeline berdasarkan kontak terakhir, lalu urutkan berdasarkan nilai agar
      risiko terbesar muncul lebih dulu.
    </Thinking>
  )
}
function ComposerDemo(props: React.ComponentProps<typeof PromptInput>) {
  const [draft, setDraft] = useState(props.value)
  const [reasoning, setReasoning] = useState(false)
  const [research, setResearch] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [last, setLast] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  const [model, setModel] = useState('Auto')
  return (
    <div className="grid max-w-[640px] gap-3">
      {last && <MessageUser>{last}</MessageUser>}
      <input
        hidden
        type="file"
        ref={fileInput}
        multiple
        onChange={(e) => {
          setFiles([...files, ...Array.from(e.target.files ?? [])])
          e.target.value = ''
        }}
      />
      <PromptInput
        {...props}
        value={draft}
        onValueChange={(v) => {
          setDraft(v)
          props.onValueChange(v)
        }}
        onSend={(v) => {
          setLast([v, ...files.map((f) => f.name)].filter(Boolean).join('\n'))
          setDraft('')
          setFiles([])
          props.onSend(v)
        }}
        contextUsage={38}
        reasoning={reasoning}
        onReasoningChange={setReasoning}
        onVoice={fn()}
        research={research}
        onResearchChange={setResearch}
        onAttach={() => fileInput.current?.click()}
        attachments={
          files.length > 0 &&
          files.map((f, i) => (
            <Attachment
              key={i}
              name={f.name}
              onRemove={() => setFiles(files.filter((_, j) => i !== j))}
            />
          ))
        }
        modelSelector={
          <Select size="sm" value={model} onValueChange={setModel}>
            <SelectTrigger
              aria-label="Model"
              className="w-fit border-0 shadow-none"
            >
              <RiBox3Line aria-hidden className="size-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {['Auto', 'Auto · Fast'].map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />
    </div>
  )
}
export const Composer: Story = {
  render: (args) => <ComposerDemo key={args.value} {...args} />,
}
export const DisabledPrompt: Story = { ...Composer, args: { disabled: true } }
export const StreamingPrompt: Story = {
  render: function Streaming(args) {
    const [streaming, set] = useState(true)
    return (
      <ComposerDemo {...args} streaming={streaming} onStop={() => set(false)} />
    )
  },
}
export const Attachments: Story = {
  render: () => (
    <div className="grid gap-3">
      {(['file', 'image'] as const).map((type) => (
        <div key={type} className="flex flex-wrap gap-2">
          {(['default', 'uploading', 'error'] as const).map((state) => (
            <Attachment
              key={state}
              name="Laporan-Q3-2026.pdf"
              type={type}
              state={state}
              onRemove={fn()}
            />
          ))}
        </div>
      ))}
    </div>
  ),
}
export const Suggestions: Story = {
  render: function Suggestions() {
    const [value, set] = useState('')
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Suggestion onClick={() => set('Ringkas dokumen ini')}>
          Ringkas dokumen ini
        </Suggestion>
        <Suggestion disabled>Bandingkan laporan</Suggestion>
        <span role="status">{value}</span>
      </div>
    )
  },
}
export const Loading: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['dots', 'shimmer', 'spinner'] as const).map((variant) => (
        <Loader key={variant} variant={variant} />
      ))}
    </div>
  ),
}
function ActionDemo({ text = answer }: { text?: string }) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(null)
  const action = fn()
  return (
    <MessageActions
      copied={copied}
      feedback={feedback}
      onAction={async (a) => {
        action(a)
        if (a === 'like' || a === 'dislike')
          setFeedback(feedback === a ? null : a)
        if (a === 'copy') {
          try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
          } catch {
            setCopied(false)
          }
        }
      }}
    />
  )
}
export const Messages: Story = {
  render: () => (
    <div className="grid gap-5">
      <MessageUser onEdit={fn()} onCopy={fn()}>
        {question}
      </MessageUser>
      <MessageAssistant actions={<ActionDemo />}>{answer}</MessageAssistant>
      <MessageAssistant state="streaming" thinking={<ThinkingDemo />}>
        Membaca laporan Q3…
      </MessageAssistant>
      <MessageUser error="Gagal terkirim." onRetry={fn()}>
        {question}
      </MessageUser>
      <MessageAssistant
        state="error"
        thinking={<ThinkingDemo done />}
        onRetry={fn()}
      >
        {answer}
      </MessageAssistant>
    </div>
  ),
}
export const Activity: Story = {
  render: () => (
    <div className="grid gap-4">
      <ThinkingDemo expanded />
      <ThinkingDemo done />
      <ol>
        <Step status="error" label="Membaca dokumen" meta="Akses ditolak" />
      </ol>
    </div>
  ),
}
export const Tools: Story = {
  render: () => (
    <div className="grid gap-3">
      {(['pending', 'running', 'success', 'error'] as const).map((state) => (
        <ToolCall
          key={state}
          name="Cari deal di CRM"
          toolId="crm.search_deals"
          subtitle={
            {
              pending: 'Menunggu persetujuan',
              running: 'Mencari deal…',
              success: '3 hasil · 1,2 dtk',
              error: 'Gagal setelah 30 dtk',
            }[state]
          }
          state={state}
          defaultOpen={state === 'success'}
          parameters={JSON.stringify(
            { stage: 'negosiasi', minAmount: 100000, quietDays: 10 },
            null,
            2
          )}
          result={
            state === 'error'
              ? 'Timeout setelah 30 detik.'
              : state === 'success'
                ? '3 deal · $1.284.500 total\nWeWork        $588.000\nUPS Freight   $412.500\nKolgate       $284.000'
                : undefined
          }
        />
      ))}
    </div>
  ),
}
export const Approval: Story = {
  render: function Approval() {
    const [state, set] = useState<'request' | 'approved' | 'rejected'>(
      'request'
    )
    return (
      <AgentApproval
        state={state}
        onDecision={set}
        title="Kirim pengingat via Gmail?"
        description="Agent akan mengirim pengingat ke 2 kontak menggunakan Gmail atas nama kamu."
        detailLabel="Kepada"
        detail="anna@ups.com, budi@kolgate.co"
        expiry="Kedaluwarsa dalam 10 menit"
        statusText={
          state === 'approved'
            ? 'Disetujui · dikirim pukul 10.42'
            : 'Ditolak · agent tidak mengirim email'
        }
      />
    )
  },
}
const renewalTasks: AgentTask[] = [
  {
    id: 'calls',
    title: 'Baca 3 panggilan terakhir dengan Figma',
    status: 'done',
    detail: '3 rekaman',
    icon: <RiMicLine />,
  },
  {
    id: 'support',
    title: 'Cek tiket support yang masih terbuka',
    status: 'done',
    detail: '5 terbuka',
    icon: <RiChat3Line />,
  },
  {
    id: 'seats',
    title: 'Ambil pemakaian seat sejak Juli',
    status: 'done',
    detail: 'CRM internal',
    icon: <RiDatabase2Line />,
  },
  {
    id: 'contract',
    title: 'Cari kontrak terbaru',
    status: 'inProgress',
    icon: <RiFileTextLine />,
  },
  {
    id: 'brief',
    title: 'Kirim brief satu halaman',
    status: 'pending',
    detail: '#figma-renewal',
    icon: <RiSendPlaneLine />,
  },
]
const renewalSources = [
  'Panggilan 1',
  'Panggilan 2',
  'Panggilan 3',
  'Tiket support',
  'Pemakaian seat',
  'CRM internal',
  'Drive',
  'Kanal perpanjangan',
]
function RenewalPlan({ state }: { state: 'drafting' | 'running' | 'done' }) {
  const items =
    state === 'drafting'
      ? renewalTasks
          .slice(0, 2)
          .map((t) => ({ ...t, status: 'pending' as const }))
      : state === 'done'
        ? renewalTasks.map((t) => ({
            ...t,
            status: 'done' as const,
            detail: t.id === 'contract' ? 'Drive' : t.detail,
          }))
        : renewalTasks
  return (
    <Plan
      state={state}
      label="Siapkan brief perpanjangan Figma"
      tasks={items}
      sourceCount={renewalSources.length}
      sources={
        <ul>
          {renewalSources.map((s) => (
            <li key={s} className="text-body-12 py-0.5">
              {s}
            </li>
          ))}
        </ul>
      }
      duration={state === 'done' ? 'Selesai · 9 mnt' : '~10 mnt'}
      estimateNote={
        {
          drafting: 'Sekitar 30 kredit',
          running: 'Sekitar 30 kredit · di latar belakang',
          done: '28 kredit terpakai',
        }[state]
      }
      onStop={fn()}
      onViewResult={fn()}
    />
  )
}
export const WorkPlan: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['drafting', 'running', 'done'] as const).map((state) => (
        <RenewalPlan key={state} state={state} />
      ))}
    </div>
  ),
}
export const References: Story = {
  render: () => (
    <div className="grid justify-items-start gap-3">
      <InlineCitation href={sampleSource.href} source={sampleSource}>
        bps.go.id +1
      </InlineCitation>
      <Sources count={2}>
        <Source {...sampleSource} />
        <Source
          title="Realisasi APBN kuartal III 2026"
          domain="kemenkeu.go.id"
          href="https://www.kemenkeu.go.id"
        />
      </Sources>
      <Source variant="detailed" {...sampleSource} />
    </div>
  ),
}
export const Artifacts: Story = {
  render: () => (
    <div className="grid gap-3">
      {(['document', 'code', 'website'] as const).map((type, i) => (
        <div key={type} className="grid gap-2">
          {(['default', 'generating'] as const).map((state) => (
            <Artifact
              key={state}
              type={type}
              state={state}
              title={
                [
                  'Ringkasan biaya Q3 2026',
                  'cost_analysis.py',
                  'Dashboard biaya operasional',
                ][i]
              }
              detail={['v2', 'Python · 128 baris', 'pratinjau tersedia'][i]}
              onOpen={fn()}
            />
          ))}
        </div>
      ))}
    </div>
  ),
}
const dealAnswer =
  'Enam deal belum disentuh lebih dari 10 hari. Dua yang terbesar adalah UPS ($412.500 — champion pindah posisi) dan Kolgate ($284.000 — menunggu legal). Saya sudah menyiapkan pesan singkat untuk masing-masing.'
const references = [
  {
    id: 'crm',
    title: 'CRM internal',
    domain: 'Pipeline penjualan',
    icon: <RiDatabase2Line />,
  },
  { id: 'ups', title: 'Email UPS', domain: 'Gmail', icon: <RiMailLine /> },
  {
    id: 'kolgate',
    title: 'Catatan Kolgate',
    domain: 'CRM',
    icon: <RiFileTextLine />,
  },
  { id: 'wework', title: 'Timeline WeWork', domain: 'CRM' },
  { id: 'owners', title: 'Pemilik deal', domain: 'CRM' },
]
export const Conversation: Story = {
  render: function Conversation() {
    const [sourcesOpen, setSourcesOpen] = useState(false)
    const [messages, set] = useState<string[]>([])
    const [draft, setDraft] = useState('')
    return (
      <div className="mx-auto grid max-w-[640px] gap-5">
        <MessageUser>
          Temukan deal tanpa aktivitas selama 10 hari dan siapkan pengingat.
        </MessageUser>
        <MessageAssistant
          time="14.14"
          thinking={<ThinkingDemo done />}
          actions={<ActionDemo text={dealAnswer} />}
          citations={
            <>
              {references.slice(0, 3).map((ref) => (
                <Citation
                  key={ref.title}
                  href={'#agent-reference-' + ref.id}
                  icon={ref.icon}
                  onClick={() => setSourcesOpen(true)}
                >
                  {ref.title}
                </Citation>
              ))}
              <Citation
                type="more"
                onClick={() => setSourcesOpen(!sourcesOpen)}
              >
                +2
              </Citation>
            </>
          }
        >
          {dealAnswer}
        </MessageAssistant>
        <Sources
          count={references.length}
          open={sourcesOpen}
          onOpenChange={setSourcesOpen}
        >
          {references.map((ref) => (
            <div id={'agent-reference-' + ref.id} key={ref.id}>
              <Source {...ref} />
            </div>
          ))}
        </Sources>
        <Plan tasks={tasks} />
        {messages.map((m, i) => (
          <MessageUser key={i}>{m}</MessageUser>
        ))}
        <div>
          <Suggestion onClick={() => setDraft('Ringkas dokumen ini')}>
            Ringkas dokumen ini
          </Suggestion>
        </div>
        <PromptInput
          value={draft}
          onValueChange={setDraft}
          onSend={(v) => {
            set([...messages, v])
            setDraft('')
          }}
        />
      </div>
    )
  },
}
