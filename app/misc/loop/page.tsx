import type { Metadata } from "next";
import "./loop.css";

export const metadata: Metadata = {
  title: "Loop · Sparsh Jain",
  description: "Loop turns a WhatsApp message into a GitHub issue, then a Claude agent plans the fix.",
};

export default function LoopPage() {
  return (
    <article className="lp">
      <header className="band top">
        <p className="eye">Loop · an experiment</p>
        <h1>Bug reports shouldn’t get lost in group chats.</h1>
        <p className="lead pitch">
          Loop turns a WhatsApp message into a GitHub issue. Spot a bug? Describe it in the group and tag{" "}
          <span className="tag">@loop</span>. Loop gathers your messages and screenshots, files a clean issue, and posts
          the link back in the chat. Then a Claude agent plans the fix for a maintainer to approve.
        </p>
        <ol className="loop" aria-label="The loop: chat, issue, plan, fix, merged">
          <li>Chat</li>
          <li>Issue</li>
          <li>Plan</li>
          <li>Fix</li>
          <li>Merged</li>
        </ol>

        <div className="demo" aria-label="Example: a tagged chat thread becomes a GitHub issue">
          <div className="chat">
            <div className="chat-head">
              <b>Team app</b> · Priya, Arjun, you
            </div>
            <div className="msg">
              <span className="who">Priya</span>
              <span className="shot" aria-hidden="true" />
              <span style={{ fontSize: 12.5, color: "#5b6864" }}>Example screenshot</span>
              <br />
              The Pay button does nothing after I apply a coupon<span className="t">10:41</span>
            </div>
            <div className="msg">
              <span className="who">Priya</span>
              <span className="tag">@loop</span> can you log this? Works fine without a coupon
              <span className="t">10:42</span>
            </div>
            <div className="msg me">
              ✅ Logged #142: Pay button unresponsive after applying a coupon
              <br />
              <span style={{ color: "#0f7a62", overflowWrap: "anywhere" }}>github.com/acme/app/issues/142</span>
              <span className="t">10:44</span>
            </div>
          </div>
          <div className="arrow" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path d="M6 24h32M28 13l11 11-11 11" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="issue">
            <div className="issue-top">
              <h2 className="it">
                Pay button unresponsive after applying a coupon <span>#142</span>
              </h2>
              <span className="pill open">Open</span>
              <span className="pill bug">bug</span>
            </div>
            <div className="issue-body">
              <strong>Raised by Priya</strong>
              <b>Steps to reproduce</b>
              <ol>
                <li>Open checkout</li>
                <li>Apply a coupon</li>
                <li>Tap Pay</li>
              </ol>
              <b>Expected</b>Payment starts.
              <b>Actual</b>Nothing happens. Screenshot attached.
            </div>
          </div>
        </div>
      </header>

      <section className="band soft">
        <div className="why">
          <div>
            <h2>Why I built it</h2>
            <p className="lead">
              Describing a bug in chat is easy. Filing it was not: open GitHub, find the project, start an issue, fill in
              every field, attach screenshots. So reports stayed in the chat and got lost. Our team already discussed bugs
              and product ideas in a WhatsApp group, so I built Loop where the conversation already happens.
            </p>
          </div>
          <div className="vs">
            <div>
              <span className="eye">Before</span>
              <ol className="loop">
                <li>Open GitHub</li>
                <li>Find the project</li>
                <li>New issue</li>
                <li>Fill in fields</li>
                <li>Attach screenshots</li>
              </ol>
            </div>
            <div>
              <span className="eye">With Loop</span>
              <ol className="loop">
                <li>Describe it in chat</li>
                <li>Tag @loop</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="head">
          <h2>Two small programs on my laptop do the work</h2>
          <p className="lead">
            One program saves messages from one WhatsApp group. Another turns tagged reports into GitHub issues. Only the
            reporter’s messages leave the laptop: Claude drafts the issue from them, and GitHub stores it with screenshots
            and the reporter’s name.
          </p>
        </div>
        <figure className="diag">
          <svg
            viewBox="0 0 900 380"
            role="img"
            aria-label="WhatsApp sends messages to the bridge on my laptop. The bridge saves one group and drops other chats. The logger reads the saved messages, sends the tagged messages to Claude, creates a GitHub issue, and posts the link back through the bridge."
          >
            <defs>
              <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="currentColor" />
              </marker>
              <marker id="arc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="var(--coral)" />
              </marker>
            </defs>
            <rect x="160" y="20" width="510" height="340" rx="24" fill="var(--soft)" stroke="var(--edge)" strokeWidth="1.5" />
            <text x="184" y="54" className="h">My laptop</text>
            <g fill="var(--bg)" stroke="currentColor" strokeOpacity=".25" strokeWidth="1.5">
              <rect x="10" y="150" width="130" height="84" rx="14" />
              <rect x="185" y="150" width="130" height="84" rx="14" />
              <rect x="345" y="150" width="130" height="84" rx="14" />
              <rect x="505" y="150" width="140" height="84" rx="14" />
              <rect x="710" y="70" width="180" height="80" rx="14" />
              <rect x="710" y="240" width="180" height="80" rx="14" />
            </g>
            <rect x="168" y="276" width="164" height="64" rx="14" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 4" />
            <text x="75" y="186" textAnchor="middle" className="h">WhatsApp</text>
            <text x="75" y="208" textAnchor="middle" className="s">all my chats</text>
            <text x="250" y="186" textAnchor="middle" className="h">Bridge</text>
            <text x="250" y="208" textAnchor="middle" className="s">saves one group</text>
            <text x="410" y="186" textAnchor="middle" className="h">Messages</text>
            <text x="410" y="208" textAnchor="middle" className="s">local database</text>
            <text x="575" y="186" textAnchor="middle" className="h">Logger</text>
            <text x="575" y="208" textAnchor="middle" className="s">finds the tags</text>
            <text x="250" y="314" textAnchor="middle" className="s">other chats: dropped</text>
            <text x="800" y="105" textAnchor="middle" className="h">Claude</text>
            <text x="800" y="127" textAnchor="middle" className="c">gets the tagged report</text>
            <text x="800" y="275" textAnchor="middle" className="h">GitHub</text>
            <text x="800" y="297" textAnchor="middle" className="s">stores the issue</text>
            <g fill="none" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.8">
              <line x1="140" y1="192" x2="183" y2="192" markerEnd="url(#ar)" />
              <line x1="315" y1="192" x2="343" y2="192" markerEnd="url(#ar)" />
              <line x1="475" y1="192" x2="503" y2="192" markerEnd="url(#ar)" />
              <line x1="250" y1="234" x2="250" y2="274" strokeDasharray="4 4" markerEnd="url(#ar)" />
              <path d="M575 150V104H250V148" markerEnd="url(#ar)" />
              <line x1="645" y1="214" x2="708" y2="272" markerEnd="url(#ar)" />
            </g>
            <line x1="645" y1="170" x2="708" y2="115" stroke="var(--coral)" strokeWidth="2.6" markerEnd="url(#arc)" />
            <text x="412" y="96" textAnchor="middle" className="s lab">posts the issue link back to the group</text>
          </svg>
        </figure>
        <ol className="mflow">
          <li><b>WhatsApp</b><span>sends all my chats to the bridge</span></li>
          <li className="lap"><b>Bridge</b><span>saves one group, drops the rest</span></li>
          <li className="lap"><b>Logger</b><span>finds tagged reports</span></li>
          <li className="out"><b>Claude</b><span>gets the tagged report, writes the issue text</span></li>
          <li><b>GitHub</b><span>stores the issue, link goes back to the chat</span></li>
        </ol>
        <p className="cap">
          Orange marks the only place where chat text goes to an AI model. Screenshots skip the model and go straight to
          GitHub.
        </p>
      </section>

      <section className="band soft">
        <div className="head">
          <h2>Private by design</h2>
          <p className="lead">
            A group chat holds more than bug reports. I didn’t want a cloud service keeping all of it just to catch a few
            tags.
          </p>
        </div>
        <div className="cols">
          <div>
            <h3>Only one group is saved</h3>
            <p>
              The bridge sees every chat I’m in, like any linked device. It saves messages only from the group on its
              allow list. Messages from other chats are skipped before they are saved.
            </p>
          </div>
          <div>
            <h3>The AI reads a small slice</h3>
            <p>
              For each tag, Claude reads only the tagger’s own messages: from <span className="num">2 minutes</span>{" "}
              before the tag until they pause for <span className="num">75 seconds</span>. Nothing else from the group.
            </p>
          </div>
          <div>
            <h3>GitHub keeps the report</h3>
            <p>
              The issue keeps the messages Claude marked as relevant, plus the tag. If Claude can’t give a usable answer,
              it keeps them all. It also shows the reporter’s name when known. If the group is private, file into a
              private repository.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="head">
          <h2>Under the hood</h2>
          <p className="lead">
            Small rules do the heavy lifting: an allow list, a burst window, a relevance check and a few restart guards.
          </p>
        </div>
        <div className="hood">
          <div>
            <pre aria-label="Configuration and code excerpt">
              <span className="cm"># start.sh · the bridge saves one group</span>
              {"\n"}
              <span className="k">WHATSAPP_ALLOWED_CHATS</span>
              {"=120363…@g.us\n\n"}
              <span className="cm"># bridge · checked before every save</span>
              {"\n"}
              <span className="k">func</span>
              {" chatAllowed(jid string) bool {\n    _, ok := allowedChats[jid]\n    return ok\n}\n\n"}
              <span className="cm"># logger · Claude returns structured fields</span>
              {"\n"}
              <span className="k">class</span>
              {" IssueDraft(BaseModel):\n    title, summary, steps,\n    expected, actual, label\n    "}
              <span className="cm"># numbers of the messages to keep</span>
              {"\n    relevant: list[int]"}
            </pre>
            <p className="small" style={{ marginTop: 12 }}>
              Excerpts, shortened. The group ID is a placeholder.
            </p>
          </div>
          <dl className="spec">
            <div><dt>Allow list</dt><dd>Saves one group. Every other chat is skipped.</dd></div>
            <div>
              <dt>Burst window</dt>
              <dd>
                From <span className="num">2 minutes</span> before the tag until a{" "}
                <span className="num">75-second</span> pause.
              </dd>
            </div>
            <div><dt>Relevance check</dt><dd>Claude picks the messages about the bug. Unless it can’t decide, the rest stay off GitHub.</dd></div>
            <div><dt>Duplicate check</dt><dd>A key from the tag’s message ID stops repeat issues after a crash.</dd></div>
            <div>
              <dt>Self-healing</dt>
              <dd>
                Restarts within <span className="num">5 seconds</span>, starts on boot, catches up on missed messages.
              </dd>
            </div>
            <div>
              <dt>Clean logs</dt>
              <dd>
                The bridge doesn’t log message text. Logs past <span className="num">5 MB</span> rotate on restart.
              </dd>
            </div>
          </dl>
        </div>

        <h2 style={{ marginTop: "clamp(40px,5vw,64px)" }}>One burst, message by message</h2>
        <ol className="tl">
          <li className="out"><time>10:38:50</time><span>Priya: “Standup moved to 11”</span><span className="v">Before the window</span></li>
          <li className="out"><time>10:40:35</time><span>Priya: “Lunch at 1?”</span><span className="v">Left out by Claude</span></li>
          <li className="in"><time>10:41:05</time><span>Priya: [image] The Pay button does nothing</span><span className="v">Kept</span></li>
          <li className="out"><time>10:41:50</time><span>Arjun: “on it after standup”</span><span className="v">Other sender</span></li>
          <li className="tg"><time>10:42:10</time><span>Priya: <span className="tag">@loop</span> can you log this?</span><span className="v">Tag</span></li>
          <li className="in"><time>10:42:48</time><span>Priya: Works fine without a coupon</span><span className="v">Kept</span></li>
          <li className="gap"><span aria-hidden="true" /><span>75 seconds of silence: the burst is complete and goes to Claude</span></li>
        </ol>
      </section>

      <section className="band soft">
        <div className="head">
          <h2>From issue to merged fix</h2>
          <p className="lead">
            A Claude agent in the repository picks up each issue and carries it to a fix. A maintainer approves the plan
            and merges the result.
          </p>
        </div>
        <ol className="pipe">
          <li><span className="who">Chat</span><h3>Issue filed</h3><p>From a tagged message.</p></li>
          <li><span className="who">Claude agent</span><h3>Plan</h3><p>Reads the issue and the code, then writes a plan.</p></li>
          <li className="human"><span className="who">Maintainer</span><h3>Approve plan</h3><p>Nothing is built until a person says yes.</p></li>
          <li><span className="who">Claude agent</span><h3>Build fix</h3><p>Writes the change from the approved plan.</p></li>
          <li><span className="who">Second AI model</span><h3>Second review</h3><p>Another model checks the change for bugs.</p></li>
          <li className="human"><span className="who">Maintainer</span><h3>Merge</h3><p>A person reviews and merges.</p></li>
        </ol>
        <p className="small">Orange marks the two decisions only a person can make.</p>
      </section>

      <section className="band">
        <div className="head">
          <h2>Works for any group</h2>
          <p className="lead">
            Configuration picks the group and the GitHub repository. Changing the tag words takes a small code change. The
            same design could work in Slack, though there, Claude Tag may already file issues directly.
          </p>
        </div>
        <div className="uses">
          <div className="main">
            <h3>Turn feedback into a backlog</h3>
            <p>
              Add it to a group of testers or customers. Tagged feedback becomes issues, and the issues become a backlog
              you can sort and plan from.
            </p>
            <div className="flowline">
              <span>Feedback</span><i>→</i><span>Issue</span><i>→</i><span>Backlog</span>
            </div>
          </div>
          <div>
            <h3>Support groups</h3>
            <p>A teammate tags their summary of a customer’s problem, and a ticket exists.</p>
          </div>
          <div>
            <h3>Field teams</h3>
            <p>A photo of a broken machine, with a tag in its caption, becomes a maintenance task.</p>
          </div>
        </div>
      </section>

      <div className="foot">
        <div>
          <b>Limits today</b>
          <p>
            The laptop must be on. One logger watches one group. After <span className="num">30 issues</span> in a day,
            it skips further tags. After an outage longer than a day, some older tags can be missed.
          </p>
        </div>
        <div>
          <b>Built with</b>
          <p>A Go WhatsApp bridge, a Python logger, Claude Haiku and the GitHub CLI.</p>
        </div>
      </div>
    </article>
  );
}
