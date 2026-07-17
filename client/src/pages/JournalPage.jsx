import { useState, useEffect } from "react";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import Btn from "../components/Btn";
import InputField from "../components/InputField";
import api from "../utils/api";

export default function JournalPage() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [writing, setWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [selectedJournal, setSelectedJournal] = useState(null);

  useEffect(() => {
    fetchJournals();
  }, []);

  const fetchJournals = async () => {
    try {
      const res = await api.get("/journals");
      setJournals(res.data.journals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!content.trim()) return;
    setSaving(true);
    setError("");

    try {
      await api.post("/journals", { title, content });
      setWriting(false);
      setTitle("");
      setContent("");
      fetchJournals();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save journal");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ textAlign: "center", padding: "40px" }}>Loading journals...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>Journal 📝</h1>
          <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Write freely, reflect deeply</p>
        </div>
        {!writing && !selectedJournal && (
          <Btn onClick={() => setWriting(true)}>+ New Entry</Btn>
        )}
      </div>

      {writing ? (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 600, color: C.ink, margin: 0 }}>New Entry</h2>
            <Btn variant="ghost" onClick={() => setWriting(false)} disabled={saving}>Cancel</Btn>
          </div>

          <InputField
            placeholder="Title (Optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ marginBottom: "16px" }}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind today?"
            style={{
              width: "100%",
              minHeight: "300px",
              padding: "16px",
              fontSize: "15px",
              fontFamily: "Inter, sans-serif",
              border: `1px solid ${C.parchment}`,
              borderRadius: "12px",
              background: C.cream,
              color: C.charcoal,
              resize: "vertical",
              outline: "none",
              lineHeight: 1.6,
              marginBottom: "20px",
              boxSizing: "border-box",
            }}
          />

          {error && <div style={{ color: C.danger, marginBottom: "16px", fontSize: "14px" }}>{error}</div>}

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Btn onClick={handleSave} disabled={saving || !content.trim()}>
              {saving ? "Analyzing & Saving..." : "Save Entry"}
            </Btn>
          </div>
        </Card>
      ) : selectedJournal ? (
        <div>
          <Btn variant="ghost" onClick={() => setSelectedJournal(null)} style={{ marginBottom: "20px", padding: 0 }}>
            ← Back to all entries
          </Btn>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "24px", fontWeight: 700, color: C.ink, margin: 0 }}>{selectedJournal.title || "Untitled"}</h2>
              <span style={{ color: C.muted, fontSize: "14px" }}>
                {new Date(selectedJournal.date).toLocaleDateString("en-IN", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>

            <div style={{ whiteSpace: "pre-wrap", color: C.charcoal, fontSize: "15px", lineHeight: 1.8, marginBottom: "32px" }}>
              {selectedJournal.content}
            </div>

            {selectedJournal.analysis && selectedJournal.analysis.sentiment && (
              <div style={{ background: C.sageL, borderRadius: "12px", padding: "20px", border: `1px solid ${C.sage}40` }}>
                <h3 style={{ fontSize: "14px", fontWeight: 700, color: C.sage, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 12px" }}>
                  ✨ AI Analysis
                </h3>
                <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <span style={{ background: C.white, padding: "4px 12px", borderRadius: "100px", fontSize: "13px", fontWeight: 600, color: C.charcoal }}>
                    Mood: {selectedJournal.analysis.emotion}
                  </span>
                  <span style={{ background: C.white, padding: "4px 12px", borderRadius: "100px", fontSize: "13px", fontWeight: 600, color: C.charcoal }}>
                    Sentiment: {selectedJournal.analysis.sentiment}
                  </span>
                </div>
                {selectedJournal.analysis.summary && (
                  <p style={{ margin: "0 0 12px", fontSize: "14px", color: C.charcoal, lineHeight: 1.5 }}>
                    <strong style={{ color: C.sage }}>Insights:</strong> {selectedJournal.analysis.summary}
                  </p>
                )}
                {selectedJournal.analysis.suggestion && (
                  <p style={{ margin: 0, fontSize: "14px", color: C.charcoal, lineHeight: 1.5 }}>
                    <strong style={{ color: C.sage }}>Tip:</strong> {selectedJournal.analysis.suggestion}
                  </p>
                )}
              </div>
            )}
          </Card>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {journals.length === 0 ? (
            <Card style={{ gridColumn: "1 / -1", textAlign: "center", padding: "48px 20px" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>📖</div>
              <h3 style={{ fontSize: "18px", color: C.ink, marginBottom: "8px" }}>Your journal is empty</h3>
              <p style={{ color: C.muted, marginBottom: "24px" }}>Start writing to unlock AI insights about your emotional patterns.</p>
              <Btn onClick={() => setWriting(true)}>Write First Entry</Btn>
            </Card>
          ) : (
            journals.map((journal) => (
              <Card key={journal._id} hover onClick={() => setSelectedJournal(journal)} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: "12px", color: C.muted, marginBottom: "8px" }}>
                  {new Date(journal.date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 12px" }}>
                  {journal.title || "Untitled"}
                </h3>
                <p style={{ fontSize: "14px", color: C.muted, margin: "0 0 16px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", flex: 1 }}>
                  {journal.content}
                </p>
                {journal.analysis?.emotion && (
                  <div style={{ alignSelf: "flex-start", background: C.sageL, color: C.sage, padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600, textTransform: "uppercase" }}>
                    {journal.analysis.emotion}
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
