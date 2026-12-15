module

public import EpsNetsAnalysis.Transversals.Lattice.Transport

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical NetGraph Locality
namespace Physical
variable {I J : Type} [Fintype I] [Fintype J]

/-- 一份局部坐标表允许交换坐标轴和反射。 -/
structure Axes (P V : I → Site) : Prop where
  sq_eq : ∀ i j, sq (V i) (V j) = sq (P i) (P j)
  box : ∀ i j, within (V i) (V j) 900 ↔ within (P i) (P j) 900

variable {P V : I → Site} {s : I} {Q : J → Site} {a : J} {f : J → I}
variable {R : Finset (Finset (J × J))} {T : Finset (Finset (I × I))}

omit [Fintype I] in
theorem Axes.eq (g : Axes P V) : distP V = distP P := by
  funext i j
  have h := g.sq_eq i j
  have w : (sq (V i) (V j) : ℝ) = sq (P i) (P j) := by rw [h]
  rw [sq_cast,sq_cast] at w
  simp only [distP,metric,Function.comp_apply]
  nlinarith [dist_nonneg (x:=point (P i)) (y:=point (P j)),
    dist_nonneg (x:=point (V i)) (y:=point (V j))]

def orient (swap flipX flipY : Bool) (p q : Site) : Site :=
  let x := if flipX then p.1-q.1 else q.1-p.1
  let y := if flipY then p.2-q.2 else q.2-p.2
  if swap then (y,x) else (x,y)

omit [Fintype I] in
theorem Axes.orient_at (P : I → Site) (p : Site) (swap flipX flipY : Bool) :
    Axes P (fun i => orient swap flipX flipY p (P i)) := by
  constructor
  · intro i j
    cases swap <;> cases flipX <;> cases flipY <;> simp [sq,orient] <;> ring
  · intro i j
    cases swap <;> cases flipX <;> cases flipY <;> simp [within,orient,abs_le] <;> omega

/-- 给一个源分配的行。其余源只通过合并行集合 T 出现。 -/
structure Portion (P : I → Site) (s : I) (D T : Finset (Finset (I × I))) : Prop where
  genuine : ∀ r ∈ D, ∃ t, t ≠ s ∧ within (P s) (P t) 900 ∧ r = row (distP P) s t
  clean : ∀ r ∈ D, Disjoint r (edges (forced (distP P)))
  covered : ∀ t, t ≠ s → within (P s) (P t) 900 → Supplies P T (row (distP P) s t)
  sides : Framed P T s ∨ GridSteps P s

theorem Window.portion (g : Axes P V) (w : Window V Q a f) (b : Sample Q a R)
    (h : copyRows f R ⊆ T) : Portion P (f a) (copyRows f R) T where
  genuine := by
    intro r m
    obtain ⟨i,ne,n,e⟩ := w.original b m
    rw [g.eq] at e
    exact ⟨i,ne,(g.box _ _).mp n,e⟩
  clean := by
    intro r m
    rw [← g.eq]
    exact w.fresh b m
  covered := by
    intro t ne n
    have z := w.cover b h ne ((g.box _ _).mpr n)
    unfold Supplies at z
    rw [g.eq] at z
    exact z
  sides := Or.inl ⟨V,g.eq,g.box _,w.all_sides b h⟩

theorem GridSteps.portion (h : GridSteps P s)
    (sep : ∀ t, t ≠ s → ¬within (P s) (P t) 50) : Portion P s ∅ T where
  genuine := by simp
  clean := by simp
  covered := fun t ne _ => h.step50 (sep t ne)
  sides := Or.inr h

theorem join_portions (groups : I → Finset (Finset (I × I)))
    (e : T = univ.biUnion groups) (each : ∀ s, Portion P s (groups s) T) :
    SquareRows P T where
  local_row := by
    intro r m
    rw [e] at m
    obtain ⟨s,_,ms⟩ := mem_biUnion.mp m
    exact ⟨s,(each s).genuine r ms⟩
  fresh := by
    intro r m
    rw [e] at m
    obtain ⟨s,_,ms⟩ := mem_biUnion.mp m
    exact (each s).clean r ms
  covered := fun s => (each s).covered
  boundary := fun s => (each s).sides

end Physical

end
end EpsNets3D.Transversals.Lattice
