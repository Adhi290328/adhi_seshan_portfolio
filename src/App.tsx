import { ArrowDown, ArrowUp, ArrowUpRight, Download, Mail, Phone } from 'lucide-react'
import { profile, projects, release, skills } from './Data/projectData'

function TuneSpot() {
  return (
    <section id="tunespot" aria-labelledby="app-name">
      <div className="sleeve" aria-hidden="true">
        <div className="record"><img src="/tunespot.png" alt="" /></div>
      </div>
      <div className="release">
        <small>Featured release / Android</small>
        <h2 id="app-name">TuneSpot</h2>
        <p>Stream music, import Spotify playlists and listen in sync with friends in a Together session.</p>
        <a className="button" href={release.apk} download><Download size={18}/>Download APK</a>
        <span>v1.1.0 · 35.1 MB · Android 7.0+</span>
        <details>
          <summary>Installation &amp; file details</summary>
          <p>Open the downloaded APK on Android and tap Install. If prompted, allow your browser to install this app, then turn that permission off again.</p>
          <p>Signed release {release.version} · SHA-256</p>
          <code>{release.sha256}</code>
        </details>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="split">
      <h2>Get in touch</h2>
      <div className="contacts">
        <a href={'mailto:' + profile.email}><Mail size={20}/>{profile.email}</a>
        <a href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone size={20}/>{profile.phone}</a>
        <div className="links">
          {(['github', 'linkedin', 'instagram'] as const).map((key, i) =>
            <a key={key} href={profile[key]}>{['GitHub', 'LinkedIn', 'Instagram'][i]} <ArrowUpRight size={16}/></a>
          )}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <header id="home">
        <a href="#home" className="brand" aria-label="Adhi Seshan home">AS<span>.</span></a>
        <nav aria-label="Main">
          <a href="#tunespot">TuneSpot</a><a href="#projects">Projects</a>
          <a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <small>{profile.location}</small>
            <h1>{profile.name}<span>.</span></h1>
            <p>Full-stack and Android developer. I build mobile apps and the APIs behind them, with a focus on music, commerce and security.</p>
            <div className="links">
              <a href="#projects">View projects <ArrowDown size={17}/></a>
              <a href="#contact">Get in touch <ArrowUpRight size={17}/></a>
            </div>
          </div>
          <TuneSpot/>
        </section>
        <section id="projects">
          <h2>Selected projects</h2>
          {projects.map(project =>
            <article key={project.name}>
              <h3>{project.name}</h3>
              <div><p>{project.summary}</p><span>{project.tools}</span></div>
              {project.repo && <a href={profile.github + '/' + project.repo} aria-label={'View ' + project.name + ' on GitHub'}>GitHub <ArrowUpRight size={16}/></a>}
            </article>
          )}
        </section>
        <section id="skills" className="split">
          <h2>Skills</h2>
          <dl>{skills.map(([category, list]) =>
            <div key={category}><dt>{category}</dt><dd>{list}</dd></div>
          )}</dl>
        </section>
        <Contact/>
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}<a href="#home">Back to top <ArrowUp size={16}/></a></footer>
    </>
  )
}