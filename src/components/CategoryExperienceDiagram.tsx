import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import type { DiagramData, ExperienceType, ItemType } from '../types';

interface Props { data: DiagramData; }

export default function CategoryExperienceDiagram({ data: initialData }: Props) {
  const [data, setData] = useState<DiagramData>(initialData);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', value: '' });
  const diagramRef = useRef<any>(null);

  useEffect(() => {
    const init: Record<string, boolean> = {};
    initialData.categories.forEach(cat => cat.experiences.forEach(exp => init[exp.id] = false));
    setExpanded(init);
  }, [initialData]);

  const toggle = (expId: string) => setExpanded(prev => ({ ...prev, [expId]: !prev[expId] }));

  const openAdd = (expId: string) => { setForm({ name: '', value: '' }); setAddingTo(expId); };
  const closeAdd = () => setAddingTo(null);

  const submitAdd = () => {
    if (!addingTo || !form.name) return;
    const newItem: ItemType = { id: 'item-' + Date.now(), name: form.name, value: form.value || 0 };
    setData(prev => {
      const copy = structuredClone(prev);
      for (const cat of copy.categories) {
        for (const exp of cat.experiences) {
          if (exp.id === addingTo) {
            exp.items.push(newItem);
            setExpanded(e => ({ ...e, [exp.id]: true }));
            break;
          }
        }
      }
      return copy;
    });
    closeAdd();
  };

  // Build nodes/links for manual layout
  const nodes: any[] = [];
  const links: any[] = [];
  let row = 0;

  data.categories.forEach((cat) => {
    nodes.push({ id: cat.id, label: cat.name, x: 0, y: row * 140, type: 'category' });
    cat.experiences.forEach((exp, idx) => {
      const r = row + idx;
      nodes.push({ id: exp.id, label: exp.name, x: 300, y: r * 120, type: 'experience' });
      links.push({ id: `l-${cat.id}-${exp.id}`, startNode: cat.id, endNode: exp.id });

      if (expanded[exp.id]) {
        exp.items.forEach((it, j) => {
          nodes.push({ id: it.id, label: it.name + ' (' + it.value + ')', x: 600, y: (r + j * 0.5) * 120, type: 'item' });
          links.push({ id: `l-${exp.id}-${it.id}`, startNode: exp.id, endNode: it.id });
        });
      }
    });
    row += Math.max(1, cat.experiences.length);
  });

  // Event handler stub — adapt if your oj-sp-diagram-builder emits different payloads
  const onDiagramAction = (detail: any) => {
    if (!detail) return;
    if (detail.type === 'templateAction') {
      const { action, nodeId } = detail;
      if (action === 'toggle') toggle(nodeId);
      if (action === 'add') openAdd(nodeId);
    }
  };

  return (
    <div class="diagram-wrapper" style={{ display: 'flex', gap: '16px' }}>

      <div style={{ flex: 1 }}>
        {/* templates hidden for builder to use */}
        <div class="node-template" style={{ display: 'none' }}>
          <template id="categoryTemplate">
            <div style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
              <div class='title'>$label</div>
            </div>
          </template>

          <template id="experienceTemplate">
            <div style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '6px', background: '#f7f9ff' }}>
              <div class='title'>$label</div>
              <div class='actions'>
                <button data-action="toggle">Toggle Items</button>
                <button data-action="add">Add Item</button>
              </div>
            </div>
          </template>

          <template id="itemTemplate">
            <div style={{ padding: '4px', border: '1px solid #eee', borderRadius: '4px', background: '#fff' }}>
              <div class='title'>$label</div>
            </div>
          </template>
        </div>

        <oj-sp-diagram-builder
          ref={diagramRef}
          nodes={nodes}
          links={links}
          options={{ allowPanZoom: true, allowNodeDrag: true, layout: 'manual' }}
          onojAction={(e: any) => onDiagramAction(e.detail)}
          style={{ width: '100%', height: '720px', background: '#fff', borderRadius: '8px', padding: '8px', boxSizing: 'border-box' }}
        >
        </oj-sp-diagram-builder>
      </div>

      <aside class="sidebar">
        <div class="controls">
          <h3>Controls</h3>
          {data.categories.map(cat => (
            <div key={cat.id} style={{ marginBottom: '12px' }}>
              <div style={{ fontWeight: 600 }}>{cat.name}</div>
              <div style={{ marginLeft: '8px', marginTop: '6px' }}>
                {cat.experiences.map(exp => (
                  <div key={exp.id} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <button class="btn secondary" onClick={() => toggle(exp.id)}>{expanded[exp.id] ? 'Hide' : 'Show'}</button>
                    <div style={{ flex: 1 }}>{exp.name}</div>
                    <button class="btn" onClick={() => openAdd(exp.id)}>+ Item</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Add Item Modal (simple) */}
      {addingTo && (
        <div class="modal" style={{ position: 'fixed', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: '18px', borderRadius: '8px', width: '420px', boxShadow: '0 12px 40px rgba(10,20,40,0.12)' }}>
            <h4>Add Item</h4>
            <div style={{ display: 'grid', gap: '8px' }}>
              <label>
                Name
                <input value={form.name} onInput={(e: any) => setForm(s => ({ ...s, name: e.target.value }))} />
              </label>
              <label>
                Value
                <input value={form.value} onInput={(e: any) => setForm(s => ({ ...s, value: e.target.value }))} />
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button class="btn secondary" onClick={closeAdd}>Cancel</button>
                <button class="btn" onClick={submitAdd}>Add</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
