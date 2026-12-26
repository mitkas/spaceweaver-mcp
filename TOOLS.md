# Tools

Every tool of the Spaceweaver MCP server, as of version 0.7.1. Your agent gets the full definitions, with all arguments, from the server itself; this page is for people.

A **Space** is one project: a folder with a board in it. Tools call it `project` and take the path of its folder. For most tools, leaving `project` out means the Space open in Spaceweaver. Things on a board are **nodes** (cards), each with an `id`. Positions are in board units from the top left, and y grows downward.

## Reading

These change nothing.

| Tool | What it does |
| --- | --- |
| `list_projects` | Lists your Spaces and says which one is open. |
| `get_canvas` | The layout of a board: sections and cards with their ids, types, titles, positions and colours. `section` lists only one section. |
| `get_selection` | What you have selected in Spaceweaver right now. Needs the app open. |
| `read` | The content of cards: notes as Markdown, pictures, links, comments, tasks and arrows. Takes `ids` or a `spaceweaver://` `link`. Also reads the pages and frames of a design, as HTML if asked. |
| `search` | Finds cards by text, note content, link, title or file name, and by date (`created:2026-10`, "last week"). |
| `render` | A PNG of part of the board, of some cards, or of one frame of a design, in light or dark. |
| `read_design` | The frames of a design with their sizes and, for one frame, where each layer ended up. |
| `list_tasks` | Checkbox tasks in notes and texts, and comments marked as tasks: open, in review or done. |
| `get_changes_since` | What changed since an earlier call. Reads and edits of a board return a `cursor` for it. |
| `usage_report` | A summary of the app's activity log on this Mac, if you turned the log on. |

Reads take `state`: `accepted` leaves out changes that still wait for your review, `proposed` includes them.

## Bringing things in

| Tool | What it does |
| --- | --- |
| `add_link` | Adds a link card with the page's title and preview. A direct link to a picture, video or PDF becomes that file's card. |
| `add_file` | Copies a picture, PDF, video or Markdown file from your Mac into the Space and shows it as a card. |

## Editing the board

`batch` runs 1 to 256 edits in order as one change: one undo, or one suggestion to review. If one edit fails, none is applied. The edits it takes:

| Edit | What it does |
| --- | --- |
| `add_note` | A Markdown note, kept as a file in the Space. `compact` shows only its title and a short preview. |
| `add_text` | Short text on the board: a label, a heading, a list. `card` gives it a sticky's background. |
| `add_color` | A colour swatch with its name. |
| `create_section` | A titled section, empty, around given cards, or from a template: `moodboard`, `tasks` or `research`. |
| `update_node` | Changes one card: its text, colour, size, position, type style or shape. |
| `update_nodes` | Many `update_node` edits, checked together before anything is written. |
| `move_nodes` | Moves cards. A section takes what lies inside it. |
| `arrange` | Tidies cards or the inside of a section into a grid, row, column or masonry. |
| `connect` | Draws an arrow between two cards, with a label if given. |
| `disconnect` | Removes arrows. |
| `draw_shapes` | Editable vector shapes: rectangles, ellipses, polygons, lines and paths, with fills, gradients and strokes. |
| `boolean_shapes` | Combines shapes: union, subtract, intersect or xor. |
| `group_nodes` | Groups texts and shapes so they move as one, or ungroups them. |
| `add_comment` | A comment on a card, on a layer of a design or on the board. `task` makes it a task. |
| `reply_comment` | Answers in an existing comment's thread. |
| `set_task` | Sets a task to `open`, `review` or `done`. Agents set `review` when they finish, and you close it. |
| `delete_nodes` | Deletes cards. Files that only those cards used go to the Trash. |

An agent reads the arguments of one edit with `read {"tool": "add_note"}`.

## Drawing screens

| Tool | What it does |
| --- | --- |
| `create_design` | Draws a screen as a design with real, editable layers. Takes ordinary HTML and CSS (or the path of an HTML file). The reply carries a screenshot and lists what looks wrong. |
| `update_design` | Changes a few layers, or rewrites a frame: properties, text, order, position, components, variables. |

What the HTML for `create_design` may use:

- One document with a `<style>`. The `body` is the frame, at its size in px.
- Flex rows and columns, `position: absolute`, sizes in px, real text.
- Borders, `border-radius`, `box-shadow`, `opacity`, `rotate()`, linear and radial gradients.
- Inline `<svg>` made of shapes and paths, and `<img src>` with the path of a file on your Mac.
- CSS variables (`--name`), which become the design's variables.
- `data-name` on an element, which names its layer.

It takes no scripts and no external CSS.

## Suggestions

When you review agent changes first, an edit comes back with a `suggestion_id`. The agent passes it to improve its own waiting suggestion instead of adding another. `proposal_name` names the suggestion in your Inbox. An agent has no tool to accept a suggestion: only you can.
