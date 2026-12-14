module

public import EpsNetsAnalysis.Transversals.Treetop.Prefix

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {L : Type} {m : ℕ} {ϕ : L → ℝ} {t : List L} {r s : L → Fin m}


def walk (H : Gauge) (ϕ : L → ℝ) (r : L → Fin m) : List L → Jet
  | [] => ⟨0,0,0,0,0⟩
  | e::t => child H (ϕ e) (enc H (r e)) (walk H ϕ r t)

def Ordered (ϕ : L → ℝ) (t : List L) := t.Pairwise (fun i j => ϕ i ≤ ϕ j)

def long (H : Gauge) (d : ℕ) := 2*H.depth*d+41

theorem walk_small (w : wide H) (c : (m:ℝ) ≤ H.r) (o : Ordered ϕ t)
    {x : ℝ} (p : 0 < x) (b : ∀ e ∈ t, x ≤ ϕ e) (r : L → Fin m) :
    Tiny H x (walk H ϕ r t) := by
  induction t generalizing x with
  | nil =>
    have z := H.zero.more (by decide : 0≤1)
    constructor <;> simpa [walk] using z
  | cons e t ih =>
    obtain ⟨a,f⟩ := List.pairwise_cons.mp o
    have m := b e (List.mem_cons_self ..)
    have h := p.trans_le m
    exact (leading w h (encoded c _) (ih f h a)).tiny.down p.le m

structure Split (H : Gauge) (T u v : ℝ) (i j : Jet) : Prop where
  a : Trace H u v (T*cy i j) (T^2*cz i j)
  b : Trace H v u (T*cy j i) (T^2*cz j i)

theorem Split.same {T D : ℝ} {i j : Jet} (h : Split H T u v i j) (s : ℝ) :
    Split H T u v (child H D s i) (child H D s j) := by
  constructor
  · rw [sameY,sameZ]
    exact h.a
  rw [sameY,sameZ]
  exact h.b

theorem walk_split (w : wide H) (c : (m:ℝ) ≤ H.r) (o : Ordered ϕ t)
    (p : ∀ e, 0 < ϕ e) (b : ∃ e ∈ t, r e ≠ s e) :
    H.Low ((walk H ϕ s t).x-(walk H ϕ r t).x) (long H t.length) ∧
      ∃ e, r e ≠ s e ∧ Split H (ϕ e) (enc H (r e)) (enc H (s e))
        (walk H ϕ r t) (walk H ϕ s t) := by
  induction t with
  | nil => simp at b
  | cons e t ih =>
    obtain ⟨a,f⟩ := List.pairwise_cons.mp o
    by_cases g : r e = s e
    · have v : ∃ d ∈ t, r d ≠ s d := by
        obtain ⟨d,hd,h⟩ := b
        rcases List.mem_cons.mp hd with rfl|hd
        · exact (h g).elim
        exact ⟨d,hd,h⟩
      obtain ⟨d,j,l,k⟩ := ih f v
      simp only [walk,← g]
      refine ⟨?_,j,l,k.same _⟩
      rw [sameX,σ,H.δpow]
      have z := Low.of_pos (le_refl (H.lo (2*H.depth)))
      rw [List.length_cons,show long H (t.length+1) = 2*H.depth + long H t.length by
        unfold long;ring]
      exact z.mul d
    have lead (q : L → Fin m) := leading w (p e) (encoded c (q e))
      (walk_small w c f (p e) a q)
    have d := apart g H
    refine ⟨(Leading.gap w d (lead r) (lead s)).more (by unfold long;omega),e,g,?_⟩
    exact ⟨leading_trace w (encoded c _) (encoded c _) d (lead r) (lead s),
      leading_trace w (encoded c _) (encoded c _) (apart (Ne.symm g) H) (lead s) (lead r)⟩

variable [Fintype L]

def schedule (ϕ : L → ℝ) := (univ : Finset L).toList.mergeSort
  (fun a b => decide (ϕ a ≤ ϕ b))

theorem schedule_length (ϕ : L → ℝ) : (schedule ϕ).length = Fintype.card L := by
  simp [schedule]

theorem scheduled (ϕ : L → ℝ) : Ordered ϕ (schedule ϕ) := by
  let R (a b : L) := ϕ a ≤ ϕ b
  let _ : Std.Total R := ⟨fun a b => le_total _ _⟩
  let _ : IsTrans L R := ⟨fun _ _ _ h k => le_trans h k⟩
  exact List.pairwise_mergeSort' R _

def atLeaf (H : Gauge) (ϕ : L → ℝ) (r : L → Fin m) := walk H ϕ r (schedule ϕ)

theorem divide (w : wide H) (c : (m:ℝ) ≤ H.r) (p : ∀ e, 0 < ϕ e) (b : r ≠ s) :
    H.Low ((atLeaf H ϕ s).x-(atLeaf H ϕ r).x) (long H (Fintype.card L)) ∧
      ∃ e, r e ≠ s e ∧ Split H (ϕ e) (enc H (r e)) (enc H (s e))
        (atLeaf H ϕ r) (atLeaf H ϕ s) := by
  have d : ∃ e ∈ schedule ϕ, r e ≠ s e := by
    obtain ⟨e,g⟩ := Function.ne_iff.mp b
    exact ⟨e,by simp [schedule],g⟩
  simpa only [schedule_length,atLeaf] using walk_split w c (scheduled _) p d

end Bend

end
end EpsNets3D.Transversals.Treetop
