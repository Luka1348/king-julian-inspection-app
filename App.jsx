import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  Send,
  Save,
  Download,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Building2,
  ClipboardCheck,
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [setupChecklist, setSetupChecklist] = useState({
    chooseName: false,
    fileArticles: false,
    operatingAgreement: false,
    ein: false,
    bank: false,
    statement: false,
    franchiseTax: false,
    businessLicense: false,
    generalLiability: false,
    eoInsurance: false,
  });

  const [form, setForm] = useState({
    name: "Julian Hernandez",
    llc: "King Julian Inspection Services LLC",
    phone: "(555) 123-4567",
    email: "julian@kingjulianinspection.com",
    certs: "ICC Reinforced Concrete, ICC Structural Steel, ACI Field Tech",
    region: "Southern California",
    years: "5+",
    specialties: "Structural Steel, Reinforced Concrete, Shotcrete",
    turnaround: "Same-day / Next-day reporting",
    company: "Pacific Structural Consulting",
    manager: "Hiring Manager",
  });

  const update = (k, v) => setForm({ ...form, [k]: v });
  const toggleSetupItem = (key) =>
    setSetupChecklist((prev) => ({ ...prev, [key]: !prev[key] }));

  const setupItems = [
    { key: "chooseName", label: "Choose LLC name" },
    { key: "fileArticles", label: "File Articles of Organization (CA LLC-1)" },
    { key: "operatingAgreement", label: "Create Operating Agreement" },
    { key: "ein", label: "Get EIN (IRS)" },
    { key: "bank", label: "Open business bank account" },
    { key: "statement", label: "File Statement of Information (LLC-12)" },
    { key: "franchiseTax", label: "Pay CA $800 Franchise Tax" },
    { key: "businessLicense", label: "Obtain local business license" },
    { key: "generalLiability", label: "Set up General Liability insurance" },
    { key: "eoInsurance", label: "Consider E&O insurance" },
  ];

  const completedSetupCount = setupItems.filter((item) => setupChecklist[item.key]).length;
  const totalSetupCount = setupItems.length;
  const setupProgress = Math.round((completedSetupCount / totalSetupCount) * 100);
  const nextSetupStep =
    setupItems.find((item) => !setupChecklist[item.key])?.label ||
    "LLC setup checklist complete";

  const saveProfile = () => localStorage.setItem("inspectorProfile", JSON.stringify(form));
  const loadProfile = () => {
    const data = localStorage.getItem("inspectorProfile");
    if (data) setForm(JSON.parse(data));
  };
  const exportPDF = () => window.print();

  const emailTemplate = `Subject: Certified Inspector Availability – ${form.llc}

Hi ${form.manager},

I’m reaching out to introduce ${form.llc}. I’m a certified inspector (${form.certs}) with ${form.years} experience specializing in ${form.specialties}.

I’ve attached my inspection package (LOI, resume, capability sheet, and sample report). I’m available throughout ${form.region} and can support your projects immediately.

Best regards,
${form.name}
${form.phone}`;

  const targets = [
    "KPFF Consulting Engineers",
    "AECOM",
    "TTG Engineers",
    "Group Delta",
    "Ninyo & Moore",
  ];

  const docs = useMemo(
    () => ({
      loi: `LETTER OF INTENT

${form.name}
${form.llc}
${form.phone} | ${form.email}

To: ${form.company}
Attn: ${form.manager}

I am writing to express my intent to provide commercial building and special inspection services in support of your projects.

With ${form.years} of field experience and certifications including ${form.certs}, I specialize in ${form.specialties}. My inspections align with CBC, ACI, and ASTM standards, emphasizing accuracy, safety, and documentation integrity.

I provide ${form.turnaround} and maintain strong coordination with contractors and engineering teams to ensure efficient workflow integration.

I am available throughout ${form.region} and can begin immediately.

Sincerely,
${form.name}`,
      resume: `${form.name}
Commercial Building Inspector
${form.phone} | ${form.email} | ${form.region}

SUMMARY
Detail-oriented inspector with ${form.years} experience in commercial construction inspections, specializing in ${form.specialties}.

CERTIFICATIONS
${form.certs}

EXPERIENCE
${form.llc}
- Performed field inspections across multiple project types
- Ensured compliance with CBC, ACI, ASTM standards
- Produced structured reports with photographic documentation
- Collaborated with contractors and engineers on-site

CORE COMPETENCIES
- Code compliance
- Field reporting
- Contractor coordination
- Safety adherence

PROJECT HIGHLIGHTS
- Commercial structural inspection projects
- Concrete and steel compliance verification`,
      capability: `${form.llc}
Professional Inspection Services

CORE SERVICES
- Structural Steel Inspection
- Reinforced Concrete Inspection
- Shotcrete Inspection
- Code Compliance Verification

WHY HIRE US
- ${form.years} field experience
- ${form.turnaround}
- Reliable and accurate reporting
- Strong coordination with project teams

CERTIFICATIONS
${form.certs}

SERVICE AREA
${form.region}

CONTACT
${form.name}
${form.phone}
${form.email}`,
      report: `INSPECTION REPORT

Project: [Project Name]
Location: [Site Address]
Date: [Date]
Inspector: ${form.name}

Inspection Type
[Structural Steel / Concrete / Shotcrete]

Scope
Inspection performed in accordance with CBC and applicable standards.

Observations
- Item 1: [Description]
- Item 2: [Description]

Compliance Status
[✔ Compliant / ⚠ Deficiencies Noted]

Code References
- CBC Section [XXX]
- ACI [XXX]

Photo Documentation
[Attach images]

Inspector Signature
${form.name}`,
      certs: `CERTIFICATIONS

${form.name}

${form.certs}

Copies of certifications available upon request.`,
    }),
    [form]
  );

  const nav = [
    { key: "dashboard", label: "Home", icon: LayoutDashboard },
    { key: "setup", label: "Setup", icon: ClipboardCheck },
    { key: "profile", label: "Profile", icon: User },
    { key: "documents", label: "Docs", icon: FileText },
    { key: "package", label: "Package", icon: Briefcase },
    { key: "email", label: "Email", icon: Send },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-24 md:pb-0 md:flex">
      <aside className="hidden md:flex md:w-72 bg-slate-900 border-r border-white/10 p-5 flex-col">
        <div className="mb-8 flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg">
            KJ
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Inspector Suite</div>
            <div className="text-lg font-semibold">King Julian</div>
          </div>
        </div>

        <nav className="space-y-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition ${
                  active ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-3xl bg-gradient-to-br from-amber-400 to-orange-300 text-slate-950 p-5">
          <div className="text-sm font-semibold">Launch Status</div>
          <div className="text-3xl font-bold mt-2">Ready</div>
          <p className="text-sm mt-2 text-slate-800">Responsive, mobile-first outreach and document builder.</p>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-5 md:space-y-6">
          <header className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-5 md:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-amber-300">Inspection outreach platform</div>
              <h1 className="text-2xl md:text-5xl font-semibold mt-2 tracking-tight">King Julian Inspection App</h1>
              <p className="text-slate-300 mt-3 max-w-3xl text-sm md:text-base">
                Mobile-first workspace for building an inspection profile, generating documents, and sending a professional outreach package.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-3">
              <ActionButton icon={Save} label="Save" onClick={saveProfile} primary />
              <ActionButton icon={Download} label="Load" onClick={loadProfile} />
              <ActionButton icon={Send} label="Export" onClick={exportPDF} />
            </div>
          </header>

          {activeTab === "dashboard" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
                <StatCard icon={Building2} label="Business" value={form.llc} />
                <StatCard icon={User} label="Inspector" value={form.name} />
                <StatCard icon={ShieldCheck} label="Certs" value={form.certs.split(",").length.toString()} />
                <StatCard icon={MapPin} label="Region" value={form.region} />
                <StatCard icon={ClipboardCheck} label="Setup" value={`${setupProgress}%`} />
              </div>

              <div className="grid gap-4 xl:grid-cols-3">
                <Panel title="Quick profile" icon={User}>
                  <div className="space-y-3">
                    <InfoRow icon={Phone} text={form.phone} />
                    <InfoRow icon={Mail} text={form.email} />
                    <InfoRow icon={MapPin} text={form.region} />
                    <InfoRow icon={ShieldCheck} text={form.certs} />
                  </div>
                </Panel>

                <Panel title="Package contents" icon={Briefcase}>
                  <div className="grid gap-2 text-sm text-slate-300">
                    <div>Letter of Intent</div>
                    <div>Resume</div>
                    <div>Capability Sheet</div>
                    <div>Sample Report</div>
                    <div>Certifications Sheet</div>
                  </div>
                </Panel>

                <Panel title="Next step" icon={ClipboardCheck}>
                  <div className="space-y-3">
                    <div className="text-sm text-slate-300">Current progress: {completedSetupCount} of {totalSetupCount} complete</div>
                    <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-amber-400" style={{ width: `${setupProgress}%` }} />
                    </div>
                    <div className="text-sm text-slate-200 font-medium">Next recommended step: {nextSetupStep}</div>
                  </div>
                </Panel>

                <Panel title="Target firms" icon={Building2}>
                  <div className="grid gap-2 text-sm text-slate-300">
                    {targets.map((target) => (
                      <div key={target}>{target}</div>
                    ))}
                  </div>
                </Panel>
              </div>
            </div>
          )}

          {activeTab === "setup" && (
            <Panel title="LLC Setup Checklist" icon={ClipboardCheck}>
              <div className="mb-4 space-y-3">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{completedSetupCount} of {totalSetupCount} complete</span>
                  <span>{setupProgress}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${setupProgress}%` }} />
                </div>
                <div className="text-sm text-slate-200">Next step: {nextSetupStep}</div>
              </div>
              <div className="space-y-3 text-sm text-slate-300">
                {setupItems.map((item) => (
                  <label key={item.key} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={setupChecklist[item.key]}
                      onChange={() => toggleSetupItem(item.key)}
                      className="h-4 w-4"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "profile" && (
            <Panel title="Inspector profile settings" icon={User}>
              <div className="grid gap-4 md:grid-cols-2">
                {Object.entries(form).map(([key, value]) => (
                  <label key={key} className="space-y-2">
                    <div className="text-sm text-slate-300 capitalize">{key}</div>
                    <input
                      value={value}
                      onChange={(e) => update(key, e.target.value)}
                      className="w-full rounded-2xl bg-slate-900 border border-white/10 px-4 py-3 text-white text-base outline-none focus:border-amber-300"
                    />
                  </label>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "documents" && (
            <div className="grid gap-4 xl:grid-cols-2">
              <DocCard title="Letter of Intent" content={docs.loi} />
              <DocCard title="Resume" content={docs.resume} />
              <DocCard title="Capability Sheet" content={docs.capability} />
              <DocCard title="Sample Report" content={docs.report} />
              <DocCard title="Certifications" content={docs.certs} />
            </div>
          )}

          {activeTab === "package" && (
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <Panel title="Send-ready package" icon={Briefcase}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "01_Letter_of_Intent.pdf",
                    "02_Resume.pdf",
                    "03_Capability_Sheet.pdf",
                    "04_Sample_Report.pdf",
                    "05_Certifications.pdf",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-slate-900 p-4 text-slate-200 text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Delivery note" icon={Send}>
                <p className="text-slate-300 text-sm leading-6">
                  This package is designed to help {form.name} present {form.llc} as a ready-to-engage inspection service provider. Finalize the profile, export the package, and send it with the outreach email.
                </p>
              </Panel>
            </div>
          )}

          {activeTab === "email" && (
            <Panel title="Outreach email" icon={Mail}>
              <div className="rounded-2xl bg-white p-4 md:p-5 text-slate-800 overflow-x-auto">
                <pre className="whitespace-pre-wrap text-sm leading-6 font-sans">{emailTemplate}</pre>
              </div>
            </Panel>
          )}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/85">
        <div className="grid grid-cols-6 gap-1 px-2 py-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium transition ${
                  active ? "bg-white text-slate-950" : "text-slate-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, primary = false }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium transition min-h-11 ${
        primary
          ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
          : "bg-white/10 text-white hover:bg-white/15 border border-white/10"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-5 min-h-[120px]">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-slate-400">{label}</div>
        <Icon className="h-4 w-4 text-amber-300 shrink-0" />
      </div>
      <div className="mt-3 text-sm md:text-lg font-semibold leading-snug break-words">{value}</div>
    </div>
  );
}

function Panel({ title, icon: Icon, children }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-5">
        <div className="h-10 w-10 rounded-2xl bg-amber-400/15 flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5 text-amber-300" />
        </div>
        <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function DocCard({ title, content }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white overflow-hidden shadow-2xl shadow-black/20">
      <div className="px-4 py-4 md:px-5 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-sm md:text-base">
        {title}
      </div>
      <div className="p-4 md:p-5 bg-white text-slate-800">
        <pre className="whitespace-pre-wrap text-sm leading-6 font-sans break-words">{content}</pre>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3 text-slate-300 text-sm">
      <Icon className="h-4 w-4 mt-0.5 text-amber-300 shrink-0" />
      <span className="break-words">{text}</span>
    </div>
  );
}
