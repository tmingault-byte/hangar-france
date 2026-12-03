import { useState } from "react";
import { Plus, Upload } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { STATUSES } from "@/lib/collection";

export default function ManualAircraftDialog({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [rank, setRank] = useState("");
  const [status, setStatus] = useState("a_debloquer");
  const [sl, setSl] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const reset = () => {
    setName("");
    setRank("");
    setStatus("a_debloquer");
    setSl("");
    setNotes("");
    setFile(null);
    setError(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Indiquez le nom de l'avion.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      let photoUri = null;
      if (file) {
        const uploaded = await base44.integrations.Core.UploadPrivateFile({ file });
        photoUri = uploaded?.file_uri ?? null;
      }
      await onAdd({
        label: name.trim(),
        status,
        rank: rank ? Number(rank) : null,
        slCost: sl ? Number(sl) : null,
        notes: notes.trim(),
        photoUri,
      });
      reset();
      setOpen(false);
      toast.success("Avion ajouté à votre collection");
    } catch (err) {
      setError(err?.message ?? "L'ajout a échoué.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => (value ? setOpen(true) : (setOpen(false), reset()))}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-navy/20 bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy/40"
        >
          <Plus className="h-3.5 w-3.5" />
          Ajouter
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] overflow-y-auto border-line bg-ivory sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-navy">Ajout manuel</DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Pour un avion absent du catalogue. La photo est stockée de façon privée et vos notes
            ne sont jamais partagées.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="mt-2 space-y-3">
          <div>
            <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Nom de l'avion
            </label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex. D.520 modifié"
              className="mt-1 h-11 w-full rounded-lg border border-line bg-card px-3 text-sm text-navy placeholder:text-navy/30 focus:border-rust/40 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Rang
              </label>
              <input
                value={rank}
                onChange={(event) => setRank(event.target.value)}
                inputMode="numeric"
                placeholder="2"
                className="mt-1 h-11 w-full rounded-lg border border-line bg-card px-3 text-sm text-navy placeholder:text-navy/30 focus:border-rust/40 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Statut
              </label>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-line bg-card px-2 text-sm text-navy focus:border-rust/40 focus:outline-none"
              >
                {STATUSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Coût en Silver Lions (optionnel)
            </label>
            <input
              value={sl}
              onChange={(event) => setSl(event.target.value)}
              inputMode="numeric"
              placeholder="22000"
              className="mt-1 h-11 w-full rounded-lg border border-line bg-card px-3 text-sm text-navy placeholder:text-navy/30 focus:border-rust/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Photo
            </label>
            <label className="mt-1 flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line bg-card px-3 text-xs text-navy/60">
              <Upload className="h-3.5 w-3.5" />
              <span className="truncate">{file ? file.name : "Choisir une image"}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              />
            </label>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Notes privées
            </label>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              placeholder="État, skin, contexte d'obtention…"
              className="mt-1 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-navy placeholder:text-navy/30 focus:border-rust/40 focus:outline-none"
            />
          </div>

          {error ? <p className="text-xs text-rust">{error}</p> : null}

          <button
            type="submit"
            disabled={saving}
            className="h-11 w-full rounded-lg bg-navy text-xs font-medium uppercase tracking-[0.14em] text-ivory disabled:opacity-60"
          >
            {saving ? "Ajout…" : "Ajouter à ma collection"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}