# Example calls

You don't need these to use Spaceweaver: ask your agent in plain words. They show what the calls look like, for people who write prompts, skills or their own agents. Each block is the arguments of the tool named above it.

Leave `project` out to work on the Space open in Spaceweaver, or give the path of its folder.

## Look around

`get_canvas`

```json
{}
```

`search`

```json
{ "query": "announcement created:>2025-09" }
```

`list_tasks`

```json
{ "open_only": true }
```

## Start a plan

One call, one undo: a note with tasks, a brand colour under it, and a board of tasks beside them.

`batch`

```json
{
  "name": "Start the launch plan",
  "operations": [
    {
      "tool": "add_note",
      "arguments": {
        "title": "Launch plan",
        "markdown": "# Launch plan\n\n- [ ] Write the announcement\n- [ ] Pick three screenshots",
        "x": 0,
        "y": 0
      }
    },
    {
      "tool": "add_color",
      "arguments": { "color": "#2F6BFF", "name": "Brand blue", "x": 0, "y": 240 }
    },
    {
      "tool": "create_section",
      "arguments": { "label": "Launch", "template": "tasks", "x": 480, "y": 0 }
    }
  ]
}
```

## Draw shapes

`batch`

```json
{
  "name": "Draw a badge",
  "operations": [
    {
      "tool": "draw_shapes",
      "arguments": {
        "name": "Badge",
        "shapes": [
          { "kind": "ellipse", "x": 0, "y": 700, "width": 120, "height": 120, "fill": "#2F6BFF" },
          {
            "kind": "polyline",
            "x": 36,
            "y": 742,
            "points": [[0, 18], [16, 34], [48, 0]],
            "stroke": "#FFFFFF",
            "stroke_width": 8,
            "line_cap": "round",
            "line_join": "round"
          }
        ]
      }
    }
  ]
}
```

## Draw a screen

`create_design`

```json
{
  "title": "Sign in",
  "design": "<!doctype html><html><head><style>*{box-sizing:border-box}html,body{margin:0}:root{--brand:#2F6BFF}body{width:390px;height:844px;background:#FFFFFF;display:flex;flex-direction:column;justify-content:center;gap:16px;padding:24px;font-family:-apple-system}.title{font-size:28px;font-weight:700;line-height:34px;color:#111111}.field{height:48px;border:1px solid #D0D5DD;border-radius:12px}.button{height:48px;border-radius:12px;background:var(--brand)}</style></head><body><div class=\"title\">Welcome back</div><div class=\"field\" data-name=\"Email\"></div><div class=\"button\" data-name=\"Continue\"></div></body></html>"
}
```

The reply has the `id` of the new design, its layers and a screenshot. A second `create_design` with that `id` adds another screen to the same design.

## Change one layer

`update_design`, with the design's `id`. A layer goes by its id, its name or its text.

```json
{
  "id": "THE_DESIGN_ID",
  "edits": [
    { "setProperty": { "targets": ["Continue"], "property": "fill", "value": "#111111" } }
  ]
}
```

## Follow what the person did

Reads and edits of a board return a `cursor`. Pass it later to get only what changed since, new comments included.

`get_changes_since`

```json
{ "cursor": "THE_CURSOR" }
```
