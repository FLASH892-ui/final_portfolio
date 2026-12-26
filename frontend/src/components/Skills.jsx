
import FadeInSection from './FadeInSection';

const groups = {
  software: {
    title: 'Software Engineering',
    subtitle: 'Building software and understanding systems.',
    categories: [
      {
        name: 'Web Development',
        skills: [
          ['HTML', 'Working Knowledge'],
          ['CSS', 'Working Knowledge'],
          ['JavaScript', 'Working Knowledge'],
          ['React', 'Currently Learning'],
        ],
      },
      {
        name: 'Programming',
        skills: [
          ['C', 'Working Knowledge'],
          ['C++', 'Working Knowledge'],
          ['Java', 'Currently Learning'],
          ['Python', 'Working Knowledge'],
        ],
      },
      {
        name: 'Backend & Data',
        skills: [
          ['REST APIs', 'Working Knowledge'],
          ['SQL', 'Working Knowledge'],
          ['SQLite', 'Working Knowledge'],
          ['Spring Boot', 'Currently Learning'],
        ],
      },
      {
        name: 'Development Tools',
        skills: [
          ['Git', 'Practical Experience'],
          ['GitHub', 'Practical Experience'],
          ['VS Code', 'Practical Experience'],
          ['Docker', 'Working Knowledge'],
          ['Postman', 'Working Knowledge'],
        ],
      },
    ],
  },

  ai: {
    title: 'AI & Data',
    subtitle: 'Exploring intelligent applications and automation.',
    categories: [
      {
        name: 'AI Systems',
        skills: [
          ['LLMs', 'Working Knowledge'],
          ['RAG Concepts', 'Currently Learning'],
          ['AI Agents', 'Currently Learning'],
        ],
      },
      {
        name: 'Data & Scripting',
        skills: [
          ['Python', 'Working Knowledge'],
          ['NumPy', 'Currently Learning'],
          ['Pandas', 'Currently Learning'],
        ],
      },
      {
        name: 'AI Evaluation',
        skills: [
          ['Instruction Following', 'Working Knowledge'],
          ['Consistency & Relevance', 'Working Knowledge'],
          ['Output Usability', 'Working Knowledge'],
        ],
      },
      {
        name: 'Automation',
        skills: [
          ['n8n', 'Working Knowledge'],
          ['Workflow Design', 'Working Knowledge'],
          ['Tool Integration', 'Currently Learning'],
        ],
      },
    ],
  },

  operations: {
    title: 'Digital Operations',
    subtitle: 'Organising workflows and managing digital activity.',
    categories: [
      {
        name: 'Content Workflows',
        skills: [
          ['Planning', 'Practical Experience'],
          ['Organisation', 'Practical Experience'],
          ['Publishing', 'Practical Experience'],
        ],
      },
      {
        name: 'Community',
        skills: [
          ['Audience Interaction', 'Practical Experience'],
          ['Comment Management', 'Working Knowledge'],
          ['Discord', 'Working Knowledge'],
        ],
      },
      {
        name: 'Quality & Research',
        skills: [
          ['Research', 'Working Knowledge'],
          ['Detail Checking', 'Working Knowledge'],
          ['Documentation', 'Working Knowledge'],
        ],
      },
      {
        name: 'Communication',
        skills: [
          ['Bengali', 'Practical Experience'],
          ['Hindi', 'Practical Experience'],
          ['English', 'Practical Experience'],
        ],
      },
    ],
  },

  creative: {
    title: 'Creative Work',
    subtitle: 'Combining technology with visual communication.',
    categories: [
      {
        name: 'Video',
        skills: [
          ['DaVinci Resolve', 'Working Knowledge'],
          ['CapCut', 'Practical Experience'],
        ],
      },
      {
        name: '3D & Motion',
        skills: [
          ['Blender', 'Currently Learning'],
          ['Fusion', 'Currently Learning'],
        ],
      },
      {
        name: 'Design',
        skills: [
          ['Affinity', 'Working Knowledge'],
          ['Figma', 'Working Knowledge'],
          ['Canva', 'Practical Experience'],
        ],
      },
      {
        name: 'Publishing',
        skills: [
          ['YouTube Content Workflow', 'Practical Experience'],
        ],
      },
    ],
  },
};

const levels = [
  'Practical Experience',
  'Working Knowledge',
  'Currently Learning',
];

export default function Skills({ profile = 'all' }) {
  const selected =
    profile === 'all'
      ? Object.entries(groups)
      : [[profile, groups[profile]]].filter(([, group]) => group);

  return (
    <section id="skills" className="skills-section">
      <FadeInSection>
        <div className="skills-heading">
          <p>02 / CAPABILITIES</p>
          <h2>Skills & Expertise.</h2>
          <span>
            A growing collection of tools, technologies and practical abilities.
          </span>
        </div>

        <div className="skills-grid">
          {selected.map(([key, group], index) => (
            <article className="skills-card" key={key}>
              <div className="skills-card-header">
                <span>0{index + 1} / {key.toUpperCase()}</span>
                <h3>{group.title}</h3>
                <p>{group.subtitle}</p>
              </div>

              <div className="skills-categories">
                {group.categories.map((category) => (
                  <div className="skills-category" key={category.name}>
                    <h4>{category.name}</h4>

                    <div className="skills-list">
                      {category.skills.map(([name, level]) => (
                        <div className="skill-item" key={name}>
                          <span>{name}</span>
                          <span
                            className={`skill-level ${
                              level === 'Practical Experience'
                                ? 'level-practical'
                                : level === 'Working Knowledge'
                                  ? 'level-working'
                                  : 'level-learning'
                            }`}
                          >
                            {level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="skills-legend">
          {levels.map((level) => (
            <span key={level}>{level}</span>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
}
