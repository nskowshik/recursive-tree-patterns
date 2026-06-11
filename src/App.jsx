
import { useState } from 'react'
import { 
  NestedComments,
  FileExplorer,
  DynamicMenu,
  DynamicForm,
  JSONRenderer,
  OrgHierarchy,
  CategoryTree,
  FolderStructure,
  TreeView,
  NestedCheckbox,
} from './RecursiveTreePatterns';

const TABS = [
  { label: "Nested Comments", Component: NestedComments },
  { label: "File Explorer",   Component: FileExplorer },
  { label: "Dynamic Menu",    Component: DynamicMenu },
  { label: "Dynamic Form",    Component: DynamicForm },
  { label: "JSON Renderer",   Component: JSONRenderer },
  { label: "Org Hierarchy",   Component: OrgHierarchy },
  { label: "Category Tree",   Component: CategoryTree },
  { label: "Folder Structure",Component: FolderStructure },
  { label: "Tree View",       Component: TreeView },
  { label: "Nested Checkbox", Component: NestedCheckbox },
];

export default function App() {
  const [active, setActive] = useState(0);
  const { Component } = TABS[active];
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingBottom: 16, borderBottom: "1px solid #eee", marginBottom: 20 }}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            padding: "5px 12px", border: "1px solid", borderRadius: 8, cursor: "pointer", fontSize: 12,
            borderColor: active === i ? "#333" : "#ddd",
            background: active === i ? "#fff" : "transparent",
            color: active === i ? "#111" : "#666",
            fontWeight: active === i ? 500 : 400,
          }}>
            {t.label}
          </button>
        ))}
      </div>
      <Component />
    </div>
  );
}