import { useEffect, useRef, useState } from 'react';
import { saveSiteTheme } from '../api/settingsApi';
import { useToast } from '../context/ToastContext';
import {
  THEME_TOKENS,
  type StylePreset,
  createDarkStyle,
  createLightStyle,
  createAncientChineseStyle,
  DARK_STYLE_VALUES,
  ANCIENT_CHINESE_STYLE_VALUES,
  LIGHT_STYLE_VALUES,
  readCurrentTokens,
  applyStyleValues,
  loadStyles,
  saveStyles,
  loadActiveStyleId,
  saveActiveStyleId,
  hasSeededLightStyle,
  markLightStyleSeeded,
  hasSeededAncientStyle,
  markAncientStyleSeeded,
} from '../utils/theme';

const TEMPLATE_OPTIONS = [
  { id: 'current', label: 'Copy current style' },
  { id: 'dark-mode', label: 'Dark Mode' },
  { id: 'light-mode', label: 'Light Mode' },
  { id: 'ancient-chinese', label: 'Ancient Chinese' },
  { id: 'blank', label: 'Blank (site defaults)' },
] as const;

type TemplateId = (typeof TEMPLATE_OPTIONS)[number]['id'];

export function StyleEditor() {
  const { showToast } = useToast();
  const [styles, setStyles] = useState<StylePreset[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [template, setTemplate] = useState<TemplateId>('current');
  const [loaded, setLoaded] = useState(false);
  const publishTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (publishTimeoutRef.current) clearTimeout(publishTimeoutRef.current);
    };
  }, []);

  const publishTheme = (theme: StylePreset) => {
    if (publishTimeoutRef.current) clearTimeout(publishTimeoutRef.current);
    publishTimeoutRef.current = setTimeout(() => {
      saveSiteTheme(theme)
        .then(() => showToast(`Theme "${theme.name}" published`))
        .catch((err) => {
          console.error('Failed to publish theme:', err);
          showToast('Failed to publish theme', 'error');
        });
    }, 400);
  };

  useEffect(() => {
    let current = loadStyles();
    let active = loadActiveStyleId();

    if (current.length === 0) {
      const darkStyle = createDarkStyle('Dark Mode');
      current = [darkStyle];
      active = darkStyle.id;
      saveStyles(current);
      saveActiveStyleId(active);
    }

    // Rename legacy "Style 1" default to "Dark Mode"
    const renamed = current.map((s) =>
      s.name === 'Style 1' ? { ...s, name: 'Dark Mode' } : s
    );
    if (renamed.some((s, i) => s.name !== current[i].name)) {
      current = renamed;
      saveStyles(current);
    }

    if (!hasSeededLightStyle()) {
      const lightStyle = createLightStyle();
      current = [...current, lightStyle];
      saveStyles(current);
      markLightStyleSeeded();
    }

    if (!hasSeededAncientStyle()) {
      const ancientStyle = createAncientChineseStyle();
      current = [...current, ancientStyle];
      active = ancientStyle.id;
      saveStyles(current);
      saveActiveStyleId(active);
      markAncientStyleSeeded();
    }

    if (!active || !current.find((s) => s.id === active)) {
      active = current[0].id;
      saveActiveStyleId(active);
    }

    const activeStyle = current.find((s) => s.id === active)!;
    applyStyleValues(activeStyle.values);
    setStyles(current);
    setActiveId(active);
    setLoaded(true);
  }, []);

  const activeStyle = styles.find((s) => s.id === activeId);

  const switchStyle = (id: string) => {
    const style = styles.find((s) => s.id === id);
    if (!style) return;
    applyStyleValues(style.values);
    saveActiveStyleId(id);
    setActiveId(id);
    saveSiteTheme(style)
      .then(() => showToast(`Switched to "${style.name}"`))
      .catch((err) => {
        console.error('Failed to publish theme:', err);
        showToast('Failed to publish theme', 'error');
      });
  };

  const updateActiveValues = (values: Record<string, string>) => {
    if (!activeStyle) return;
    const updated = styles.map((s) =>
      s.id === activeStyle.id ? { ...s, values } : s
    );
    setStyles(updated);
    saveStyles(updated);
    applyStyleValues(values);
    publishTheme({ ...activeStyle, values });
  };

  const handleChange = (name: string, value: string) => {
    if (!activeStyle) return;
    const next = { ...activeStyle.values, [name]: value };
    updateActiveValues(next);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultLabel =
      template === 'dark-mode'
        ? 'Dark Mode'
        : template === 'light-mode'
        ? 'Light Mode'
        : template === 'ancient-chinese'
        ? 'Ancient Chinese'
        : 'New style';
    const name = newName.trim() || defaultLabel;
    const base =
      template === 'dark-mode'
        ? DARK_STYLE_VALUES
        : template === 'light-mode'
        ? LIGHT_STYLE_VALUES
        : template === 'ancient-chinese'
        ? ANCIENT_CHINESE_STYLE_VALUES
        : template === 'blank'
        ? readCurrentTokens()
        : activeStyle?.values ?? readCurrentTokens();
    const style: StylePreset = {
      id: `style-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      values: { ...base },
    };
    const updated = [...styles, style];
    setStyles(updated);
    saveStyles(updated);
    switchStyle(style.id);
    setNewName('');
  };

  const handleDelete = (id: string) => {
    if (styles.length <= 1) return;
    const updated = styles.filter((s) => s.id !== id);
    setStyles(updated);
    saveStyles(updated);
    if (id === activeId) {
      switchStyle(updated[0].id);
    }
  };

  const handleReset = () => {
    if (!activeStyle) return;
    const defaults = readCurrentTokens();
    updateActiveValues(defaults);
  };

  if (!loaded || !activeStyle) {
    return <p className="card-text">Loading style tokens…</p>;
  }

  return (
    <div className="admin-panel">
      <div className="admin-form" style={{ position: 'static' }}>
        <h3>Style editor</h3>
        <p className="card-text">
          Pick a style from the tabs above, edit its tokens, or add a new style to build another theme.
        </p>
        <button type="button" className="btn btn-danger" onClick={handleReset}>
          Reset active style
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div className="admin-tabs" style={{ flexWrap: 'wrap' }}>
          {styles.map((s) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
              <button
                type="button"
                className={`admin-tab ${s.id === activeId ? 'active' : ''}`}
                onClick={() => switchStyle(s.id)}
              >
                {s.name}
              </button>
              {styles.length > 1 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ padding: '2px 6px', fontSize: '0.65rem' }}
                  onClick={() => handleDelete(s.id)}
                  aria-label={`Delete ${s.name}`}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <form
            onSubmit={handleAdd}
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginLeft: 'auto' }}
          >
            <select
              className="filter-select"
              value={template}
              onChange={(e) => setTemplate(e.target.value as TemplateId)}
              style={{ padding: 'var(--space-xs) var(--space-sm)', fontSize: 'var(--text-sm)' }}
            >
              {TEMPLATE_OPTIONS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="form-input"
              placeholder="New style name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ minWidth: '140px', padding: 'var(--space-xs) var(--space-sm)', fontSize: 'var(--text-sm)' }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              + Add style
            </button>
          </form>
        </div>

        <div
          style={{
            display: 'grid',
            gap: 'var(--space-md)',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          }}
        >
          {THEME_TOKENS.map(({ name, label, type }) => (
            <div
              key={name}
              className="card"
              style={{ padding: 'var(--space-md)', gap: 'var(--space-sm)' }}
            >
              <label
                htmlFor={`token-${activeStyle.id}-${name}`}
                className="form-label"
                style={{ marginBottom: 'var(--space-xs)' }}
              >
                {label}
              </label>
              <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center' }}>
                {type === 'color' ? (
                  <>
                    <input
                      id={`token-${activeStyle.id}-${name}`}
                      type="color"
                      value={activeStyle.values[name] || '#000000'}
                      onChange={(e) => handleChange(name, e.target.value)}
                      style={{ width: '3rem', height: '2.5rem', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                    />
                    <input
                      type="text"
                      className="form-input"
                      value={activeStyle.values[name] || ''}
                      onChange={(e) => handleChange(name, e.target.value)}
                      style={{ flex: 1 }}
                    />
                  </>
                ) : (
                  <input
                    id={`token-${activeStyle.id}-${name}`}
                    type="text"
                    className="form-input"
                    value={activeStyle.values[name] || ''}
                    onChange={(e) => handleChange(name, e.target.value)}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
