import FadeInSection from './FadeInSection';

const profileContent = {
  all: {
    intro: "I'm a BCA student and independent builder interested in software engineering, applied AI, digital workflows, and visual communication.",
    description: "I enjoy understanding how systems fit together, then turning that understanding into practical projects.",
    focus: ['Software Engineering', 'Applied AI', 'Digital Workflows', 'Visual Communication'],
  },

  software: {
    intro: "I study computer applications and build across the web stack.",
    description: "My learning and project work cover frontend interfaces, backend services, APIs, databases, and developer tooling. I value maintainable structure and understanding the system behind the interface.",
    focus: ['Frontend Development', 'Backend Systems', 'APIs & Databases', 'Developer Tooling'],
  },

  ai: {
    intro: "I explore the possibilities of AI-powered software and intelligent systems.",
    description: "My interests include LLM-powered applications, retrieval-augmented generation, AI agents, and automation. I also practise evaluating AI responses and refining prompts and workflows based on observed weaknesses.",
    focus: ['LLM Applications', 'RAG Systems', 'AI Agents', 'Workflow Automation'],
  },

  operations: {
    intro: "I enjoy organising digital workflows and turning scattered activities into structured processes.",
    description: "I have independently managed a YouTube channel workflow, including planning, organising, publishing, presentation, and audience interaction. I value clear communication, careful review, and reliable documentation.",
    focus: ['Workflow Management', 'Content Operations', 'Documentation', 'Online Communities'],
  },

  creative: {
    intro: "I combine technical execution with visual communication to bring ideas to life.",
    description: "I explore video editing, motion and 3D tools, and graphic design software. I enjoy making information and ideas easier to understand through thoughtful visual presentation.",
    focus: ['Graphic Design', 'Video Editing', 'Motion & 3D', 'Visual Communication'],
  },
};

const education = [
  {
    level: 'Secondary',
    institution: 'Dakshinchak High School · WBBSE',
    result: '90%',
  },
  {
    level: 'Higher Secondary',
    institution: 'Egra Jhatulal High School · WBCHSE',
    result: '82% · Science',
  },
  {
    level: 'Undergraduate',
    institution: 'Prabhat Kumar College · CCFUP-NEP',
    result: 'Pursuing · BCA',
  },
];

export default function About({ profile = 'all' }) {
  const current = profileContent[profile] || profileContent.all;

  return (
    <section
  id="about"
  className="about-section py-24 px-6"
>
      <FadeInSection>
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-textMuted mb-4">
            01 / About
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            A little about <span className="text-gradient">me.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div>
            <p className="text-2xl md:text-3xl leading-relaxed font-medium">
              {current.intro}
            </p>

            <p className="mt-6 text-lg leading-relaxed text-textMuted">
              {current.description}
            </p>

            <div className="mt-10">
              <p className="text-sm uppercase tracking-widest mb-5 text-textMuted">
                Areas of focus
              </p>

              <div className="flex flex-wrap gap-3">
                {current.focus.map((item) => (
                  <span
                    key={item}
                    className="border border-white/10 px-4 py-2 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="about-intro"></div>
          </div>

          <div className="about-education">
            <p className="text-sm uppercase tracking-widest mb-6 text-textMuted">
                Education
            </p>

            <div className="space-y-8">
                {education.map((item, index) => (
                <div
                    key={item.level}
                    className="relative pl-6"
                >
                    <span className="absolute w-2 h-2 rounded-full bg-current -left-[5px] top-2" />

                    <p className="text-sm text-textMuted">
                    0{index + 1} / {item.level}
                    </p>

                    <h3 className="text-lg font-semibold mt-2">
                    {item.institution}
                    </h3>

                    <p className="text-sm mt-2 text-textMuted">
                    {item.result}
                    </p>
                </div>
                ))}
            </div>
            </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10">
          <p className="text-sm uppercase tracking-widest text-textMuted mb-4">
            Personal philosophy
          </p>

          <p className="text-xl md:text-2xl leading-relaxed max-w-4xl">
            I believe in understanding things deeply, questioning how they work,
            and building solutions that have practical value.
          </p>
        </div>
      </FadeInSection>
    </section>
  );
}