import { Contact, Email, Label, Thread, Folder, EmailTemplate, Attachment } from './types';

// ─── Labels ──────────────────────────────────────────────────────────────────

export const labels: Label[] = [
  { id: 'firmware', name: 'Firmware', color: 'orange' },
  { id: 'hardware', name: 'Hardware', color: 'blue' },
  { id: 'telemetry', name: 'Telemetry', color: 'green' },
  { id: 'logistics', name: 'Logistics', color: 'purple' },
  { id: 'design', name: 'Design', color: 'cyan' },
  { id: 'qa', name: 'QA', color: 'red' },
  { id: 'release', name: 'Release', color: 'yellow' },
];

// ─── Contacts ────────────────────────────────────────────────────────────────

export const contacts: Contact[] = [
  {
    id: 'tarundeep',
    name: 'Tarundeep Singh',
    email: 'tarundeep@chicanegt.com',
    role: 'Firmware Lead',
    department: 'Engineering',
    status: 'online',
    isExternal: false,
  },
  {
    id: 'dashmeet',
    name: 'Dashmeet Singh',
    email: 'dashmeet@chicanegt.com',
    role: 'Hardware Engineer',
    department: 'Engineering',
    status: 'online',
    isExternal: false,
  },
  {
    id: 'ananthu',
    name: 'Ananthu',
    email: 'ananthu@chicanegt.com',
    role: 'Lead Designer',
    department: 'Design',
    status: 'away',
    isExternal: false,
  },
  {
    id: 'sarah',
    name: 'Sarah Chen',
    email: 'sarah@chicanegt.com',
    role: 'QA Lead',
    department: 'Quality',
    status: 'online',
    isExternal: false,
  },
  {
    id: 'mike',
    name: 'Mike Torres',
    email: 'mike@chicanegt.com',
    role: 'Logistics Manager',
    department: 'Operations',
    status: 'busy',
    isExternal: false,
  },
  {
    id: 'dev',
    name: 'Dev Kapoor',
    email: 'dev@chicanegt.com',
    role: 'CTO',
    department: 'Executive',
    status: 'online',
    isExternal: false,
  },
  {
    id: 'lisa',
    name: 'Lisa Weber',
    email: 'lisa@chicanegt.com',
    role: 'Driver Software Lead',
    department: 'Engineering',
    status: 'offline',
    isExternal: false,
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    email: 'priya@chicanegt.com',
    role: 'Embedded Systems Engineer',
    department: 'Engineering',
    status: 'online',
    isExternal: false,
  },
  {
    id: 'james',
    name: 'James Liu',
    email: 'james@shenzhenpcb.cn',
    role: 'PCB Manufacturing Lead',
    department: 'Manufacturing',
    status: 'offline',
    isExternal: true,
  },
  {
    id: 'maria',
    name: 'Maria Gonzalez',
    email: 'maria@fedex-logistics.com',
    role: 'Shipping Coordinator',
    department: 'Logistics',
    status: 'offline',
    isExternal: true,
  },
  {
    id: 'alex',
    name: 'Alex Drummond',
    email: 'alex@simracersunited.com',
    role: 'Community Manager',
    department: 'External',
    status: 'online',
    isExternal: true,
  },
  {
    id: 'currentUser',
    name: 'You',
    email: 'you@chicanegt.com',
    role: 'Engineer',
    department: 'Engineering',
    status: 'online',
    isExternal: false,
  },
];

export const currentUser = contacts.find(c => c.id === 'currentUser')!;

const getContact = (id: string): Contact => contacts.find(c => c.id === id)!;

// ─── Folders ─────────────────────────────────────────────────────────────────

export const folders: Folder[] = [
  { id: 'inbox', name: 'Inbox', icon: 'Inbox', count: 12 },
  { id: 'starred', name: 'Starred', icon: 'Star', count: 3 },
  { id: 'sent', name: 'Sent', icon: 'Send', count: 0 },
  { id: 'drafts', name: 'Drafts', icon: 'FileEdit', count: 2 },
  { id: 'archive', name: 'Archive', icon: 'Archive', count: 0 },
  { id: 'trash', name: 'Trash', icon: 'Trash2', count: 0 },
];

// ─── Email Templates ─────────────────────────────────────────────────────────

export const emailTemplates: EmailTemplate[] = [
  {
    id: 'bug-report',
    name: 'Bug Report',
    subject: '[BUG] ',
    body: `<p><strong>Component:</strong> [Component Name]</p>
<p><strong>Severity:</strong> [Critical/High/Medium/Low]</p>
<p><strong>Steps to Reproduce:</strong></p>
<ol><li>Step 1</li><li>Step 2</li></ol>
<p><strong>Expected Behavior:</strong></p>
<p><strong>Actual Behavior:</strong></p>
<p><strong>Firmware Version:</strong></p>
<p><strong>Telemetry Logs:</strong> [Attach .csv]</p>`,
    category: 'Engineering',
  },
  {
    id: 'release-notes',
    name: 'Release Notes',
    subject: '[RELEASE] Driver Software v',
    body: `<h3>Release Notes — v[X.Y.Z]</h3>
<p><strong>Date:</strong> ${new Date().toISOString().split('T')[0]}</p>
<h4>What's New</h4>
<ul><li>Feature 1</li></ul>
<h4>Bug Fixes</h4>
<ul><li>Fix 1</li></ul>
<h4>Known Issues</h4>
<ul><li>Issue 1</li></ul>
<p><strong>Firmware Compatibility:</strong> v3.2.0+</p>`,
    category: 'Release',
  },
  {
    id: 'shipping-update',
    name: 'Shipping Update',
    subject: '[LOGISTICS] Shipment Update — ',
    body: `<p><strong>Shipment ID:</strong> [ID]</p>
<p><strong>Origin:</strong> Shenzhen, China</p>
<p><strong>Destination:</strong> Chicane HQ</p>
<p><strong>ETA:</strong> [Date]</p>
<p><strong>Contents:</strong></p>
<ul><li>Item 1 × quantity</li></ul>
<p><strong>Status:</strong> [In Transit / Customs / Delivered]</p>`,
    category: 'Logistics',
  },
  {
    id: 'calibration-report',
    name: 'Calibration Report',
    subject: '[CALIBRATION] Belt Tension Report — Unit ',
    body: `<p><strong>Unit ID:</strong> [UNIT-XXX]</p>
<p><strong>Test Date:</strong> ${new Date().toISOString().split('T')[0]}</p>
<p><strong>Belt Tension (N):</strong> [Value]</p>
<p><strong>FFB Response (ms):</strong> [Value]</p>
<p><strong>Peak Torque (Nm):</strong> [Value]</p>
<p><strong>Pass/Fail:</strong> [PASS/FAIL]</p>
<p><strong>Notes:</strong></p>`,
    category: 'QA',
  },
];

// ─── Mock Attachments ────────────────────────────────────────────────────────

const attachments: { [key: string]: Attachment } = {
  fw_bin: { id: 'att-1', name: 'wheelbase_fw_v3.2.1.bin', type: 'bin', size: 2457600 },
  telemetry_csv: { id: 'att-2', name: 'telemetry_lap42.csv', type: 'csv', size: 184320 },
  pcb_pdf: { id: 'att-3', name: 'pcb_schematic_rev4.pdf', type: 'pdf', size: 5242880 },
  calibration_csv: { id: 'att-4', name: 'calibration_report_batch7.csv', type: 'csv', size: 92160 },
  tension_csv: { id: 'att-5', name: 'belt_tension_data_aug.csv', type: 'csv', size: 156000 },
  hotfix_bin: { id: 'att-6', name: 'emergency_hotfix_3.2.2.bin', type: 'bin', size: 1048576 },
  design_pdf: { id: 'att-7', name: 'wheel_rim_concept_v2.pdf', type: 'pdf', size: 8388608 },
  driver_log: { id: 'att-8', name: 'driver_crash_dump.log', type: 'log', size: 45056 },
  spec_pdf: { id: 'att-9', name: 'motor_spec_sheet_mige130.pdf', type: 'pdf', size: 3145728 },
  latency_csv: { id: 'att-10', name: 'ffb_latency_benchmark.csv', type: 'csv', size: 230400 },
};

// ─── Mock Emails ─────────────────────────────────────────────────────────────

export const mockEmails: Email[] = [
  // ═══ Thread 1: Critical FFB Latency Bug ═══
  {
    id: 'e1-1',
    threadId: 't1',
    from: getContact('tarundeep'),
    to: [getContact('dashmeet'), getContact('dev')],
    cc: [getContact('sarah')],
    subject: '🚨 [CRITICAL] FFB Latency Spike — 14ms Detected on STM32H7',
    body: `<p>Team,</p>
<p>We just hit a <strong>critical latency spike</strong> during bench testing. The force feedback loop on the STM32H7 is spiking to <code>14.2ms</code> under sustained load — our target is &lt;1ms for any competitive sim racing wheel.</p>
<p>I've traced it to the DMA transfer in the motor control ISR. The double-buffering handoff is stalling when the USB bulk transfer coincides with the ADC conversion completion interrupt.</p>
<h4>Root Cause (Preliminary)</h4>
<pre><code>// Current ISR priority scheme — BROKEN
NVIC_SetPriority(TIM1_UP_IRQn, 2);    // Motor PWM
NVIC_SetPriority(DMA1_Stream0_IRQn, 2); // ADC DMA — SAME PRIORITY!
NVIC_SetPriority(OTG_FS_IRQn, 1);      // USB — TOO HIGH</code></pre>
<p>The USB interrupt is preempting the motor control loop. We need to restructure the entire interrupt priority scheme.</p>
<p>@dashmeet — can you verify this against the PCB trace analysis? I want to rule out EMI from the gate driver.</p>
<p>Attaching telemetry and firmware binary.</p>
<p>— Tarundeep</p>`,
    preview: 'We just hit a critical latency spike during bench testing. The FFB loop on STM32H7 is spiking to 14.2ms...',
    date: '2026-08-13T14:32:00Z',
    isRead: false,
    isStarred: true,
    isArchived: false,
    isDeleted: false,
    isPinned: true,
    isSnoozed: false,
    labels: [labels[0], labels[2]], // Firmware, Telemetry
    priority: 'critical',
    attachments: [attachments.fw_bin, attachments.telemetry_csv],
    reactions: [
      { emoji: '🔥', users: ['dashmeet', 'dev'], count: 2 },
      { emoji: '👀', users: ['sarah'], count: 1 },
    ],
    mentions: ['dashmeet'],
    readReceipt: {
      readBy: ['dashmeet'],
      readAt: { dashmeet: '2026-08-13T14:35:00Z' },
    },
  },
  {
    id: 'e1-2',
    threadId: 't1',
    from: getContact('dashmeet'),
    to: [getContact('tarundeep'), getContact('dev')],
    cc: [getContact('sarah')],
    subject: 'Re: 🚨 [CRITICAL] FFB Latency Spike — 14ms Detected on STM32H7',
    body: `<p>Tarundeep,</p>
<p>I just ran the PCB trace analysis. <strong>EMI is not the issue</strong> — the gate driver switching noise is well within spec at 42mV pk-pk on the ADC reference rail.</p>
<p>But I found something else. The DMA controller is configured for word-aligned transfers but the ADC buffer in your firmware is <em>half-word aligned</em>. The Cortex-M7 is doing byte-lane fixups on every transfer.</p>
<pre><code>// In adc_config.c — line 147
uint16_t adc_buffer[ADC_CHANNELS] __attribute__((aligned(2)));
// Should be:
uint16_t adc_buffer[ADC_CHANNELS] __attribute__((aligned(4)));</code></pre>
<p>This alone could account for 3-4ms of the spike. Combined with your ISR priority fix, we should be back under 1ms.</p>
<p>I'll prep a test build tonight. @sarah please have a stress test rig ready for tomorrow AM.</p>
<p>— Dashmeet</p>`,
    preview: 'I just ran the PCB trace analysis. EMI is not the issue — the gate driver switching noise is well within spec...',
    date: '2026-08-13T15:18:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0], labels[1]], // Firmware, Hardware
    priority: 'critical',
    attachments: [attachments.pcb_pdf],
    reactions: [
      { emoji: '🎯', users: ['tarundeep'], count: 1 },
      { emoji: '💯', users: ['dev'], count: 1 },
    ],
    replyTo: 'e1-1',
    mentions: ['sarah'],
  },
  {
    id: 'e1-3',
    threadId: 't1',
    from: getContact('dev'),
    to: [getContact('tarundeep'), getContact('dashmeet')],
    cc: [getContact('sarah')],
    subject: 'Re: 🚨 [CRITICAL] FFB Latency Spike — 14ms Detected on STM32H7',
    body: `<p>Great detective work, both of you.</p>
<p>This is a P0 — block the v3.2.1 release until this is verified fixed. I'm moving the sprint deadline by 2 days.</p>
<p>Tarundeep — also check if the USB endpoint configuration is using isochronous transfers. We should be using interrupt endpoints for HID data at 1kHz polling rate, not bulk.</p>
<p>Let's sync at 10am tomorrow with the test results.</p>
<p>— Dev</p>`,
    preview: 'Great detective work, both of you. This is a P0 — block the v3.2.1 release until this is verified...',
    date: '2026-08-13T15:45:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0]],
    priority: 'critical',
    attachments: [],
    reactions: [{ emoji: '👍', users: ['tarundeep', 'dashmeet'], count: 2 }],
    replyTo: 'e1-2',
  },

  // ═══ Thread 2: Belt Tension Calibration ═══
  {
    id: 'e2-1',
    threadId: 't2',
    from: getContact('sarah'),
    to: [getContact('dashmeet'), getContact('tarundeep')],
    subject: '[QA] Belt Tension Calibration — Batch 7 Variance Report',
    body: `<p>Hi team,</p>
<p>Completed the calibration run on Batch 7 (25 units). Results are concerning:</p>
<table style="border-collapse:collapse;width:100%">
<tr style="border-bottom:1px solid #333"><th style="text-align:left;padding:8px">Metric</th><th style="text-align:left;padding:8px">Spec</th><th style="text-align:left;padding:8px">Actual Mean</th><th style="text-align:left;padding:8px">Std Dev</th></tr>
<tr style="border-bottom:1px solid #333"><td style="padding:8px">Belt Tension</td><td style="padding:8px">45 ± 2N</td><td style="padding:8px">47.3N</td><td style="padding:8px">3.8N ⚠️</td></tr>
<tr style="border-bottom:1px solid #333"><td style="padding:8px">Peak Torque</td><td style="padding:8px">25Nm</td><td style="padding:8px">24.1Nm</td><td style="padding:8px">0.9Nm ✅</td></tr>
<tr><td style="padding:8px">Endurance (4hr)</td><td style="padding:8px">&lt;5% drift</td><td style="padding:8px">8.2% drift</td><td style="padding:8px">2.1% ⚠️</td></tr>
</table>
<p>The belt tension variance is <strong>90% over spec</strong>. 6 out of 25 units failed the endurance test. I suspect the tensioner spring in the new supplier's batch has inconsistent heat treatment.</p>
<p>Full data attached. Recommend holding shipment until we root cause.</p>
<p>— Sarah</p>`,
    preview: 'Completed the calibration run on Batch 7 (25 units). Results are concerning — belt tension variance is 90% over spec...',
    date: '2026-08-13T11:20:00Z',
    isRead: false,
    isStarred: true,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[5], labels[1]], // QA, Hardware
    priority: 'high',
    attachments: [attachments.calibration_csv, attachments.tension_csv],
    reactions: [{ emoji: '😰', users: ['mike'], count: 1 }],
  },
  {
    id: 'e2-2',
    threadId: 't2',
    from: getContact('dashmeet'),
    to: [getContact('sarah'), getContact('tarundeep')],
    cc: [getContact('mike')],
    subject: 'Re: [QA] Belt Tension Calibration — Batch 7 Variance Report',
    body: `<p>Sarah,</p>
<p>Thanks for the thorough report. I pulled the supplier certs for the tensioner springs — you're right, the Rockwell hardness is all over the map:</p>
<ul>
<li>Batch 6 (old supplier): HRC 42-44 ✅</li>
<li>Batch 7 (new supplier): HRC 38-47 ❌</li>
</ul>
<p>That 9-point spread explains the tension variance perfectly. The softer springs are sagging under sustained load, causing the drift.</p>
<p>@mike — we need to flag this with the supplier immediately. Can you also check if we have any Batch 6 springs in reserve?</p>
<p>I can design a compensating firmware profile that adjusts motor current based on real-time tension feedback, but that's a bandaid, not a fix.</p>
<p>— Dashmeet</p>`,
    preview: 'Thanks for the thorough report. I pulled the supplier certs for the tensioner springs — Rockwell hardness is all over the map...',
    date: '2026-08-13T12:05:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[1], labels[3]], // Hardware, Logistics
    priority: 'high',
    attachments: [],
    reactions: [],
    replyTo: 'e2-1',
    mentions: ['mike'],
  },

  // ═══ Thread 3: Component Shipping Delay ═══
  {
    id: 'e3-1',
    threadId: 't3',
    from: getContact('james'),
    to: [getContact('mike')],
    cc: [getContact('dashmeet')],
    subject: '[EXTERNAL] PCB Shipment Delay — Rev4 Boards Held at Customs',
    body: `<p>Hi Mike,</p>
<p>Bad news — the Rev4 PCB shipment (500 units) is being held at Shenzhen customs for additional inspection. The new RoHS compliance documentation they're requesting wasn't in the original export paperwork.</p>
<p>We're working with our customs broker to expedite, but realistically looking at a <strong>5-7 business day delay</strong>.</p>
<p>Updated timeline:</p>
<ul>
<li>Original ETA: Aug 18</li>
<li>Revised ETA: Aug 25-27</li>
</ul>
<p>I've attached the updated PCB schematic with the compliance markings they need. Can you confirm these match your import documentation?</p>
<p>Apologies for the delay.</p>
<p>Best regards,<br/>James Liu<br/>ShenzhenPCB Manufacturing</p>`,
    preview: 'Bad news — the Rev4 PCB shipment (500 units) is being held at Shenzhen customs for additional inspection...',
    date: '2026-08-13T08:15:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[3]], // Logistics
    priority: 'high',
    attachments: [attachments.pcb_pdf],
    reactions: [],
  },
  {
    id: 'e3-2',
    threadId: 't3',
    from: getContact('mike'),
    to: [getContact('james')],
    cc: [getContact('dashmeet'), getContact('dev')],
    subject: 'Re: [EXTERNAL] PCB Shipment Delay — Rev4 Boards Held at Customs',
    body: `<p>James,</p>
<p>Thanks for the heads up. I've checked our import docs — the RoHS cert reference number was updated in June but the export manifest still has the old one. That's likely the flag.</p>
<p>I'll send you the updated cert directly. Should be a 24hr fix once customs has it.</p>
<p>@dev — FYI, this delay might impact the Q3 production target. We have a 2-week buffer built in, but if this slips further we'll need to discuss priorities.</p>
<p>— Mike</p>`,
    preview: 'Thanks for the heads up. I\'ve checked our import docs — the RoHS cert reference number was updated in June...',
    date: '2026-08-13T09:30:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[3]],
    priority: 'normal',
    attachments: [],
    reactions: [{ emoji: '👍', users: ['james'], count: 1 }],
    replyTo: 'e3-1',
    mentions: ['dev'],
  },

  // ═══ Thread 4: Driver Software Release ═══
  {
    id: 'e4-1',
    threadId: 't4',
    from: getContact('lisa'),
    to: [getContact('tarundeep'), getContact('dashmeet'), getContact('sarah')],
    cc: [getContact('dev'), getContact('ananthu')],
    subject: '[RELEASE] Chicane Driver Software v2.4.1 — Release Candidate',
    body: `<p>Team,</p>
<p>v2.4.1 RC1 is ready for final review. Here's the changelog:</p>
<h4>🆕 New Features</h4>
<ul>
<li>Real-time FFB telemetry overlay in the control panel</li>
<li>Per-game force feedback profiles (iRacing, ACC, rFactor2)</li>
<li>One-click firmware update with rollback support</li>
</ul>
<h4>🐛 Bug Fixes</h4>
<ul>
<li>Fixed memory leak in USB HID descriptor parser (3.2MB/hr → 0)</li>
<li>Resolved deadlock in concurrent profile switching</li>
<li>Fixed incorrect endianness in telemetry CSV export</li>
</ul>
<h4>⚠️ Known Issues</h4>
<ul>
<li>Bluetooth LE pairing unstable on Windows 10 21H2 (investigating)</li>
<li>Telemetry graph drops frames above 500Hz sample rate</li>
</ul>
<p>@ananthu — the new FFB overlay uses your mockups. Can you do a final visual review before we ship?</p>
<p>@sarah — please run the full regression suite on this RC. Target sign-off by Friday.</p>
<p>Binary and crash dump from the last known issue attached.</p>
<p>— Lisa</p>`,
    preview: 'v2.4.1 RC1 is ready for final review. New features include real-time FFB telemetry overlay, per-game profiles...',
    date: '2026-08-13T10:00:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[6]], // Release
    priority: 'normal',
    attachments: [attachments.hotfix_bin, attachments.driver_log],
    reactions: [
      { emoji: '🚀', users: ['dev', 'tarundeep'], count: 2 },
      { emoji: '🎉', users: ['ananthu'], count: 1 },
    ],
    mentions: ['ananthu', 'sarah'],
  },

  // ═══ Thread 5: Physics Engine Bug ═══
  {
    id: 'e5-1',
    threadId: 't5',
    from: getContact('tarundeep'),
    to: [getContact('lisa'), getContact('dashmeet')],
    subject: '[BUG] Quaternion Drift in Physics Engine — FFB Goes Crazy After 20min',
    body: `<p>Lisa, Dashmeet,</p>
<p>Found a nasty bug in the physics engine. After ~20 minutes of continuous operation, the quaternion representing wheel rotation accumulates numerical drift and the FFB output starts oscillating wildly.</p>
<p>The issue is in our quaternion integration — we're not renormalizing after each Euler step:</p>
<pre><code>// physics_engine.c — quaternion_integrate()
q.w += 0.5f * dt * (-q.x*wx - q.y*wy - q.z*wz);
q.x += 0.5f * dt * ( q.w*wx + q.y*wz - q.z*wy);
q.y += 0.5f * dt * ( q.w*wy + q.z*wx - q.x*wz);
q.z += 0.5f * dt * ( q.w*wz + q.x*wy - q.y*wx);
// MISSING: quaternion_normalize(&q);</code></pre>
<p>Without normalization, |q| drifts to ~1.003 after 20min, which compounds exponentially. By 30min, the force vector magnitude is 40% off.</p>
<p>Fix is trivial but the implications are serious — every unit shipped with v3.1.x firmware has this bug. We need a hotfix firmware push.</p>
<p>— Tarundeep</p>`,
    preview: 'Found a nasty bug in the physics engine. After ~20 minutes, the quaternion drift causes FFB to oscillate wildly...',
    date: '2026-08-12T16:45:00Z',
    isRead: true,
    isStarred: true,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0], labels[2]], // Firmware, Telemetry
    priority: 'critical',
    attachments: [attachments.latency_csv],
    reactions: [
      { emoji: '🐛', users: ['lisa', 'dashmeet'], count: 2 },
    ],
  },
  {
    id: 'e5-2',
    threadId: 't5',
    from: getContact('lisa'),
    to: [getContact('tarundeep'), getContact('dashmeet')],
    subject: 'Re: [BUG] Quaternion Drift in Physics Engine — FFB Goes Crazy After 20min',
    body: `<p>Tarundeep,</p>
<p>Good catch! I'll include the normalize fix in the v2.4.1 driver and we'll push a firmware hotfix through the OTA channel.</p>
<p>Quick question — should we also add a watchdog that detects |q| > 1.001 and forces a hard reset of the physics state? Belt-and-suspenders approach.</p>
<p>Also, I ran some numbers — at our 8kHz physics tick rate, the drift is:</p>
<ul>
<li>After 10min: |q| = 1.0008 (imperceptible)</li>
<li>After 20min: |q| = 1.003 (noticeable FFB jitter)</li>
<li>After 30min: |q| = 1.012 (dangerous oscillation)</li>
<li>After 60min: |q| = 1.09 (motor stall risk)</li>
</ul>
<p>This has been in production for 3 weeks. Surprised we haven't gotten more reports — probably because most sessions are under 20min.</p>
<p>— Lisa</p>`,
    preview: 'Good catch! I\'ll include the normalize fix in v2.4.1 and push a firmware hotfix through OTA...',
    date: '2026-08-12T17:30:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0]],
    priority: 'critical',
    attachments: [],
    reactions: [{ emoji: '👍', users: ['tarundeep'], count: 1 }],
    replyTo: 'e5-1',
  },

  // ═══ Thread 6: Design Review ═══
  {
    id: 'e6-1',
    threadId: 't6',
    from: getContact('ananthu'),
    to: [getContact('dev'), getContact('dashmeet')],
    subject: '[DESIGN] Wheel Rim Concept v2 — Quick-Release Mechanism',
    body: `<p>Hey team,</p>
<p>Attached is the updated concept for the GT-style wheel rim with the new quick-release mechanism. Key changes from v1:</p>
<ul>
<li>🔧 70mm bolt circle → 50.8mm (2") for Fanatec/Moza compatibility</li>
<li>🎨 Carbon fiber faceplate with integrated RGB status ring</li>
<li>📐 6° paddle shifter offset for better ergonomics</li>
<li>🔌 USB-C passthrough for aux devices (button boxes, displays)</li>
</ul>
<p>The quick-release uses a 1/4-turn bayonet lock — much faster than the current 6-bolt pattern. Tested with one hand while wearing racing gloves.</p>
<p>I need feedback by EOD Wednesday to hit the CNC prototype deadline.</p>
<p>— Ananthu</p>`,
    preview: 'Attached is the updated concept for the GT-style wheel rim with the new quick-release mechanism...',
    date: '2026-08-13T09:00:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[4]], // Design
    priority: 'normal',
    attachments: [attachments.design_pdf],
    reactions: [
      { emoji: '🔥', users: ['dev', 'dashmeet'], count: 2 },
      { emoji: '😍', users: ['tarundeep'], count: 1 },
    ],
  },

  // ═══ Thread 7: Community Feedback (External) ═══
  {
    id: 'e7-1',
    threadId: 't7',
    from: getContact('alex'),
    to: [getContact('dev')],
    subject: '[EXTERNAL] SimRacers United — Community Feedback Summary Q3',
    body: `<p>Hi Dev,</p>
<p>Here's the quarterly community feedback rollup from our forums and Discord:</p>
<h4>Top Requests (by votes)</h4>
<ol>
<li><strong>iRacing native FFB profile</strong> — 847 votes ⭐</li>
<li><strong>Wireless wheel option</strong> — 623 votes</li>
<li><strong>Linux driver support</strong> — 512 votes</li>
<li><strong>Sequential shifter attachment</strong> — 445 votes</li>
<li><strong>Open-source firmware SDK</strong> — 389 votes</li>
</ol>
<h4>Top Complaints</h4>
<ol>
<li>FFB becomes "jittery" after extended sessions (likely your quaternion bug!)</li>
<li>Windows driver installer requires admin — corp IT blocks it</li>
<li>No macOS support</li>
</ol>
<p>The community really loves the build quality and torque output. Your NPS is 72 which is exceptional for a v1 product.</p>
<p>Happy to jump on a call to discuss the roadmap alignment.</p>
<p>— Alex Drummond<br/>SimRacers United</p>`,
    preview: 'Here\'s the quarterly community feedback rollup from our forums and Discord. Top request: iRacing native FFB profile...',
    date: '2026-08-12T14:00:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [],
    priority: 'normal',
    attachments: [],
    reactions: [
      { emoji: '🏎️', users: ['dev'], count: 1 },
    ],
  },

  // ═══ Thread 8: Motor Specification ═══
  {
    id: 'e8-1',
    threadId: 't8',
    from: getContact('dashmeet'),
    to: [getContact('tarundeep'), getContact('dev')],
    subject: '[HARDWARE] Motor Upgrade Proposal — MiGe 130ST-M10010 vs Current',
    body: `<p>Team,</p>
<p>I've been benchmarking the MiGe 130ST-M10010 as a potential upgrade from our current motor. Here are the numbers:</p>
<table style="border-collapse:collapse;width:100%">
<tr style="border-bottom:1px solid #333"><th style="text-align:left;padding:8px">Spec</th><th style="text-align:left;padding:8px">Current (80ST)</th><th style="text-align:left;padding:8px">MiGe 130ST</th><th style="text-align:left;padding:8px">Delta</th></tr>
<tr style="border-bottom:1px solid #333"><td style="padding:8px">Peak Torque</td><td style="padding:8px">10Nm</td><td style="padding:8px">25Nm</td><td style="padding:8px">+150% 🚀</td></tr>
<tr style="border-bottom:1px solid #333"><td style="padding:8px">Rated Speed</td><td style="padding:8px">3000rpm</td><td style="padding:8px">1000rpm</td><td style="padding:8px">-67% ⚠️</td></tr>
<tr style="border-bottom:1px solid #333"><td style="padding:8px">Cogging</td><td style="padding:8px">2.1%</td><td style="padding:8px">0.8%</td><td style="padding:8px">-62% ✅</td></tr>
<tr><td style="padding:8px">Unit Cost</td><td style="padding:8px">$85</td><td style="padding:8px">$220</td><td style="padding:8px">+159% 💰</td></tr>
</table>
<p>The torque upgrade is massive, but the lower rated speed means we'd need a different belt ratio. The cogging reduction alone would make the FFB feel significantly smoother.</p>
<p>Cost impact: +$135/unit → ~$67.5k increase for a 500-unit batch.</p>
<p>Spec sheet attached. Thoughts?</p>
<p>— Dashmeet</p>`,
    preview: 'I\'ve been benchmarking the MiGe 130ST-M10010 as a potential motor upgrade. Peak torque goes from 10Nm to 25Nm...',
    date: '2026-08-12T11:00:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[1]], // Hardware
    priority: 'normal',
    attachments: [attachments.spec_pdf],
    reactions: [
      { emoji: '💪', users: ['tarundeep'], count: 1 },
    ],
  },

  // ═══ Thread 9: Shipping Update (External) ═══
  {
    id: 'e9-1',
    threadId: 't9',
    from: getContact('maria'),
    to: [getContact('mike')],
    subject: '[EXTERNAL] FedEx Shipment #FX-8842917 — Delivery Confirmation',
    body: `<p>Hi Mike,</p>
<p>Confirming delivery of shipment FX-8842917:</p>
<ul>
<li><strong>Contents:</strong> 200x Belt assemblies (GT2 profile, 9mm width)</li>
<li><strong>Delivered:</strong> August 12, 2026 at 14:22 EST</li>
<li><strong>Signed by:</strong> R. Martinez (Receiving Dock B)</li>
</ul>
<p>Please confirm receipt and condition. Next scheduled shipment (motor mounts, 150 units) is on track for August 20.</p>
<p>Best,<br/>Maria Gonzalez<br/>FedEx Logistics</p>`,
    preview: 'Confirming delivery of shipment FX-8842917: 200x Belt assemblies delivered August 12 at 14:22 EST...',
    date: '2026-08-12T19:30:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[3]], // Logistics
    priority: 'low',
    attachments: [],
    reactions: [],
  },

  // ═══ Thread 10: Firmware OTA Architecture ═══
  {
    id: 'e10-1',
    threadId: 't10',
    from: getContact('priya'),
    to: [getContact('tarundeep'), getContact('lisa')],
    subject: '[RFC] Firmware OTA Update Architecture — Dual-Bank Flash Proposal',
    body: `<p>Hi Tarundeep, Lisa,</p>
<p>Following up on the OTA discussion, here's my proposal for a dual-bank flash architecture for safe firmware updates:</p>
<h4>Architecture</h4>
<pre><code>Flash Layout (2MB):
┌─────────────────┐ 0x08000000
│   Bootloader    │ 64KB (write-protected)
├─────────────────┤ 0x08010000
│   Bank A (Active) │ 960KB
├─────────────────┤ 0x08100000
│   Bank B (Staging) │ 960KB
├─────────────────┤ 0x081F0000
│   Config/NVS    │ 64KB
└─────────────────┘</code></pre>
<h4>Update Flow</h4>
<ol>
<li>Download new firmware to inactive bank via USB/BLE</li>
<li>Verify CRC32 + RSA-2048 signature</li>
<li>Set boot flag to swap banks</li>
<li>Reboot → bootloader reads flag → jumps to new bank</li>
<li>If new firmware fails health check within 10s, auto-rollback</li>
</ol>
<p>This gives us brick-proof updates. Even a power loss during flash won't corrupt the running firmware.</p>
<p>Implementation estimate: ~2 weeks for bootloader + host-side tooling.</p>
<p>— Priya</p>`,
    preview: 'Here\'s my proposal for a dual-bank flash architecture for safe firmware OTA updates with auto-rollback...',
    date: '2026-08-12T09:15:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0]], // Firmware
    priority: 'normal',
    attachments: [],
    reactions: [
      { emoji: '🧠', users: ['tarundeep'], count: 1 },
      { emoji: '👏', users: ['lisa'], count: 1 },
    ],
  },

  // ═══ Thread 11: Telemetry Dashboard ═══
  {
    id: 'e11-1',
    threadId: 't11',
    from: getContact('ananthu'),
    to: [getContact('lisa'), getContact('tarundeep')],
    subject: '[DESIGN] Telemetry Dashboard Redesign — Dark Mode Mockups',
    body: `<p>Hey everyone,</p>
<p>I've completed the telemetry dashboard redesign. Going full dark mode with data-dense layouts inspired by F1 pit wall screens.</p>
<h4>Key Design Decisions</h4>
<ul>
<li>🎨 <strong>Color System:</strong> Using our brand orange (#FF5F1F) for critical alerts, cyan (#00D4FF) for telemetry traces, green (#00FF41) for nominal values</li>
<li>📊 <strong>Layout:</strong> 4-quadrant view — FFB waveform, motor temp, belt tension live graph, and session stats</li>
<li>🔤 <strong>Typography:</strong> JetBrains Mono for all numerical data (tabular figures prevent layout shift)</li>
<li>⚡ <strong>Animations:</strong> 60fps CSS-only gauge animations — no JS requestAnimationFrame overhead</li>
</ul>
<p>The design supports both 1080p and 4K displays. At 4K, we can show the full 8kHz waveform without downsampling.</p>
<p>I'll share the Figma link in Slack. Need design sign-off from both of you before I hand off to frontend.</p>
<p>— Ananthu</p>`,
    preview: 'Completed the telemetry dashboard redesign. Going full dark mode with data-dense layouts inspired by F1 pit wall screens...',
    date: '2026-08-11T15:00:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[4], labels[2]], // Design, Telemetry
    priority: 'normal',
    attachments: [attachments.design_pdf],
    reactions: [
      { emoji: '🎨', users: ['lisa', 'tarundeep'], count: 2 },
      { emoji: '🔥', users: ['dev'], count: 1 },
    ],
  },

  // ═══ Thread 12: STM32 Flash Failure ═══
  {
    id: 'e12-1',
    threadId: 't12',
    from: getContact('sarah'),
    to: [getContact('tarundeep'), getContact('priya')],
    subject: '[BUG] STM32 Firmware Flash Failure — 3 Units Bricked in QA',
    body: `<p>Tarundeep, Priya,</p>
<p>Three units bricked during firmware flash in today's QA run. All three failed at the same point — sector erase on flash bank 2, offset 0x08100000.</p>
<p>Error from ST-Link:</p>
<pre><code>Error: Flash write failed @ 0x08100000
Error: stm32h7x_write_block: flash not erased at 0x08100000
Error: failed to write target memory at 0x08100000</code></pre>
<p>I suspect the flash write protection bits are being set incorrectly during the bootloader init. The option bytes show:</p>
<pre><code>RDP Level: 0 (no protection)
WRP Sectors: 0x000000FF (sectors 0-7 PROTECTED!)
PCROP: disabled</code></pre>
<p>Sectors 0-7 shouldn't all be write-protected — only sector 0 (bootloader) should be.</p>
<p>Can't continue QA until this is resolved. All remaining units are on hold.</p>
<p>— Sarah</p>`,
    preview: 'Three units bricked during firmware flash in today\'s QA run. All failed at sector erase on flash bank 2...',
    date: '2026-08-13T13:00:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0], labels[5]], // Firmware, QA
    priority: 'high',
    attachments: [],
    reactions: [
      { emoji: '😱', users: ['priya'], count: 1 },
    ],
  },

  // ═══ Thread 13: Standup Reminder / Internal ═══
  {
    id: 'e13-1',
    threadId: 't13',
    from: getContact('dev'),
    to: [getContact('tarundeep'), getContact('dashmeet'), getContact('ananthu'), getContact('sarah'), getContact('lisa'), getContact('priya'), getContact('mike')],
    subject: '🏁 Weekly All-Hands — Agenda & Action Items',
    body: `<p>Team,</p>
<p>Quick agenda for tomorrow's all-hands (10:00 AM, Conference Room B / Zoom):</p>
<ol>
<li><strong>Production Status</strong> — Mike (5 min)
  <ul><li>PCB shipment delay impact</li><li>Belt assembly inventory</li></ul>
</li>
<li><strong>Firmware v3.2.1</strong> — Tarundeep (10 min)
  <ul><li>FFB latency fix status</li><li>Quaternion bug hotfix plan</li></ul>
</li>
<li><strong>Driver v2.4.1 RC</strong> — Lisa (10 min)
  <ul><li>Regression test results</li><li>Release timeline</li></ul>
</li>
<li><strong>Design Updates</strong> — Ananthu (5 min)
  <ul><li>Wheel rim concept v2 feedback</li><li>Telemetry dashboard handoff</li></ul>
</li>
<li><strong>Q3 Roadmap Review</strong> — Dev (15 min)
  <ul><li>Community feedback integration</li><li>Motor upgrade decision</li></ul>
</li>
</ol>
<p>Please update your sprint cards before the meeting.</p>
<p>— Dev</p>`,
    preview: 'Quick agenda for tomorrow\'s all-hands: Production status, Firmware v3.2.1, Driver v2.4.1 RC, Design updates...',
    date: '2026-08-13T16:00:00Z',
    isRead: false,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: true,
    isSnoozed: false,
    labels: [],
    priority: 'normal',
    attachments: [],
    reactions: [
      { emoji: '✅', users: ['tarundeep', 'dashmeet', 'lisa'], count: 3 },
      { emoji: '🏁', users: ['ananthu'], count: 1 },
    ],
  },

  // ═══ Thread 14: Sent email ═══
  {
    id: 'e14-1',
    threadId: 't14',
    from: getContact('currentUser'),
    to: [getContact('tarundeep')],
    subject: 'Quick question — CAN bus baud rate for pedal input',
    body: `<p>Hey Tarundeep,</p>
<p>Quick question — are we running the CAN bus at 500kbps or 1Mbps for the pedal input? I'm seeing some dropped frames in my load cell telemetry and want to rule out bus saturation.</p>
<p>Also, do we have a CAN message ID allocation doc somewhere? I don't want to collide with the steering angle messages.</p>
<p>Thanks!</p>`,
    preview: 'Quick question — are we running the CAN bus at 500kbps or 1Mbps for the pedal input?',
    date: '2026-08-13T11:30:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [labels[0]],
    priority: 'normal',
    attachments: [],
    reactions: [],
  },

  // ═══ Thread 15: Draft email ═══
  {
    id: 'e15-1',
    threadId: 't15',
    from: getContact('currentUser'),
    to: [getContact('dev')],
    subject: '[DRAFT] Proposal — Open-Source Firmware SDK',
    body: `<p>Hi Dev,</p>
<p>Following up on the community feedback about an open-source firmware SDK. I think we should seriously consider this. Here's my thinking:</p>
<p><strong>Pros:</strong></p>
<ul>
<li>Community-contributed sim game profiles</li>
<li>Third-party peripheral support (button boxes, handbrakes)</li>
<li>Recruitment pipeline — best contributors become hires</li>
</ul>
<p><strong>Cons:</strong></p>
<ul>
<li>IP exposure risk (mitigation: keep motor control closed, open the API layer)</li>
<li>Support burden</li>
</ul>
<p>[TODO: add competitive analysis — Simucube, VRS, Moza SDKs]</p>`,
    preview: 'Following up on the community feedback about an open-source firmware SDK. I think we should seriously consider...',
    date: '2026-08-13T17:00:00Z',
    isRead: true,
    isStarred: false,
    isArchived: false,
    isDeleted: false,
    isPinned: false,
    isSnoozed: false,
    labels: [],
    priority: 'normal',
    attachments: [],
    reactions: [],
  },
];

// ─── Thread Builder ──────────────────────────────────────────────────────────

function buildThread(threadId: string, emails: Email[]): Thread {
  const threadEmails = emails.filter(e => e.threadId === threadId).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const lastEmail = threadEmails[threadEmails.length - 1];
  const firstEmail = threadEmails[0];

  const participantIds = new Set<string>();
  threadEmails.forEach(e => {
    participantIds.add(e.from.id);
    e.to.forEach(t => participantIds.add(t.id));
    e.cc?.forEach(c => participantIds.add(c.id));
  });

  const participants = Array.from(participantIds)
    .map(id => contacts.find(c => c.id === id)!)
    .filter(Boolean);

  const allLabels = new Map<string, Label>();
  threadEmails.forEach(e => e.labels.forEach(l => allLabels.set(l.id, l)));

  return {
    id: threadId,
    subject: firstEmail.subject.replace(/^Re:\s*/i, ''),
    emails: threadEmails,
    participants,
    lastActivity: lastEmail.date,
    isRead: threadEmails.every(e => e.isRead),
    isStarred: threadEmails.some(e => e.isStarred),
    isPinned: threadEmails.some(e => e.isPinned),
    labels: Array.from(allLabels.values()),
    priority: threadEmails.reduce((max, e) => {
      const order: Record<string, number> = { critical: 4, high: 3, normal: 2, low: 1 };
      return order[e.priority] > order[max] ? e.priority : max;
    }, 'low' as string) as Email['priority'],
    snippet: lastEmail.preview,
    attachmentCount: threadEmails.reduce((sum, e) => sum + e.attachments.length, 0),
  };
}

const threadIds = [...new Set(mockEmails.map(e => e.threadId))];
export const mockThreads: Thread[] = threadIds
  .map(id => buildThread(id, mockEmails))
  .sort((a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime());

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getThreadById(id: string): Thread | undefined {
  return mockThreads.find(t => t.id === id);
}

export function getEmailsByThreadId(threadId: string): Email[] {
  return mockEmails
    .filter(e => e.threadId === threadId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getThreadsForFolder(folder: string): Thread[] {
  switch (folder) {
    case 'inbox':
      return mockThreads.filter(t => 
        t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser')
      );
    case 'sent':
      return mockThreads.filter(t => 
        t.emails.some(e => e.from.id === 'currentUser' && !e.isDeleted)
      );
    case 'drafts':
      return mockThreads.filter(t =>
        t.emails.some(e => e.subject.includes('[DRAFT]'))
      );
    case 'starred':
      return mockThreads.filter(t => t.isStarred);
    case 'archive':
      return mockThreads.filter(t => t.emails.some(e => e.isArchived));
    case 'trash':
      return mockThreads.filter(t => t.emails.some(e => e.isDeleted));
    default:
      return mockThreads;
  }
}

export function searchThreads(query: string): Thread[] {
  const q = query.toLowerCase();
  return mockThreads.filter(t =>
    t.subject.toLowerCase().includes(q) ||
    t.snippet.toLowerCase().includes(q) ||
    t.participants.some(p => 
      p.name.toLowerCase().includes(q) || 
      p.email.toLowerCase().includes(q)
    ) ||
    t.labels.some(l => l.name.toLowerCase().includes(q)) ||
    t.emails.some(e => e.body.toLowerCase().includes(q))
  );
}
