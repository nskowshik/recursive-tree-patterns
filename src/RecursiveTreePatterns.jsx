import { useState, useCallback } from "react";

// ─────────────────────────────────────────────
// Shared Styles
// ─────────────────────────────────────────────
const s = {
  nodeRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 6px",
    borderRadius: 6,
    cursor: "pointer",
    transition: "background .1s",
  },
  toggle: {
    width: 16,
    height: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    color: "#888",
    flexShrink: 0,
  },
  children: { marginLeft: 22, borderLeft: "1px dashed #ddd", paddingLeft: 8 },
  label: { fontSize: 13 },
  badge: {
    fontSize: 10,
    padding: "1px 7px",
    borderRadius: 10,
    color: "#888",
    marginLeft: 4,
  },
  meta: { fontSize: 11, color: "#aaa", marginLeft: "auto", paddingLeft: 8 },
  icon: { fontSize: 14, flexShrink: 0 },
  card: { border: "1px solid #e5e5e5", borderRadius: 10, padding: "12px 16px" },
  formGroup: { marginBottom: 12 },
  formLabel: { display: "block", fontSize: 12, color: "#666", marginBottom: 4 },
  formInput: {
    width: "80%",
    padding: "6px 10px",
    border: "1px solid #ddd",
    borderRadius: 8,
    fontSize: 13,
  },
  formSection: {
    border: "1px solid #e5e5e5",
    borderRadius: 8,
    padding: "12px 14px",
    marginBottom: 10,
  },
  formSectionTitle: {
    fontSize: 12,
    fontWeight: 500,
    marginBottom: 10,
    color: "#666",
  },
  menuItem: {
    padding: "7px 14px",
    cursor: "pointer",
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    transition: "background .1s",
  },
};

// ─────────────────────────────────────────────
// 1. Nested Comments
// ─────────────────────────────────────────────
const COMMENTS = [
  {
    id: 1,
    user: "Alice",
    color: "#7F77DD",
    initials: "AL",
    text: "Great post! Really enjoyed this.",
    time: "2h ago",
    replies: [
      {
        id: 2,
        user: "Bob",
        color: "#1D9E75",
        initials: "BO",
        text: "Totally agree, especially the second section.",
        time: "1h ago",
        replies: [
          {
            id: 3,
            user: "Carol",
            color: "#D85A30",
            initials: "CA",
            text: "I had a different take on that part.",
            time: "45m ago",
            replies: [],
          },
        ],
      },
      {
        id: 4,
        user: "Dave",
        color: "#BA7517",
        initials: "DA",
        text: "Thanks for sharing!",
        time: "30m ago",
        replies: [],
      },
    ],
  },
  {
    id: 5,
    user: "Eve",
    color: "#993556",
    initials: "EV",
    text: "Can you share the source for the third claim?",
    time: "1h ago",
    replies: [
      {
        id: 6,
        user: "Alice",
        color: "#7F77DD",
        initials: "AL",
        text: "Sure! Linked it in the article.",
        time: "50m ago",
        replies: [],
      },
    ],
  },
];

function Comment({ comment, depth = 0 }) {
  const [showReplies, setShowReplies] = useState(true);
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 6,
        }}
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: comment.color + "22",
            color: comment.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          {comment.initials}
        </div>
        <span style={{ fontWeight: 500, fontSize: 13 }}>{comment.user}</span>
        <span style={{ fontSize: 11, color: "#aaa", marginLeft: "auto" }}>
          {comment.time}
        </span>
      </div>
      <p style={{ fontSize: 13, color: "#555", lineHeight: 1.5 }}>
        {comment.text}
      </p>
      {comment.replies.length > 0 && (
        <button
          onClick={() => setShowReplies((v) => !v)}
          style={{
            fontSize: 11,
            color: "#aaa",
            background: "none",
            border: "none",
            cursor: "pointer",
            marginTop: 4,
            padding: "2px 6px",
            borderRadius: 4,
          }}
        >
          ↩ {showReplies ? "Hide" : "Show"} replies ({comment.replies.length})
        </button>
      )}
      {showReplies && comment.replies.length > 0 && (
        <div style={{ marginLeft: 24, paddingLeft: 12, marginTop: 8 }}>
          {comment.replies.map((r) => (
            <Comment key={r.id} comment={r} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function NestedComments() {
  return (
    <div>
      {COMMENTS.map((c) => (
        <Comment key={c.id} comment={c} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 2. File Explorer
// ─────────────────────────────────────────────
const FILE_TREE = [
  {
    name: "src",
    type: "folder",
    children: [
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Button.tsx", type: "file", size: "2.1kb" },
          { name: "Modal.tsx", type: "file", size: "4.3kb" },
        ],
      },
      {
        name: "hooks",
        type: "folder",
        children: [{ name: "useTree.ts", type: "file", size: "1.2kb" }],
      },
      { name: "App.tsx", type: "file", size: "3.2kb" },
    ],
  },
  {
    name: "public",
    type: "folder",
    children: [{ name: "index.html", type: "file", size: "1.1kb" }],
  },
  { name: "package.json", type: "file", size: "1.4kb" },
];

function FileNode({ node, depth = 0, query = "" }) {
  const [open, setOpen] = useState(depth < 2);
  const isFolder = node.type === "folder";
  const nameMatch = node.name.toLowerCase().includes(query.toLowerCase());
  const highlight = (text) => {
    if (!query) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark style={{ background: "#ff0", borderRadius: 2 }}>
          {text.slice(idx, idx + query.length)}
        </mark>
        {text.slice(idx + query.length)}
      </>
    );
  };
  return (
    <div>
      <div
        style={{ ...s.nodeRow, paddingLeft: depth * 4 + 2 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "")}
        onClick={() => isFolder && setOpen((v) => !v)}
      >
        <span style={s.toggle}>{isFolder ? (open ? "▾" : "▸") : " "}</span>
        <span style={{ ...s.icon, color: isFolder ? "#BA7517" : "#aaa" }}>
          📄
        </span>
        <span style={s.label}>{highlight(node.name)}</span>
        {node.size && <span style={s.meta}>{node.size}</span>}
      </div>
      {isFolder && open && node.children && (
        <div style={s.children}>
          {node.children.map((c, i) => (
            <FileNode key={i} node={c} depth={depth + 1} query={query} />
          ))}
        </div>
      )}
    </div>
  );
}

export function FileExplorer() {
  const [query, setQuery] = useState("");
  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search files..."
        style={{
          width: "100%",
          padding: "7px 10px",
          border: "1px solid #ddd",
          borderRadius: 8,
          fontSize: 13,
          marginBottom: 12,
        }}
      />
      <div style={{ border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
        {FILE_TREE.map((n, i) => (
          <FileNode key={i} node={n} query={query} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 3. Dynamic Menu
// ─────────────────────────────────────────────
const MENU_DATA = [
  { label: "Dashboard" },
  {
    label: "Products",
    children: [
      { label: "All Products" },
      {
        label: "Categories",
        children: [
          { label: "Electronics" },
          { label: "Clothing" },
          { label: "Books" },
        ],
      },
      { label: "Inventory" },
    ],
  },
  {
    label: "Orders",
    children: [
      { label: "Pending" },
      { label: "Shipped" },
      { label: "Delivered" },
    ],
  },
  { label: "Customers" },
  { label: "Reports", children: [{ label: "Sales" }, { label: "Traffic" }] },
  { label: "Settings" },
];

function MenuItem({ item, depth = 0 }) {
  const [open, setOpen] = useState(false);
  const hasSub = item.children && item.children.length > 0;
  return (
    <div>
      <div
        style={{ ...s.menuItem, paddingLeft: depth * 8 + 14 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "")}
        onClick={() => hasSub && setOpen((v) => !v)}
      >
        <span style={{ fontSize: 13 }}>{item.label}</span>
        {hasSub && (
          <span style={{ marginLeft: "auto", color: "#aaa" }}>
            {open ? "▾" : "›"}
          </span>
        )}
      </div>
      {hasSub && open && (
        <div
          style={{
            marginLeft: 16,
            borderLeft: "1px solid #eee",
            paddingLeft: 8,
          }}
        >
          {item.children.map((c, i) => (
            <MenuItem key={i} item={c} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function DynamicMenu() {
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 10,
        padding: "8px 0",
        maxWidth: 260,
      }}
    >
      {MENU_DATA.map((item, i) => (
        <MenuItem key={i} item={item} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 4. Dynamic Form Generation
// ─────────────────────────────────────────────
const FORM_SCHEMA = {
  sections: [
    {
      title: "Personal Info",
      fields: [
        {
          name: "firstName",
          label: "First Name",
          type: "text",
          placeholder: "John",
        },
        {
          name: "lastName",
          label: "Last Name",
          type: "text",
          placeholder: "Doe",
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "john@example.com",
        },
      ],
    },
    {
      title: "Account Details",
      fields: [
        {
          name: "role",
          label: "Role",
          type: "select",
          options: ["Viewer", "Editor", "Admin"],
        },
        {
          name: "bio",
          label: "Bio",
          type: "textarea",
          placeholder: "Short bio...",
        },
      ],
    },
    {
      title: "Preferences",
      fields: [
        {
          name: "theme",
          label: "Theme",
          type: "select",
          options: ["Light", "Dark", "System"],
        },
        {
          name: "timezone",
          label: "Timezone",
          type: "select",
          options: ["UTC", "GMT+5:30", "EST", "PST"],
        },
      ],
    },
  ],
};

function FormField({ field, value, onChange }) {
  const commonProps = {
    id: field.name,
    value,
    onChange: (e) => onChange(field.name, e.target.value),
    placeholder: field.placeholder,
    style: s.formInput,
  };
  if (field.type === "textarea") return <textarea {...commonProps} rows={2} />;
  if (field.type === "select")
    return (
      <select {...commonProps}>
        {field.options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  return <input type={field.type} {...commonProps} />;
}

export function DynamicForm() {
  const [values, setValues] = useState({});
  const handleChange = (name, val) => setValues((v) => ({ ...v, [name]: val }));
  return (
    <div>
      {FORM_SCHEMA.sections.map((section, si) => (
        <div key={si} style={s.formSection}>
          <div style={s.formSectionTitle}>{section.title}</div>
          {section.fields.map((field) => (
            <div key={field.name} style={s.formGroup}>
              <label htmlFor={field.name} style={s.formLabel}>
                {field.label}
              </label>
              <FormField
                field={field}
                value={values[field.name] || ""}
                onChange={handleChange}
              />
            </div>
          ))}
        </div>
      ))}
      <button
        onClick={() => alert(JSON.stringify(values, null, 2))}
        style={{ marginTop: 4 }}
      >
        Submit form
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// 5. Generic JSON Renderer
// ─────────────────────────────────────────────
const SAMPLE_JSON = {
  name: "Jane Smith",
  age: 31,
  active: true,
  address: { street: "42 Elm St", city: "Austin", zip: "78701" },
  skills: ["TypeScript", "React", "Node.js"],
  projects: [
    { id: 1, name: "Alpha", status: "active" },
    { id: 2, name: "Beta", status: "done" },
  ],
  notes: null,
};

function JSONNode({ value, keyName = null, depth = 0 }) {
  const [open, setOpen] = useState(true);
  const indent = depth * 16;
  const isObj = value && typeof value === "object" && !Array.isArray(value);
  const isArr = Array.isArray(value);
  const mono = { fontFamily: "monospace", fontSize: 12, whiteSpace: "pre" };

  if (isObj || isArr) {
    const entries = isObj ? Object.entries(value) : value.map((v, i) => [i, v]);
    const [open_, close_] = isObj ? ["{", "}"] : ["[", "]"];
    return (
      <div>
        <span style={{ ...mono, paddingLeft: indent }}>
          {keyName !== null && (
            <span style={{ color: "#7F77DD" }}>"{keyName}": </span>
          )}
          <span
            onClick={() => setOpen((v) => !v)}
            style={{ cursor: "pointer", color: "#aaa" }}
          >
            {open ? "▾ " : "▸ "}
          </span>
          {open_}
        </span>
        {open &&
          entries.map(([k, v]) => (
            <JSONNode
              key={k}
              value={v}
              keyName={isObj ? k : null}
              depth={depth + 1}
            />
          ))}
        {open && <span style={{ ...mono, paddingLeft: indent }}>{close_}</span>}
      </div>
    );
  }

  const color =
    value === null
      ? "#aaa"
      : typeof value === "string"
        ? "#1D9E75"
        : typeof value === "number"
          ? "#BA7517"
          : "#D85A30";
  const display =
    value === null
      ? "null"
      : typeof value === "string"
        ? `"${value}"`
        : String(value);
  return (
    <div style={{ ...mono, paddingLeft: indent }}>
      {keyName !== null && (
        <span style={{ color: "#7F77DD" }}>"{keyName}": </span>
      )}
      <span style={{ color }}>{display}</span>
    </div>
  );
}

export function JSONRenderer({ data = SAMPLE_JSON }) {
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 8,
        padding: "12px 16px",
        overflowX: "auto",
      }}
    >
      <JSONNode value={data} />
      <p style={{ fontSize: 11, color: "#aaa", marginTop: 8 }}>
        Click ▾ to collapse any node
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 6. Organization Hierarchy Tree
// ─────────────────────────────────────────────
const ORG_DATA = {
  name: "Sarah Chen",
  role: "CEO",
  color: "#7F77DD",
  children: [
    {
      name: "Alex Kumar",
      role: "CTO",
      color: "#1D9E75",
      children: [
        {
          name: "Priya Nair",
          role: "Frontend Lead",
          color: "#3B6D11",
          children: [],
        },
        {
          name: "Omar Hassan",
          role: "Backend Lead",
          color: "#3B6D11",
          children: [],
        },
      ],
    },
    {
      name: "Lena Park",
      role: "CPO",
      color: "#D85A30",
      children: [
        {
          name: "Tom Wright",
          role: "Design Lead",
          color: "#993C1D",
          children: [],
        },
        { name: "Zara Ali", role: "PM", color: "#993C1D", children: [] },
      ],
    },
    {
      name: "Marcus Webb",
      role: "CFO",
      color: "#BA7517",
      children: [
        {
          name: "Nina Ross",
          role: "Controller",
          color: "#854F0B",
          children: [],
        },
      ],
    },
  ],
};

function OrgNode({ node }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: 8,
          padding: "8px 12px",
          minWidth: 120,
          textAlign: "center",
          cursor: "pointer",
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 500 }}>{node.name}</div>
        <div style={{ fontSize: 11, color: node.color, marginTop: 2 }}>
          {node.role}
        </div>
      </div>
      {node.children.length > 0 && (
        <>
          <div style={{ width: 1, height: 20 }} />
          <div style={{ display: "flex", gap: 12 }}>
            {node.children.map((c, i) => (
              <OrgNode key={i} node={c} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function OrgHierarchy() {
  return (
    <div style={{ overflowX: "auto", padding: "8px 0" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <OrgNode node={ORG_DATA} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 7. Category / Subcategory Tree
// ─────────────────────────────────────────────
const CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    count: 342,
    children: [
      {
        id: 2,
        name: "Computers",
        count: 87,
        children: [
          { id: 3, name: "Laptops", count: 45, children: [] },
          { id: 4, name: "Desktops", count: 22, children: [] },
        ],
      },
      {
        id: 5,
        name: "Phones",
        count: 98,
        children: [
          { id: 6, name: "Smartphones", count: 76, children: [] },
          { id: 7, name: "Cases", count: 203, children: [] },
        ],
      },
    ],
  },
  {
    id: 8,
    name: "Clothing",
    count: 1204,
    children: [
      {
        id: 9,
        name: "Men's",
        count: 541,
        children: [
          { id: 10, name: "Shirts", count: 201, children: [] },
          { id: 11, name: "Pants", count: 180, children: [] },
        ],
      },
      {
        id: 12,
        name: "Women's",
        count: 663,
        children: [{ id: 13, name: "Dresses", count: 302, children: [] }],
      },
    ],
  },
  {
    id: 14,
    name: "Books",
    count: 876,
    children: [
      { id: 15, name: "Fiction", count: 432, children: [] },
      { id: 16, name: "Non-fiction", count: 291, children: [] },
    ],
  },
];

function CategoryNode({ node, depth = 0, onSelect, selected }) {
  const [open, setOpen] = useState(depth === 0);
  const hasSub = node.children.length > 0;
  const isSelected = selected === node.id;
  return (
    <div>
      <div
        style={{
          ...s.nodeRow,
          paddingLeft: depth * 12 + 4,
        }}
        onMouseEnter={(e) =>
          !isSelected && (e.currentTarget.style.background = "#f5f5f5")
        }
        onMouseLeave={(e) =>
          !isSelected && (e.currentTarget.style.background = "")
        }
        onClick={() => {
          onSelect(node);
          hasSub && setOpen((v) => !v);
        }}
      >
        <span style={s.toggle}>{hasSub ? (open ? "▾" : "▸") : " "}</span>
        <span style={s.label}>{node.name}</span>
        <span style={{ ...s.badge, marginLeft: 4 }}>
          {node.count.toLocaleString()}
        </span>
      </div>
      {hasSub && open && (
        <div style={s.children}>
          {node.children.map((c) => (
            <CategoryNode
              key={c.id}
              node={c}
              depth={depth + 1}
              onSelect={onSelect}
              selected={selected}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CategoryTree() {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      {selected && (
        <div
          style={{
            fontSize: 12,
            color: "#555",
            marginBottom: 8,
            padding: "6px 10px",
            borderRadius: 6,
          }}
        >
          Selected: <strong>{selected.name}</strong> —{" "}
          {selected.count.toLocaleString()} items
        </div>
      )}
      <div style={{ border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
        {CATEGORIES.map((c) => (
          <CategoryNode
            key={c.id}
            node={c}
            onSelect={setSelected}
            selected={selected?.id}
          />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 8. Folder Structure with Expand / Collapse
// ─────────────────────────────────────────────
const FOLDER_TREE = [
  {
    name: "my-project",
    type: "folder",
    children: [
      {
        name: ".github",
        type: "folder",
        children: [
          {
            name: "workflows",
            type: "folder",
            children: [
              { name: "ci.yml", type: "file" },
              { name: "deploy.yml", type: "file" },
            ],
          },
        ],
      },
      {
        name: "src",
        type: "folder",
        children: [
          {
            name: "components",
            type: "folder",
            children: [
              {
                name: "ui",
                type: "folder",
                children: [
                  { name: "Button.tsx", type: "file" },
                  { name: "Input.tsx", type: "file" },
                ],
              },
            ],
          },
          {
            name: "lib",
            type: "folder",
            children: [
              { name: "utils.ts", type: "file" },
              { name: "api.ts", type: "file" },
            ],
          },
        ],
      },
      {
        name: "tests",
        type: "folder",
        children: [
          {
            name: "unit",
            type: "folder",
            children: [{ name: "Button.test.tsx", type: "file" }],
          },
        ],
      },
      { name: "README.md", type: "file" },
      { name: "package.json", type: "file" },
    ],
  },
];

function FolderNode({ node, depth = 0, forceOpen }) {
  const [open, setOpen] = useState(depth < 2);
  const isFolder = node.type === "folder";
  const isOpen = forceOpen !== undefined ? forceOpen : open;

  return (
    <div>
      <div
        style={{ ...s.nodeRow, paddingLeft: depth * 12 + 2 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "")}
        onClick={() => isFolder && setOpen((v) => !v)}
      >
        <span style={{ ...s.icon, color: isFolder ? "#BA7517" : "#aaa" }}>
          {isFolder ? (isOpen ? "📂" : "📁") : "📄"}
        </span>
        <span style={s.label}>{node.name}</span>
      </div>
      {isFolder && isOpen && node.children && (
        <div style={s.children}>
          {node.children.map((c, i) => (
            <FolderNode key={i} node={c} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function FolderStructure() {
  return (
    <div>
      <div style={{ marginBottom: 10, display: "flex", gap: 8 }}>
        <button style={{ fontSize: 12 }}>Expand all</button>
        <button style={{ fontSize: 12 }}>Collapse all</button>
      </div>
      <div style={{ border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
        {FOLDER_TREE.map((n, i) => (
          <FolderNode key={i} node={n} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 9. Tree View Component
// ─────────────────────────────────────────────
const TREE_VIEW_DATA = [
  {
    id: 1,
    label: "Frontend",
    badge: "React",
    children: [
      {
        id: 2,
        label: "Components",
        children: [
          {
            id: 3,
            label: "Atoms",
            children: [
              { id: 4, label: "Button" },
              { id: 5, label: "Input" },
            ],
          },
          {
            id: 6,
            label: "Molecules",
            children: [
              { id: 7, label: "Card" },
              { id: 8, label: "Dropdown" },
            ],
          },
        ],
      },
      {
        id: 9,
        label: "Pages",
        children: [
          { id: 10, label: "Home" },
          { id: 11, label: "Dashboard" },
        ],
      },
    ],
  },
  {
    id: 12,
    label: "Backend",
    badge: "Node",
    children: [
      {
        id: 13,
        label: "Routes",
        children: [
          { id: 14, label: "/api/users" },
          { id: 15, label: "/api/posts" },
        ],
      },
      {
        id: 16,
        label: "Models",
        children: [
          { id: 17, label: "User" },
          { id: 18, label: "Post" },
        ],
      },
    ],
  },
];

function TreeNode({ node, depth = 0, selected, onSelect }) {
  const [open, setOpen] = useState(depth === 0);
  const hasSub = node.children && node.children.length > 0;
  const isSelected = selected === node.id;
  return (
    <div>
      <div
        style={{
          ...s.nodeRow,
          paddingLeft: depth * 14 + 4,
          background: isSelected ? "#f0f0f0" : "",
        }}
        onMouseEnter={(e) =>
          !isSelected && (e.currentTarget.style.background = "#f5f5f5")
        }
        onMouseLeave={(e) =>
          !isSelected && (e.currentTarget.style.background = "")
        }
        onClick={() => {
          onSelect(node.id);
          hasSub && setOpen((v) => !v);
        }}
      >
        <span style={s.toggle}>{hasSub ? (open ? "▾" : "▸") : " "}</span>
        <span style={s.label}>{node.label}</span>
        {node.badge && <span style={s.badge}>{node.badge}</span>}
      </div>
      {hasSub && open && (
        <div style={s.children}>
          {node.children.map((c) => (
            <TreeNode
              key={c.id}
              node={c}
              depth={depth + 1}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function TreeView() {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      {selected && (
        <div style={{ fontSize: 12, color: "#555", marginBottom: 8 }}>
          Selected node ID: {selected}
        </div>
      )}
      <div style={{ border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
        {TREE_VIEW_DATA.map((n) => (
          <TreeNode
            key={n.id}
            node={n}
            selected={selected}
            onSelect={setSelected}
          />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 10. Nested Checkbox Selection
// ─────────────────────────────────────────────
const CHECKBOX_DATA = [
  {
    id: "fe",
    label: "Frontend",
    children: [
      {
        id: "react",
        label: "React",
        children: [
          { id: "hooks", label: "Hooks" },
          { id: "ctx", label: "Context API" },
          { id: "ssr", label: "SSR / Next.js" },
        ],
      },
      {
        id: "ts",
        label: "TypeScript",
        children: [
          { id: "types", label: "Types & Interfaces" },
          { id: "generics", label: "Generics" },
        ],
      },
    ],
  },
  {
    id: "be",
    label: "Backend",
    children: [
      {
        id: "node",
        label: "Node.js",
        children: [
          { id: "express", label: "Express" },
          { id: "nest", label: "NestJS" },
        ],
      },
      {
        id: "db",
        label: "Databases",
        children: [
          { id: "pg", label: "PostgreSQL" },
          { id: "mongo", label: "MongoDB" },
        ],
      },
    ],
  },
];

function getLeafIds(node) {
  if (!node.children || node.children.length === 0) return [node.id];
  return node.children.flatMap((c) => getLeafIds(c));
}
function getAllIds(node) {
  return [node.id, ...(node.children ? node.children.flatMap(getAllIds) : [])];
}

function CheckboxNode({ node, depth = 0, checked, onChange }) {
  const leafIds = getLeafIds(node);
  const checkedLeafs = leafIds.filter((id) => checked.has(id));
  const isChecked = checkedLeafs.length === leafIds.length;
  const isIndeterminate = checkedLeafs.length > 0 && !isChecked;

  const ref = useCallback(
    (el) => {
      if (el) el.indeterminate = isIndeterminate;
    },
    [isIndeterminate],
  );

  const handleChange = () => {
    const next = new Set(checked);
    if (isChecked) {
      leafIds.forEach((id) => next.delete(id));
    } else {
      leafIds.forEach((id) => next.add(id));
    }
    onChange(next);
  };

  return (
    <div>
      <div
        style={{ ...s.nodeRow, paddingLeft: depth * 14 + 4 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "")}
      >
        <input
          ref={ref}
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
          style={{ cursor: "pointer", accentColor: "#333" }}
        />
        <span style={{ ...s.label, marginLeft: 6 }}>{node.label}</span>
      </div>
      {node.children && (
        <div style={s.children}>
          {node.children.map((c) => (
            <CheckboxNode
              key={c.id}
              node={c}
              depth={depth + 1}
              checked={checked}
              onChange={onChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function NestedCheckbox() {
  const [checked, setChecked] = useState(new Set());
  return (
    <div>
      <div
        style={{
          border: "1px solid #eee",
          borderRadius: 8,
          padding: 8,
          marginBottom: 12,
        }}
      >
        {CHECKBOX_DATA.map((n) => (
          <CheckboxNode
            key={n.id}
            node={n}
            checked={checked}
            onChange={setChecked}
          />
        ))}
      </div>
      <div style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>
        Selected:
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {checked.size === 0 ? (
          <span style={{ fontSize: 12, color: "#aaa" }}>None selected</span>
        ) : (
          [...checked].map((id) => (
            <span
              key={id}
              style={{
                padding: "3px 10px",
                borderRadius: 10,
                fontSize: 11,
                border: "1px solid #e5e5e5",
                color: "#666",
              }}
            >
              {id}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
