
import React, { useEffect, useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  MessageCircle, ArrowRight, Menu, X, Cpu, Zap, Database, Terminal, ShieldCheck, ChevronRight, Globe, Github, Layers, Plus, Trash2, Edit3, Lock, Save, Loader2
} from 'lucide-react';
import { STUDIO_INFO, BLOG_POSTS as INITIAL_POSTS } from './constants';
import { BlogPost } from './types';
import { Assistant } from './components/Assistant';

/** 
 * KONFIGURASI GOOGLE SHEETS API
 * Ganti URL di bawah ini dengan Web App URL dari Google Apps Script Anda.
 */
const SHEETS_API_URL = 'https://script.google.com/macros/s/AKfycbz_XXXXXXXXXXXX/exec'; 

const sheetsRequest = async (action: 'get' | 'upsert' | 'delete', payload?: any) => {
  try {
    if (action === 'get') {
      const response = await fetch(SHEETS_API_URL);
      return await response.json();
    } else {
      // Google Apps Script membutuhkan mode no-cors untuk POST sederhana, 
      // tapi untuk JSON kita kirim sebagai text/plain agar tidak terblokir CORS.
      const response = await fetch(SHEETS_API_URL, {
        method: 'POST',
        body: JSON.stringify({ action, payload }),
      });
      return await response.json();
    }
  } catch (err) {
    console.error(`Google Sheets Error (${action}):`, err);
    return { error: true };
  }
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (targetId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 300);
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-xl border-b border-[#00f2ff]/20 py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 border border-[#00f2ff]/30 rounded flex items-center justify-center group-hover:border-[#00f2ff] transition-all">
            <Cpu size={20} className="text-[#00f2ff]" />
          </div>
          <span className="text-xl font-bold font-heading tracking-tighter text-white">S2P<span className="text-[#00f2ff] neo-text-glow">STUDIO</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-10">
          {['Portfolio', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => handleNavClick(item.toLowerCase())} 
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 hover:text-[#00f2ff] transition-all"
            >
              {item}
            </button>
          ))}
          <Link to="/admin" className="p-2 text-white/20 hover:text-white transition-all"><ShieldCheck size={18} /></Link>
          <a href={STUDIO_INFO.discord} target="_blank" className="px-6 py-2 bg-[#00f2ff] text-black rounded text-[10px] font-black uppercase tracking-widest hover:bg-white hover:scale-105 transition-all">
            Initiate Project
          </a>
        </div>
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-[#00f2ff]/20 p-12 flex flex-col gap-8 md:hidden">
          <button onClick={() => handleNavClick('portfolio')} className="text-3xl font-bold font-heading text-left">PORTFOLIO</button>
          <button onClick={() => handleNavClick('contact')} className="text-3xl font-bold font-heading text-left">HUBUNGI KAMI</button>
          <Link to="/admin" className="text-xl opacity-30">ADMIN ACCESS</Link>
        </div>
      )}
    </nav>
  );
};

const PortfolioSection = ({ projects, onSelectProject, isLoading }: { projects: BlogPost[], onSelectProject: (p: BlogPost) => void, isLoading: boolean }) => {
  const [filter, setFilter] = useState('Semua');
  const filteredPosts = useMemo(() => filter === 'Semua' ? projects : projects.filter(p => p.category === filter), [filter, projects]);

  return (
    <section id="portfolio" className="py-32 px-8">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-8xl font-heading font-bold tracking-tighter mb-6 uppercase leading-none">ARSIP <span className="text-[#00f2ff] neo-text-glow">DATABASE</span></h2>
            <p className="text-white/40 text-lg font-light tracking-wide">Menjelajahi unit pengembangan paling canggih dalam ekosistem Metaverse.</p>
          </div>
          <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded border border-white/10">
            {['Semua', 'Portofolio', 'Aset', 'Devlog'].map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2 rounded text-[9px] font-bold uppercase tracking-widest transition-all duration-300 ${filter === cat ? 'bg-[#00f2ff] text-black' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="aspect-[4/5] glass-card rounded animate-pulse"></div>)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} onClick={() => onSelectProject(post)} className="group cursor-pointer relative overflow-hidden rounded glass-card transition-all duration-500 hover:border-[#00f2ff]/40 hover:-translate-y-2">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <div className="absolute inset-0 bg-[#00f2ff]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                </div>
                <div className="p-8 relative">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-[#00f2ff] uppercase tracking-widest">{post.category}</span>
                    <span className="text-[10px] text-white/20 uppercase tracking-widest">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-4 group-hover:text-[#00f2ff] transition-colors leading-tight uppercase tracking-tight">{post.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed mb-6 line-clamp-2">{post.excerpt}</p>
                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-[#00f2ff] text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Lihat Detail Unit</span>
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const ProjectModal = ({ project, onClose }: { project: BlogPost; onClose: () => void }) => {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 animate-fade-in">
      <div className="absolute inset-0 bg-black/98 backdrop-blur-2xl" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl max-h-[90vh] glass-card border-[#00f2ff]/20 rounded-lg overflow-hidden flex flex-col animate-scale-in">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 w-10 h-10 glass-card border-white/10 flex items-center justify-center hover:bg-[#00f2ff] hover:text-black transition-all">
          <X size={18} />
        </button>
        <div className="overflow-y-auto custom-scrollbar">
          <div className="aspect-video w-full relative">
            <img src={project.imageUrl} className="w-full h-full object-cover grayscale" alt={project.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <div className="inline-block px-3 py-1 bg-[#00f2ff] text-black text-[9px] font-black uppercase tracking-widest mb-3">{project.category}</div>
              <h2 className="text-3xl md:text-5xl font-bold font-heading uppercase tracking-tighter leading-none text-white">{project.title}</h2>
            </div>
          </div>
          <div className="p-10 md:p-16 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Terminal size={16} className="text-[#00f2ff]" />
                  <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em]">Spesifikasi Teknis</h4>
                </div>
                <p className="text-lg text-white/70 leading-relaxed font-light">{project.technicalDetails?.overview || project.excerpt}</p>
              </section>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded bg-white/[0.02] border border-white/5">
                  <h5 className="text-[9px] font-bold text-white/20 uppercase tracking-widest mb-2">Departemen</h5>
                  <div className="text-white font-bold text-sm uppercase">{project.readTime}</div>
                </div>
                <div className="p-6 rounded bg-white/[0.02] border border-white/5">
                  <h5 className="text-[9px] font-bold text-white/20 uppercase tracking-widest mb-2">Kompleksitas</h5>
                  <div className="text-[#00f2ff] font-bold text-sm uppercase">{project.technicalDetails?.complexity || 'Premium'}</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded glass-card border-white/10 space-y-6">
                <div className="flex items-center gap-2">
                  <Database size={14} className="text-[#00f2ff]" />
                  <h4 className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Metrik Sistem</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                    <span className="text-white/30">Penyimpanan</span>
                    <span className="text-green-400">G-SHEETS</span>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                    <span className="text-white/30">Status</span>
                    <span className="text-[#00f2ff]">TERKONEKSI</span>
                  </div>
                </div>
                <a href={STUDIO_INFO.discord} target="_blank" className="w-full py-4 bg-[#00f2ff] text-black text-center rounded font-black text-[9px] uppercase tracking-widest hover:bg-white transition-all block text-center">
                  DISKUSI PROYEK
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminPage = ({ projects, setProjects }: { projects: BlogPost[], setProjects: any }) => {
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<BlogPost> | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title) return alert('Input judul wajib diisi.');
    setIsUpdating(true);
    
    const projectData = {
      ...editingProject,
      id: editingProject?.id || `p_${Date.now()}`,
      date: editingProject?.date || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    const result = await sheetsRequest('upsert', projectData);

    if (result.error) alert(`Gagal sinkronisasi ke Google Sheets.`);
    else {
      setProjects((prev: BlogPost[]) => {
        const exists = prev.find(p => p.id === projectData.id);
        return exists ? prev.map(p => p.id === projectData.id ? projectData as BlogPost : p) : [...prev, projectData as BlogPost];
      });
      setEditingProject(null);
      alert('Record Berhasil Diperbarui di Cloud.');
    }
    setIsUpdating(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus record ini dari Google Sheets?')) return;
    setIsUpdating(true);
    const result = await sheetsRequest('delete', { id });
    if (!result.error) setProjects((prev: BlogPost[]) => prev.filter(p => p.id !== id));
    setIsUpdating(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-black">
        <div className="w-full max-sm glass-card p-12 rounded border-[#00f2ff]/30 text-center">
          <Lock className="mx-auto mb-6 text-[#00f2ff]" size={32} />
          <h2 className="text-xl font-bold font-heading mb-8 uppercase tracking-widest text-white">Otoritas Pusat</h2>
          <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="ACCESS CODE" className="w-full bg-white/5 border border-white/10 rounded p-4 text-center mb-6 outline-none text-[#00f2ff] font-bold tracking-[0.5em] focus:border-[#00f2ff] transition-all" />
          <button onClick={() => pin === '1234' ? setIsAuthenticated(true) : alert('AKSES DITOLAK')} className="w-full py-4 bg-[#00f2ff] text-black font-black rounded hover:bg-white transition-all tracking-widest uppercase text-[10px]">Verifikasi</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-32 px-8 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div>
            <h1 className="text-4xl font-bold font-heading uppercase tracking-tighter text-white mb-2">SHEET <span className="text-[#00f2ff]">TERMINAL</span></h1>
            <p className="text-white/20 text-[9px] font-bold tracking-[0.4em] uppercase">Sistem: Terkoneksi Google Sheets</p>
          </div>
          <button onClick={() => setEditingProject({ title: '', category: 'Portofolio', imageUrl: '', excerpt: '', readTime: 'Building' })} className="px-6 py-3 bg-[#00f2ff] text-black rounded flex items-center gap-2 font-black uppercase tracking-widest text-[9px] hover:bg-white transition-all"><Plus size={16} /> Record Baru</button>
        </div>
        <div className="grid gap-3">
          {projects.map(p => (
            <div key={p.id} className="glass-card p-5 rounded flex items-center gap-6 border-white/5 hover:border-[#00f2ff]/20 transition-all duration-300">
              <img src={p.imageUrl} className="w-20 h-12 rounded-sm object-cover opacity-40 grayscale" alt="" />
              <div className="flex-1">
                <div className="text-[8px] font-bold text-[#00f2ff] uppercase tracking-widest mb-1">{p.category}</div>
                <h3 className="text-base font-bold text-white uppercase tracking-tight">{p.title}</h3>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditingProject(p)} className="w-9 h-9 glass-card rounded flex items-center justify-center hover:bg-[#00f2ff] hover:text-black transition-all text-white/30"><Edit3 size={14} /></button>
                <button onClick={() => handleDelete(p.id)} className="w-9 h-9 glass-card rounded flex items-center justify-center hover:bg-red-600 transition-all text-white/30"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {editingProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setEditingProject(null)}></div>
          <div className="relative w-full max-w-lg glass-card border-[#00f2ff]/30 rounded-lg p-10 space-y-6 animate-scale-in">
            <h2 className="text-xl font-bold font-heading text-white uppercase tracking-tight">Sync Metadata</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Judul Proyek" className="w-full bg-white/5 border border-white/10 rounded p-4 outline-none text-white focus:border-[#00f2ff] transition-all text-sm" value={editingProject.title} onChange={e => setEditingProject({...editingProject, title: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <select className="w-full bg-white/5 border border-white/10 rounded p-4 outline-none text-white focus:border-[#00f2ff] transition-all text-sm appearance-none" value={editingProject.category} onChange={e => setEditingProject({...editingProject, category: e.target.value as any})}>
                  <option value="Portofolio">Portofolio</option>
                  <option value="Aset">Aset</option>
                  <option value="Devlog">Devlog</option>
                </select>
                <input type="text" placeholder="Metric (Building/Scripting)" className="w-full bg-white/5 border border-white/10 rounded p-4 outline-none text-white focus:border-[#00f2ff] transition-all text-sm" value={editingProject.readTime} onChange={e => setEditingProject({...editingProject, readTime: e.target.value})} />
              </div>
              <textarea placeholder="Ringkasan Singkat" className="w-full bg-white/5 border border-white/10 rounded p-4 h-24 outline-none text-white focus:border-[#00f2ff] transition-all text-sm resize-none" value={editingProject.excerpt} onChange={e => setEditingProject({...editingProject, excerpt: e.target.value})} />
              <input type="text" placeholder="URL Gambar Langsung" className="w-full bg-white/5 border border-white/10 rounded p-4 outline-none text-white focus:border-[#00f2ff] transition-all text-sm" value={editingProject.imageUrl} onChange={e => setEditingProject({...editingProject, imageUrl: e.target.value})} />
            </div>
            <button onClick={handleSave} className="w-full py-4 bg-[#00f2ff] text-black rounded font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all">
              {isUpdating ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Deploy ke Spreadsheet
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [projects, setProjects] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<BlogPost | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      const result = await sheetsRequest('get');
      if (result && !result.error && Array.isArray(result)) {
        setProjects(result);
      } else {
        setProjects(INITIAL_POSTS);
      }
      setIsLoading(false);
    };
    fetchProjects();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#020202] text-white selection:bg-[#00f2ff] selection:text-black font-sans">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <section id="hero" className="min-h-screen flex items-center pt-32 px-8 relative overflow-hidden bg-black">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00f2ff]/5 blur-[120px] rounded-full pointer-events-none"></div>
                  <div className="container mx-auto relative z-10">
                    <div className="max-w-5xl">
                      <div className="inline-flex items-center gap-2 mb-10 px-4 py-1.5 rounded-full glass-card border-[#00f2ff]/20">
                        <Zap size={12} className="text-[#00f2ff]" />
                        <span className="text-[9px] font-bold text-[#00f2ff] uppercase tracking-[0.4em]">Unit Aktif • Roblox Studio</span>
                      </div>
                      <h1 className="text-6xl md:text-[9.5rem] font-bold font-heading tracking-tighter leading-[0.8] mb-12 uppercase animate-scale-in">
                        BUILDING<br />
                        <span className="gradient-text">THE FUTURE.</span>
                      </h1>
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-12">
                        <p className="text-lg md:text-xl text-white/40 max-w-xl font-light leading-relaxed">
                          Agensi pengembangan elit yang menciptakan pengalaman imersif dan framework teknis berkinerja tinggi dalam ekosistem <span className="text-white font-bold">ROBLOX</span>.
                        </p>
                        <button 
                          onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} 
                          className="w-20 h-20 bg-[#00f2ff] text-black rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-500 animate-float"
                        >
                          <ArrowRight size={28} />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                <PortfolioSection projects={projects} onSelectProject={setSelectedProject} isLoading={isLoading} />
                
                <section id="contact" className="py-40 px-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/[0.01] cyber-grid pointer-events-none"></div>
                  <div className="container mx-auto relative z-10 text-center">
                    <div className="max-w-4xl mx-auto glass-card p-16 md:p-24 rounded-2xl border-[#00f2ff]/20 space-y-10">
                      <h2 className="text-5xl md:text-7xl font-bold font-heading tracking-tighter uppercase leading-none">SIAP UNTUK<br /><span className="text-[#00f2ff] neo-text-glow">EKSEKUSI?</span></h2>
                      <p className="text-white/40 text-lg md:text-xl font-light">Hubungi unit pengembang kami untuk mendiskusikan visi Roblox Anda.</p>
                      <div className="flex justify-center">
                        <a href={STUDIO_INFO.discord} target="_blank" className="px-10 py-5 bg-[#00f2ff] text-black rounded font-black text-xs uppercase tracking-widest neo-glow hover:bg-white transition-all flex items-center gap-3">
                          <MessageCircle size={20} /> Bangun Koneksi
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            } />
            <Route path="/admin" element={<AdminPage projects={projects} setProjects={setProjects} />} />
          </Routes>
        </main>
        <Footer />
        <Assistant />
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </div>
    </Router>
  );
}

const Footer = () => (
  <footer className="py-20 border-t border-white/5 bg-black/50 px-8 backdrop-blur-xl">
    <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
      <div className="space-y-4">
        <div className="text-2xl font-bold font-heading tracking-tighter">S2P<span className="text-[#00f2ff]">STUDIO</span></div>
        <p className="text-white/20 text-[8px] font-bold tracking-[0.5em] uppercase">ROBLOX EXPERTISE • PRECISION CODE</p>
      </div>
      <div className="flex gap-16">
        <div className="space-y-4">
          <h5 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#00f2ff]">Protokol</h5>
          <ul className="space-y-2 text-[10px] text-white/40 font-bold uppercase tracking-widest">
            <li className="hover:text-white cursor-pointer transition-colors">Portofolio</li>
            <li className="hover:text-white cursor-pointer transition-colors">Admin</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h5 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#00f2ff]">Jaringan</h5>
          <div className="flex gap-4">
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Github size={18} /></a>
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Globe size={18} /></a>
          </div>
        </div>
      </div>
    </div>
    <div className="container mx-auto mt-16 pt-6 border-t border-white/5">
      <div className="text-[9px] font-bold text-white/10 uppercase tracking-[0.5em]">&copy; 2024 S2P STUDIO. ENGINEERED WITH PRECISION.</div>
    </div>
  </footer>
);

export default App;
