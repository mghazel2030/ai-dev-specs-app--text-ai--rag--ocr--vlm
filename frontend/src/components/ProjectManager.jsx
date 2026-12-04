/**
 * @file ProjectManager.jsx
 * @overview Existing frontend/src/components/ProjectManager.jsx module retained for the final capstone release.
 * @tableOfContents ProjectManager(...); submit(...); edit(...); remove(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file ProjectManager.jsx
 * @overview CRUD UI backed by MongoDB through the Express REST API.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import { useCallback, useEffect, useState } from "react";
import { createProject, deleteProject, fetchProjects, updateProject } from "../services/api.js";

const emptyForm = { name: "", description: "", status: "active", tags: "" };

export default function ProjectManager() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [state, setState] = useState({ loading: true, error: "" });

  const load = useCallback(async () => {
    setState({ loading: true, error: "" });
    try {
      const result = await fetchProjects();
      setProjects(result.data);
      setState({ loading: false, error: "" });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function submit(event) {
    event.preventDefault();
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
      tags: form.tags.split(",").map((x) => x.trim()).filter(Boolean),
    };
    try {
      if (editingId) await updateProject(editingId, payload);
      else await createProject(payload);
      setForm(emptyForm); setEditingId(null); await load();
    } catch (error) { setState((s) => ({ ...s, error: error.message })); }
  }

  function edit(project) {
    setEditingId(project._id);
    setForm({ name: project.name, description: project.description ?? "", status: project.status, tags: (project.tags ?? []).join(", ") });
  }

  async function remove(id) {
    if (!window.confirm("Delete this project permanently?")) return;
    try { await deleteProject(id); await load(); }
    catch (error) { setState((s) => ({ ...s, error: error.message })); }
  }

  return <section className="project-manager">
    <div className="section-heading"><div><p className="eyebrow">Persistent workspace</p><h2>Projects</h2></div><span>{projects.length} stored</span></div>
    <form className="project-form" onSubmit={submit}>
      <label>Name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required minLength="2" placeholder="Inspection Assistant"/></label>
      <label>Status<select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}><option value="planned">Planned</option><option value="active">Active</option><option value="completed">Completed</option><option value="archived">Archived</option></select></label>
      <label className="wide">Description<textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} placeholder="What is this software project for?"/></label>
      <label className="wide">Tags<input value={form.tags} onChange={(e)=>setForm({...form,tags:e.target.value})} placeholder="computer-vision, rag, react"/></label>
      <div className="form-actions"><button type="submit">{editingId ? "Update project" : "Create project"}</button>{editingId && <button type="button" className="secondary" onClick={()=>{setEditingId(null);setForm(emptyForm)}}>Cancel</button>}</div>
    </form>
    {state.error && <p className="error-banner" role="alert">{state.error}</p>}
    {state.loading ? <p>Loading projects…</p> :
      projects.length === 0 ? <p className="empty-state">No projects yet. Create the first persistent AI DevSpecs project above.</p> :
      <div className="project-list">{projects.map((p)=><article className="project-card" key={p._id}>
        <div><p className="eyebrow">{p.status}</p><h3>{p.name}</h3><p>{p.description || "No description."}</p><small>{(p.tags ?? []).join(" · ") || "No tags"}</small></div>
        <div className="project-actions"><button className="secondary" onClick={()=>edit(p)}>Edit</button><button className="danger" onClick={()=>remove(p._id)}>Delete</button></div>
      </article>)}</div>}
  </section>;
}
