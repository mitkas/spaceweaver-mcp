# Spaceweaver MCP server

Connect Claude, Codex or any other agent that speaks MCP to [Spaceweaver](https://spaceweaver.app), an infinite canvas for designers on Mac. Your agent reads the board, adds notes, links, shapes and screen designs to it, and answers your comments, while you work on the same board.

The MCP server comes inside the app. There is nothing else to install, no API key and no account. This repository holds the documentation and a small [extension file](mcpb) that connects Claude Desktop; the app itself is not open source.

- [Connect your agent](#connect-your-agent)
- [What to ask](#what-to-ask)
- [Tools in short](#tools-in-short), and [every tool](TOOLS.md)
- [Example calls](EXAMPLES.md)
- [You stay in charge](#you-stay-in-charge)
- [Privacy](#privacy)
- [If something doesn't work](#if-something-doesnt-work)

## Requirements

- macOS 15 or later, on a Mac with Apple silicon or Intel (Intel needs Spaceweaver 0.7.1 or later)
- Spaceweaver, from [spaceweaver.app](https://spaceweaver.app)
- An agent that can run a local (stdio) MCP server

This documentation describes Spaceweaver 0.7.1.

## Connect your agent

Open Spaceweaver once after you install it. That puts the server where agents look for it:

```
~/Library/Application Support/Spaceweaver/bin/spaceweaver
```

App updates keep this path, so you connect an agent only once.

### Claude Code and Codex

1. In Spaceweaver, open **Settings ▸ Agents**.
2. Press **Connect** beside Claude Code or Codex.
3. Restart the agent.

Or do it in Terminal:

```sh
# Claude Code
claude mcp add spaceweaver --scope user -- "$HOME/Library/Application Support/Spaceweaver/bin/spaceweaver" mcp

# Codex
codex mcp add spaceweaver -- "$HOME/Library/Application Support/Spaceweaver/bin/spaceweaver" mcp
```

### Claude Desktop

1. Download [spaceweaver.mcpb](https://github.com/mitkas/spaceweaver-mcp/releases/latest/download/spaceweaver.mcpb).
2. Open the file with Claude and press **Install**.

The file holds no copy of the app: it starts the server inside the Spaceweaver you installed. If you added Spaceweaver to `claude_desktop_config.json` before, take it out there, or Claude will list its tools twice.

### Cursor, Zed and others

In Spaceweaver, open **Settings ▸ Agents**, press **Copy JSON** beside *Other MCP client*, and paste it into your client's MCP settings. It looks like this, with your own user name:

```json
{
  "mcpServers": {
    "spaceweaver": {
      "command": "/Users/YOU/Library/Application Support/Spaceweaver/bin/spaceweaver",
      "args": ["mcp"]
    }
  }
}
```

Write the whole path: most clients don't expand `~` here. Some clients name the outer key differently, so check your client's own documentation.

### Check that it works

Ask your agent: *"Which Spaces do I have in Spaceweaver?"* It should call `list_projects` and name them.

## What to ask

- "Read the board I have open and tell me what is still undecided."
- "Look at what I selected and suggest three directions."
- "Turn these notes into a plan with tasks, in a new section."
- "Draw a sign-in screen for a phone beside my references, in the same colours."
- "Go through my comments on this screen and answer each one."
- "Tidy this section."

You can also copy a link to a card or a Space in Spaceweaver (it starts with `spaceweaver://`) and paste it into the chat. The agent opens exactly that.

## Tools in short

| To do this | Tools |
| --- | --- |
| Find a Space and see its layout | `list_projects`, `get_canvas` |
| Read cards, notes, pictures and designs | `read`, `search`, `get_selection` |
| See the board as a picture | `render` |
| Write notes, text, colours, sections, arrows, shapes and comments | `batch` |
| Bring in links and files | `add_link`, `add_file` |
| Draw and change screens | `create_design`, `update_design`, `read_design` |
| Work through tasks and follow changes | `list_tasks`, `get_changes_since` |
| See how the app was used, if you keep the log | `usage_report` |

An agent sees these 15 tools. `batch` runs 17 more board edits, one or many in a call. [TOOLS.md](TOOLS.md) describes all 32.

## You stay in charge

- **Undo.** With the Space open in Spaceweaver, each change an agent makes is one ⌘Z.
- **Review first.** Turn on **Settings ▸ Agents ▸ Review agent changes first**, and edits wait in the Inbox for you to accept or reject. Changes to design components and libraries always wait for you.
- **Deleted files go to the Trash.** When an agent deletes a card, the files only that card used go to the macOS Trash.
- **Follow along.** Turn on **Follow agents while they work**, and the board glides to the frame the agent is on.
- **Your agent's own permissions still apply.** The server marks which tools only read, so your client can ask before the others.

Agents can work with Spaceweaver closed too: they then read and write the Space's files directly. `get_selection` needs the app open.

## Privacy

The server runs on your Mac and talks to your agent through standard input and output. It opens no network port, and sends nothing to us.

What your agent reads from a board goes to that agent's provider, under your own account and its terms. A link added to a board loads its preview from that site. More in the [privacy policy](https://spaceweaver.app/privacy).

## Agents without MCP

A Space is a plain folder: the board in `canvas.json`, notes as Markdown, media as ordinary files. **Settings ▸ Agents ▸ Instructions in Spaces** adds an `AGENTS.md` to a Space that explains its files to any agent that opens the folder.

An agent with only a shell can run the same tools from the command line:

```sh
SW="$HOME/Library/Application Support/Spaceweaver/bin/spaceweaver"
"$SW" tools                      # every tool in a line
"$SW" tools create_design        # one tool with all its arguments
"$SW" call search '{"query":"launch"}' --project "/path/to/My Space"
```

## If something doesn't work

| What you see | What to do |
| --- | --- |
| The agent doesn't see Spaceweaver | Restart the agent. It reads its list of servers when it starts. |
| Settings ▸ Agents says **Needs fixing** | Press **Fix**, then restart the agent. If there is no Fix button, open the row's details to see why. |
| Settings ▸ Agents says **Not installed** | Spaceweaver didn't find the command line tool of Claude Code or Codex. Open the row's details and press **Choose CLI…**, or run the Terminal command above. |
| `command not found` or `no such file` | Open Spaceweaver once, and check that the path in your settings is whole and in quotes. |
| The agent works on the wrong Space | Give it a `spaceweaver://` link, or the path of the Space's folder. |

Still stuck, or something here is wrong? Open an issue, or write to [hello@spaceweaver.app](mailto:hello@spaceweaver.app).

## Licence

Everything in this repository is under the [MIT licence](LICENSE). Spaceweaver, the app, has its own [terms](https://spaceweaver.app/terms).
