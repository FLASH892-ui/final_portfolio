
import { useState, useEffect } from 'react';
import {
  TopNav,
  TopNavItem,
  TopNavHeading,
} from '@astryxdesign/core/TopNav';

const navigationItems = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const Nav = ({ profile = 'all' }) => {
  const [activeSection, setActiveSection] = useState('home');


useEffect(() => {
  const handleScroll = () => {
    const activationPoint = window.innerHeight * 0.3;
    let current = 'home';

    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const activeElement = sections.find((element) => {
      const rect = element.getBoundingClientRect();

      return (
        rect.top <= activationPoint &&
        rect.bottom > activationPoint
      );
    });

    if (activeElement) {
      current = activeElement.id;
    } else {
      const previousSections = sections.filter(
        (element) =>
          element.getBoundingClientRect().top <= activationPoint
      );

      if (previousSections.length > 0) {
        current = previousSections[previousSections.length - 1].id;
      }
    }

    setActiveSection(current);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleScroll);
  };
}, []);


  return (
    <div className="portfolio-nav-theme" data-profile={profile}>
      <TopNav
        heading={
          <TopNavHeading
            heading="Avinandan Maity"
            headingHref="#home"
          />
        }
        startContent={
          <>
            {navigationItems.map(({ label, id }) => (
              <TopNavItem
                key={id}
                label={label}
                href={`#${id}`}
                isSelected={activeSection === id}
              />
            ))}
          </>
        }
        label="Portfolio navigation"
      />
    </div>
  );
};

export default Nav;
